import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-ncd-risk-screening": {
    checked: "2026-10",
    updated: [
      "NP-NCD Operational Guidelines 2023-2030: NPCDCS renamed NP-NCD, scope widened to CKD, NAFLD, COPD, STEMI and stroke",
      "MoHFW 2023: 75/25 initiative - 75 million people with hypertension or diabetes on standard care by 2025",
      "MoHFW 2023: Health and Wellness Centres renamed Ayushman Arogya Mandir",
      "MoHFW 2025: intensified national NCD screening campaign, 20 February to 31 March 2025, for all adults 30 and over",
      "ESC 2024 and AHA/ACC 2025 hypertension guidelines noted; Indian programme screen-positive threshold remains 140/90",
      "ADA Standards of Care 2025: screen all adults from 35, Asian BMI cut-off 23",
      "MoHFW 2026: single-dose quadrivalent HPV vaccine for girls aged 14 rolled out 28 February 2026",
    ],
    master: {
      heading: "Master revision table - Population-based NCD screening",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**PBS** (MoHFW 2016, now NP-NCD): every adult **30 and over** enumerated by ASHA, risk-scored on **CBAC**, screened at **Ayushman Arogya Mandir** for **hypertension, diabetes, oral, breast and cervical cancer**."],
        ["Burden", "NCDs about **63-66% of Indian deaths**; ICMR-INDIAB 2023: **diabetes 11.4%, prediabetes 15.3%, hypertension 35.5%**; NFHS-5: under 2% of women ever had cervical screening."],
        ["Rationale", "**Iceberg**, **rule of halves**, long DPCP, cheap valid tests, cheap effective drugs - meets **Wilson and Jungner**; Rose's high-risk strategy alongside population measures."],
        ["CBAC Part A", "Age (0-3), tobacco (0-2), daily alcohol (1), waist (0-2), activity under 150 min/week (1), family history (2); **maximum 11, above 4 = priority**; everyone still screened."],
        ["CBAC Parts B-D", "B: symptoms of TB, oral cancer, leprosy, breast and cervical cancer - any yes, refer MO; C: **COPD** fuel and occupational exposure; D: **PHQ-2**; elderly items."],
        ["Screen tests and cut-offs", "BP two readings averaged, **140/90**; capillary RBS **140 mg/dL**; **OVE**; **CBE**; **VIA 3-5% acetic acid** women 30-65."],
        ["Confirmation", "HTN on two visits (home 135/85, ABPM 130/80); DM: **FPG 126, 2-h 200, HbA1c 6.5%**; cancers: biopsy, triple assessment, colposcopy or screen-and-treat ablation."],
        ["Treatment", "**IHCI**: amlodipine 5 then 10 mg, add telmisartan 40 then 80 mg, add chlorthalidone 12.5 mg; **metformin** 500 mg to 2 g; atorvastatin 10-20 mg in diabetics 40+."],
        ["Referral chain", "ASHA, **AAM-SHC** (CHO screens), **AAM-PHC** (MO confirms), CHC/district NCD clinic, tertiary cancer centre - with **return referral** to AAM for refills."],
        ["Follow-up", "Negatives: BP and sugar **yearly**, cancers **5-yearly**; positives monthly until controlled, then 1-3-monthly; annual eye, foot, ACR, creatinine, lipids."],
        ["Indicators", "CBAC completion, screening coverage, confirmation, treatment initiation, **control rate**, 3-month retention - draw the **cascade of care**."],
        ["Evidence", "**Osmanabad** HPV (deaths halved), **Mumbai VIA** (31% fewer deaths), **Mumbai CBE** (30% fewer in 50+), **Kerala OVE** (34% in tobacco/alcohol users)."],
        ["Red flags", "BP 180/110 with symptoms; RBS over 300; indurated oral ulcer; hard fixed breast lump; post-coital bleeding; cough with haemoptysis; suicidal ideation."],
        ["Latest updates", "NP-NCD 2023, **75/25 initiative**, AAM renaming, Feb-Mar 2025 screening campaign, **HPV vaccine for girls of 14 (2026)**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Population-based screening pathway",
        steps: [
          { label: "ASHA enumerates households, lists all aged 30+", detail: "ABHA linkage; known cases go to follow-up register" },
          { label: "ASHA fills CBAC at home", detail: "Part A score above 4 = priority; any Part B symptom = refer MO" },
          { label: "Screening day at Ayushman Arogya Mandir", detail: "BP, capillary RBS, OVE, CBE, VIA by CHO/ANM" },
          { label: "Screen positive?", detail: "BP 140/90 or more; RBS 140 mg/dL or more; lesion; acetowhite", tone: "decision" },
          { label: "MO at PHC confirms", detail: "Repeat BP on another day; FPG, OGTT or HbA1c; biopsy or colposcopy referral" },
          { label: "Lost between screen and treatment", detail: "Commonest failure - trace by name on NCD portal", tone: "warn" },
          { label: "Treat by protocol, refill monthly at AAM", detail: "Track control rate; rescreen negatives yearly and 5-yearly", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "IHCI hypertension protocol after confirmation",
        caption: "A common state version; review every month until BP under 140/90",
        steps: [
          { label: "Lifestyle for all", detail: "Salt under 5 g/day, no tobacco, 150 min activity/week, weight loss" },
          { label: "Amlodipine 5 mg once daily", detail: "Step 1" },
          { label: "Amlodipine 10 mg once daily", detail: "Step 2 if not at target in 4 weeks" },
          { label: "Add telmisartan 40 mg, then 80 mg", detail: "Check potassium and creatinine; avoid in pregnancy", tone: "decision" },
          { label: "Add chlorthalidone 12.5 mg", detail: "Or hydrochlorothiazide 25 mg; watch sodium and potassium" },
          { label: "Not controlled on three drugs", detail: "Resistant hypertension - refer to district NCD clinic", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "CBAC score against measured screen",
        columns: ["Feature", "CBAC (questionnaire)", "Measured screen (BP, RBS, OVE, CBE, VIA)"],
        rows: [
          ["Who does it", "ASHA at home", "CHO/ANM at the AAM"],
          ["Purpose", "Risk stratification and priority", "Detects screen-positive disease"],
          ["Cut-off", "Score above 4 (maximum 11)", "BP 140/90; RBS 140 mg/dL; visible lesion"],
          ["Applied to", "All adults 30 and over", "All adults 30 and over, regardless of score"],
          ["Diagnostic?", "No", "No - MO confirmation needed"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**PBS** screens every adult **30 and over** for hypertension, diabetes, oral, breast and cervical cancer.",
            "Launched **2016** by MoHFW; now run under **NP-NCD** (renamed from NPCDCS in 2023).",
            "Delivered at the **Ayushman Arogya Mandir**, the renamed Health and Wellness Centre.",
            "**ICMR-INDIAB 2023**: diabetes 11.4%, prediabetes 15.3%, hypertension 35.5% of Indian adults.",
            "NCDs cause about **two-thirds of deaths** in India; WHO says 74% worldwide.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Behavioural: **tobacco**, alcohol, inactivity, high-salt diet; Indians average about 8 g salt daily.",
            "Metabolic: raised BP, glucose, lipids and **central obesity**.",
            "South Asians get diabetes a decade earlier, hence screening starts at **30**.",
            "**Household air pollution** and occupational dust drive COPD in non-smokers.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**CBAC Part A**: age, tobacco, alcohol, waist, activity, family history; maximum score 11.",
            "Score **above 4** marks higher risk and priority; some formats write 4 or more.",
            "**Everyone 30+ is screened** whatever the score; the score sets priority only.",
            "**Part B**: symptoms of TB, oral, breast and cervical cancer, leprosy; any yes means refer.",
            "**Part C**: COPD exposure; **Part D**: PHQ-2 depression screen, plus elderly items.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**BP**: two seated readings averaged; **140/90** or more is screen-positive.",
            "**Capillary RBS 140 mg/dL** or more is screen-positive for diabetes.",
            "**OVE** with torch, **CBE** in vertical strips, **VIA** with 3-5% acetic acid at 1 minute.",
            "Confirm diabetes by **FPG 126**, 2-hour 200 or **HbA1c 6.5%**.",
            "Confirm hypertension on **two visits** or with home 135/85 or ABPM 130/80.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**White-coat hypertension** is the commonest false positive; confirm with home BP.",
            "Post-meal readings and **stress hyperglycaemia** inflate capillary glucose.",
            "**Cervicitis** and immature metaplasia cause acetowhite change on VIA.",
            "Candida, frictional keratosis and lichen planus mimic **leukoplakia**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Lifestyle for all: no tobacco, salt under **5 g**, 150 minutes activity weekly.",
            "**IHCI**: amlodipine 5 mg, then 10 mg, then add telmisartan, then chlorthalidone.",
            "**Metformin** 500 mg with meals, up to 2 g daily; glimepiride as second drug.",
            "**Atorvastatin** 10-20 mg for diabetics aged 40 and over; no aspirin for primary prevention.",
            "Free drugs; the **CHO refills monthly** at the AAM.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "BP **180/110** with symptoms is an emergency; transfer the same day.",
            "RBS over **300 mg/dL** or ketones: suspect DKA or HHS.",
            "Indurated oral ulcer, hard fixed breast lump, post-coital bleeding: **urgent cancer referral**.",
            "**Harms**: false positives, labelling, overdiagnosis and loss to follow-up.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Chain: **ASHA, AAM-SHC, AAM-PHC, district NCD clinic, tertiary centre**, with return referral.",
            "Rescreen negatives: BP and sugar **yearly**, cancers **every 5 years**.",
            "Positives reviewed **monthly** until controlled, then every 1-3 months.",
            "Track the **cascade of care**: screened, confirmed, treated, controlled.",
            "Every person entered on the **NCD portal** for name-based tracing.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NP-NCD 2023-2030** guidelines add CKD, NAFLD, COPD, STEMI and stroke.",
            "**75/25 initiative** (May 2023): 75 million on standard care by 2025.",
            "Intensified national **NCD screening campaign**, February to March 2025.",
            "**HPV vaccine** single dose for girls aged 14 rolled out 28 February 2026.",
            "**ADA 2025** screens adults from 35; Asian BMI cut-off 23.",
          ],
        },
      ],
      tables: [
        {
          heading: "Protocol drugs after a confirmed positive",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amlodipine", "5 mg oral once daily, up to 10 mg", "Lifelong", "Ankle oedema, flushing"],
            ["Telmisartan", "40 mg oral once daily, up to 80 mg", "Lifelong", "Hyperkalaemia; avoid in pregnancy"],
            ["Chlorthalidone", "12.5 mg oral once daily", "Lifelong", "Low sodium and potassium, gout"],
            ["Metformin", "500 mg oral with meals, up to 2000 mg/day", "Lifelong", "GI upset, B12 deficiency; stop if eGFR under 30"],
            ["Glimepiride", "1-4 mg oral before breakfast", "Lifelong", "Hypoglycaemia, weight gain"],
            ["Atorvastatin", "10-20 mg oral at night", "Lifelong", "Myalgia, raised liver enzymes"],
          ],
        },
        {
          heading: "The five screens",
          columns: ["Condition", "Test", "Positive", "Repeat if negative"],
          rows: [
            ["Hypertension", "Seated BP, two readings", "140/90 mmHg or more", "Yearly"],
            ["Diabetes", "Capillary RBS", "140 mg/dL or more", "Yearly"],
            ["Oral cancer", "Oral visual examination", "Ulcer, patch or growth", "5 years"],
            ["Breast cancer", "Clinical breast examination", "Lump, discharge, skin change", "5 years"],
            ["Cervical cancer", "VIA, women 30-65", "Acetowhite lesion at SCJ", "5 years"],
          ],
        },
        {
          heading: "CBAC Part A scoring",
          columns: ["Item", "Score"],
          rows: [
            ["Age", "30-39 = 0; 40-49 = 1; 50-59 = 2; 60+ = 3"],
            ["Tobacco", "Never 0; past or sometimes 1; daily 2"],
            ["Alcohol daily", "1"],
            ["Waist (women / men)", "80 or less / 90 or less = 0; 81-90 / 91-100 = 1; above = 2"],
            ["Activity under 150 min/week", "1"],
            ["Family history (HTN, DM, heart disease)", "2"],
            ["Total", "Maximum 11; above 4 = priority"],
          ],
        },
      ],
      remember: [
        "**ATAWAF**: Age, Tobacco, Alcohol, Waist, Activity, Family history.",
        "**Everyone 30+ is screened**; CBAC only decides who comes first.",
        "**Five screens**: BP, sugar yearly; mouth, breast, cervix every 5 years.",
        "**ASHA fills, CHO screens, MO confirms.**",
        "Screen cut-offs: **140/90** and **RBS 140** - neither is a diagnosis.",
        "**Osmanabad, Mumbai, Kerala**: Indian trials behind HPV, VIA, CBE and oral screens.",
        "A screen is only as good as the **cascade of care** behind it.",
      ],
    },
  },
};

export default revision;
