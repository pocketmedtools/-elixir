import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-head-neck-cancer": {
    checked: "2026-10",
    updated: [
      "NP-NCD operational guidelines 2023-30: oral visual examination every 5 years, ages 30-65",
      "FDA June 2025 and NICE April 2026: perioperative pembrolizumab for resectable locally advanced disease",
      "NIVOPOSTOP (Lancet 2026): postoperative nivolumab improved disease-free survival",
      "AJCC version 9: nasopharynx from 2025, HPV-associated oropharynx from 2026",
      "WHO 2024 tobacco cessation treatment guideline: varenicline, NRT, bupropion, cytisine",
      "GLOBOCAN 2024 India figures for oral cavity cancer",
    ],
    master: {
      heading: "Master revision table - Head and neck cancer: early detection",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Squamous cell carcinoma of the upper aerodigestive tract in **over 90%**: oral cavity, pharynx, larynx, sinuses, salivary glands."],
        ["Burden", "Oral cavity: **commonest cancer in Indian men**, about 1.60 lakh new cases, 20.4% of male cancers (GLOBOCAN 2024). Tobacco use 28.6%, smokeless 21.4% (GATS-2)."],
        ["Causes", "**Smokeless tobacco, areca nut (Group 1 alone), smoking, alcohol (multiplies)**, HPV-16 (oropharynx), EBV (nasopharynx), iron deficiency (post-cricoid)."],
        ["Mechanism", "Field cancerisation; 9p21 loss then TP53; HPV E6-p53, E7-Rb, p16 rises. Glottis: early voice change, few lymphatics."],
        ["Precancer", "Erythroplakia about a third, leukoplakia about 10%, submucous fibrosis about 5%, lichen planus 1-2%."],
        ["Staging", "Oral T1: up to 2 cm **and 5 mm deep**. Glottic T3: **fixed cord**. Any node means stage III or more."],
        ["Symptoms", "Non-healing ulcer, patch, trismus; hoarseness; neck node; dysphagia; **ear pain with normal drum**; unilateral effusion."],
        ["Examination", "Seven-area mouth inspection, **palpate for induration**, mouth opening, tongue movement, neck levels, laryngoscopy."],
        ["Tests", "**Edge biopsy; FNAC of node, never open biopsy first**; contrast CT or MRI; p16; chest CT; PET-CT in stage III-IV."],
        ["OPD action", "Stop tobacco, remove sharp tooth, **review at 2 weeks, biopsy at 3 weeks**. No blind antibiotics or steroid paste."],
        ["Hospital treatment", "Stage I-II one modality; stage III-IV combined. **Elective neck dissection 80.0% v 67.5%** 3-year survival. RT 66-70 Gy with cisplatin."],
        ["Emergencies", "Stridor: awake tracheostomy. Bleed: pressure, IV access, tranexamic acid 1 g."],
        ["Follow-up", "1-3 monthly in year 1; **TSH 6-12 monthly** after neck RT; dental care; oxygen by stoma after laryngectomy."],
        ["Programme", "NP-NCD: OVE **5-yearly, 30-65 years**; NTCP, quitline 1800-11-2356, COTPA, PM-JAY."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Oral ulcer or patch in a tobacco user",
        caption: "Two weeks to heal, three weeks to biopsy",
        steps: [
          { label: "Inspect whole mouth, palpate lesion and neck", detail: "Record site, size, edge, induration, mouth opening" },
          { label: "Indurated, bleeding, red, or a hard node?", detail: "Yes: skip the wait and refer for biopsy this week", tone: "decision" },
          { label: "Remove the cause", detail: "Stop tobacco and areca nut, smooth sharp tooth, treat candida" },
          { label: "Review at 2 weeks", detail: "Healed: cessation support and yearly check", tone: "decision" },
          { label: "Still present at 3 weeks: edge biopsy", detail: "Include normal tissue; avoid the necrotic centre", tone: "warn" },
          { label: "Carcinoma: CT or MRI, FNAC of node, chest CT", detail: "Plus audiogram, renal function, dental review" },
          { label: "Tumour board and treatment", detail: "PM-JAY papers, nutrition and cessation continue", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment by stage",
        root: "Biopsy-proven squamous cell carcinoma",
        arms: [
          { label: "Early: stage I-II", tone: "good", steps: ["Oral cavity: excision with elective neck dissection", "Larynx: laser or radiotherapy", "One modality is enough"] },
          { label: "Locally advanced: stage III-IVB", tone: "warn", steps: ["Resectable: surgery then radiotherapy 60-66 Gy", "Positive margin or extranodal extension: add cisplatin", "Larynx-sparing or unresectable: chemoradiotherapy about 70 Gy"] },
          { label: "Recurrent or metastatic", tone: "neutral", steps: ["Pembrolizumab with or without platinum and 5-FU", "Low-dose nivolumab with metronomic therapy in India", "Early palliative care"] },
        ],
      },
      {
        kind: "compare",
        heading: "Supraglottic, glottic and subglottic cancer",
        columns: ["Feature", "Supraglottic", "Glottic", "Subglottic"],
        rows: [
          ["First symptom", "Throat pain, otalgia, node", "Hoarseness", "Stridor"],
          ["Lymphatics", "Rich, bilateral", "Very sparse", "Pretracheal, paratracheal"],
          ["Stage at diagnosis", "Late", "Early", "Late"],
          ["Outlook", "Guarded", "About 90% cure in T1", "Poor"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Over **90%** are squamous cell carcinomas of the upper aerodigestive tract.",
            "Oral cavity cancer is the **commonest cancer in Indian men**: about 1.60 lakh new cases (GLOBOCAN 2024).",
            "The typical Indian site is the **gingivobuccal complex**, where the quid sits.",
            "Most Indian patients present in **stage III-IV**.",
            "Only 1.2% of men and 0.9% of women have ever been screened (NFHS-5).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Smokeless tobacco and areca nut** are Group 1 carcinogens, even separately.",
            "Smoking mainly causes cancer of the **larynx and hypopharynx**.",
            "Alcohol **multiplies** the tobacco risk.",
            "**HPV-16** causes tonsil and tongue base cancer, with better survival.",
            "**EBV** causes nasopharyngeal cancer, seen mainly in north-east India.",
            "Post-cricoid cancer follows **Plummer-Vinson syndrome**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Field cancerisation**: the whole mucosa is at risk, so second primaries occur at 3-5% per year.",
            "HPV E6 destroys p53 and E7 disables Rb, so **p16 rises**.",
            "Red patches are thin and dysplastic, so **red is worse than white**.",
            "The glottis has few lymphatics and early voice change, so it is **curable early**.",
            "Shared nerves V3, IX and X explain **referred ear pain**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Oral **T1**: up to 2 cm and up to 5 mm deep.",
            "Depth over 5 mm makes it at least **T2**.",
            "Glottic **T3** means a fixed cord; T4a means cartilage invasion.",
            "Any node means at least **stage III** in HPV-negative disease.",
            "HPV-positive oropharyngeal cancer has its **own staging table**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Early oral cancer is **painless**; aphthae hurt.",
            "Ulcer over **3 weeks**, everted edge and **induration** suggest cancer.",
            "Trismus, fixed tongue and numb lip mean **deep invasion**.",
            "Hoarseness over **3 weeks** needs laryngoscopy.",
            "Ear pain with a normal drum means look at the throat.",
            "Adult unilateral middle ear effusion: inspect the **nasopharynx**.",
            "Hard node over **1.5 cm** or over 2 weeks is malignant until proved otherwise.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Edge biopsy** with normal tissue is the diagnostic test.",
            "**FNAC** a neck node; never do open biopsy first.",
            "Contrast CT for bone and neck; **MRI** for tongue and skull base.",
            "**p16** on every oropharyngeal cancer: positive at 70% or more of cells.",
            "PET-CT **12 weeks** after chemoradiotherapy guides salvage neck surgery.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Stop tobacco, smooth sharp tooth, **review at 2 weeks**, biopsy at 3 weeks.",
            "Do not give repeated antibiotics or steroid paste.",
            "**Varenicline** 1 mg twice daily for 12 weeks after a 1-week build-up.",
            "**Nicotine gum** 4 mg if first tobacco use is within 30 minutes of waking.",
            "Refer the same week with a full letter, and confirm the patient arrived.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Early disease needs **one modality**; advanced disease needs combined treatment.",
            "**Elective neck dissection** improved 3-year survival to 80.0% from 67.5%.",
            "Cisplatin **100 mg/m2 three-weekly** or 40 mg/m2 weekly with radiotherapy.",
            "Docetaxel 15 mg/m2 weekly if cisplatin cannot be given.",
            "Stridor: oxygen, upright, dexamethasone, **awake tracheostomy**.",
            "Tumour bleed: direct pressure, IV access, tranexamic acid 1 g, transfer.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same day: **stridor, bleeding, inability to swallow**.",
            "Examine every **1-3 months in year 1**, 2-6 months in year 2.",
            "**TSH every 6-12 months** after neck radiotherapy.",
            "No tooth extraction in an irradiated jaw without the oncology team.",
            "After laryngectomy give **oxygen over the stoma**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "NP-NCD: oral visual examination **every 5 years, 30-65 years**.",
            "Kerala trial: deaths fell **24% in tobacco or alcohol users** only.",
            "**Pembrolizumab** before and after surgery approved in 2025 if CPS is 1 or more.",
            "Postoperative **nivolumab** raised 3-year disease-free survival to 63.1% from 52.5%.",
            "HPV vaccine: free single dose for **14-year-old girls** since February 2026.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used by the family physician",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nicotine gum", "2 mg or 4 mg, every 1-2 h", "6 weeks, taper to 12", "Hiccup, sore mouth; not with oral ulcers"],
            ["Varenicline", "0.5 mg OD, 0.5 mg BD, then 1 mg BD", "12 weeks", "Nausea, vivid dreams; reduce if CrCl below 30"],
            ["Bupropion SR", "150 mg OD 3 days, then BD", "7-9 weeks", "Seizures; not in epilepsy or eating disorder"],
            ["Benzydamine 0.15%", "15 mL rinse every 2-3 h", "During radiotherapy", "Stinging"],
            ["Fluconazole", "200 mg day 1, then 100-200 mg OD", "7-14 days", "Liver enzymes, QT, warfarin interaction"],
            ["Morphine", "5 mg oral every 4 h", "Titrate daily", "Constipation, drowsiness; care in CKD"],
          ],
        },
        {
          heading: "Oral ulcer differential",
          columns: ["Feature", "Cancer", "Aphthous", "Traumatic", "Tuberculous"],
          rows: [
            ["Time", "Over 3 weeks", "7-14 days, recurs", "Heals 2 weeks after cause removed", "Weeks to months"],
            ["Pain", "Painless early", "Very painful", "Painful", "Painful"],
            ["Edge", "Everted, hard", "Soft, red halo", "Fits sharp tooth", "Undermined"],
            ["Node", "Hard", "None", "Tender", "Matted"],
          ],
        },
        {
          heading: "Precancerous lesions",
          columns: ["Lesion", "Look", "Risk", "Action"],
          rows: [
            ["Erythroplakia", "Red velvet patch", "About one third", "Urgent biopsy"],
            ["Leukoplakia", "White, cannot be wiped off", "About 10%", "Stop habit, biopsy"],
            ["Submucous fibrosis", "Pale, bands, trismus", "About 5%", "Stop areca nut, review for life"],
            ["Lichen planus", "Lace-like, both cheeks", "1-2%", "Review 6-12 monthly"],
          ],
        },
      ],
      remember: [
        "**3-3-2**: ulcer 3 weeks, hoarseness 3 weeks, neck mass 2 weeks.",
        "**Biopsy the edge, needle the node.**",
        "**Red is worse than white; painless is worse than painful.**",
        "**Fixed cord T3, cartilage T4a.**",
        "**6 S of oral cancer**: smoking, spirits, spices, sharp tooth, sepsis, syphilis - add **supari** in India.",
        "**p16 positive**: tonsil or tongue base, HPV, better outlook.",
        "Screen **30 to 65 years, every 5 years**, with a torch and gloves.",
      ],
    },
  },
};

export default revision;
