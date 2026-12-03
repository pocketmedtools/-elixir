import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "preventive-vaccine-hesitancy-aefi",
  title: "Vaccine Hesitancy, AEFI and COVID-19 Vaccination",
  oneLiner:
    "**Vaccine hesitancy** is delay in acceptance or refusal of vaccines despite availability of services (SAGE 2014), driven by **confidence, complacency and convenience**; an **AEFI** is any untoward medical occurrence after immunisation that need not be caused by the vaccine, classified by cause into **product, quality defect, immunisation error, immunisation stress-related response and coincidental** events, and India's **COVID-19 vaccination drive (from 16 January 2021)** used Covishield, Covaxin, Corbevax and others under the same AEFI surveillance system.",
  frequency: "core",
  keywords: [
    "vaccine hesitancy",
    "3Cs model",
    "5C model",
    "herd immunity threshold",
    "AEFI",
    "adverse event following immunisation",
    "immunisation stress-related response",
    "ISRR",
    "causality assessment",
    "SAFE-VAC",
    "Covishield",
    "Covaxin",
    "Corbevax",
    "ZyCoV-D",
    "iNCOVACC",
    "Co-WIN",
    "U-WIN",
    "TTS VITT",
    "precaution dose",
    "BeSD framework",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Vaccine hesitancy** (WHO SAGE Working Group 2014): **delay in acceptance or refusal of vaccines despite availability of vaccination services** - it is complex, context-specific and varies across time, place and vaccine. [SAGE 2014]",
        "Hesitancy lies on a **continuum** between total acceptance and total refusal; most hesitant parents accept some vaccines, delay others or accept with doubts - only a small minority refuse all. [SAGE 2014]",
        "WHO listed **vaccine hesitancy among the ten threats to global health in 2019**, and measles resurgence in high-income countries was largely due to it. [WHO 2019]",
        "**India**: full immunisation of children 12-23 months was **76.4% in NFHS-5 (2019-21)** against 62% in NFHS-4 - the gap is now more about access, migration and hesitancy in pockets than about supply. [NFHS-5 2021]",
        "India had about **1.6 million zero-dose children in 2023 (WUENIC)**, concentrated in urban slums, migrant families and some minority and tribal communities where hesitancy and access barriers overlap. [WUENIC 2024]",
        "An **AEFI** (WHO/CIOMS 2012) is **any untoward medical occurrence following immunisation which does not necessarily have a causal relationship with the vaccine** - it may be an unfavourable sign, abnormal lab finding, symptom or disease. [WHO AEFI Manual 2016]",
        "Most AEFIs are **minor and expected** (local pain, fever) and most serious events after vaccination are **coincidental**, because vaccines are given in infancy, the age when illness and SIDS are common anyway. [WHO AEFI Manual 2016]",
        "India's **COVID-19 vaccination drive began on 16 January 2021** with health workers and crossed **220 crore doses** by early 2023, delivered and certified through **Co-WIN**. [MoHFW 2023]",
      ],
    },
    {
      heading: "Herd immunity - the reason hesitancy matters",
      points: [
        "**Herd immunity** is the level of resistance of a community to an infection because a high proportion is immune, so that chains of transmission break and the unvaccinated are indirectly protected. [Park 28e]",
        "**Herd immunity threshold (HIT) = 1 - 1/R0** - for measles (R0 12-18) it is about **92-95%**, for polio about 80-86%, for diphtheria about 85% and for COVID-19 (ancestral strain, R0 about 3) about 67%. [Park 28e]",
        "Herd immunity requires **person-to-person transmission** - it does **not** protect against **tetanus**, which is acquired from the environment, so every individual needs TT/Td. [Park 28e]",
        "Herd immunity depends on host (immune proportion), agent (R0, mutation) and environment (crowding, mixing) - **clustering of refusers** in one community lets outbreaks occur even when national coverage looks high. [Park 28e]",
        "**Free-rider problem**: an individual may rationally refuse when coverage is high because risk of disease seems low - this is why hesitancy rises as vaccine-preventable disease becomes rare (the **prevention paradox of vaccination**). [SAGE 2014]",
        "**Herd effect** of oral polio vaccine (spread of vaccine virus to contacts) helped eradication but also produces **cVDPV** when coverage is low - an argument for high, uniform coverage rather than against vaccination. [WHO 2024]",
        "**Imperfect vaccines** raise the coverage needed: required coverage = HIT divided by vaccine effectiveness - for measles with one dose (about 85% effective) 95% cannot be reached, hence **two doses** of MR. [Park 28e]",
      ],
    },
    {
      heading: "Determinants and models of vaccine hesitancy",
      points: [
        "**3Cs model (SAGE 2014)**: **Confidence** (trust in vaccine safety and efficacy, health system and policy makers), **Complacency** (perceived low risk of disease) and **Convenience** (availability, affordability, geography, language, health literacy). [SAGE 2014]",
        "**5C model (Betsch 2018)** adds **Calculation** (extensive information searching, often online) and **Collective responsibility** (willingness to protect others), and renames convenience as **Constraints**. [Betsch 2018]",
        "**SAGE determinants matrix**: contextual influences (media, religion, politics, history), individual and group influences (past experience, beliefs, social norms) and vaccine-specific issues (new vaccine, schedule, mode of delivery, AEFI history). [SAGE 2014]",
        "**WHO BeSD framework (2022)** measures the **Behavioural and Social Drivers** in four domains - **thinking and feeling, social processes, motivation, and practical issues** - and has standard survey tools for childhood and COVID-19 vaccination. [WHO BeSD 2022]",
        "Indian drivers documented: fear of fever and abscess after DPT, rumours of infertility (polio, MR, HPV, COVID), distrust in some minority communities, lost wages for daily-wage parents, and **migration** missing doses. [UNICEF India 2021]",
        "**Social media misinformation** spreads faster than correction; the 2017 MR campaign rumours in some states and COVID-19 infertility and death rumours were driven through WhatsApp forwards. [WHO 2022]",
        "A single **serious AEFI handled badly** (delayed communication, denial) damages confidence more than the event itself - transparent AEFI investigation is a hesitancy-prevention tool. [WHO AEFI Manual 2016]",
      ],
    },
    {
      heading: "Communication with a hesitant patient or parent",
      points: [
        "Use a **presumptive (announcement) approach** - \"Today your baby is due for pentavalent, rotavirus and PCV\" - which gets higher uptake than a participatory question such as \"What do you want to do about vaccines?\". [AAP 2023]",
        "**Motivational interviewing**: open-ended questions, affirm the parent's wish to protect the child, reflective listening and a summary - elicit the specific concern before giving information. [WHO 2022]",
        "**CASE approach**: **C**orroborate (acknowledge the concern), **A**bout me (your experience and that you vaccinate your own children), **S**cience (what evidence shows) and **E**xplain/advise (clear recommendation). [Jacobson 2015]",
        "Do not **repeat the myth** prominently - lead with the fact, mention the myth once, explain why it is wrong, end with the fact again (the **truth sandwich**) to avoid the backfire and familiarity effects. [WHO 2022]",
        "The **health worker's recommendation** is the single strongest predictor of acceptance - a family physician who is known and trusted is the best counter to hesitancy. [SAGE 2014]",
        "Address **convenience**: due-list tracking by ASHA, evening/weekend sessions, U-WIN SMS reminders, giving all due vaccines at one visit and **never missing an opportunity** at any OPD contact. [MoHFW 2024]",
        "Engage **community and religious leaders** (as in polio eradication in Uttar Pradesh via the social mobilisation network) and use **social listening** to detect rumours early. [UNICEF India 2021]",
        "Document a **refusal** with the information given, revisit at every visit, and do not dismiss the family from care - dismissal pushes them towards anti-vaccine sources. [AAP 2023]",
      ],
    },
    {
      heading: "Mechanisms of vaccine reactions (the why)",
      points: [
        "**Local reactions** (pain, swelling, redness) come from innate inflammation at the injection site - adjuvants such as **aluminium salts** and whole-cell components (wP) cause more; injecting aluminium vaccines subcutaneously or into fat causes **sterile abscess and nodules**. [Harrison 22e]",
        "**Fever and systemic symptoms** reflect cytokine release (IL-1, IL-6, TNF) - higher with **whole-cell pertussis** (lipo-oligosaccharide) and with **mRNA and adenoviral COVID-19 vaccines**, typically within 24-48 hours. [Harrison 22e]",
        "**Anaphylaxis** is an IgE-mediated (or direct mast-cell) reaction to a component - gelatin, egg proteins, **polyethylene glycol (PEG)** in mRNA vaccines or **polysorbate 80** in Covishield - with onset usually **within 15-30 minutes**; incidence about **1 per million doses**. [WHO AEFI Manual 2016]",
        "**VITT/TTS** after adenoviral vector vaccines (Covishield/ChAdOx1, Janssen Ad26) is caused by **anti-platelet factor 4 (PF4) IgG antibodies** that activate platelets like heparin-induced thrombocytopenia but without heparin, giving thrombosis at unusual sites (cerebral venous sinus, splanchnic) 4-42 days after the dose. [Harrison 22e]",
        "**Myocarditis after mRNA vaccines** occurs mainly in **adolescent and young males after the second dose**, within 2-7 days, is usually mild and probably immune-mediated (cytokine and hormonal factors). [Harrison 22e]",
        "**Immunisation stress-related response (ISRR)** is a stress reaction to the act of injection - acute sympathetic activation then **vasovagal syncope**, hyperventilation or dissociative neurological symptoms - and spreads as **mass psychogenic illness** in school campaigns. [WHO ISRR 2019]",
        "**Vaccine-associated paralytic polio (VAPP)** and cVDPV occur because the attenuated Sabin virus reverts by mutation in the gut - the reason India switched tOPV to bOPV in 2016 and added **fIPV**. [WHO 2024]",
      ],
    },
    {
      heading: "Classification of AEFI (the one examiners ask)",
      points: [
        "**By cause (WHO/CIOMS 2012)**: (1) **vaccine product-related reaction**, (2) **vaccine quality defect-related reaction**, (3) **immunisation error-related reaction**, (4) **immunisation anxiety-related reaction - renamed immunisation stress-related response (ISRR) in 2019**, and (5) **coincidental event**. [WHO AEFI Manual 2016]",
        "**Vaccine product-related**: an inherent property of a correctly given vaccine - e.g. extensive limb swelling after DTP, BCG lymphadenitis, VAPP, febrile seizure after MMR, TTS after ChAdOx1. [WHO AEFI Manual 2016]",
        "**Quality defect-related**: a manufacturing defect - e.g. failure to inactivate virus or a contaminated lot - rare but a reason to quarantine the batch. [WHO AEFI Manual 2016]",
        "**Immunisation error-related** (programme error) - **preventable**: non-sterile injection (abscess, sepsis), wrong diluent or drug in place of diluent (insulin, oxytocin, muscle relaxant), reconstituted measles vaccine kept beyond time (**toxic shock syndrome**), wrong site (BCG given SC), wrong dose or wrong patient. [WHO AEFI Manual 2016]",
        "**India severity grading**: **minor** (local reaction, fever, irritability - self-limiting), **severe** (disabling but rarely life-threatening, e.g. febrile seizure, HHE, persistent crying over 3 hours, anaphylaxis that recovers) and **serious**. [MoHFW AEFI Guidelines 2015]",
        "**Serious AEFI** = **death, hospitalisation, persistent disability, life-threatening event, congenital anomaly**, or **any event or cluster causing significant parental or community concern**. [MoHFW AEFI Guidelines 2015]",
        "**Cluster**: two or more similar events in the same time, place or vaccine lot - usually points to **immunisation error** (same vial, same vaccinator) or ISRR rather than the vaccine itself. [WHO AEFI Manual 2016]",
        "By frequency (CIOMS): very common over 1/10, common 1/10-1/100, uncommon 1/100-1/1000, rare 1/1000-1/10 000, **very rare under 1/10 000**. [CIOMS 2012]",
      ],
    },
    {
      heading: "Clinical features - common and important AEFIs",
      points: [
        "**Fever** is common after pentavalent (wP), MR and COVID-19 vaccines, usually within 24-48 hours, and lasts 1-2 days. [MoHFW AEFI Guidelines 2015]",
        "**BCG**: a papule at 2-3 weeks that ulcerates and heals with a scar by 6-12 weeks is **normal**; **BCG lymphadenitis** (ipsilateral axillary node over 1.5 cm) and **disseminated BCG** in immunodeficient infants are AEFIs. [MoHFW AEFI Guidelines 2015]",
        "**Hypotonic-hyporesponsive episode (HHE)**: sudden limpness, reduced responsiveness and pallor or cyanosis within **48 hours** (usually 1-12 hours) of DTP - it resolves fully and is **not a contraindication** to further doses. [WHO AEFI Manual 2016]",
        "**Persistent inconsolable crying over 3 hours** and **febrile seizures** (6-12 days after measles-containing vaccine, 0-2 days after DTP) are severe but self-limiting. [WHO AEFI Manual 2016]",
        "**Thrombocytopenia** after MR (about 1 in 30 000 doses), usually mild and self-limiting within 2-3 months. [WHO AEFI Manual 2016]",
        "**Anaphylaxis** presents within minutes: urticaria, angioedema, stridor, wheeze, hypotension - the commonest life-threatening AEFI at the session site. [WHO AEFI Manual 2016]",
        "**TTS** symptoms 4-42 days after an adenoviral vector vaccine: **severe persistent headache**, blurred vision, seizures, abdominal pain, breathlessness, leg swelling or petechiae. [MoHFW 2021]",
        "**Intussusception** after rotavirus vaccine (very rare, mostly in the first week after dose 1) - presents with vomiting, drawing up legs and **red-currant jelly stool**. [WHO 2021]",
      ],
    },
    {
      heading: "Examination and differential diagnosis at the session site",
      points: [
        "**Anaphylaxis versus vasovagal syncope**: anaphylaxis has **tachycardia**, urticaria, wheeze, stridor and does not settle on lying flat; syncope has **bradycardia**, pallor, sweating, brief loss of consciousness with rapid recovery when supine. [WHO AEFI Manual 2016]",
        "**ISRR versus anaphylaxis**: ISRR has normal BP after lying down, no skin or airway signs, and often occurs **before or immediately at injection**; in adolescents it may cluster in a school. [WHO ISRR 2019]",
        "**HHE versus seizure**: HHE is floppy and hyporesponsive without tonic-clonic movements and with no post-ictal state. [WHO AEFI Manual 2016]",
        "**Sterile abscess versus infected abscess**: an infected (bacterial) abscess is warm, fluctuant, with fever and often multiple children from the same vial - points to **non-sterile technique**. [MoHFW AEFI Guidelines 2015]",
        "**TTS versus ordinary post-vaccine headache**: TTS headache starts 4 days or more after vaccination, persists, worsens lying down and comes with focal signs, **platelets under 150 000/mm3** and **D-dimer over 4 times the upper limit**. [MoHFW 2021]",
        "**Coincidental events** (pneumonia, SIDS, meningitis) - look for the same illness in unvaccinated children in the area and an alternative cause on autopsy or investigation. [WHO Causality 2019]",
      ],
    },
    {
      heading: "AEFI surveillance, reporting and investigation in India",
      points: [
        "Structure: **National AEFI Committee** (and National AEFI Secretariat), **State AEFI Committee** and **District AEFI Committee** chaired by the District Collector/DM, with the **District Immunisation Officer (DIO)** as nodal officer. [MoHFW AEFI Guidelines 2015]",
        "**Minor AEFI** is recorded and reported in the routine **monthly report (HMIS)**; **serious and severe AEFI** must be **notified to the DIO immediately, within 24 hours**, by the **Case Reporting Form (CRF)**. [MoHFW AEFI Guidelines 2015]",
        "The DIO investigates and sends the **Preliminary Case Investigation Form (PCIF) within 7 days**, then the district committee completes the **Final Case Investigation Form (FCIF)** with hospital records, autopsy and lab findings. [MoHFW AEFI Guidelines 2015]",
        "Reports flow through **SAFE-VAC** (the national AEFI software) and the **Co-WIN AEFI module** for COVID-19; the **Pharmacovigilance Programme of India (PvPI)** and CDSCO receive copies for regulatory signal detection. [MoHFW 2021]",
        "In a serious AEFI or death: **stop using the suspected vial**, keep it and other vials from the session in the cold chain (**do not discard**), send samples to the **Central Drugs Laboratory, Kasauli** if a quality defect is suspected, and request **autopsy** in deaths. [MoHFW AEFI Guidelines 2015]",
        "**Causality assessment** (WHO 2018/2019 algorithm) by the State/National committee classifies the event as **A - consistent** (A1 product, A2 quality defect, A3 immunisation error, A4 ISRR), **B - indeterminate**, **C - inconsistent (coincidental)** or **unclassifiable**. [WHO Causality 2019]",
        "Prerequisites for causality assessment: a **valid diagnosis** (Brighton Collaboration case definition), **adequate documentation** and the **time window** - then the checklist asks for other causes, known causal association and timing. [WHO Causality 2019]",
        "**Communication**: the DIO/committee briefs the media and family promptly and honestly, continues vaccination at other sites unless a product signal is confirmed, and **never halts the programme on a single unconfirmed case**. [WHO AEFI Manual 2016]",
      ],
    },
    {
      heading: "Management at the session site and in hospital",
      points: [
        "Every session site carries an **AEFI kit** - **adrenaline 1:1000 (1 mg/mL)** ampoules, syringes, IV cannula and Ringer lactate/NS, with a trained vaccinator; observe every beneficiary for **30 minutes** after vaccination. [MoHFW 2021]",
        "**Anaphylaxis**: lay supine with legs raised, call for help, give **adrenaline 0.01 mg/kg IM in the anterolateral thigh** (maximum **0.5 mg adult, 0.3 mg child**), repeat every **5 minutes** if no improvement; oxygen, IV fluids 20 mL/kg, then refer. [WHO AEFI Manual 2016]",
        "**Antihistamine and hydrocortisone are second-line** - they never replace adrenaline; transfer after stabilisation because **biphasic reactions** occur within 4-12 hours. [WAO 2020]",
        "**Fever and local pain**: **paracetamol 15 mg/kg** every 6 hours as needed (not routinely before vaccination, since prophylaxis may blunt antibody response), cold compress, no massage of the site. [MoHFW AEFI Guidelines 2015]",
        "**Syncope/ISRR**: lay flat, reassure, vaccinate adolescents **seated**, separate the waiting area from the vaccination area and avoid publicising one fainting child to the group. [WHO ISRR 2019]",
        "**BCG lymphadenitis**: non-suppurative - observe (most resolve); suppurative/fluctuant - **needle aspiration**; avoid incision (sinus formation); disseminated BCG needs anti-TB drugs and immunodeficiency work-up. [IAP 2023]",
        "**TTS**: admit; **avoid heparin and platelet transfusion**; give **IVIG 1 g/kg daily for 2 days** and a **non-heparin anticoagulant** (fondaparinux, argatroban or a DOAC once platelets recover); neurosurgical/neurology input for CVST. [ISTH 2021]",
        "**Myocarditis after mRNA vaccine**: ECG, troponin, echo; NSAIDs and rest, avoid strenuous exercise for 3-6 months; most recover fully. [AHA 2022]",
      ],
    },
    {
      heading: "COVID-19 vaccines in India",
      points: [
        "**Covishield** (ChAdOx1 nCoV-19, chimpanzee adenovirus vector, **Serum Institute of India**) - **0.5 mL IM deltoid, 2 doses 12-16 weeks apart** (interval raised from 4-6 weeks to 6-8 then 12-16 weeks in May 2021), stored at **2-8 °C**. [MoHFW 2021]",
        "**Covaxin** (BBV152, **whole-virion inactivated** with Algel-IMDG adjuvant, **Bharat Biotech/ICMR-NIV**) - 0.5 mL IM, **2 doses 4-6 weeks apart**; used for **15-18 year olds from 3 January 2022**. [MoHFW 2022]",
        "**Corbevax** (RBD **protein subunit**, Biological E) - used for **12-14 year olds from 16 March 2022** and approved as a **heterologous precaution dose** for adults in August 2022. [MoHFW 2022]",
        "**ZyCoV-D** (Zydus) - the **world's first DNA (plasmid) vaccine** for humans, given **needle-free (PharmaJet) intradermally in 3 doses** at 0, 28 and 56 days, approved for 12 years and over. [CDSCO 2021]",
        "Others approved: **Sputnik V** (Ad26/Ad5 heterologous vector), **Covovax** (Novavax protein), **iNCOVACC** (Bharat Biotech, **intranasal ChAd vector**, first intranasal vaccine, 2022) and **GEMCOVAC** (Gennova, **self-amplifying mRNA**, 2022-23). [CDSCO 2023]",
        "**Precaution (third) dose** for health/frontline workers and people 60+ with comorbidities from **10 January 2022**, later all adults; interval reduced from 9 months to **6 months (26 weeks)** after the second dose in July 2022. [MoHFW 2022]",
        "**Pregnant women** became eligible in **July 2021** and **lactating women** in May 2021, because COVID-19 in pregnancy raised ICU admission, preterm birth and maternal death. [MoHFW 2021]",
        "Phased priority: health workers (16 January 2021), frontline workers (February), 60+ and 45+ with comorbidity (1 March), all 45+ (1 April), all 18+ (1 May; free at government centres from 21 June 2021). [MoHFW 2021]",
      ],
    },
    {
      heading: "COVID-19 vaccination - contraindications, precautions and adverse effects",
      points: [
        "**Contraindications**: history of **anaphylaxis or immediate allergic reaction to a previous dose** or to any vaccine component (PEG for mRNA; polysorbate 80 for Covishield); **TTS after a first adenoviral dose** - complete with a non-vector vaccine. [MoHFW 2021]",
        "**Temporary deferral**: acute illness; active COVID-19 - **defer 3 months after recovery** (MoHFW May 2021); received anti-SARS-CoV-2 monoclonal antibody or convalescent plasma - defer 3 months. [MoHFW 2021]",
        "**Precautions, not contraindications**: bleeding disorders or anticoagulants (use fine needle, firm pressure 2 minutes), immunocompromise (vaccinate, response may be lower), allergy to other drugs or foods (observe 30 minutes). [MoHFW 2021]",
        "**Common reactogenicity**: injection-site pain, fever, myalgia, headache and fatigue in the first 1-2 days - more common after the first Covishield dose and the second mRNA dose. [WHO 2023]",
        "**TTS with Covishield** was assessed by the National AEFI Committee in 2021 as **very rare** in India; AstraZeneca acknowledged TTS in UK litigation and **withdrew Vaxzevria globally in May 2024** citing declining demand. [MoHFW 2021]",
        "**Guillain-Barre syndrome** has a small signal after adenoviral vector vaccines; **myocarditis/pericarditis** after mRNA vaccines in young males. [WHO GACVS 2023]",
        "**Sudden deaths in young adults**: the **ICMR multicentric case-control study (2023)** found COVID-19 vaccination did **not** increase the risk of unexplained sudden death in 18-45 year olds (two doses lowered it); prior hospitalisation for COVID-19, family history and binge drinking raised it. [ICMR IJMR 2023]",
      ],
    },
    {
      heading: "Implementation challenges of COVID-19 vaccination in India",
      points: [
        "**Scale and logistics**: vaccinating about 94 crore adults required existing **eVIN** cold chain (2-8 °C fitted India's UIP chain; ultra-cold mRNA vaccines did not) and about 29 000 cold chain points. [MoHFW 2021]",
        "**Digital divide**: mandatory Co-WIN online registration initially excluded people without smartphones; walk-in on-site registration and Common Service Centres were added in 2021. [MoHFW 2021]",
        "**Supply and pricing**: the May 2021 decentralised procurement led to shortages, reversed by central free procurement from **21 June 2021**. [MoHFW 2021]",
        "**Hesitancy**: fear of AEFI, infertility rumours, rural and tribal distrust, and the second-dose drop-out - addressed by **Har Ghar Dastak** (door-to-door, from November 2021) and community leaders. [MoHFW 2021]",
        "**Vaccine wastage** in multi-dose vials (10-20 doses per vial) and AEFI fear among health workers; **open-vial policy** and session planning reduced wastage. [MoHFW 2021]",
        "**Equity**: gender gap in coverage early on, people with disabilities, migrants and the homeless reached by special sessions and **near-to-home vaccination centres** for the elderly. [MoHFW 2021]",
        "**AEFI communication**: early under-reporting and delayed causality reports fed rumours; publishing committee findings built trust. [WHO 2022]",
      ],
    },
    {
      heading: "Prevention of AEFI and the family physician's role",
      points: [
        "**Safe injection practice**: **auto-disable (AD) syringes** for every injection, no recapping, immediate disposal in a **puncture-proof sharps container** (see the Biomedical Waste topic). [MoHFW 2024]",
        "**Right vaccine, right diluent, right route**: use only the manufacturer's diluent, kept cold; discard reconstituted **BCG and MR after 4 hours** (or at session end); never keep drugs in the vaccine refrigerator. [MoHFW Immunisation Handbook 2016]",
        "**Open Vial Policy**: opened vials of liquid vaccines (pentavalent, OPV, Td, Hep B, IPV, PCV) may be reused in subsequent sessions up to **28 days** if within expiry, cold chain kept and VVM not at discard point; not applicable to BCG, MR, JE, rotavirus. [MoHFW 2015]",
        "Screen every recipient for **previous severe reactions, allergy, acute illness and immunodeficiency**; a minor illness or low-grade fever is **not** a reason to defer (see the Immunisation topic for the true contraindications). [MoHFW Immunisation Handbook 2016]",
        "**Counsel** after every dose: expected reactions, what to do (paracetamol, fluids), danger signs that need return, and the date of the next dose. [MoHFW 2024]",
        "**Report every serious AEFI** seen in private practice to the DIO within 24 hours or through PvPI/Co-WIN - private practitioners are part of the national AEFI surveillance network. [MoHFW AEFI Guidelines 2015]",
      ],
    },
    {
      heading: "Latest guideline updates (2023-2026)",
      points: [
        "**WHO SAGE COVID-19 roadmap (revised March 2023, updated 2024)**: high-priority groups (older adults, comorbid, immunocompromised, pregnant, health workers) receive a further dose **6-12 months** after the last; routine boosters are no longer advised for healthy children and adults. [WHO SAGE 2024]",
        "**WHO TAG-CO-VAC (2024-2025)**: updated monovalent antigen recommended - **JN.1** lineage in 2024, then **JN.1 or LP.8.1** in May 2025. [WHO TAG-CO-VAC 2025]",
        "India's **U-WIN** platform (built on Co-WIN) rolled out nationally in **2024** for registration, due-list tracking and digital certificates of all UIP vaccinations - a direct tool against drop-out. [MoHFW 2024]",
        "**WHO BeSD tools (2022)** and **IA2030** strategy put **demand and hesitancy measurement** into national immunisation plans, with zero-dose children as the key equity indicator. [WHO IA2030 2023]",
        "**AstraZeneca withdrew Vaxzevria** worldwide in May 2024; Covishield manufacture had already stopped in India from December 2021 owing to stock and falling demand. [EMA 2024]",
        "In July 2025 **ICMR and AIIMS** studies again reported **no link between COVID-19 vaccination and sudden cardiac deaths** in young Indians. [MoHFW 2025]",
        "**WHO causality assessment** (2nd edition 2018, revised user manual 2019) and **Brighton Collaboration** case definitions remain the standard used by India's AEFI committees. [WHO Causality 2019]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Commonest question: **classify AEFI and describe its surveillance in India** - write the WHO cause-based 5 categories, India's minor/severe/serious grading, the reporting timelines (24 hours, PCIF 7 days) and causality categories.",
        "Write **herd immunity threshold = 1 - 1/R0** with measles as the worked example (95%) - it earns the definition marks in a hesitancy question.",
        "**3Cs (SAGE 2014)** and **5Cs (Betsch 2018)** - examiners expect both, with one intervention against each C.",
        "**Common mistake**: calling every AEFI a vaccine reaction - most serious events are **coincidental**, and preventable ones are **immunisation errors**.",
        "**Toxic shock syndrome** from reconstituted measles vaccine kept too long is the classic **immunisation error** death - quote it.",
        "Viva: \"What vaccine is first DNA vaccine?\" - **ZyCoV-D**; \"first intranasal?\" - **iNCOVACC**; \"mechanism of TTS?\" - **anti-PF4 antibodies**.",
        "**Never give antihistamine as first-line** for anaphylaxis - adrenaline IM in the thigh is the answer.",
      ],
    },
  ],
  tables: [
    {
      heading: "Classification of AEFI by cause (WHO/CIOMS 2012)",
      columns: ["Category", "Definition", "Examples", "Preventable?"],
      rows: [
        ["Vaccine product-related", "Due to inherent property of a correctly given vaccine", "BCG adenitis, febrile seizure after MR, VAPP, TTS after ChAdOx1", "No (only by screening contraindications)"],
        ["Vaccine quality defect-related", "Due to a manufacturing defect", "Incomplete inactivation, contaminated lot", "Yes - GMP and lot release"],
        ["Immunisation error-related", "Inappropriate handling, prescribing or administration", "Abscess (non-sterile), TSS from stale MR, wrong diluent, BCG given SC", "Yes - training and supervision"],
        ["Immunisation stress-related response (ISRR)", "Stress response to the act of immunisation", "Vasovagal syncope, hyperventilation, mass psychogenic illness", "Partly - seated vaccination, calm environment"],
        ["Coincidental event", "Caused by something other than the vaccine or its administration", "Pneumonia, SIDS, meningitis after a vaccination", "Not applicable"],
      ],
    },
    {
      heading: "India: AEFI seriousness and reporting",
      columns: ["Grade", "Examples", "Report to", "Timeline and form"],
      rows: [
        ["Minor", "Local pain, swelling, fever, irritability", "Medical officer", "Monthly routine report (HMIS)"],
        ["Severe", "Febrile seizure, HHE, crying over 3 h, anaphylaxis that recovers, thrombocytopenia", "DIO", "Immediately (within 24 h) on CRF; PCIF in 7 days"],
        ["Serious", "Death, hospitalisation, disability, life-threatening, cluster, community concern", "DIO, then State and National AEFI committees", "Within 24 h on CRF; PCIF 7 days; FCIF after district committee review; causality assessment"],
      ],
    },
    {
      heading: "Drugs used in managing AEFI",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Adrenaline 1:1000 (1 mg/mL)", "0.01 mg/kg IM anterolateral thigh; max 0.5 mg adult, 0.3 mg child", "Repeat every 5 min if no response", "Tachycardia, tremor; no absolute contraindication in anaphylaxis"],
        ["Normal saline or Ringer lactate", "20 mL/kg IV bolus", "Repeat for persistent hypotension", "Fluid overload in cardiac disease"],
        ["Chlorpheniramine", "0.2 mg/kg IV/IM (adult 10 mg)", "Single dose, after adrenaline", "Sedation; second-line only"],
        ["Hydrocortisone", "4 mg/kg IV (adult 200 mg)", "Single dose; may reduce biphasic reaction", "Second-line only; does not act quickly"],
        ["Paracetamol", "15 mg/kg orally", "Every 6 h as needed, 1-2 days", "Hepatotoxicity in overdose; no routine prophylaxis"],
        ["IVIG (for TTS)", "1 g/kg IV", "Daily for 2 days", "Thrombosis, renal impairment; avoid heparin and platelet transfusion in TTS"],
        ["Fondaparinux/argatroban (TTS)", "Fondaparinux 7.5 mg SC daily (50-100 kg)", "Until platelets recover, then DOAC for 3-6 months", "Bleeding; avoid heparin"],
      ],
    },
    {
      heading: "Differential diagnosis of collapse after vaccination",
      columns: ["Feature", "Anaphylaxis", "Vasovagal syncope / ISRR", "HHE (infant)"],
      rows: [
        ["Onset", "Usually 5-30 min after injection", "Before, during or within minutes", "1-48 h after DTP"],
        ["Pulse", "Rapid, weak", "Slow, then normalises", "Normal or slow"],
        ["Skin", "Urticaria, angioedema, flushing", "Pale, cold, clammy", "Pale or cyanosed"],
        ["Airway", "Stridor, wheeze", "Normal", "Normal"],
        ["Response to lying flat", "Little - needs adrenaline", "Rapid recovery", "Resolves spontaneously in hours"],
        ["Future doses", "Contraindicated for that vaccine", "Safe, give seated or lying", "Not a contraindication"],
      ],
    },
    {
      heading: "COVID-19 vaccines used in India",
      columns: ["Vaccine", "Platform and maker", "Schedule", "Notes"],
      rows: [
        ["Covishield", "ChAdOx1 viral vector, Serum Institute", "2 doses IM, 12-16 weeks apart", "Most used; rare TTS, GBS"],
        ["Covaxin", "Whole-virion inactivated, Bharat Biotech/ICMR", "2 doses IM, 4-6 weeks apart", "15-18 y from January 2022"],
        ["Corbevax", "RBD protein subunit, Biological E", "2 doses IM, 28 days apart", "12-14 y from March 2022; heterologous precaution"],
        ["ZyCoV-D", "Plasmid DNA, Zydus", "3 doses intradermal needle-free, days 0, 28, 56", "First human DNA vaccine"],
        ["iNCOVACC", "Intranasal ChAd vector, Bharat Biotech", "Intranasal, primary or precaution", "First intranasal COVID-19 vaccine"],
        ["GEMCOVAC", "Self-amplifying mRNA, Gennova", "IM", "Indian mRNA platform, 2-8 °C storage"],
      ],
    },
  ],
  redFlags: [
    "Stridor, wheeze, hypotension or urticaria within 30 minutes of vaccination - anaphylaxis: adrenaline IM and refer",
    "Severe persistent headache, seizures, visual blurring, abdominal pain or leg swelling 4-42 days after an adenoviral COVID-19 vaccine - suspect TTS",
    "Chest pain, breathlessness or palpitations in a young male within a week of an mRNA dose - suspect myocarditis",
    "Any death, hospitalisation or cluster of similar events after a session - notify DIO within 24 hours and retain vials",
    "Several children with abscess or sepsis from the same session - immunisation error, stop the vial and investigate",
    "Vomiting, drawing up legs and red-currant jelly stool after rotavirus vaccine - intussusception",
    "Ascending limb weakness weeks after vaccination - Guillain-Barre syndrome",
  ],
  pearls: [
    "**HIT = 1 - 1/R0**; measles needs about 95%, so two doses of MR.",
    "Five AEFI causes: **Product, Quality, Error, Stress, Coincidence** - \"PQ ESC\".",
    "Most serious AEFIs are **coincidental**; most preventable ones are **immunisation errors**.",
    "**3Cs**: Confidence, Complacency, Convenience (SAGE 2014); 5Cs add Calculation and Collective responsibility.",
    "**Serious AEFI**: report to DIO in **24 hours**; PCIF in **7 days**.",
    "**Never discard the suspect vial** after a serious AEFI - keep it in the cold chain for testing.",
    "Stale reconstituted measles vaccine kills by **toxic shock syndrome** - discard at 4 hours or session end.",
    "TTS = **anti-PF4 antibodies**; no heparin, no platelets, give IVIG.",
    "The **presumptive recommendation** of a trusted doctor beats any leaflet.",
  ],
  mcqs: [
    {
      id: "preventive-vaccine-hesitancy-aefi-q1",
      stem: "Three infants vaccinated from the same vial of pentavalent vaccine at one session develop fluctuant, warm abscesses at the injection site with fever. Under the WHO cause-specific classification this AEFI cluster is best classified as:",
      options: [
        "Vaccine product-related reaction",
        "Immunisation error-related reaction",
        "Coincidental event",
        "Immunisation stress-related response",
      ],
      answer: 1,
      explanation:
        "A cluster of infected abscesses linked to one vial and one vaccinator points to non-sterile technique or a contaminated reused vial, which is an immunisation (programme) error and is preventable. A product-related reaction would occur with correct administration (sterile nodules, not pus with fever), a coincidental event would not cluster around one vial, and ISRR is a stress reaction such as fainting, not infection.",
      difficulty: "easy",
    },
    {
      id: "preventive-vaccine-hesitancy-aefi-q2",
      stem: "Under India's AEFI surveillance guidelines, a serious AEFI must first be notified to the District Immunisation Officer within:",
      options: ["7 days on the PCIF", "30 days on the FCIF", "24 hours on the Case Reporting Form", "The monthly HMIS report"],
      answer: 2,
      explanation:
        "Serious and severe AEFIs are notified immediately, within 24 hours, to the DIO on the Case Reporting Form. The Preliminary Case Investigation Form follows within 7 days and the Final Case Investigation Form after the district committee completes its review. The monthly HMIS report is for minor AEFIs only.",
      difficulty: "easy",
    },
    {
      id: "preventive-vaccine-hesitancy-aefi-q3",
      stem: "A 34-year-old woman presents 10 days after her first Covishield dose with severe headache worsening on lying down, platelet count 62 000/mm3 and markedly raised D-dimer. Which treatment should be avoided?",
      options: ["Intravenous immunoglobulin", "Fondaparinux", "Unfractionated heparin", "Argatroban"],
      answer: 2,
      explanation:
        "This is thrombosis with thrombocytopenia syndrome (VITT), caused by anti-PF4 antibodies that behave like heparin-induced thrombocytopenia, so heparin and platelet transfusion are avoided. IVIG blocks platelet activation and is first-line, and non-heparin anticoagulants such as fondaparinux or argatroban are the anticoagulants of choice.",
      difficulty: "moderate",
    },
    {
      id: "preventive-vaccine-hesitancy-aefi-q4",
      stem: "If the basic reproduction number (R0) of measles in a community is 15, the approximate herd immunity threshold is:",
      options: ["67%", "80%", "85%", "93%"],
      answer: 3,
      explanation:
        "The herd immunity threshold is 1 - 1/R0 = 1 - 1/15 = 0.933, so about 93% of the population must be immune. 67% would correspond to an R0 of 3 (ancestral SARS-CoV-2), and 80-85% to R0 of 5-7 (polio, diphtheria). Because one dose is not fully effective, coverage needs two doses of MR to reach this level.",
      difficulty: "moderate",
    },
    {
      id: "preventive-vaccine-hesitancy-aefi-q5",
      stem: "In the WHO SAGE 3Cs model of vaccine hesitancy, a mother who says 'nobody gets diphtheria now, so my child does not need the booster' illustrates:",
      options: ["Complacency", "Confidence", "Convenience", "Calculation"],
      answer: 0,
      explanation:
        "Complacency is low perceived risk of the disease, so vaccination feels unnecessary - typical when a disease has become rare. Confidence concerns trust in the vaccine's safety and the health system, convenience concerns access, cost and availability, and calculation (from the later 5C model) is extensive information-searching to weigh risks.",
      difficulty: "easy",
    },
  ],
  theory: [
    {
      id: "preventive-vaccine-hesitancy-aefi-t1",
      paper: "IV",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "Define adverse event following immunisation (AEFI). Classify AEFIs and describe the AEFI surveillance and response system in India. Add a note on vaccine hesitancy and how a family physician can address it.",
      openingLines: [
        "An AEFI is any untoward medical occurrence following immunisation which does not necessarily have a causal relationship with the usage of the vaccine (WHO/CIOMS 2012).",
        "Vaccine hesitancy is delay in acceptance or refusal of vaccines despite availability of services (SAGE 2014); both determine public confidence in the programme.",
      ],
      answer: [
        {
          heading: "Classification of AEFI",
          points: [
            "By cause: vaccine product-related, quality defect-related, immunisation error-related, immunisation stress-related response, coincidental.",
            "By seriousness (India): minor, severe, serious (death, hospitalisation, disability, life-threatening, cluster, community concern).",
            "By frequency (CIOMS): very common to very rare.",
          ],
        },
        {
          heading: "Surveillance structure",
          points: [
            "National, State and District AEFI committees; DIO as district nodal officer; SAFE-VAC and Co-WIN AEFI module; PvPI and CDSCO linkage.",
          ],
        },
        {
          heading: "Reporting and investigation",
          points: [
            "Minor AEFI in monthly HMIS; serious/severe to DIO within 24 h on CRF.",
            "PCIF within 7 days; FCIF after district committee review with records and autopsy.",
            "Retain vials in cold chain; samples to CDL Kasauli if quality defect suspected.",
          ],
        },
        {
          heading: "Causality assessment",
          points: [
            "WHO 2019 algorithm: A1-A4 consistent, B indeterminate, C coincidental, unclassifiable; needs valid diagnosis (Brighton case definition).",
          ],
        },
        {
          heading: "Response and communication",
          points: [
            "Manage the case (anaphylaxis: adrenaline 0.01 mg/kg IM), correct immunisation errors by training, communicate openly with family and media.",
          ],
        },
        {
          heading: "Vaccine hesitancy and the family physician",
          points: [
            "3Cs: confidence, complacency, convenience; 5Cs add calculation and collective responsibility.",
            "Presumptive recommendation, motivational interviewing, CASE approach, truth sandwich, due-list tracking and U-WIN reminders, engage community leaders.",
          ],
        },
      ],
      mustDraw: ["Flow chart of AEFI reporting from session site to National AEFI Committee with timelines", "Table of the five cause-specific AEFI categories with examples"],
      markSplit: [
        { part: "Definition and classification", marks: 3 },
        { part: "Surveillance, reporting, investigation, causality", marks: 4 },
        { part: "Vaccine hesitancy and its management", marks: 3 },
      ],
      keywords: ["AEFI", "CRF", "PCIF", "FCIF", "causality assessment", "ISRR", "3Cs", "DIO", "SAFE-VAC"],
    },
    {
      id: "preventive-vaccine-hesitancy-aefi-t2",
      paper: "IV",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on COVID-19 vaccines used in India and the challenges in implementing COVID-19 vaccination.",
      openingLines: [
        "India's COVID-19 vaccination drive began on 16 January 2021 and delivered over 220 crore doses through the Co-WIN digital platform.",
        "It used vector (Covishield), inactivated (Covaxin), protein subunit (Corbevax), DNA (ZyCoV-D), intranasal (iNCOVACC) and mRNA (GEMCOVAC) vaccines.",
      ],
      answer: [
        {
          heading: "Vaccines and schedules",
          points: [
            "Covishield 2 doses 12-16 weeks apart; Covaxin 4-6 weeks; Corbevax 28 days; ZyCoV-D 3 doses needle-free; precaution dose 6 months after second dose.",
          ],
        },
        {
          heading: "Contraindications and adverse effects",
          points: [
            "Anaphylaxis to prior dose or component; defer 3 months after COVID-19; TTS (vector), myocarditis (mRNA), GBS; ICMR 2023 found no excess sudden deaths.",
          ],
        },
        {
          heading: "Implementation challenges",
          points: [
            "Scale and cold chain, digital divide in Co-WIN registration, supply and pricing, hesitancy and misinformation, second-dose drop-out, wastage, equity for elderly, disabled and migrants.",
          ],
        },
        {
          heading: "Solutions",
          points: ["Free central procurement, walk-in registration, Har Ghar Dastak, near-to-home centres, transparent AEFI communication."],
        },
      ],
      mustDraw: ["Table of vaccine, platform and schedule"],
      markSplit: [
        { part: "Vaccines and schedules", marks: 2 },
        { part: "Safety", marks: 1 },
        { part: "Challenges and solutions", marks: 2 },
      ],
      keywords: ["Covishield", "Covaxin", "Corbevax", "ZyCoV-D", "Co-WIN", "precaution dose", "Har Ghar Dastak"],
    },
  ],
  references: [
    "WHO SAGE Working Group on Vaccine Hesitancy - Report, 2014",
    "WHO Global Manual on Surveillance of Adverse Events Following Immunization, revised 2016",
    "WHO Causality Assessment of an Adverse Event Following Immunization: User Manual, 2nd edition 2018 (revised 2019)",
    "WHO Immunization Stress-Related Response: a manual for programme managers and health professionals, 2019",
    "MoHFW, Government of India - Adverse Events Following Immunization: Surveillance and Response Operational Guidelines, 2015",
    "MoHFW COVID-19 Vaccines Operational Guidelines 2021 and subsequent advisories 2021-2022",
    "WHO SAGE Roadmap for prioritizing uses of COVID-19 vaccines, updated 2023-2024",
    "Park's Textbook of Preventive and Social Medicine, 28th edition, 2025",
  ],
});

export default topics;
