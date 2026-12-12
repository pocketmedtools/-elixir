import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-surveillance-idsp": {
    checked: "2026-10",
    updated: [
      "IHR amendments (WHA77, 2024): new 'pandemic emergency' tier, in force 19 September 2025",
      "WHO Pandemic Agreement adopted at WHA78, May 2025",
      "IHIP national rollout for IDSP (April 2021) and case-based reporting for over 30 diseases (NCDC 2024)",
      "Mpox PHEIC re-declared August 2024 and ended September 2025",
      "Registration of Births and Deaths (Amendment) Act 2023: mandatory digital registration",
    ],
    master: {
      heading: "Master revision table - Surveillance and IDSP",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Continuous, systematic **collection, analysis, interpretation and dissemination** of health data **for action** (WHO); Park: continuous scrutiny of factors determining disease; Langmuir 1963."],
        ["Objectives", "**Early warning** of outbreaks, magnitude and trends, evaluate control, plan resources, document elimination, meet **IHR 2005**."],
        ["Elements", "Case definition and confirmation - collection - compilation and analysis - interpretation - **dissemination and feedback** - **action** - evaluation."],
        ["Types", "**Passive, active, sentinel, syndromic, event-based**, case-based, laboratory, environmental (sewage), second-generation (HIV), integrated."],
        ["Active vs passive", "Passive: facility reports presenting cases, cheap, under-reports. Active: staff search (MPW fever search), complete, costly."],
        ["IDSP", "Launched **Nov 2004** (World Bank), under **NHM** since 2012; **CSU (NCDC) - SSU - DSU**; RRT of epidemiologist, clinician, microbiologist."],
        ["IDSP forms", "**S** health worker (syndromes), **P** doctor (probable), **L** laboratory (confirmed); weekly **Monday-Sunday**; **zero reporting**; clusters within 24 hours."],
        ["IHIP", "Pilot **Nov 2018 in 7 states**, national **April 2021**; near real-time, case-based, **geo-tagged**, automated alerts, GIS dashboard."],
        ["IHR 2005", "In force **2007**; assess within 48 h, notify within 24 h; always notifiable: **smallpox, wild polio, new influenza subtype, SARS**; 2024 amendments add **pandemic emergency**."],
        ["Other Indian surveillance", "**AFP** (under 15, 2 stools 24 h apart within 14 days, NPAFP at least 2/100,000), MR case-based, **HSS**, malaria ABER over 10%, TB notifiable 2012 on **Ni-kshay**, MDSR, AMR."],
        ["Evaluation (CDC 2001)", "Simplicity, flexibility, data quality, acceptability, **sensitivity, PPV**, representativeness, timeliness, stability, usefulness."],
        ["Family physician", "**Notify** on IHIP/Ni-kshay, use case definitions, spot clusters, collect samples correctly, give feedback."],
        ["Latest", "IHR amendments in force Sept 2025; Pandemic Agreement May 2025; PM-ABHIM IPHLs and One Health institute; wastewater surveillance expansion."],
      ],
    },
    flows: [
      {
        kind: "cycle",
        heading: "The surveillance cycle",
        caption: "Information for action - the loop closes only with action and feedback",
        steps: [
          { label: "Case definition and data collection", detail: "S, P, L forms; zero reporting; labs, deaths, media" },
          { label: "Compile and analyse", detail: "Time, place, person; compare with baseline", tone: "decision" },
          { label: "Interpret", detail: "Real rise or reporting artefact?" },
          { label: "Disseminate and feed back", detail: "Weekly reports up and down the chain" },
          { label: "Action", detail: "RRT investigation, control measures, policy", tone: "good" },
          { label: "Evaluate the system", detail: "CDC attributes: sensitivity, PPV, timeliness" },
        ],
      },
      {
        kind: "flow",
        heading: "IDSP data and response flow",
        steps: [
          { label: "Reporting unit fills S, P or L on IHIP", detail: "Sub-centre, PHC, CHC, hospital, private lab; weekly Mon-Sun" },
          { label: "Cluster or unusual event?", detail: "Report immediately, within 24 hours", tone: "decision" },
          { label: "District Surveillance Unit analyses", detail: "IHIP auto-alert when threshold crossed" },
          { label: "District RRT investigates", detail: "Epidemiologist, clinician, microbiologist; samples to DPHL", tone: "warn" },
          { label: "Control measures and report to SSU and CSU", detail: "CSU publishes weekly outbreak report" },
          { label: "Feedback to reporting units", detail: "Sustains reporting", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Active against passive surveillance",
        columns: ["Feature", "Passive", "Active"],
        rows: [
          ["Who initiates", "Patient presents", "Health staff search"],
          ["Completeness", "Under-reports", "More complete"],
          ["Cost", "Low", "High"],
          ["Example", "IDSP P and L forms", "MPW fever search, AFP hospital search"],
          ["Best for", "Background trends", "Elimination and outbreaks"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Surveillance** is continuous, systematic collection, analysis and interpretation of health data, shared for action.",
            "The short form is **'information for action'**; data without action is not surveillance.",
            "**Monitoring** tracks a programme's performance; surveillance tracks disease in the population.",
            "**NCDC Delhi** is the nodal agency and the National IHR Focal Point.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Passive**: facilities report patients who come; cheap but under-reports.",
            "**Active**: staff search for cases, like malaria fever search; complete but costly.",
            "**Sentinel**: selected sites report intensively, like NACO HIV sentinel surveillance.",
            "**Syndromic**: syndromes reported before diagnosis; basis of the IDSP S form.",
            "**Event-based**: media and rumours verified by the IDSP media cell.",
            "**Environmental**: sewage testing for poliovirus and SARS-CoV-2; vector indices.",
          ],
        },
        {
          title: "Elements of surveillance",
          points: [
            "Start with a standard **case definition**: suspect, probable, confirmed.",
            "Collect, compile and **analyse against the baseline** by time, place and person.",
            "**Interpret** carefully: a rise may be better reporting, not more disease.",
            "**Feedback** to reporting units keeps them reporting.",
            "End with **action** and periodic evaluation of the system.",
          ],
        },
        {
          title: "IDSP structure and forms",
          points: [
            "Launched **November 2004** with World Bank support; under NHM since 2012.",
            "**CSU** at NCDC, **SSU** in each state, **DSU** in each district.",
            "**S form** by health worker, **P form** by doctor, **L form** by laboratory.",
            "Weekly reporting, **Monday to Sunday**, with zero reporting when there are no cases.",
            "Clusters and unusual events are reported **within 24 hours**.",
            "**RRT**: epidemiologist, clinician and microbiologist at district and state.",
          ],
        },
        {
          title: "IHIP",
          points: [
            "Piloted **November 2018 in 7 states**; national for IDSP from **April 2021**.",
            "Near real-time, **case-based, geo-tagged** reporting with automated alerts.",
            "Includes private facilities and laboratories; aligned with ABDM.",
            "Weak points: connectivity, data burden on ANMs, private under-reporting.",
          ],
        },
        {
          title: "Global surveillance - IHR",
          points: [
            "**IHR 2005** in force since 2007; assess an event within 48 hours.",
            "Always notifiable: **smallpox, wild polio, new influenza subtype, SARS**.",
            "2024 amendments add a **pandemic emergency** tier; in force September 2025.",
            "**GOARN** responds to outbreaks; **GISRS** watches influenza; **GLASS** watches AMR.",
          ],
        },
        {
          title: "Other Indian surveillance",
          points: [
            "**AFP**: under 15, two stools 24 hours apart within 14 days.",
            "Non-polio AFP rate target **at least 2 per 100,000** children under 15.",
            "Malaria **ABER above 10%**; TB notifiable since 2012 on **Ni-kshay**.",
            "**MDSR**, child death review and AMR networks are also surveillance systems.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Evaluate with **CDC 2001 attributes**: sensitivity, PPV, timeliness, representativeness and others.",
            "Family physician must **notify** clusters and listed diseases on IHIP.",
            "Collect outbreak samples correctly and send to the **district public health laboratory**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO Pandemic Agreement** adopted May 2025.",
            "Mpox emergency declared August 2024, ended September 2025.",
            "**PM-ABHIM** builds district Integrated Public Health Laboratories and a One Health institute.",
            "ICMR expanded **wastewater surveillance** in 2024-2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used after a surveillance alert",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Doxycycline (cholera contact)", "300 mg orally", "Single dose", "Avoid in pregnancy, under 8 years"],
            ["Doxycycline (leptospirosis prophylaxis)", "200 mg orally weekly", "During exposure", "Photosensitivity, oesophagitis"],
            ["Rifampicin (meningococcal contact)", "600 mg orally 12-hourly", "2 days", "Orange urine, cuts OCP effect"],
            ["Ciprofloxacin (meningococcal contact)", "500 mg orally", "Single dose", "Tendinopathy"],
            ["ORS plus zinc (child diarrhoea)", "ORS after each stool; zinc 20 mg", "Zinc 14 days", "Give slowly if vomiting"],
          ],
        },
        {
          heading: "IDSP forms",
          columns: ["Form", "Filled by", "What it reports"],
          rows: [
            ["S", "ANM, MPW", "Syndromes: fever, diarrhoea, jaundice, AFP"],
            ["P", "Medical officer", "Clinically diagnosed cases"],
            ["L", "Laboratory", "Confirmed cases"],
          ],
        },
        {
          heading: "Types of surveillance",
          columns: ["Type", "Feature", "Indian example"],
          rows: [
            ["Passive", "Facility reports presenting cases", "Notifiable disease reports"],
            ["Active", "Staff search", "MPW fever search"],
            ["Sentinel", "Selected sites", "HIV sentinel surveillance"],
            ["Syndromic", "Before diagnosis", "IDSP S form"],
            ["Environmental", "Sewage or vector sampling", "Polio sewage sampling"],
          ],
        },
      ],
      remember: [
        "Surveillance = **information for action**.",
        "**S-P-L**: worker, physician, laboratory.",
        "IDSP **2004**; IHIP **2018** pilot, **2021** national.",
        "IHR always notifiable: **smallpox, wild polio, new flu, SARS**.",
        "AFP: **2 stools, 24 hours apart, within 14 days**.",
        "**Zero reporting** proves the site looked.",
        "Passive under-reports; **active costs more**.",
      ],
    },
  },
  "preventive-np-ncd": {
    checked: "2026-10",
    updated: [
      "NP-NCD Operational Guidelines 2023-2030: NPCDCS renamed, CKD, COPD, NAFLD, STEMI and stroke added",
      "75/25 initiative (MoHFW, May 2023): 75 million on standard hypertension and diabetes care by 2025",
      "ICMR-INDIAB 2023 prevalence figures: diabetes 11.4%, prediabetes 15.3%, hypertension 35.5%",
      "ICMR-NIN Dietary Guidelines for Indians 2024",
      "WHO best buys (Appendix 3) updated, WHA76 2023",
      "National NCD screening campaign, 20 February - 31 March 2025",
      "GST reform 22 September 2025: 40% slab for aerated and sugar-added beverages",
    ],
    master: {
      heading: "Master revision table - NP-NCD and lifestyle disease control",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic diseases not transmitted person to person; **lifestyle** stresses modifiable behaviours; CVD, diabetes, cancer, chronic respiratory disease, stroke."],
        ["Burden", "Global **43 million deaths (2021)**, 18 million premature; India **63-65% of deaths**; INDIAB 2023: DM **11.4%**, HTN **35.5%**, obesity 28.6%; GATS-2 tobacco **28.6%**."],
        ["Risk factors", "**Tobacco, unhealthy diet, inactivity, harmful alcohol + air pollution** (5x5); metabolic: BP, glucose, lipids, obesity; thin-fat Indian baby."],
        ["Strategy framework", "**Rose**: population (shift curve, prevention paradox) vs high-risk; WHO **best buys**; Health in All Policies."],
        ["Legal level", "**COTPA 2003** s4 public smoking, s5 ads, s6 minors/100 yards, s7 85% warnings; **PECA 2019**; FSSAI **trans-fat 2%**; taxes; drink-driving **30 mg/100 mL**; NCAP; Ujjwala."],
        ["Community level", "IEC and health days; **Eat Right India**, **Fit India**, Yoga Day; AAM wellness sessions; school sugar boards; workplace and SHG action."],
        ["Individual level", "Salt **under 5 g**, 400 g fruit/veg, sugar under 10% energy; **150-300 min** activity; BMI **23/25**, waist **90/80**; **5 As/5 Rs**, quitline 1800-112-356; AUDIT."],
        ["NP-NCD structure", "NPCDCS **2010**, renamed **NP-NCD 2023**; ASHA CBAC - AAM-SHC screen - PHC confirm - CHC/DH NCD clinic - tertiary; NCD portal."],
        ["Screening", "Everyone **30+**; CBAC **above 4** priority; BP **140/90**; RBS **140 mg/dL**; BP and glucose yearly, cancers every 5 years."],
        ["OPD drugs", "IHCI: **amlodipine 5-10, telmisartan 40-80, chlorthalidone 12.5**; metformin to 1 g BD, glimepiride 1-4 mg; atorvastatin 10-20 mg; aspirin only secondary."],
        ["Monitoring", "Coverage 30+, on treatment, **BP and glucose control rates**, loss to follow-up; annual albumin, creatinine, lipids, fundus, foot."],
        ["Targets", "WHO **25 by 25** and 9 targets; **SDG 3.4 one-third by 2030**; India 10 targets, 21 indicators."],
        ["Latest", "NP-NCD OG 2023-30; 75/25; ICMR-NIN 2024; best buys 2023; screening campaign 2025; 40% GST on sugary drinks 2025."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "NP-NCD screening to treatment pathway",
        steps: [
          { label: "ASHA enumerates and fills CBAC for all 30+", detail: "Score above 4 = priority; all offered BP and glucose" },
          { label: "Screen at Ayushman Arogya Mandir", detail: "BP, RBS, oral exam, CBE, VIA by CHO/ANM" },
          { label: "Screen positive?", detail: "BP 140/90 or more; RBS 140 mg/dL or more", tone: "decision" },
          { label: "Confirm at PHC", detail: "FPG 126 or more or HbA1c 6.5% or more; repeat BP" },
          { label: "Start protocol treatment", detail: "Amlodipine ladder; metformin; statin if indicated", tone: "good" },
          { label: "Refills at AAM-SHC, review monthly until controlled", detail: "Lost between screen and treatment is the main leak", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "IHCI hypertension treatment ladder",
        caption: "Step up every 2-4 weeks if BP stays at 140/90 or above",
        steps: [
          { label: "Lifestyle advice for all", detail: "Salt under 5 g, activity, tobacco and alcohol cessation" },
          { label: "Amlodipine 5 mg once daily", detail: "Start with telmisartan instead if diabetes or CKD" },
          { label: "Amlodipine 10 mg once daily" },
          { label: "Add telmisartan 40 mg, then 80 mg", detail: "Check potassium and creatinine", tone: "decision" },
          { label: "Add chlorthalidone 12.5 mg", detail: "Watch sodium, potassium, uric acid" },
          { label: "Refer if uncontrolled on three drugs", detail: "Resistant hypertension - look for secondary causes", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Levels of strategy for lifestyle disease control",
        root: "Lifestyle disease control",
        arms: [
          { label: "Legal / policy", steps: ["COTPA 2003, PECA 2019", "FSSAI trans-fat 2%", "Tobacco and sugary drink tax", "Drink-driving limit, NCAP"] },
          { label: "Community", steps: ["Eat Right India, Fit India", "AAM wellness sessions, Yoga Day", "School sugar boards", "CBAC by ASHA"] },
          { label: "Individual", tone: "good", steps: ["Salt under 5 g, DASH", "150-300 min activity", "5 As and 5 Rs, NRT", "Screening and protocol drugs"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**NCDs** are chronic diseases not spread person to person; lifestyle stresses modifiable causes.",
            "Global NCD deaths about **43 million (2021)**; 18 million before age 70.",
            "India: NCDs cause about **two-thirds of deaths**.",
            "**ICMR-INDIAB 2023**: diabetes 11.4%, prediabetes 15.3%, hypertension 35.5%.",
            "**GATS-2**: 28.6% of adults use tobacco, mostly smokeless.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Four behavioural risks: **tobacco, unhealthy diet, inactivity, harmful alcohol**.",
            "**Air pollution** is the fifth risk in the 5x5 agenda.",
            "Metabolic risks: raised **BP**, glucose, lipids and obesity.",
            "South Asians get **visceral fat and insulin resistance** at lower BMI.",
            "Low birth weight then rapid weight gain raises adult risk: **thin-fat Indian baby**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Write strategies at **legal, community and individual** levels.",
            "**Population strategy** shifts the whole curve; high-risk strategy treats the tail.",
            "**Prevention paradox**: large community gain, small individual gain.",
            "WHO **best buys**: taxes, smoke-free laws, ad bans, salt cuts, trans-fat removal.",
          ],
        },
        {
          title: "Legal and community measures",
          points: [
            "**COTPA 2003**: s4 public smoking, s5 ads, s6 minors and 100 yards, s7 warnings.",
            "**PECA 2019** bans e-cigarettes.",
            "FSSAI limits trans-fat to **2% of fat** in all foods since 2022.",
            "Drink-driving limit **30 mg per 100 mL** blood.",
            "Community: **Eat Right India**, Fit India, Yoga Day, AAM wellness sessions.",
            "Schools: tobacco-free campuses and **sugar boards**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Salt **under 5 g/day**, fruit and vegetables at least 400 g/day.",
            "Activity **150-300 minutes** moderate per week plus strength twice weekly.",
            "Asian Indian obesity: **BMI 25**; waist 90 cm men, 80 cm women.",
            "Tobacco: **5 As** if ready, **5 Rs** if not; quitline 1800-112-356.",
            "Hypertension: **amlodipine 5 mg**, then 10 mg.",
            "Diabetes: **metformin 500 mg** with food, titrate to 1 g twice daily.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Add **telmisartan 40-80 mg**, then chlorthalidone 12.5 mg.",
            "Add **glimepiride** 1-4 mg if HbA1c stays high.",
            "**Atorvastatin** 10-20 mg for diabetics 40+ and high CV risk.",
            "**Aspirin** only for established CAD or ischaemic stroke.",
          ],
        },
        {
          title: "NP-NCD programme",
          points: [
            "NPCDCS 2010, renamed **NP-NCD in 2023**; added CKD, COPD, NAFLD, STEMI, stroke.",
            "Screen everyone **30+**; CBAC above 4 is priority.",
            "Screen positive: **BP 140/90** or more, **RBS 140 mg/dL** or more.",
            "AAM-SHC refills drugs; **NCD clinic** at CHC and district hospital.",
            "**75/25 initiative**: 75 million on standard care by 2025.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "BP **180/120** with organ damage needs same-day referral.",
            "RBS above 300 with vomiting or drowsiness: think **DKA or HHS**.",
            "Sudden weakness or speech loss: **FAST**, thrombolysis within 4.5 hours.",
            "Main programme leak is **loss between screening and treatment**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "WHO targets: **25 by 25**; SDG 3.4 cuts premature NCD deaths by one-third by 2030.",
            "**ICMR-NIN Dietary Guidelines 2024** limit salt, sugar and ultra-processed food.",
            "National NCD **screening campaign** ran February-March 2025.",
            "**40% GST** on aerated and sugar-added drinks from September 2025.",
          ],
        },
      ],
      tables: [
        {
          heading: "NP-NCD protocol drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amlodipine", "5-10 mg orally once daily", "Long term", "Ankle oedema, flushing"],
            ["Telmisartan", "40-80 mg orally once daily", "Long term", "High potassium; avoid in pregnancy"],
            ["Chlorthalidone", "12.5-25 mg orally once daily", "Long term", "Low potassium and sodium, gout"],
            ["Metformin", "500 mg-1 g orally twice daily", "Long term", "GI upset, B12 deficiency; stop if eGFR under 30"],
            ["Atorvastatin", "10-20 mg orally at night", "Lifelong", "Myalgia, raised liver enzymes"],
            ["Varenicline", "0.5 mg rising to 1 mg orally twice daily", "12 weeks", "Nausea, vivid dreams"],
          ],
        },
        {
          heading: "Strategies by level",
          columns: ["Risk factor", "Legal", "Community", "Individual"],
          rows: [
            ["Tobacco", "COTPA, PECA, tax", "Tobacco-free schools", "5 As, NRT, quitline"],
            ["Diet", "Trans-fat 2%, sugary drink tax", "Eat Right India", "Salt under 5 g"],
            ["Inactivity", "Parks, cycle tracks", "Fit India, yoga", "150 min a week"],
            ["Alcohol", "Excise, drink-driving limit", "De-addiction camps", "AUDIT, brief advice"],
          ],
        },
        {
          heading: "Screening cut-offs",
          columns: ["Parameter", "Cut-off", "Next step"],
          rows: [
            ["Age", "30 and above", "Offer screening"],
            ["CBAC", "Above 4", "Priority"],
            ["BP", "140/90 or more", "Confirm and treat"],
            ["Random glucose", "140 mg/dL or more", "FPG or HbA1c"],
            ["Waist", "90 men, 80 women", "Lifestyle counselling"],
          ],
        },
      ],
      remember: [
        "NPCDCS **2010** became NP-NCD **2023**.",
        "**5x5**: five risks, five diseases.",
        "COTPA **4-5-6-7**: smoking, ads, minors, warnings.",
        "IHCI ladder: **amlodipine, telmisartan, chlorthalidone**.",
        "Trans-fat **2%**; salt **under 5 g**.",
        "WHO **25 by 25**; SDG **one-third by 2030**.",
        "Rose: shift the curve; **prevention paradox**.",
      ],
    },
  },
  "preventive-carcinogens-cancer-epidemiology": {
    checked: "2026-10",
    updated: [
      "GLOBOCAN 2022 (IARC, released Feb 2024): ~20 million new cases, ~9.7 million deaths globally",
      "ICMR-NCRP Report 2020: India ~14.6 lakh cases for 2022, lifetime risk about 1 in 9, ~27% tobacco-related",
      "IARC Monographs Preamble 2019: Group 4 ('probably not carcinogenic') discontinued; only Groups 1, 2A, 2B, 3 remain",
      "WHO SAGE 2022 endorsed single-dose HPV vaccine; India's CERVAVAC launched 2022-23",
      "Hallmarks of Cancer updated (Hanahan, Cancer Discovery 2022)",
    ],
    master: {
      heading: "Master revision table - cancer epidemiology and carcinogens",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Uncontrolled, autonomous clonal cell growth persisting after the stimulus stops; caused by heritable genetic/epigenetic damage."],
        ["Global burden", "**GLOBOCAN 2022**: ~20 million new cases, ~9.7 million deaths; 1 in 5 lifetime risk; commonest lung, breast, colorectal."],
        ["India burden", "**NCRP/NCDIR**: ~14.6 lakh cases (2022), lifetime risk **1 in 9**, ~27% tobacco-related; breast top in women."],
        ["Carcinogenesis", "Multistep: **initiation** (irreversible mutation), **promotion** (reversible proliferation), **progression** (malignancy)."],
        ["Chemical classes", "Direct (alkylating) vs indirect **procarcinogens** (P-450, e.g. CYP1A1); PAH, aromatic amines, aflatoxin, nitrosamines."],
        ["Key chem carcinogens", "Aflatoxin-liver (p53 249), beta-naphthylamine-bladder, vinyl chloride-angiosarcoma, benzene-AML, asbestos-mesothelioma."],
        ["IARC groups", "**1** carcinogenic, **2A** probable, **2B** possible, **3** not classifiable; grades **hazard not risk**; Group 4 abolished 2019."],
        ["Physical", "Ionising radiation (leukaemia, thyroid), UV (skin cancers), radon (lung); no-threshold model."],
        ["Biological", "**HPV**-cervix, **HBV/HCV**-liver, **H. pylori**-stomach, EBV, HHV-8, HTLV-1, Schistosoma-bladder."],
        ["Molecular", "Oncogenes (RAS, MYC - gain of function), tumour suppressors (**TP53, RB** - two-hit); hallmarks of cancer."],
        ["Registries", "**PBCR** (incidence in a population) vs **HBCR** (hospital patterns); NCRP since 1982, ICMR-NCDIR Bengaluru."],
        ["Prevention", "Primary: tobacco/alcohol, HPV+HBV vaccine, occupational safety; Secondary: NP-NCD screening 30+ (oral, breast, cervix)."],
        ["Latest", "GLOBOCAN 2022; NCRP 2020; Group 4 dropped 2019; single-dose HPV, CERVAVAC; hallmarks 2022."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Multistep carcinogenesis",
        steps: [
          { label: "Normal cell exposed to carcinogen (initiator)", detail: "Direct-acting, or procarcinogen activated by P-450" },
          { label: "Initiation - irreversible DNA mutation", detail: "DNA adduct; single exposure can suffice", tone: "warn" },
          { label: "Promotion - reversible clonal expansion", detail: "Promoters (hormones, inflammation); prolonged, not carcinogenic alone", tone: "decision" },
          { label: "Progression - further mutations", detail: "Autonomy, angiogenesis, invasion" },
          { label: "Malignant tumour with metastatic potential", detail: "Long latent period of years to decades", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "IARC classification with examples",
        root: "IARC carcinogen groups (strength of human evidence)",
        arms: [
          { label: "Group 1 - carcinogenic", tone: "warn", steps: ["Tobacco, areca nut, alcohol", "Asbestos, benzene, aflatoxin", "HPV, HBV, HCV, H. pylori", "UV, processed meat"] },
          { label: "Group 2A - probable", steps: ["Red meat, acrylamide", "Night-shift work", "DDT, glyphosate", "Very hot beverages"] },
          { label: "Group 2B - possible", steps: ["Radiofrequency (mobiles)", "Pickled vegetables", "Lead, chloroform"] },
          { label: "Group 3 - not classifiable", tone: "good", steps: ["Caffeine", "Inadequate evidence", "Group 4 abolished 2019"] },
        ],
      },
      {
        kind: "compare",
        heading: "Initiator vs promoter",
        columns: ["Feature", "Initiator", "Promoter"],
        rows: [
          ["DNA change", "Irreversible mutation", "No mutation"],
          ["Reversible", "No", "Yes"],
          ["Single dose", "Can suffice", "Needs repeated exposure"],
          ["Carcinogenic alone", "Yes", "No"],
          ["Example", "Benzo[a]pyrene", "Phorbol ester, oestrogen"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Cancer** is autonomous, uncontrolled clonal cell growth that persists after the stimulus is removed.",
            "A **carcinogen** is any agent causing cancer by heritable genetic change.",
            "**GLOBOCAN 2022**: about 20 million new cases and 9.7 million deaths worldwide.",
            "**India (NCRP)**: about 14.6 lakh new cases a year; lifetime risk roughly **1 in 9**.",
            "Up to **30-50% of cancers are preventable**.",
          ],
        },
        {
          title: "Cancer burden in India",
          points: [
            "Tracked by the **National Cancer Registry Programme** under ICMR-NCDIR, Bengaluru.",
            "About **27%** of the burden is **tobacco-related** - the largest preventable share.",
            "Leading sites in **men**: lung, mouth, oesophagus, stomach.",
            "Leading sites in **women**: breast and cervix; breast is commonest overall.",
            "**PBCR** gives population incidence; **HBCR** describes hospital patterns and stage.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Carcinogenesis is **multistep**: initiation, promotion, progression.",
            "**Initiation** is an irreversible DNA mutation from a single exposure.",
            "**Promotion** is reversible clonal proliferation needing prolonged exposure.",
            "**Progression** adds mutations giving invasion and metastasis.",
            "**Procarcinogens** need metabolic activation by cytochrome P-450.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Carcinogens are **chemical, physical or biological**.",
            "**IARC Group 1** carcinogenic, **2A** probable, **2B** possible, **3** not classifiable.",
            "IARC grades **certainty of hazard, not magnitude of risk**.",
            "The old **Group 4 was abolished in 2019**.",
            "Chemicals act as **initiators or promoters**.",
          ],
        },
        {
          title: "Key chemical carcinogens",
          points: [
            "**Aflatoxin** (mouldy groundnut) causes liver cancer, p53 codon 249.",
            "**Beta-naphthylamine/benzidine** (dyes) cause bladder cancer.",
            "**Vinyl chloride** causes hepatic angiosarcoma.",
            "**Benzene** causes acute myeloid leukaemia.",
            "**Asbestos** causes mesothelioma and lung cancer; **arsenic** causes skin/lung/bladder.",
          ],
        },
        {
          title: "Physical and biological carcinogens",
          points: [
            "**Ionising radiation**: leukaemia (shortest latency), thyroid, breast.",
            "**UV radiation**: basal/squamous cell carcinoma and melanoma.",
            "**HPV 16/18**: cervical cancer; prevented by vaccination.",
            "**HBV/HCV**: hepatocellular carcinoma; **H. pylori**: gastric cancer.",
            "**Schistosoma haematobium**: squamous bladder cancer.",
          ],
        },
        {
          title: "Molecular basis",
          points: [
            "**Proto-oncogenes** become oncogenes by mutation, amplification or translocation.",
            "**Tumour-suppressor genes** (TP53, RB) need loss of both alleles.",
            "**Knudson two-hit** hypothesis came from retinoblastoma.",
            "**TP53** is the commonest mutated gene in human cancer.",
            "**Hallmarks of cancer** include angiogenesis, invasion and immune evasion.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer any **oral patch or ulcer over 2 weeks** in a tobacco user for biopsy.",
            "**Painless haematuria** in a dye worker means bladder cancer until excluded.",
            "A **hard fixed breast lump** needs triple assessment.",
            "**Postmenopausal or post-coital bleeding** needs a cervical cancer work-up.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**GLOBOCAN 2022** released February 2024.",
            "**ICMR-NCRP 2020** projected the 2022 Indian burden.",
            "**Group 4 dropped** in the 2019 IARC Preamble.",
            "**Single-dose HPV vaccine** endorsed (WHO SAGE 2022); CERVAVAC launched in India.",
            "**Hallmarks of cancer** updated in 2022.",
          ],
        },
      ],
      tables: [
        {
          heading: "IARC classification",
          columns: ["Group", "Meaning", "Examples"],
          rows: [
            ["1", "Carcinogenic to humans", "Tobacco, aflatoxin, asbestos, HPV, HBV, alcohol"],
            ["2A", "Probably carcinogenic", "Red meat, night-shift work, glyphosate"],
            ["2B", "Possibly carcinogenic", "Radiofrequency fields, pickled vegetables, lead"],
            ["3", "Not classifiable", "Caffeine (Group 4 abolished 2019)"],
          ],
        },
        {
          heading: "Chemical carcinogen and tumour",
          columns: ["Carcinogen", "Tumour"],
          rows: [
            ["Benzo[a]pyrene / PAH", "Lung, skin"],
            ["Beta-naphthylamine", "Bladder"],
            ["Aflatoxin B1", "Hepatocellular carcinoma"],
            ["Vinyl chloride", "Hepatic angiosarcoma"],
            ["Benzene", "Acute myeloid leukaemia"],
            ["Asbestos", "Mesothelioma, lung"],
          ],
        },
        {
          heading: "Oncogenic infections",
          columns: ["Agent", "Cancer"],
          rows: [
            ["HPV 16/18", "Cervix, anogenital, oropharynx"],
            ["Hepatitis B / C", "Hepatocellular carcinoma"],
            ["H. pylori", "Gastric cancer, MALT lymphoma"],
            ["EBV", "Burkitt, nasopharyngeal"],
            ["Schistosoma haematobium", "Bladder (squamous)"],
          ],
        },
      ],
      remember: [
        "**IARC grades hazard, not risk** - tobacco and processed meat both Group 1.",
        "**Aflatoxin-liver, vinyl chloride-angiosarcoma, benzene-AML, naphthylamine-bladder, asbestos-mesothelioma**.",
        "**Initiator = irreversible; promoter = reversible** - both needed.",
        "**Pott's scrotal cancer (1775)** - first occupational/chemical cancer.",
        "**TP53** commonest mutation; **Knudson two-hit** for suppressors.",
        "India: **1 in 9 lifetime risk, 27% tobacco-related**.",
        "**Group 4 abolished 2019** - only 1, 2A, 2B, 3 left.",
      ],
    },
  },
};

export default revision;
