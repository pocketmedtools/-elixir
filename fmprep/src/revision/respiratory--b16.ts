import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "respiratory-smoking-lung-screening": {
    checked: "2026-12",
    updated: [
      "USPSTF 2021: age 50-80, 20 pack-years, current smoker or quit within 15 years",
      "ACS 2023: years-since-quitting limit removed",
      "Lung-RADS v2022: stepped management added, malignancy-risk column removed",
      "Indian expert statement on risk-based screening (JAPI 2024); no national programme",
    ],
    master: {
      heading: "Lung cancer screening and smoker's lung health in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Annual **low-dose CT** in high-risk people **without symptoms**"],
        ["Burden", "India: 28.6% use tobacco, 10.7% smoke (GATS-2); lung cancer third commonest cancer (GLOBOCAN 2024)"],
        ["Exposure", "**Pack-years** = packs a day x years; **smoking index** = sticks a day x years, over 300 heavy"],
        ["Eligibility", "**USPSTF 2021**: 50-80 years, 20 pack-years, current or quit within 15 years. **ACS 2023**: no quit-year limit"],
        ["Evidence", "**NLST**: 20% fewer deaths, screen 320 to save 1. **NELSON**: 24% fewer in men"],
        ["Harms", "False positives, biopsy complications, radiation, overdiagnosis, anxiety, cost"],
        ["Biases", "Lead-time, length-time, overdiagnosis; use **mortality**"],
        ["Lung-RADS", "1-2: 12 months. 3: 6 months. 4A: 3 months or PET-CT. 4B/4X: refer"],
        ["Mimics in India", "TB granuloma, active TB; PET-CT falsely positive"],
        ["Stop tobacco", "5 As; varenicline 12 weeks or patch plus gum; quitline 1800-11-2356"],
        ["Protect the lung", "Spirometry if symptomatic; pneumococcal and yearly influenza vaccine; clean fuel"],
        ["India", "No LDCT programme; NP-NCD covers oral, breast, cervix; AIIMS trial running"],
        ["Refer", "Haemoptysis, clubbing, supraclavicular node, Lung-RADS 4B or 4X"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Smoker in the OPD: from question to scan",
        steps: [
          { label: "Any red-flag symptom?", detail: "Haemoptysis, weight loss, cough over 3 weeks: diagnostic work-up", tone: "warn" },
          { label: "Offer tobacco cessation today", detail: "Counselling plus varenicline or combination NRT", tone: "good" },
          { label: "Age 50-80 with 20 or more pack-years?", detail: "Quit within 15 years by USPSTF 2021; no limit by ACS 2023", tone: "decision" },
          { label: "Fit and willing for curative surgery?", detail: "No: do not screen", tone: "decision" },
          { label: "Shared decision on benefit and harm", detail: "320 screened to prevent 1 death; most positives are false" },
          { label: "LDCT with Lung-RADS report", detail: "Fix the recall date before the patient leaves", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "What to do with the Lung-RADS category",
        root: "Screening LDCT report",
        arms: [
          { label: "1 or 2", tone: "good", steps: ["Solid under 6 mm or benign", "LDCT in 12 months"] },
          { label: "3", tone: "neutral", steps: ["Solid 6 to under 8 mm", "LDCT in 6 months"] },
          { label: "4A", tone: "decision", steps: ["Solid 8 to under 15 mm", "LDCT in 3 months or PET-CT"] },
          { label: "4B or 4X", tone: "warn", steps: ["15 mm or more, or suspicious", "PET-CT, tissue, urgent referral"] },
        ],
      },
      {
        kind: "compare",
        heading: "USPSTF 2021 versus ACS 2023",
        columns: ["Point", "USPSTF 2021", "ACS 2023"],
        rows: [
          ["Age", "50-80 years", "50-80 years"],
          ["Pack-years", "20 or more", "20 or more"],
          ["Years since quitting", "15 or less", "Not used"],
          ["Interval", "Every year", "Every year"],
          ["Stop when", "15 years since quitting or unfit", "Over 80 or unfit"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Screening is **low-dose CT in high-risk people without symptoms**.",
            "LDCT uses about **1-1.5 mSv** and no contrast.",
            "Pack-years are packs per day multiplied by years smoked.",
            "In India **10.7% of adults smoke** and 28.6% use some tobacco (GATS-2).",
            "India has **no national lung cancer screening programme**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Cigarettes and **bidis**; years of smoking matter most.",
            "Biomass smoke, second-hand smoke, radon and PM2.5.",
            "Asbestos, silica, diesel exhaust and arsenic at work.",
            "COPD, lung fibrosis, old TB scars and family history add risk.",
            "Many Indian patients have **never smoked**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Carcinogens damage DNA across the whole airway: **field cancerisation**.",
            "FEV1 falls about 25-30 mL a year normally, and about double in susceptible smokers.",
            "Quitting **slows the fall** but does not restore lost lung.",
            "A peripheral cancer is visible as a nodule long before symptoms.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**USPSTF 2021**: 50-80 years, 20 pack-years, current or quit within 15 years.",
            "**ACS 2023** uses the same age and pack-years with no quit-year limit.",
            "Smoking index over **300** is heavy smoking.",
            "Use **Lung-RADS** for screening scans and Fleischner for incidental nodules.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "The right screening candidate has **no symptoms**.",
            "Haemoptysis, weight loss or a new cough over 3 weeks needs diagnostic tests.",
            "**Clubbing is not a sign of COPD**; look for cancer.",
            "A fixed local wheeze suggests a central tumour.",
            "Always examine the **mouth** of a tobacco user.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**NLST** showed 20% fewer lung cancer deaths; 320 were screened to prevent one.",
            "**NELSON** showed 24% fewer deaths in men at 10 years.",
            "Chest X-ray, sputum cytology and tumour markers do not work as screening.",
            "Do spirometry when a smoker has symptoms, not in everyone.",
            "Compare **old films** for TB granuloma before further tests.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stopping tobacco** is the most effective step at any age.",
            "Varenicline 1 mg twice daily after titration, for **12 weeks**.",
            "Or nicotine patch 21 mg plus gum 2-4 mg.",
            "Bupropion is contraindicated in **epilepsy**.",
            "Offer pneumococcal vaccine and yearly influenza vaccine.",
            "Quitline number is **1800-11-2356**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Do not screen a frail person who cannot have curative treatment.",
            "Pregnancy: counselling and NRT; avoid varenicline and bupropion.",
            "eGFR under 30: varenicline maximum **0.5 mg twice daily**.",
            "Quitting raises theophylline, clozapine and olanzapine levels.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**False positives**: 96.4% of positive NLST scans.",
            "Overdiagnosis, radiation, anxiety and biopsy pneumothorax are the other harms.",
            "Growing nodule, clubbing or a neck node needs urgent referral.",
            "**Do not give trial ATT** for a nodule without tests.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "ACS 2023 removed the years-since-quitting rule.",
            "Lung-RADS v2022 added **stepped management**.",
            "An Indian 2024 expert statement supports risk-based screening.",
            "AIIMS New Delhi is running the **Indian Lung Screening Trial**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and vaccines for a smoker",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Varenicline", "Titrate to 1 mg oral twice daily", "12 weeks", "Nausea, dreams; reduce if eGFR under 30"],
            ["Nicotine patch", "21 mg/24 h, then 14, then 7 mg", "6 + 2 + 2 weeks", "Skin irritation, insomnia"],
            ["Nicotine gum", "2 mg or 4 mg every 1-2 hours", "8-12 weeks", "Hiccup, dyspepsia"],
            ["Bupropion SR", "150 mg daily x3 days, then twice daily", "7-12 weeks", "Seizure; not in epilepsy"],
            ["Cytisine", "1.5 mg tablets, reducing", "25 days", "Nausea; avoid in pregnancy"],
            ["PCV20", "0.5 mL IM", "Single dose", "Sore arm"],
          ],
        },
        {
          heading: "Lung-RADS v2022, solid nodules",
          columns: ["Category", "Baseline size", "Next step"],
          rows: [
            ["1 or 2", "None, benign or under 6 mm", "12 months"],
            ["3", "6 to under 8 mm", "6 months"],
            ["4A", "8 to under 15 mm", "3 months or PET-CT"],
            ["4B", "15 mm or more", "PET-CT, tissue, referral"],
            ["4X", "3 or 4 plus suspicious features", "As 4B"],
          ],
        },
        {
          heading: "Benign or malignant nodule",
          columns: ["Feature", "Favours benign", "Favours cancer"],
          rows: [
            ["Edge", "Smooth", "Spiculated"],
            ["Calcium", "Central, laminated, popcorn, diffuse", "None, eccentric or stippled"],
            ["Growth", "Stable for 2 years (solid)", "Over 1.5 mm in 12 months"],
            ["Site", "Next to fissure", "Upper lobe"],
            ["Patient", "Old TB, young", "Older smoker, emphysema"],
          ],
        },
      ],
      remember: [
        "**50-80-20-15** is the USPSTF rule.",
        "**20-24-320**: NLST fall, NELSON fall in men, number needed to screen.",
        "**3 is 6, 4A is 3** for repeat scan months.",
        "Mortality proves screening; survival is misled by lead time.",
        "A symptomatic smoker is investigated, never 'screened'.",
        "Beta-carotene raises lung cancer risk in smokers.",
        "Hot nodule on PET in India: think TB and get tissue.",
      ],
    },
  },
  "respiratory-allergy-testing": {
    checked: "2026-12",
    updated: [
      "GINA 2026: allergen immunotherapy as add-on in stable sensitised asthma; mite SLIT in adults with FEV1 above 70%",
      "NICE TA1045 (2025): mite SLIT tablet for rhinitis at 12-65 years, not for asthma",
      "ARIA-EAACI 2024-2025: nasal steroid over nasal antihistamine, combination over either",
      "EAACI 2023: components and basophil test support food allergy diagnosis; oral challenge is the reference",
    ],
    master: {
      heading: "Allergy testing and immunotherapy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Key idea", "**Sensitisation** is a positive IgE test; **allergy** needs matching symptoms"],
        ["Indian allergens", "House dust mite, cockroach, pollens (Prosopis, Parthenium, grasses), moulds"],
        ["Mechanism", "IL-4 and IL-13 drive IgE; allergen cross-links mast-cell IgE; histamine causes the wheal"],
        ["Skin prick test", "Forearm, 2 cm apart, histamine and saline controls; read at **15-20 min; 3 mm above negative**"],
        ["Stop before SPT", "Newer antihistamine about 7 days, older 2-3 days; tricyclic 1-2 weeks with prescriber's consent"],
        ["Specific IgE", "**0.35 kUA/L or more**; use in eczema, dermographism, unstoppable drugs, high risk"],
        ["Other tests", "Patch (type IV), components, oral challenge, tryptase; **not IgG panels**"],
        ["First treatment", "Avoidance, nasal steroid, second-generation antihistamine, inhaled steroid for asthma"],
        ["Immunotherapy for", "Moderate-severe rhinitis, stable mite asthma, **venom anaphylaxis**"],
        ["Not for", "Uncontrolled asthma, active cancer or autoimmune disease, starting in pregnancy"],
        ["Schedule", "SCIT weekly 3-6 months, then 4-weekly for **3-5 years**; SLIT daily"],
        ["Safety", "Peak flow first; **observe 30 min**; adrenaline 0.5 mg IM for anaphylaxis"],
        ["Mechanism of AIT", "Regulatory T cells, IL-10, blocking **IgG4**"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From suspected allergy to diagnosis",
        steps: [
          { label: "Does the history fit exposure?", detail: "Symptoms within minutes to 2 hours suggest IgE", tone: "decision" },
          { label: "Immediate or delayed?", detail: "Delayed contact rash: patch test", tone: "decision" },
          { label: "Is skin testing safe and valid?", detail: "Asthma stable, antihistamine stopped, clear skin", tone: "decision" },
          { label: "Skin prick test with controls", detail: "3 mm or more above negative at 15-20 minutes" },
          { label: "If not suitable: specific IgE", detail: "0.35 kUA/L or more" },
          { label: "Match result with history", detail: "Match: allergy. No match: sensitisation only", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for respiratory allergy",
        steps: [
          { label: "Allergen reduction and education", detail: "Combined mite measures, no smoke" },
          { label: "Nasal steroid", detail: "Mometasone 100 micrograms each nostril daily; add antihistamine" },
          { label: "Nasal steroid plus antihistamine spray", detail: "Azelastine-fluticasone 1 spray each side twice daily" },
          { label: "Allergen immunotherapy", detail: "3-5 years; asthma must be stable", tone: "good" },
          { label: "Biologic for severe asthma", detail: "Omalizumab 75-600 mg SC every 2-4 weeks" },
        ],
      },
      {
        kind: "flow",
        heading: "Safe subcutaneous immunotherapy visit",
        steps: [
          { label: "Ask: asthma, fever, drugs, last reaction", tone: "decision" },
          { label: "Peak flow below 80% of best?", detail: "Withhold the dose", tone: "warn" },
          { label: "Check name, vial and dose; inject SC", detail: "Outer mid-upper arm, aspirate first" },
          { label: "Observe 30 minutes", detail: "Look at the arm and repeat peak flow" },
          { label: "Systemic reaction?", detail: "Adrenaline 0.5 mg IM thigh, repeat every 5 minutes", tone: "warn" },
          { label: "Home with written plan", detail: "No hard exercise for some hours", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Atopy** is an inherited tendency to make IgE to common allergens.",
            "**Sensitisation** is a positive test; **allergy** needs symptoms on exposure.",
            "House dust mite is the leading aeroallergen in Indian studies.",
            "**Immunotherapy** is the only treatment that changes the disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "IL-4 and IL-13 make B cells produce **IgE**, which coats mast cells.",
            "Allergen cross-links IgE and releases **histamine** within minutes.",
            "Eosinophils cause the late phase at 4-12 hours.",
            "Immunotherapy induces **regulatory T cells, IL-10 and IgG4**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Type I: prick test or specific IgE.",
            "Type IV: **patch test**, read at 48 and 72-96 hours.",
            "ARIA: intermittent or persistent, mild or moderate-severe.",
            "Routes of immunotherapy: subcutaneous, sublingual, venom.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Itch, sneezing and clear discharge suggest allergy.",
            "Worse on waking suggests **mite**; one season suggests pollen.",
            "Look for pale boggy turbinates, shiners and eczema.",
            "Intolerance, vasomotor rhinitis and chronic urticaria are common mimics.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Prick test: wheal **3 mm or more above negative control** at 15-20 minutes.",
            "The histamine control must be at least 3 mm, or the test is invalid.",
            "Stop newer antihistamines about **7 days** before.",
            "Specific IgE positive at **0.35 kUA/L**; drugs do not affect it.",
            "**Total IgE** also rises with worms, ABPA and eczema.",
            "Oral food challenge is the reference test for food allergy.",
            "Do not order food **IgG panels**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use several mite measures together; one alone does little.",
            "**Nasal steroid** daily is the base for persistent rhinitis.",
            "Add a second-generation antihistamine for itch and sneezing.",
            "Asthma needs an **inhaled steroid-containing** inhaler.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Consider immunotherapy when correct drugs fail and test matches history.",
            "Subcutaneous: weekly for 3-6 months, then every 4 weeks for **3-5 years**.",
            "Sublingual: daily at home after a **supervised first dose**.",
            "Stop if there is no benefit at 6-12 months.",
            "GINA 2026 asks for **FEV1 above 70%** for mite tablets in adults.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Watch every patient for **30 minutes** after an injection.",
            "Withhold the dose if peak flow is below **80% of personal best**.",
            "Anaphylaxis: **adrenaline 0.5 mg IM** into the outer thigh; repeat after 5 minutes.",
            "Give oxygen, fluids and salbutamol; steroid and antihistamine come later.",
            "On beta-blockers, give **glucagon 1-5 mg IV** if adrenaline fails.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **do not start or increase**; a tolerated maintenance dose may continue.",
            "Venom anaphylaxis: immunotherapy with 100 micrograms maintenance protects most patients.",
            "Children: immunotherapy usually from about 5 years.",
            "Never challenge after **SJS/TEN or DRESS**.",
            "Low-risk penicillin label: supervised oral challenge.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "NICE 2025 supports mite tablets for **rhinitis**, not for asthma.",
            "US approval in 2024: omalizumab for food allergy and nasal adrenaline.",
            "ARIA 2024-2025 prefers combined nasal spray over either drug alone.",
            "Check whether a **sublingual product is approved in India** before prescribing.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in allergy and immunotherapy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mometasone spray", "100 micrograms each nostril once daily", "Regular use", "Nose bleed"],
            ["Levocetirizine", "5 mg oral at night", "As needed", "Drowsiness; reduce in CKD"],
            ["SCIT", "Rising SC dose, then maintenance", "3-5 years", "Anaphylaxis; not in uncontrolled asthma"],
            ["Mite SLIT tablet", "12 SQ under tongue daily", "3 years", "Mouth itch, dysphagia"],
            ["Adrenaline 1 mg/mL", "0.01 mg/kg IM; adult 0.5 mg", "Repeat every 5 minutes", "Tremor, palpitations"],
            ["Omalizumab", "75-600 mg SC every 2-4 weeks", "Review at 4 months", "Rare anaphylaxis"],
          ],
        },
        {
          heading: "Prick test versus specific IgE",
          columns: ["Point", "Skin prick test", "Specific IgE"],
          rows: [
            ["Time", "15-20 minutes", "Days"],
            ["Positive", "3 mm above negative", "0.35 kUA/L or more"],
            ["Antihistamine", "Must stop", "No effect"],
            ["Eczema, dermographism", "Avoid", "Preferred"],
            ["Risk", "Very rare systemic reaction", "None"],
          ],
        },
        {
          heading: "Subcutaneous versus sublingual immunotherapy",
          columns: ["Point", "SCIT", "SLIT"],
          rows: [
            ["Place", "Clinic each time", "Home after first dose"],
            ["Frequency", "Weekly, then monthly", "Daily"],
            ["Serious reaction", "Uncommon", "Rarer"],
            ["Usual side effect", "Arm swelling", "Mouth itch"],
          ],
        },
      ],
      remember: [
        "**Sensitised is not allergic.**",
        "**3 mm at 15 minutes**, with controls.",
        "**30 minutes** wait, **3 years** minimum.",
        "Uncontrolled asthma is the main danger in immunotherapy.",
        "Prick for immediate, **patch for contact**.",
        "Specific IgE predicts likelihood, not severity.",
        "Adrenaline first; steroid never first.",
      ],
    },
  },
};

export default revision;
