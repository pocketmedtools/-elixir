import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "preventive-surveillance-idsp",
  title: "Public Health Surveillance and IDSP",
  oneLiner:
    "**Public health surveillance** is the **ongoing, systematic collection, analysis, interpretation and timely dissemination of health data for action** - 'information for action' - and in India it is run for epidemic-prone diseases by the **Integrated Disease Surveillance Programme (IDSP, 2004)** through weekly **S (syndromic), P (presumptive) and L (laboratory)** reports, now entered in near real time on the digital **Integrated Health Information Platform (IHIP)**.",
  frequency: "less-common",
  keywords: [
    "surveillance",
    "IDSP",
    "IHIP",
    "Integrated Disease Surveillance Programme",
    "Integrated Health Information Platform",
    "active surveillance",
    "passive surveillance",
    "sentinel surveillance",
    "syndromic surveillance",
    "event-based surveillance",
    "S P L forms",
    "Rapid Response Team",
    "RRT",
    "NCDC",
    "IHR 2005",
    "notifiable diseases",
    "AFP surveillance",
    "HIV sentinel surveillance",
    "wastewater surveillance",
    "zero reporting",
  ],
  sections: [
    {
      heading: "Definition and concept",
      points: [
        "**Surveillance** (WHO) is the **continuous, systematic collection, compilation, analysis and interpretation of health-related data**, with **timely dissemination to those who need to know**, so that action can be taken. [WHO 2023]",
        "Park's definition: surveillance is **'the continuous scrutiny of the factors that determine the occurrence and distribution of disease and other conditions of ill health'**. [Park 28e]",
        "**Alexander Langmuir (CDC, 1963)** shifted surveillance from watching individual contacts to watching **diseases in populations**; the phrase **'information for action'** sums up the modern concept. [Park 28e]",
        "**Monitoring** is the routine measurement of a programme's **inputs, process and outputs** against a plan (for example vaccine stock, coverage), whereas **surveillance** watches **disease occurrence and its determinants** in the population. [Park 28e]",
        "Surveillance differs from **research** because it is **continuous, routine and tied to action**, not a one-time study answering a hypothesis. [Park 28e]",
        "**Without action, collection of data is not surveillance** - the loop closes only when analysis leads to a control measure and feedback reaches the reporting unit. [WHO 2023]",
        "In India the **nodal agency** for communicable disease surveillance is the **National Centre for Disease Control (NCDC), Delhi**, under DGHS, MoHFW; it also hosts the **National IHR Focal Point**. [NCDC 2024]",
      ],
    },
    {
      heading: "Objectives and uses of surveillance",
      points: [
        "**Early warning**: detect outbreaks and unusual events early enough to contain them (the main purpose of IDSP). [IDSP Operational Guidelines]",
        "**Estimate the magnitude** of a health problem and describe its **distribution by time, place and person**. [Park 28e]",
        "Detect **changes in trends**, natural history, agent (new serotype, drug resistance) and **vector density or behaviour**. [Park 28e]",
        "**Evaluate control measures** and programmes - for example falling AFP-confirmed polio after pulse immunisation, or measles case-based data after MR campaigns. [WHO 2023]",
        "**Generate hypotheses** for research and guide **planning and resource allocation** (beds, drugs, vaccines). [Park 28e]",
        "Document **elimination and eradication** (polio-free certification 27 March 2014 relied on AFP and environmental surveillance; yaws and maternal-neonatal tetanus elimination in 2016 and 2015). [WHO SEARO 2014]",
        "Meet **international obligations** under the **International Health Regulations (2005)** for events that may be a public health emergency of international concern. [IHR 2005]",
      ],
    },
    {
      heading: "Elements and steps - the surveillance cycle",
      points: [
        "**Case definition** first: a standard **suspect, probable and confirmed** definition makes reports comparable across places and time. [WHO 2023]",
        "**Confirmation of diagnosis** - clinical, epidemiological and **laboratory** confirmation of a sample of cases (IDSP L form). [Park 28e]",
        "**Data collection** - routine reporting by health workers and facilities, plus laboratories, **death registration**, sentinel sites, special surveys and community informants. [Park 28e]",
        "**Data compilation and analysis** - tabulate by time, place and person; compare with the **expected (baseline) level**; plot **epidemic curves** and maps; generate **alerts when a threshold is crossed**. [IDSP Operational Guidelines]",
        "**Interpretation** - decide whether a rise is real (not an artefact of better reporting, new staff, new test or a change in case definition). [Park 28e]",
        "**Dissemination and feedback** - weekly reports and bulletins back to the reporting units and up to decision-makers; **feedback sustains reporting**. [WHO 2023]",
        "**Action** - investigation, control measures, policy change; then **evaluation** of the system itself. [Park 28e]",
        "Mnemonic **'Collect - Collate - Analyse - Interpret - Disseminate - Act'** (CCAIDA) covers the elements in answer order. [Park 28e]",
      ],
    },
    {
      heading: "Types of surveillance - the classification examiners ask",
      points: [
        "**Passive surveillance**: health facilities report the cases that **come to them** - cheap and continuous but **under-reports** mild, remote and poor patients; most notifiable-disease reporting and IDSP P/L forms are passive. [Park 28e]",
        "**Active surveillance**: health staff **go out and search** for cases at regular intervals - **house-to-house fever search for malaria by MPW**, AFP searches in hospitals, active case finding for TB and leprosy; more complete and timely but costly. [Park 28e]",
        "**Sentinel surveillance**: a few **selected sites or groups** report intensively and often with laboratory confirmation - HIV sentinel surveillance (HSS) at ANC and high-risk-group sites, JE/AES sentinel hospitals, influenza ILI/SARI sites. [NACO HSS 2023]",
        "**Sentinel surveillance** also refers (Park) to identifying **missing cases** and supplementing notified cases to estimate the true total. [Park 28e]",
        "**Syndromic surveillance**: reporting of **syndromes before a diagnosis** (fever, acute flaccid paralysis, acute diarrhoea, jaundice) so outbreaks are picked up early - the basis of the IDSP **S form**. [IDSP Operational Guidelines]",
        "**Indicator-based** surveillance uses structured routine reports; **event-based surveillance** captures unstructured signals - **media reports, rumours, community alerts** - verified by the **IDSP media scanning and verification cell**. [WHO EWARN 2022]",
        "**Laboratory-based**, **case-based** (each case investigated, as for AFP and measles-rubella), **zero reporting** (sites report 'nil' to prove they looked) and **second-generation surveillance** (HIV - combining biological and behavioural data). [WHO 2023]",
        "**Environmental surveillance**: **sewage/wastewater** testing for poliovirus (India since 2001, Mumbai) and SARS-CoV-2; **entomological surveillance** of vector density (Breteau, house and container indices) for dengue. [NPSP 2023]",
        "**Integrated surveillance** puts multiple diseases on one platform with shared staff, forms and laboratories - which is exactly what 'integrated' means in IDSP. [IDSP Operational Guidelines]",
      ],
    },
    {
      heading: "Sources of surveillance data",
      points: [
        "**Mortality data** - Civil Registration System (CRS under the RBD Act 1969, amended 2023), the **Sample Registration System (SRS)** and **Medical Certification of Cause of Death (MCCD)**. [ORGI 2023]",
        "**Morbidity data** - notifications, hospital and OPD records via **HMIS**, disease registers, and programme portals (**Ni-kshay** for TB, **NCD portal** for NP-NCD). [MoHFW 2024]",
        "**Laboratory data** - IDSP district public health laboratories, state referral labs and the ICMR **Virus Research and Diagnostic Laboratories (VRDL)** network. [ICMR 2024]",
        "**Special surveys** - NFHS-5 (2019-21), NNMS, LASI, CNNS - give periodic prevalence rather than continuous surveillance. [IIPS 2021]",
        "**Registries** - population-based and hospital-based cancer registries under ICMR-NCDIR, birth defect registries. [ICMR-NCDIR 2020]",
        "**Absenteeism records**, drug-sales spikes (antidiarrhoeals, antipyretics), **media and community rumour**, and veterinary data for zoonoses under **One Health**. [WHO 2023]",
        "**Demographic data** (census, SRS) provide the **denominator** without which rates cannot be calculated. [Park 28e]",
      ],
    },
    {
      heading: "Global surveillance and the International Health Regulations",
      points: [
        "**IHR (2005)** came into force on **15 June 2007** and bind all WHO member states to **detect, assess, report and respond** to events that may be a **Public Health Emergency of International Concern (PHEIC)**. [IHR 2005]",
        "Each country must assess an event with the **Annex 2 decision instrument** within **48 hours** and notify WHO within **24 hours** of assessment through its **National IHR Focal Point** (NCDC in India). [IHR 2005]",
        "Four diseases are **always notifiable** under IHR: **smallpox, poliomyelitis due to wild-type virus, human influenza caused by a new subtype, and SARS**. [IHR 2005]",
        "Annex 2 also lists diseases that **always trigger assessment** - cholera, pneumonic plague, yellow fever, viral haemorrhagic fevers (Ebola, Lassa, Marburg), West Nile fever and others of special concern. [IHR 2005]",
        "The **2024 amendments** (WHA77, June 2024) created a new alert tier, the **'pandemic emergency'**, plus a National IHR Authority and equity provisions; they **entered into force on 19 September 2025**. [WHO IHR amendments 2024]",
        "**PHEICs declared so far**: H1N1 (2009), polio (2014), Ebola (2014, 2019), Zika (2016), COVID-19 (2020), **mpox (2022 and again August 2024)**. [WHO 2024]",
        "Global networks: **GOARN** (outbreak response), **GISRS** (influenza, with NIV Pune as a national influenza centre), **GLASS** (antimicrobial resistance) and the WHO **Hub for Pandemic and Epidemic Intelligence** (Berlin, 2021). [WHO 2023]",
        "The **WHO Pandemic Agreement** was adopted by WHA78 on **20 May 2025**; its pathogen access and benefit-sharing annex was still under negotiation. [WHA78 2025]",
      ],
    },
    {
      heading: "IDSP - history, objectives and structure",
      points: [
        "**IDSP** was launched in **November 2004** with **World Bank** support (till March 2012) and has since continued under the **National Health Mission** with domestic funds. [IDSP Operational Guidelines]",
        "Objective: to **strengthen a decentralised, laboratory-based, IT-enabled surveillance system** for epidemic-prone diseases so that **outbreaks are detected early and responded to by trained Rapid Response Teams**. [NCDC 2024]",
        "Structure: **Central Surveillance Unit (CSU)** at NCDC Delhi, **State Surveillance Unit (SSU)** in every state/UT capital, and **District Surveillance Unit (DSU)** in every district. [IDSP Operational Guidelines]",
        "The **DSU** is headed by the **District Surveillance Officer** with an epidemiologist, data manager and microbiologist; the SSU has a state surveillance officer and similar team. [IDSP Operational Guidelines]",
        "**Reporting units** include sub-centres and Ayushman Arogya Mandir-SHCs, PHCs, CHCs, district hospitals, medical colleges, **private hospitals and laboratories** - private-sector inclusion is a stated aim. [NCDC 2024]",
        "**Laboratory network**: district public health laboratories for common outbreak pathogens, and **state referral laboratories** (often medical colleges) for confirmation; now expanding as **Integrated Public Health Laboratories (IPHL)** under PM-ABHIM. [PM-ABHIM 2021]",
        "**Media scanning and verification cell** at CSU (since 2008) tracks media reports of outbreaks and asks districts to verify and respond. [NCDC 2024]",
        "IDSP covers **epidemic-prone communicable diseases** (cholera, acute diarrhoeal disease, typhoid, hepatitis A/E, measles, dengue, chikungunya, malaria, JE/AES, leptospirosis, diphtheria, food poisoning and others) and selected non-communicable risk-factor surveys. [NCDC 2024]",
      ],
    },
    {
      heading: "IDSP reporting - S, P and L forms and the weekly cycle",
      points: [
        "**S form (syndromic)** is filled by **ANM/MPW and ASHA-level workers** at sub-centre and community level for syndromes such as **fever, cough over 2 weeks, loose stools, jaundice, acute flaccid paralysis, unusual deaths**. [IDSP Operational Guidelines]",
        "**P form (presumptive)** is filled by **medical officers and clinicians** at PHC, CHC and hospitals for clinically diagnosed (probable) cases of listed diseases. [IDSP Operational Guidelines]",
        "**L form (laboratory)** is filled by **laboratories** for laboratory-confirmed cases, so trends can be checked against confirmed diagnoses. [IDSP Operational Guidelines]",
        "Reporting is **weekly** (the IDSP week runs **Monday to Sunday**), with **zero reporting** expected when there are no cases, so silence can be told apart from absence of disease. [IDSP Operational Guidelines]",
        "An **unusual event or clustering** must be reported **immediately** (within 24 hours) - it does not wait for the weekly form. [IDSP Operational Guidelines]",
        "Data flow: reporting unit to **DSU**, DSU analyses and acts, then to **SSU** and **CSU**; the CSU publishes a **weekly outbreak report** summarising outbreaks across the country. [NCDC 2024]",
        "Key performance indicators are **completeness** and **timeliness** of reporting units, and the proportion of outbreaks investigated with laboratory confirmation. [IDSP Operational Guidelines]",
      ],
    },
    {
      heading: "IHIP - the digital platform",
      points: [
        "The **Integrated Health Information Platform (IHIP)** was launched in **November 2018** in **7 pilot states** and rolled out for IDSP **nationwide from April 2021**. [MoHFW 2021]",
        "IHIP provides **near real-time, case-based, geo-tagged** data entry through web and mobile apps, replacing paper forms and spreadsheets; the S, P and L structure is retained. [NCDC 2024]",
        "It generates **automated alerts** when a threshold or cluster is detected, displays maps and trends on a **GIS dashboard**, and lets districts track outbreak investigation online. [NCDC 2024]",
        "IHIP links with other programmes (vector-borne disease, the COVID-19 portal during the pandemic) and is aligned to the **Ayushman Bharat Digital Mission** standards. [MoHFW 2024]",
        "Benefits: **faster detection**, less transcription error, inclusion of **private facilities and laboratories**, and reports available to every level at once rather than step by step. [NCDC 2024]",
        "Limitations: dependence on connectivity and devices, data overload for ANMs, uneven private reporting, and data quality that still needs supervision. [NCDC 2024]",
      ],
    },
    {
      heading: "Rapid Response Teams and the response link",
      points: [
        "Each **district and state** has a **Rapid Response Team (RRT)**: an **epidemiologist** (nodal), a **clinician** (physician/paediatrician) and a **microbiologist**, with others (entomologist, veterinarian, food inspector) as the event demands. [IDSP Operational Guidelines]",
        "The RRT **verifies the alert, confirms diagnosis, defines cases, searches for more, collects samples** and starts control measures - the steps detailed in the **Outbreak Investigation** topic. [IDSP Operational Guidelines]",
        "Typical early warning signals: **clustering of cases or deaths in time and place**, an unusual rise over the previous weeks, a single case of a disease that should not be there (measles in a highly vaccinated area, a suspected cholera death). [IDSP Operational Guidelines]",
        "The **thresholds** used in IDSP are often a simple **doubling of cases over the previous weeks' average** or a cluster, with disease-specific triggers. [IDSP Operational Guidelines]",
        "Under PM-ABHIM, **Health Emergency Operation Centres**, **5 regional NCDC branches** and **Metropolitan Health Surveillance Units** strengthen the response tier. [PM-ABHIM 2021]",
        "The **National Joint Outbreak Response Team (NJORT)** under the National One Health Mission handles zoonotic events jointly with animal health. [NCDC 2024]",
      ],
    },
    {
      heading: "Other disease-specific surveillance in India",
      points: [
        "**AFP surveillance**: all acute flaccid paralysis in children **under 15 years** is investigated with **2 stool samples 24 hours apart within 14 days of onset**; target **non-polio AFP rate at least 2 per 100,000 children under 15** and adequate stool collection at least 80%. [WHO-NPSP 2023]",
        "**Measles-rubella** case-based surveillance with laboratory confirmation supports the measles-rubella elimination goal (target revised to 2026). [MoHFW 2023]",
        "**HIV sentinel surveillance (HSS)** by NACO is conducted at ANC and high-risk group sites and underpins HIV estimates. [NACO 2023]",
        "**Malaria** (NCVBDC): **active** fortnightly house-to-house fever surveillance by MPW/ASHA plus **passive** reporting; the **Annual Blood Examination Rate (ABER)** should be **above 10%**. [NCVBDC 2023]",
        "**TB** has been a **notifiable disease since May 2012**; public and private notification is through **Ni-kshay**, and private notification earns incentives. [NTEP 2024]",
        "**Maternal Death Surveillance and Response (MDSR)** and **Child Death Review** turn deaths into review-and-action cycles; **AMR surveillance** runs through **NARS-Net (NCDC)** and the **ICMR AMRSN**. [MoHFW 2023]",
        "**Influenza (ILI/SARI)** surveillance through IDSP and ICMR-VRDL, and **NCD risk-factor surveillance** through the **National NCD Monitoring Survey (NNMS 2017-18)**. [ICMR 2020]",
      ],
    },
    {
      heading: "Evaluating a surveillance system",
      points: [
        "Evaluation follows the **CDC Updated Guidelines for Evaluating Public Health Surveillance Systems (2001)**. [CDC 2001]",
        "**Simplicity** of structure and forms, and **flexibility** to add a new disease (as IHIP did for COVID-19). [CDC 2001]",
        "**Data quality** (completeness and validity) and **acceptability** - willingness of staff and private providers to report. [CDC 2001]",
        "**Sensitivity** (proportion of true cases or outbreaks detected) and **positive predictive value** (proportion of reported cases that are true cases). [CDC 2001]",
        "**Representativeness** of the reported cases for the population, **timeliness** of each step, and **stability** (reliability and availability of the system). [CDC 2001]",
        "**Usefulness** - did the data actually lead to action - is the overall test of a surveillance system. [CDC 2001]",
        "Common Indian gaps: **under-reporting from the private sector**, delayed laboratory confirmation, staff vacancies in DSUs, and weak feedback to the periphery. [NCDC 2024]",
      ],
    },
    {
      heading: "The family physician's role",
      points: [
        "**Notify** listed diseases and unusual clusters to the DSU or on IHIP; **TB on Ni-kshay**; a clinic that never notifies is a hole in the net. [NCDC 2024]",
        "Use **standard case definitions** in OPD records so that P-form data are comparable. [IDSP Operational Guidelines]",
        "Recognise **early warning signals** in the clinic: several patients from one locality with watery diarrhoea, jaundice or fever with thrombocytopenia in one week. [IDSP Operational Guidelines]",
        "**Collect samples correctly** (stool in Cary-Blair, serum on ice) when an outbreak is suspected, and send them to the DPHL. [NCDC 2024]",
        "Give **feedback to the community** and use surveillance data for clinic-level planning (stock ORS before monsoon). [Park 28e]",
        "Report **AEFI**, **AFP** and **maternal deaths** through their programme channels, which are themselves surveillance systems. [MoHFW 2024]",
      ],
    },
    {
      heading: "Latest updates (2023-2026)",
      points: [
        "**IHR amendments (2024)** introduced the **pandemic emergency** tier and entered into force **19 September 2025**. [WHO 2025]",
        "**WHO Pandemic Agreement** adopted at **WHA78 (May 2025)**, with pathogen access and benefit-sharing to follow as an annex. [WHA78 2025]",
        "**Mpox** declared a PHEIC again in **August 2024** (clade Ib) and the emergency ended in **September 2025**. [WHO 2025]",
        "**IHIP** now hosts **case-based surveillance for over 30 diseases** and is being integrated with ABDM health records. [NCDC 2024]",
        "**PM-ABHIM** (2021-2026) is building **Integrated Public Health Laboratories** in districts, the **National Institute for One Health (Nagpur)** and new BSL-3 laboratories. [PM-ABHIM 2021]",
        "**Wastewater surveillance** for SARS-CoV-2, influenza and AMR was expanded by ICMR to multiple cities in **2024-2025**. [ICMR 2024]",
        "The **Registration of Births and Deaths (Amendment) Act 2023** made **digital registration** mandatory and links the database to national registers. [ORGI 2023]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "The PYQ asks **elements of surveillance, active versus passive, and IDSP/IHIP** - draw the surveillance cycle and an active-passive table. [DNB FM PYQ]",
        "Common mistake: saying IDSP is **only for notifiable diseases** - it is **syndromic plus presumptive plus laboratory** surveillance of epidemic-prone conditions. [Park 28e]",
        "Know who fills each form: **S - health worker, P - doctor, L - laboratory**. [IDSP Operational Guidelines]",
        "Remember the **dates**: IDSP **2004**, IHIP pilot **2018**, national IHIP **2021**, IHR in force **2007**, amendments in force **2025**. [NCDC 2024]",
        "Distinguish **monitoring** (programme performance) from **surveillance** (disease in population) - a favourite 'differentiate' question. [Park 28e]",
        "Quote **'information for action'** in the opening line of any surveillance answer. [Park 28e]",
      ],
    },
  ],
  tables: [
    {
      heading: "Active versus passive surveillance",
      columns: ["Feature", "Passive surveillance", "Active surveillance"],
      rows: [
        ["Who initiates", "Patient comes to the facility; facility reports", "Health staff go out and search for cases"],
        ["Example", "IDSP P and L forms, routine notification", "MPW fortnightly fever search (malaria), AFP hospital search, ACF for TB"],
        ["Completeness", "Under-reports mild, remote and poor cases", "More complete; finds hidden cases"],
        ["Cost and effort", "Low", "High in staff time and transport"],
        ["Timeliness", "Depends on care seeking", "Faster during outbreaks"],
        ["Best use", "Continuous background reporting", "Elimination phase, outbreaks, verification"],
      ],
    },
    {
      heading: "Classification of surveillance with Indian examples",
      columns: ["Type", "Key feature", "Indian example"],
      rows: [
        ["Passive", "Facilities report presenting cases", "Notifiable disease reporting, IDSP P form"],
        ["Active", "Staff seek cases", "Malaria house visits; leprosy case detection campaign"],
        ["Sentinel", "Selected sites report intensively", "NACO HIV sentinel surveillance; JE/AES sentinel sites"],
        ["Syndromic", "Syndromes reported before diagnosis", "IDSP S form; AFP surveillance"],
        ["Event-based", "Rumours, media, community alerts", "IDSP media scanning and verification cell"],
        ["Case-based", "Each case investigated with lab test", "Measles-rubella and AFP"],
        ["Environmental", "Sewage or vector sampling", "Polio sewage sampling; Breteau index for Aedes"],
        ["Second generation", "Biological plus behavioural data", "HIV - HSS with IBBS"],
      ],
    },
    {
      heading: "IDSP reporting formats",
      columns: ["Form", "Filled by", "Level", "Content"],
      rows: [
        ["S - syndromic", "ANM, MPW, health workers", "Sub-centre, AAM-SHC, community", "Fever, cough over 2 weeks, loose stools, jaundice, AFP, unusual deaths"],
        ["P - presumptive", "Medical officers, clinicians", "PHC, CHC, hospitals, private clinics", "Clinically diagnosed listed diseases"],
        ["L - laboratory", "Laboratory staff", "DPHL, state referral labs, private labs", "Laboratory-confirmed cases"],
        ["Immediate alert", "Any reporting unit", "All", "Cluster or unusual event within 24 hours"],
      ],
    },
    {
      heading: "CDC attributes for evaluating a surveillance system",
      columns: ["Attribute", "Question asked", "Indian example of a gap"],
      rows: [
        ["Simplicity", "Is it easy to operate?", "Multiple overlapping portals for one ANM"],
        ["Flexibility", "Can it add a new disease?", "IHIP added COVID-19 quickly"],
        ["Data quality", "Complete and valid?", "Missing age and address fields"],
        ["Acceptability", "Will people report?", "Low private-sector reporting"],
        ["Sensitivity", "Are true cases and outbreaks found?", "Outbreaks first known from media"],
        ["PPV", "Are reported cases true cases?", "Unconfirmed dengue counted as cases"],
        ["Timeliness", "How fast is each step?", "Late laboratory results"],
        ["Representativeness", "Does it reflect the population?", "Urban slums and private clinics missed"],
      ],
    },
    {
      heading: "Drugs used in surveillance-triggered outbreak response",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Doxycycline (cholera household contacts, adult)", "300 mg orally once", "Single dose", "Avoid in pregnancy and under 8 years; take with water upright"],
        ["Doxycycline (leptospirosis prophylaxis, flood exposure)", "200 mg orally once weekly", "During the exposure period", "Photosensitivity, oesophagitis; avoid in pregnancy"],
        ["Ciprofloxacin (meningococcal contact)", "500 mg orally once (adult)", "Single dose", "Tendinopathy; generally avoided in pregnancy"],
        ["Rifampicin (meningococcal contact)", "600 mg orally 12-hourly (child 10 mg/kg)", "2 days", "Orange body fluids, enzyme induction, reduces OCP efficacy"],
        ["Azithromycin (diphtheria/pertussis contacts)", "500 mg day 1 then 250 mg (adult); child 10 mg/kg", "5 days", "GI upset, QT prolongation"],
        ["ORS (low osmolarity) plus zinc (child)", "ORS ad lib after each stool; zinc 20 mg (10 mg under 6 months)", "Zinc 14 days", "None significant; vomiting - give slowly"],
      ],
    },
  ],
  redFlags: [
    "Cluster of acute watery diarrhoea with a death or severe dehydration in an adult - suspected cholera: notify within 24 hours and alert the RRT",
    "Single case of acute flaccid paralysis in a child under 15 - stool samples within 14 days and immediate report",
    "Suspected measles, diphtheria or neonatal tetanus case in an area with 'high' coverage - case investigation",
    "Several fever with thrombocytopenia or jaundice cases from one locality in a week - possible dengue or hepatitis outbreak",
    "Unexplained deaths, encephalitis clusters (AES) or animal die-offs near human cases - possible zoonosis, alert under One Health",
    "Any suspected viral haemorrhagic fever, plague, novel influenza or Nipah - immediate isolation and notification to state and NCDC",
    "Food poisoning affecting many people after a common meal (school midday meal, wedding) - same-day investigation",
  ],
  pearls: [
    "Surveillance is **'information for action'** - no action, no surveillance.",
    "**S-P-L**: Syndromic by health worker, Presumptive by doctor, Laboratory by lab.",
    "IDSP **2004**, IHIP pilot **2018**, national **2021**; IDSP week **Monday to Sunday**.",
    "Passive is cheap but **under-reports**; active is complete but **costly**.",
    "**Zero reporting** proves that the site looked and found nothing.",
    "Four always-notifiable IHR diseases: **smallpox, wild polio, new influenza subtype, SARS**.",
    "Non-polio AFP rate target **at least 2 per 100,000 under-15s**; 2 stools 24 hours apart within 14 days.",
    "CDC attributes - **'SAFE TRiPS'**: Simplicity, Acceptability, Flexibility, data quality (E for evidence), Timeliness, Representativeness, PPV, Sensitivity (and Stability).",
    "Monitoring watches the **programme**; surveillance watches the **disease**.",
  ],
  mcqs: [
    {
      id: "preventive-surveillance-idsp-q1",
      stem: "Under the Integrated Disease Surveillance Programme, the 'P' form is filled by which of the following?",
      options: [
        "Multipurpose health worker at the sub-centre",
        "Medical officer or clinician for clinically diagnosed cases",
        "District public health laboratory technician",
        "ASHA during home visits",
      ],
      answer: 1,
      explanation:
        "The P (presumptive) form records clinically diagnosed (probable) cases and is filled by medical officers and clinicians at PHC, CHC and hospitals. The S (syndromic) form is filled by health workers such as the MPW or ANM, and the L form by the laboratory for confirmed cases, so the health worker and lab technician choices describe the other two forms.",
      difficulty: "easy",
    },
    {
      id: "preventive-surveillance-idsp-q2",
      stem: "A multipurpose worker visits every house in his area once a fortnight asking about fever and takes blood smears from febrile persons. This is an example of:",
      options: [
        "Passive surveillance",
        "Sentinel surveillance",
        "Event-based surveillance",
        "Active surveillance",
      ],
      answer: 3,
      explanation:
        "Health staff going out to search for cases at regular intervals is active surveillance, the classic example being malaria fever surveillance by the MPW. Passive surveillance waits for patients to present at facilities; sentinel surveillance uses selected sites reporting intensively; event-based surveillance captures unstructured signals such as rumours and media reports.",
      difficulty: "easy",
    },
    {
      id: "preventive-surveillance-idsp-q3",
      stem: "Which of the following is NOT among the diseases that are always notifiable to WHO under the International Health Regulations (2005)?",
      options: [
        "Smallpox",
        "Poliomyelitis due to wild-type poliovirus",
        "Cholera",
        "Human influenza caused by a new subtype",
      ],
      answer: 2,
      explanation:
        "The four always-notifiable diseases under IHR 2005 are smallpox, wild-type polio, human influenza caused by a new subtype, and SARS. Cholera is listed in Annex 2 among diseases that must always be assessed with the decision instrument, and is notified only if the event meets the criteria, so it is the exception here.",
      difficulty: "moderate",
    },
    {
      id: "preventive-surveillance-idsp-q4",
      stem: "The Integrated Health Information Platform (IHIP) used for IDSP reporting is best described as:",
      options: [
        "A near real-time, case-based, geo-tagged digital surveillance platform rolled out nationally in 2021",
        "A quarterly paper-based reporting system for notifiable diseases",
        "A portal for TB notification by private practitioners",
        "The national cancer registry programme database",
      ],
      answer: 0,
      explanation:
        "IHIP was piloted in 7 states in 2018 and rolled out nationwide for IDSP in April 2021; it replaces paper and spreadsheets with near real-time, case-based, geo-tagged reporting and automated alerts. TB notification is through Ni-kshay, cancer data through ICMR-NCDIR registries, and IDSP reporting is weekly, never quarterly.",
      difficulty: "moderate",
    },
    {
      id: "preventive-surveillance-idsp-q5",
      stem: "In evaluating a surveillance system, the proportion of reported cases that actually have the disease under surveillance measures which attribute?",
      options: [
        "Sensitivity",
        "Representativeness",
        "Positive predictive value",
        "Acceptability",
      ],
      answer: 2,
      explanation:
        "Positive predictive value is the proportion of reported cases that are true cases, as defined in the CDC 2001 evaluation guidelines. Sensitivity is the proportion of all true cases or outbreaks that the system detects; representativeness asks whether reported cases mirror the population; acceptability is the willingness of people and institutions to take part.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "preventive-surveillance-idsp-t1",
      paper: "IV",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question:
        "Define surveillance. Describe the elements of a surveillance system, differentiate active from passive surveillance, and describe the Integrated Disease Surveillance Programme (IDSP) and IHIP.",
      openingLines: [
        "Surveillance is the continuous, systematic collection, analysis and interpretation of health data with timely dissemination to those who need to know, so that action follows - 'information for action'.",
        "In India, epidemic-prone diseases are watched by IDSP (2004) through weekly S, P and L reports, now entered on the digital IHIP platform (national since 2021).",
      ],
      answer: [
        {
          heading: "Definition and objectives",
          points: [
            "WHO and Park definitions; Langmuir 1963; differs from monitoring and research.",
            "Objectives: early warning, magnitude and trends, evaluation of control, planning, elimination documentation, IHR obligations.",
          ],
        },
        {
          heading: "Elements of surveillance (draw the cycle)",
          points: [
            "Case definition and confirmation of diagnosis.",
            "Data collection, compilation and analysis by time, place and person against baseline.",
            "Interpretation, dissemination and feedback.",
            "Action and evaluation of the system.",
          ],
        },
        {
          heading: "Types of surveillance",
          points: [
            "Passive, active, sentinel, syndromic, event-based, case-based, laboratory, environmental, second-generation, integrated.",
            "Active versus passive table with Indian examples.",
          ],
        },
        {
          heading: "IDSP",
          points: [
            "Launched November 2004 with World Bank support; under NHM since 2012.",
            "CSU (NCDC) - SSU - DSU; RRT of epidemiologist, clinician, microbiologist.",
            "S form by health worker, P form by doctor, L form by laboratory; weekly Monday-Sunday; zero reporting; immediate alert for clusters.",
            "Laboratory network: DPHL, state referral labs; media scanning and verification cell.",
          ],
        },
        {
          heading: "IHIP",
          points: [
            "Pilot November 2018 in 7 states; national from April 2021.",
            "Near real-time, case-based, geo-tagged, automated alerts, GIS dashboards; private facilities included.",
          ],
        },
        {
          heading: "Evaluation, gaps and role of the family physician",
          points: [
            "CDC 2001 attributes: simplicity, flexibility, data quality, acceptability, sensitivity, PPV, representativeness, timeliness, stability.",
            "Gaps: private under-reporting, lab delays, vacancies, weak feedback.",
            "Family physician: notify, use case definitions, spot clusters, collect samples.",
          ],
        },
      ],
      mustDraw: [
        "Surveillance cycle: collect - collate - analyse - interpret - disseminate - act",
        "IDSP organogram CSU - SSU - DSU - reporting units with S, P, L forms",
        "Active versus passive table",
      ],
      markSplit: [
        { part: "Definition and objectives", marks: 1.5 },
        { part: "Elements of surveillance with diagram", marks: 2.5 },
        { part: "Active versus passive and other types", marks: 2 },
        { part: "IDSP structure and forms", marks: 2.5 },
        { part: "IHIP and evaluation", marks: 1.5 },
      ],
      keywords: ["surveillance", "IDSP", "IHIP", "S P L forms", "active", "passive", "RRT"],
    },
    {
      id: "preventive-surveillance-idsp-t2",
      paper: "IV",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Differentiate between active and passive surveillance, with examples from Indian national programmes.",
      openingLines: [
        "Passive surveillance relies on health facilities reporting the cases that present to them; active surveillance sends health staff to search for cases at regular intervals.",
        "Both feed India's IDSP and disease programmes - passive for continuous background reporting, active for elimination and outbreaks.",
      ],
      answer: [
        {
          heading: "Definitions",
          points: [
            "Passive: patient-initiated contact, facility reports.",
            "Active: staff-initiated search for cases in the community or institutions.",
          ],
        },
        {
          heading: "Points of difference (table)",
          points: [
            "Initiator, completeness, cost, timeliness, staff need, best use.",
          ],
        },
        {
          heading: "Indian examples",
          points: [
            "Passive: notifiable disease reporting, IDSP P and L forms, malaria cases at PHC.",
            "Active: MPW fortnightly fever surveillance, AFP hospital searches, active case finding for TB and leprosy.",
          ],
        },
        {
          heading: "Conclusion",
          points: [
            "Programmes combine both; sentinel and syndromic surveillance fill the gaps.",
          ],
        },
      ],
      mustDraw: ["Two-column comparison table of active and passive surveillance"],
      markSplit: [
        { part: "Definitions", marks: 1 },
        { part: "Table of differences", marks: 2.5 },
        { part: "Indian examples", marks: 1.5 },
      ],
      keywords: ["active surveillance", "passive surveillance", "malaria", "AFP", "IDSP"],
    },
  ],
  references: [
    "Park's Textbook of Preventive and Social Medicine, 28th edition, 2025",
    "NCDC, MoHFW. Integrated Disease Surveillance Programme - Operational Guidelines and IHIP user resources, 2024",
    "World Health Organization. International Health Regulations (2005), 3rd edition, and 2024 amendments (in force 19 September 2025)",
    "CDC. Updated Guidelines for Evaluating Public Health Surveillance Systems. MMWR 2001;50(RR-13)",
    "MoHFW. PM Ayushman Bharat Health Infrastructure Mission (PM-ABHIM) guidelines, 2021",
    "WHO-NPSP / MoHFW. Field guide for AFP and measles-rubella surveillance, 2023",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - chapter on global health and outbreak response",
  ],
});
export default topics;
