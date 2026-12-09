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
};

export default revision;
