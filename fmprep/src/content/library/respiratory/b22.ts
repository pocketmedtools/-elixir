import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <respiratory-tb-treatment-interruption>
topics.push({
  id: "respiratory-tb-treatment-interruption",
  title: "Missed Doses, Loss to Follow-up and TB Relapse",
  oneLiner: "A **treatment interruption** is any gap in anti-TB drugs; under NTEP a gap of **one month or more in drug-sensitive TB is loss to follow-up**, and the person must be traced, **re-tested with NAAT and drug susceptibility testing, and restarted on the regimen the result supports**, never on one added drug.",
  frequency: "common",
  keywords: [
    "treatment interruption",
    "missed doses",
    "loss to follow-up",
    "lost to follow-up",
    "LTFU",
    "TB relapse",
    "recurrent TB",
    "reinfection",
    "adherence",
    "99DOTS",
    "MERM",
    "video-observed therapy",
    "DOT",
    "Ni-kshay",
    "treatment supporter",
    "retreatment",
    "Category II",
    "universal DST",
    "stigma",
    "defaulter"
  ],
  sections: [
    {
      heading: "Definitions and size of the problem",
      points: [
        "**Treatment interruption** is a gap in taking anti-TB drugs, started by the patient, the doctor (side effect) or the system (no stock). [Standard teaching]",
        "**Loss to follow-up (LTFU), NTEP, drug-sensitive TB**: treatment interrupted for **one month or more**. [NTEP learning module]",
        "**LTFU, WHO 2021 definition**: treatment not started, or interrupted for **2 consecutive months or more**. State which definition you are using. [Standard teaching]",
        "**Pre-treatment loss to follow-up** is a diagnosed person who never starts treatment. It is often invisible because no treatment card exists. [Standard teaching]",
        "**Recurrent TB** is a new episode in a person earlier declared cured or treatment completed. It is either relapse or reinfection. [Standard teaching]",
        "**Relapse** is return of the same strain. **Reinfection** is a new strain. Only strain typing such as whole genome sequencing separates them. [Standard teaching]",
        "**India**: treatment success in drug-susceptible TB is reported as **94%**, and estimated deaths fell from 28 to 18 per lakh between 2015 and 2025. [WHO Global TB Report 2026]",
        "**Indian recurrence**: three pooled cohorts found **8.5 recurrences per 100 person-years**, at a median of 179 days after treatment ended. [Pooled Indian cohorts 2024]",
        "Say **person lost to follow-up**, not defaulter. The older word blames the patient for what is often a system failure. [Standard teaching]"
      ]
    },
    {
      heading: "Why people stop: causes to ask about",
      points: [
        "**Feeling well** after 2-8 weeks is the commonest reason. Symptoms go long before the bacilli do. [Standard teaching]",
        "**Side effects**: nausea, itching, joint pain, burning feet, and fear after seeing orange urine. [Standard teaching]",
        "**Work and migration**: daily-wage loss, harvest season, moving between states without a transfer. [Standard teaching]",
        "**Money**: travel, tests and lost wages, even when the drugs are free. [Standard teaching]",
        "**Alcohol, tobacco and other drug use**, and depression, each make missed doses more likely. [Standard teaching]",
        "**Stigma**: fear of losing a job, a marriage or a rented room. Women may hide treatment from the in-laws. [Standard teaching]",
        "**Health system**: stock-outs, clinic hours that clash with work, rude staff, no link between private and public care. [Standard teaching]",
        "**Disease and drug burden**: HIV, diabetes, old age, many tablets, and memory loss. [Standard teaching]",
        "**Private care**: costly drugs, changing doctors, and no one calling when a visit is missed. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism: why gaps cause relapse and resistance",
      points: [
        "**Two populations of bacilli** matter. Fast growers die in days, mainly from isoniazid. Slow or dormant bacilli (persisters) need weeks of rifampicin and pyrazinamide. [Standard teaching]",
        "**Relapse** happens when persisters survive a course that was too short or too patchy. They then multiply after the drugs stop. [Standard teaching]",
        "Stopping in the **intensive phase** is worse than stopping late, because the bacterial load is still high. [Standard teaching]",
        "**Resistance** arises when only one drug is acting. Resistant mutants already exist in a large population, and single-drug cover selects them. [Standard teaching]",
        "**How one drug ends up acting alone**: the patient takes some tablets and not others, or drugs with a long half-life outlast those with a short one during a gap. [Standard teaching]",
        "**Fixed-dose combinations** reduce selective intake but do not prevent missed days. [Standard teaching]",
        "**The post-antibiotic effect** means a single missed day in a daily regimen does little harm. Repeated gaps do. [Standard teaching]",
        "**Pooled trial data** show that missing even about 1 dose in 10 raises the chance of a poor outcome. Six months of drugs is not very forgiving. [Standard teaching]",
        "**Rifampicin taken on and off** can cause immune reactions: flu-like illness, low platelets, haemolysis and acute kidney injury. [Standard teaching]"
      ]
    },
    {
      heading: "Classifying the gap and the episode",
      points: [
        "**By length**: a few days, under one month, or one month and more. [Standard teaching]",
        "**By phase**: intensive phase (first 56 daily doses) or continuation phase (next 112 doses). The full course is **168 daily doses**. [Standard teaching]",
        "**By treatment already taken**: under one month or over one month. This helps to judge the risk of resistance. [NTEP learning module]",
        "**By cause**: patient, drug reaction, or supply. A gap ordered for hepatitis is managed by the drug-reaction protocol, not as poor adherence. [Standard teaching]",
        "**New case**: never treated, or treated for under one month. [Standard teaching]",
        "**Previously treated**: recurrent, treatment after failure, treatment after LTFU, or other previously treated. [Standard teaching]",
        "**Treatment failure** differs from relapse. In failure the test stays or becomes positive during treatment. [Standard teaching]",
        "**Drug-resistant TB** has its own rules for gaps. Do not apply the drug-sensitive table; see the Drug-resistant TB topic. [Standard teaching]"
      ]
    },
    {
      heading: "History: finding missed doses without blame",
      points: [
        "Use a normalising question: **\"Many people miss tablets. How many did you miss in the last 7 days? In the last month?\"** [Standard teaching]",
        "Ask for the **longest gap in a row**, the date it began, and the number of doses taken before it. [Standard teaching]",
        "Count strips and compare with the supply date. Check the treatment card and the **Ni-kshay adherence calendar**. [Standard teaching]",
        "Ask **which tablets** were taken. A patient who dropped the red capsule for its colour has had a different exposure. [Standard teaching]",
        "Ask **why**, with prompts: side effect, travel, money, work, alcohol, family, feeling well, no stock. [Standard teaching]",
        "Ask about **symptoms now**: cough, fever, weight loss, night sweats, haemoptysis, breathlessness. [Standard teaching]",
        "Ask about **TB contact with known drug resistance**, earlier TB episodes, and drugs bought privately, including levofloxacin. [Standard teaching]",
        "Ask about **interacting drugs** started recently: antiretrovirals, warfarin, sulfonylureas, contraceptive pills, anticonvulsants. [Standard teaching]",
        "Screen for **low mood, alcohol use and violence at home** in private. [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "**Weight** compared with the start. Loss, or failure to gain by 2 months, supports active disease or missed drugs. [Standard teaching]",
        "**Vital signs and SpO2**: fever, fast breathing and low saturation identify the ill patient who needs admission. [Standard teaching]",
        "**Chest**: new crackles or bronchial breathing suggest activity. A fibrosed upper lobe with a shifted trachea may be old scar only. [Standard teaching]",
        "**Lymph nodes, abdomen, spine and neck stiffness**: look for disease outside the lungs. [Standard teaching]",
        "**Jaundice, tender liver, rash**: a drug reaction may be the hidden reason for stopping. [Standard teaching]",
        "**Feet**: reduced vibration sense and ankle jerks suggest isoniazid neuropathy. [Standard teaching]",
        "**Vision**: test acuity and red-green colour. Blurring on ethambutol is a reason to stop it at once. [Standard teaching]",
        "**Orange-red urine** supports a recent rifampicin dose. A clear sample does not prove long non-adherence. [Standard teaching]"
      ]
    },
    {
      heading: "Differential: returning symptoms after TB treatment",
      points: [
        "**Relapse or reinfection**: cough, fever and weight loss with a positive culture. Most relapses occur in the **first year** after treatment. [Standard teaching]",
        "**Post-TB bronchiectasis**: daily sputum for months, coarse crackles, stable weight, negative TB culture. [Standard teaching]",
        "**Post-TB airflow obstruction**: breathlessness and wheeze, obstructive spirometry, no fever. [Standard teaching]",
        "**Aspergilloma or chronic pulmonary aspergillosis**: haemoptysis with a ball or thick wall in an old cavity; Aspergillus IgG is positive. [Standard teaching]",
        "**Non-tuberculous mycobacteria**: smear positive but TB NAAT negative. [Standard teaching]",
        "**Lung cancer**: smoker over 40, a new mass, clubbing or a hoarse voice, often in a scar. [Standard teaching]",
        "**Dead bacilli**: NAAT can stay positive for months or years after cure. A positive NAAT alone, with little illness, needs **culture**. [Standard teaching]",
        "**Bacterial pneumonia**: sudden onset over days, with a quick response to an ordinary antibiotic. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations before restarting",
      points: [
        "**Sputum NAAT (CBNAAT or Truenat)** with rifampicin result, on the same visit, for anyone back after one month or more or with recurrent symptoms. [Standard teaching]",
        "**Two good sputum samples**: one for NAAT and one for line probe assay and liquid culture with susceptibility testing. [Standard teaching]",
        "**Isoniazid resistance** must be looked for as well. Rifampicin-sensitive does not mean drug-sensitive. [Standard teaching]",
        "**Smear microscopy** helps in recurrence because NAAT may detect dead bacilli. Smear and culture show the present load. [Standard teaching]",
        "**Chest X-ray** compared side by side with old films. New cavity or new shadow matters more than an old scar. [Standard teaching]",
        "**HIV test and blood glucose** in every returning patient. [Standard teaching]",
        "**Liver function, creatinine and blood count** before restarting, if there was jaundice, alcohol use, HIV or old age. [Standard teaching]",
        "**Extrapulmonary disease**: repeat tissue or fluid for NAAT and culture. Do not restart on symptoms alone when sampling is possible. [Standard teaching]",
        "**Do not delay treatment** in a very ill patient. Take samples first, then treat the same day. [Standard teaching]"
      ]
    },
    {
      heading: "Restarting rules in drug-sensitive TB",
      points: [
        "**One missed day**: take the dose as soon as it is remembered that day. If the day has passed, take the usual dose next day. **Never double.** [Standard teaching]",
        "**Gap under one month**: continue the **same regimen** and complete all the planned doses. The missed doses are added at the end. [NTEP learning module]",
        "Test by NAAT even in a shorter gap if symptoms return, weight falls or the patient was smear positive late. [Standard teaching]",
        "**Gap of one month or more**: record the outcome as **lost to follow-up** and bring the person back into care. [NTEP learning module]",
        "Then re-evaluate, repeat NAAT and DST. If TB is active and sensitive to rifampicin and isoniazid, give the **full 2HRZE + 4HRE again**, as a new treatment episode. [Standard teaching]",
        "**Rifampicin resistance**: do not restart first-line drugs. Refer the same day to the district DR-TB centre. [Standard teaching]",
        "**Isoniazid resistance only**: refer for the 6-month levofloxacin-based regimen, not HRZE alone. [Standard teaching]",
        "**Well, culture-negative and nearly finished**: do not restart by reflex. Discuss with the district TB officer or chest physician, and document the decision. [Standard teaching]",
        "**American rule, for comparison**: intensive-phase gap of **14 days or more** means restart from the beginning; continuation-phase gap of 3 months or more with under 80% of doses taken also means restart. [ATS/CDC/IDSA 2016]",
        "**Never add one drug** to a failing or interrupted regimen, and **never add streptomycin** as the old Category II did. [Standard teaching]"
      ]
    },
    {
      heading: "Doses and re-introducing drugs safely",
      points: [
        "**Weigh the patient again.** The weight band may have changed since the first episode. [Standard teaching]",
        "**Intensive phase**: HRZE 75/150/400/275 mg fixed-dose tablet, once daily for 56 doses. Bands: 25-34 kg 2 tablets, 35-49 kg 3, 50-64 kg 4, 65-75 kg 5, over 75 kg 6. [Standard teaching]",
        "**Continuation phase**: HRE 75/150/275 mg, the same number of tablets, once daily for 112 doses. [Standard teaching]",
        "**Pyridoxine 10 mg daily** with isoniazid for all; 25-50 mg daily in pregnancy, diabetes, HIV, alcohol use or undernutrition. [Standard teaching]",
        "**Stopped for hepatitis**: do not restart all drugs together. Re-introduce one by one after ALT falls below 2 times normal; see the TB in special situations topic. [Standard teaching]",
        "**Stopped for rifampicin purpura, haemolysis or kidney failure**: rifampicin must **never** be given again. [Standard teaching]",
        "**Stopped for optic neuritis**: never give ethambutol again. [Standard teaching]",
        "**Nausea alone** is not a reason to stop. Give the dose with a light snack or at bedtime, and check ALT if vomiting persists. [Standard teaching]"
      ]
    },
    {
      heading: "Adherence support that works",
      points: [
        "**Start with the cause.** A reminder call does not help a person who cannot pay the bus fare. [Standard teaching]",
        "**Treatment supporter**: a trained person chosen with the patient, such as an ASHA, neighbour or family member. [Standard teaching]",
        "**Digital tools**: **99DOTS** (a free call to a number under each pill), **MERM** (a box that records opening), and **video-observed therapy**. [Standard teaching]",
        "**A tool records contact, not swallowing.** A call or an open box is a proxy, so still ask and count. [Standard teaching]",
        "**Bring a stopped patient back within 24 hours** through the supporter, ASHA, ANM or health worker. [NTEP learning module]",
        "**The medical officer** then gives intensive counselling and extra support. [NTEP learning module]",
        "**Money and food**: Ni-kshay Poshan Yojana pays **Rs 1,000 a month** for the whole treatment, and Ni-kshay Mitras may give food baskets. [Standard teaching]",
        "**Travel plan**: give a carry supply, transfer the record on Ni-kshay, and name the receiving centre before the patient leaves. [Standard teaching]",
        "**Counsel at three points**: at the start, at 2-4 weeks when the patient feels well, and at the change of phase. [Standard teaching]",
        "**Treat alcohol use and depression** alongside TB. Both are causes that can be changed. [Standard teaching]"
      ]
    },
    {
      heading: "Tracing and stigma: the family doctor's part",
      points: [
        "**Day 0-1**: phone the patient, then the supporter. Use a number the patient has agreed to. [Standard teaching]",
        "**Day 2-7**: a home visit by the ASHA or TB health visitor, in plain clothes if the patient asks. [Standard teaching]",
        "**After one week**: visit by the senior treatment supervisor or medical officer. Check the workplace, relatives and hospitals. [Standard teaching]",
        "**Protect confidentiality.** Do not name the disease to neighbours, landlord or employer. [Standard teaching]",
        "**Correct common myths**: TB is not a curse, is not spread by plates or touch, and most people on effective treatment soon become non-infectious. [Standard teaching]",
        "**Family meeting**: with consent, explain spread, cure, food, and how each member can help. Screen contacts at the same visit. [Standard teaching]",
        "**Welcome back.** The first words should be thanks for returning. Scolding causes the next gap. [Standard teaching]",
        "**Self-stigma** shows as hiding tablets, eating alone and not telling the spouse. Ask, and offer a TB survivor as a peer. [Standard teaching]",
        "**Private practitioners** must notify TB and can ask the public system to trace a missing patient. [Standard teaching]"
      ]
    },
    {
      heading: "When to admit, and special groups",
      points: [
        "**Admit** for breathlessness at rest, SpO2 below 94%, haemoptysis, confusion, severe wasting, jaundice, or inability to take oral drugs. [Standard teaching]",
        "**HIV**: restart evaluation quickly, check CD4, give co-trimoxazole, and time antiretrovirals after TB drugs. Recurrence is often **reinfection**. [Standard teaching]",
        "**HIV-negative relapse**: in a Chennai sequencing study 95% of recurrences were relapse, but in people with HIV 75% were reinfection. [Chennai WGS study 2020]",
        "**Diabetes**: control glucose. Poor control doubles the reasons for a slow response. [Standard teaching]",
        "**Pregnancy**: untreated TB is the danger. First-line drugs are safe; support her against family pressure to stop. [Standard teaching]",
        "**Children**: gaps are usually the carer's difficulty. Ask who gives the dose, and re-weigh for the dose band. [Standard teaching]",
        "**Older people**: use a pill box, treat hearing and memory problems, and involve a named carer. [Standard teaching]",
        "**Migrant workers**: give a written summary and phone numbers for the next district. [Standard teaching]",
        "**Prison or shelter residents**: arrange the handover **before** release, not after. [Standard teaching]"
      ]
    },
    {
      heading: "Relapse: risk, prevention and follow-up",
      points: [
        "**Strongest predictors**: cavity on the first X-ray with a **positive culture at 2 months**, missed doses, undernutrition, HIV, diabetes, smoking. [Standard teaching]",
        "**Smear or culture positive at 2 months**: check adherence, repeat NAAT and DST, and look for poor absorption or a wrong dose. [Standard teaching]",
        "**Weight gain under 5%** in the intensive phase in an underweight patient also predicts relapse. [Standard teaching]",
        "**After completion**: review at **6, 12, 18 and 24 months** with symptoms, weight and sputum if symptomatic. [Standard teaching]",
        "**Tell the patient** which symptoms need an early visit: cough of 2 weeks, fever, weight loss or blood in sputum. [Standard teaching]",
        "**Stop smoking** and reduce alcohol. Both lower the risk and protect the damaged lung. [Standard teaching]",
        "**Do not give preventive isoniazid** to every treated patient. Follow the current programme advice for people with HIV. [Standard teaching]",
        "**Prognosis**: a relapse with sensitive bacilli is usually curable with the same 6-month regimen taken fully. [Standard teaching]",
        "**Complications**: resistance, spread to the household, bronchiectasis, chronic respiratory failure and death. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates",
      points: [
        "**Category II is gone.** The 8-month retreatment regimen with streptomycin has been withdrawn. Previously treated patients get a regimen based on DST. [Standard teaching]",
        "**WHO 2021 outcome definitions** added sustained treatment success and one set of terms for sensitive and resistant TB. [Standard teaching]",
        "**India, drug-resistant TB**: gaps of more than two weeks in a row need review of the shorter all-oral regimen; this is a specialist decision. [WHO DR-TB guidance 2025]",
        "**India 2026**: treatment success in drug-susceptible TB was reported at 94%. A person who drops out is now the exception, so trace each one. [WHO Global TB Report 2026]",
        "**Ni-kshay Poshan Yojana** doubled to Rs 1,000 a month from November 2024. [Standard teaching]",
        "**Differentiated TB care**: screen every new patient for severity at diagnosis, and give high-risk patients closer follow-up. [Standard teaching]",
        "**Thresholds differ**: NTEP uses one month, WHO two months, and the American guideline 14 days in the intensive phase. Quote the source. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Viva: \"He missed 10 days in month 4. What do you do?\"** Find the cause, continue the same regimen, add the missed doses, and increase support. [Standard teaching]",
        "**Viva: \"He returns after 3 months, coughing.\"** Record LTFU, send NAAT and DST, test HIV and glucose, then full regimen by result. [Standard teaching]",
        "**Viva: \"Relapse or reinfection?\"** Clinically you cannot tell. Sequencing can. Management is the same: test, then treat by susceptibility. [Standard teaching]",
        "**Viva: \"NAAT positive one year after cure, no symptoms?\"** Likely dead bacilli. Send smear and culture before treating. [Standard teaching]",
        "**Common mistake**: restarting HRZE without a rifampicin result. [Standard teaching]",
        "**Common mistake**: adding levofloxacin alone to HRZE because the patient is not improving. [Standard teaching]",
        "**Common mistake**: calling every old scar with cough a relapse. Do culture and spirometry, and think of aspergillosis. [Standard teaching]",
        "**Score more** by adding contact screening, notification, nutrition support and stigma to any management answer. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "What to do by length of gap (drug-sensitive TB, NTEP)",
      columns: [
        "Gap",
        "First action",
        "Tests",
        "Treatment"
      ],
      rows: [
        [
          "One or two days",
          "Ask why; reassure",
          "None if well",
          "Next usual dose; never double"
        ],
        [
          "Under one month",
          "Phone or visit within 24 hours; fix the cause",
          "NAAT if symptoms, weight loss or late positive smear",
          "Same regimen; add missed doses at the end"
        ],
        [
          "One month or more",
          "Record lost to follow-up; medical officer review",
          "NAAT, LPA or culture DST, X-ray, HIV, glucose",
          "If active and sensitive: full 2HRZE + 4HRE again"
        ],
        [
          "Any gap, rifampicin resistant",
          "Same-day referral",
          "Second-line DST",
          "DR-TB centre regimen"
        ],
        [
          "Any gap, very ill",
          "Admit",
          "Samples first",
          "Start treatment the same day"
        ]
      ]
    },
    {
      heading: "Three sets of rules compared",
      columns: [
        "Source",
        "Loss to follow-up or restart point",
        "Notes"
      ],
      rows: [
        [
          "NTEP, drug-sensitive TB",
          "One month or more",
          "Use this in Indian practice"
        ],
        [
          "WHO 2021 definitions",
          "Two consecutive months or more",
          "Used for global reporting"
        ],
        [
          "ATS/CDC/IDSA 2016",
          "Intensive phase: 14 days or more",
          "Restart from day one"
        ],
        [
          "ATS/CDC/IDSA 2016",
          "Continuation phase: 3 months or more with under 80% of doses",
          "Restart from the intensive phase"
        ]
      ]
    },
    {
      heading: "Drug table: regimen on return, rifampicin and isoniazid sensitive",
      columns: [
        "Drug",
        "Dose and route",
        "Duration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Isoniazid",
          "5 mg/kg (max 300 mg) oral daily, in FDC",
          "6 months",
          "Hepatitis, neuropathy; raises phenytoin level"
        ],
        [
          "Rifampicin",
          "10 mg/kg (max 600 mg) oral daily, in FDC",
          "6 months",
          "Hepatitis, orange urine; purpura or haemolysis means never again"
        ],
        [
          "Pyrazinamide",
          "25 mg/kg oral daily, in FDC",
          "First 2 months",
          "Hepatitis, raised uric acid, joint pain"
        ],
        [
          "Ethambutol",
          "15 mg/kg oral daily, in FDC",
          "6 months in India",
          "Optic neuritis; reduce frequency in kidney failure"
        ],
        [
          "Pyridoxine",
          "10 mg oral daily; 25-50 mg if high risk",
          "With isoniazid",
          "Very high long-term doses cause neuropathy"
        ],
        [
          "Metoclopramide",
          "10 mg oral, 30 minutes before the dose if needed",
          "Up to 5 days",
          "Dystonia; check ALT if vomiting persists"
        ]
      ]
    },
    {
      heading: "Relapse and its mimics",
      columns: [
        "Condition",
        "Clue",
        "Test that settles it"
      ],
      rows: [
        [
          "Relapse or reinfection",
          "Fever, weight loss, new shadow",
          "Culture with DST"
        ],
        [
          "Dead bacilli after cure",
          "Few symptoms, low bacterial load on NAAT",
          "Negative smear and culture"
        ],
        [
          "Post-TB bronchiectasis",
          "Daily sputum, coarse crackles, stable weight",
          "High-resolution CT"
        ],
        [
          "Chronic pulmonary aspergillosis",
          "Haemoptysis, thick-walled cavity",
          "Aspergillus IgG and CT"
        ],
        [
          "Non-tuberculous mycobacteria",
          "Smear positive, TB NAAT negative",
          "Culture and species identification"
        ],
        [
          "Lung cancer",
          "Smoker, mass, clubbing",
          "CT and biopsy"
        ],
        [
          "Post-TB airflow obstruction",
          "Breathless, no fever",
          "Spirometry"
        ]
      ]
    },
    {
      heading: "Cause of the gap and the matching answer",
      columns: [
        "Cause",
        "What to offer"
      ],
      rows: [
        [
          "Feels cured",
          "Explain sleeping bacilli and relapse in simple words"
        ],
        [
          "Side effect",
          "Same-day review; treat or refer"
        ],
        [
          "Daily wages",
          "Evening or home dose, monthly supply, NPY payment"
        ],
        [
          "Migration",
          "Ni-kshay transfer, carry supply, named receiving centre"
        ],
        [
          "Alcohol",
          "Brief advice, treatment, morning supervised dose"
        ],
        [
          "Stigma",
          "Private counselling, peer supporter, family meeting with consent"
        ],
        [
          "Forgetting",
          "Fixed daily time, alarm, MERM or 99DOTS"
        ],
        [
          "No stock",
          "Call the TB unit; never split or stop a drug"
        ]
      ]
    }
  ],
  redFlags: [
    "Haemoptysis of any large amount, or repeated small bleeds",
    "SpO2 below 94%, breathlessness at rest or respiratory rate 30 or more",
    "Headache, vomiting, confusion or neck stiffness (possible TB meningitis)",
    "Jaundice, persistent vomiting or bleeding on anti-TB drugs",
    "Rifampicin resistance on NAAT, or contact with a drug-resistant case",
    "Purpura, dark urine or low urine output after restarting rifampicin",
    "Severe wasting (BMI below 16) or inability to eat or take tablets",
    "Return with HIV and fever, or a child under 5 with symptoms in the house"
  ],
  pearls: [
    "**One month is the Indian line**: under it continue and complete; at or over it record loss to follow-up, re-test and decide.",
    "**Test before you restart**: NAAT with rifampicin result, then isoniazid result and culture.",
    "**Never add a single drug to a failing regimen.** You only teach the bacilli resistance.",
    "**168 daily doses**: 56 intensive and 112 continuation. Count doses, not months.",
    "**A positive NAAT after cure may be dead DNA.** Culture decides.",
    "**Most relapses come in the first year**, so review at 6 and 12 months, then 18 and 24.",
    "**Cavity plus positive culture at 2 months** is the classic relapse predictor.",
    "**Rifampicin purpura means never rifampicin again.**",
    "**Ask WHY**: **W**ork and wages, **H**ealth effects of drugs, **Y**our family and stigma."
  ],
  mcqs: [
    {
      id: "respiratory-tb-treatment-interruption-q1",
      stem: "A man with drug-sensitive pulmonary TB in month 4 missed 12 consecutive days because he went home for a wedding. He is well and gaining weight. What is the right step under NTEP?",
      options: [
        "Restart 2HRZE from day one",
        "Continue the same regimen and complete all missed doses",
        "Add levofloxacin to the present drugs",
        "Record him as lost to follow-up"
      ],
      answer: 1,
      explanation: "A gap under one month in a well patient is managed by continuing the same regimen and completing the planned doses. Restarting wastes four good months, a single added drug invites resistance, and loss to follow-up needs a gap of one month or more.",
      difficulty: "easy"
    },
    {
      id: "respiratory-tb-treatment-interruption-q2",
      stem: "A woman stopped anti-TB drugs after 6 weeks and returns 3 months later with cough and fever. Which action comes first?",
      options: [
        "Give the old Category II regimen with streptomycin",
        "Restart 2HRZE and review in 2 months",
        "Give amoxicillin for 2 weeks",
        "Send sputum for NAAT with rifampicin result and further DST"
      ],
      answer: 3,
      explanation: "She is lost to follow-up with active symptoms, so resistance must be checked before the regimen is chosen. Category II has been withdrawn, blind HRZE may be effective single-drug treatment if resistance exists, and an antibiotic trial delays diagnosis.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-tb-treatment-interruption-q3",
      stem: "A man completed TB treatment 10 months ago. A pre-employment sputum NAAT is positive at very low level. He has no symptoms and his X-ray scar is unchanged. What is the best next step?",
      options: [
        "Smear and culture before any treatment",
        "Start 2HRZE + 4HRE today",
        "Refer directly for bedaquiline",
        "Declare treatment failure"
      ],
      answer: 0,
      explanation: "NAAT can detect DNA from dead bacilli long after cure. Smear and culture show whether live bacilli are present. Treating at once exposes him to drugs without proof, there is no resistance result to justify bedaquiline, and failure is a label used during treatment.",
      difficulty: "hard"
    },
    {
      id: "respiratory-tb-treatment-interruption-q4",
      stem: "Which finding best predicts relapse after a standard 6-month regimen?",
      options: [
        "Orange urine through treatment",
        "Raised uric acid at 1 month",
        "Cavity on first X-ray with positive culture at 2 months",
        "Mild nausea in the first week"
      ],
      answer: 2,
      explanation: "Cavitation marks a high bacterial load and a positive 2-month culture shows slow sterilisation; together they carry the highest relapse risk. Orange urine shows rifampicin intake, and raised uric acid and early nausea are drug effects without prognostic meaning.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-tb-treatment-interruption-q5",
      stem: "A patient takes rifampicin irregularly. After restarting, she develops purpura with a platelet count of 18,000/microlitre. What is correct?",
      options: [
        "Restart rifampicin at half dose when platelets recover",
        "Stop rifampicin and never give it again",
        "Continue and add prednisolone",
        "Change to alternate-day rifampicin"
      ],
      answer: 1,
      explanation: "Intermittent rifampicin can trigger immune thrombocytopenia. Re-exposure, even at a low dose, can cause fatal bleeding, so the drug is stopped for life. Alternate-day dosing is the pattern that causes the reaction, and steroid cover does not make it safe.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "respiratory-tb-treatment-interruption-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "A 34-year-old migrant worker on treatment for drug-sensitive pulmonary TB stopped his drugs after 2 months and returns 6 weeks later with cough. Define loss to follow-up. Discuss his evaluation, treatment and the steps you will take to prevent another interruption.",
      openingLines: [
        "Under NTEP, a person with drug-sensitive TB whose treatment is interrupted for one month or more is lost to follow-up.",
        "He needs re-testing with drug susceptibility before treatment, and the reason for stopping must be corrected."
      ],
      answer: [
        {
          heading: "Definition and importance",
          points: [
            "NTEP: gap of one month or more in drug-sensitive TB; WHO: two consecutive months or more.",
            "Gaps let persisting bacilli regrow (relapse) and select resistant mutants.",
            "He may also be infecting his household and co-workers."
          ]
        },
        {
          heading: "Assessment",
          points: [
            "Doses taken, date and length of gap, which tablets, and the reason for stopping.",
            "Symptoms, weight, SpO2, jaundice, neuropathy, vision.",
            "Alcohol, mood, HIV and diabetes risk, contact with drug-resistant TB."
          ]
        },
        {
          heading: "Investigations",
          points: [
            "Sputum NAAT with rifampicin result the same day; second sample for LPA and culture DST.",
            "Chest X-ray compared with old films.",
            "HIV, glucose, liver function and creatinine."
          ]
        },
        {
          heading: "Treatment by result",
          points: [
            "Sensitive to rifampicin and isoniazid: full 2HRZE + 4HRE by today's weight, with pyridoxine.",
            "Isoniazid resistant or rifampicin resistant: refer to the DR-TB centre for the right regimen.",
            "No single added drug and no streptomycin retreatment regimen.",
            "Record loss to follow-up for the old episode and register the new one on Ni-kshay."
          ]
        },
        {
          heading: "Preventing another gap",
          points: [
            "Agree on a supporter, a fixed time, and 99DOTS, MERM or video-observed therapy.",
            "Rs 1,000 a month under Ni-kshay Poshan Yojana, food support and sick-leave letter.",
            "Transfer plan and carry supply before he travels; phone and home visit within 24 hours of a missed dose."
          ]
        },
        {
          heading: "Family, follow-up and referral",
          points: [
            "Screen household contacts and offer preventive treatment where eligible.",
            "Sputum at end of intensive phase and end of treatment; review at 6, 12, 18 and 24 months.",
            "Admit for haemoptysis, hypoxia, confusion or jaundice."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: length of gap, NAAT and DST result, then regimen"
      ],
      markSplit: [
        {
          part: "Definition and importance",
          marks: 1.5
        },
        {
          part: "Assessment and investigations",
          marks: 3
        },
        {
          part: "Treatment by result",
          marks: 3
        },
        {
          part: "Prevention and follow-up",
          marks: 2.5
        }
      ],
      keywords: [
        "loss to follow-up",
        "one month",
        "NAAT",
        "DST",
        "2HRZE + 4HRE",
        "treatment supporter",
        "Ni-kshay"
      ]
    },
    {
      id: "respiratory-tb-treatment-interruption-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on recurrence of TB after completed treatment.",
      openingLines: [
        "Recurrent TB is a new episode in a person earlier declared cured or treatment completed.",
        "It is due to relapse of the old strain or reinfection with a new one."
      ],
      answer: [
        {
          heading: "Relapse and reinfection",
          points: [
            "Relapse: same strain, usually within the first year, from surviving persisters.",
            "Reinfection: new strain, commoner in people with HIV; only sequencing separates the two."
          ]
        },
        {
          heading: "Risk factors",
          points: [
            "Cavity with positive 2-month culture, missed doses, undernutrition, HIV, diabetes, smoking."
          ]
        },
        {
          heading: "Mimics",
          points: [
            "Post-TB bronchiectasis, aspergillosis, non-tuberculous mycobacteria, cancer.",
            "NAAT positive from dead bacilli."
          ]
        },
        {
          heading: "Tests and treatment",
          points: [
            "NAAT with rifampicin result, smear, culture and full DST, X-ray compared with old films.",
            "Sensitive: 2HRZE + 4HRE. Resistant: DR-TB centre."
          ]
        },
        {
          heading: "Prevention",
          points: [
            "Full doses, nutrition, glucose control, stopping smoking.",
            "Review at 6, 12, 18 and 24 months."
          ]
        }
      ],
      mustDraw: [
        "Table: relapse versus reinfection versus dead bacilli"
      ],
      markSplit: [
        {
          part: "Definition and types",
          marks: 1.5
        },
        {
          part: "Risk factors and mimics",
          marks: 1.5
        },
        {
          part: "Tests and treatment",
          marks: 1.5
        },
        {
          part: "Prevention",
          marks: 0.5
        }
      ],
      keywords: [
        "relapse",
        "reinfection",
        "persisters",
        "culture",
        "DST"
      ]
    }
  ],
  references: [
    "NTEP learning module: Management of Treatment Interruption (ntep.in; Central TB Division, MoHFW)",
    "ICMR Standard Treatment Workflow: Tuberculosis (NTEP), 2022",
    "National Guidelines for Management of Drug-Resistant TB, Central TB Division, MoHFW, 2024",
    "WHO meeting report: definitional reporting framework for TB, 2021 update",
    "ATS/CDC/IDSA Clinical Practice Guidelines: Treatment of Drug-Susceptible Tuberculosis, 2016",
    "WHO Global Tuberculosis Report 2026",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025"
  ]
});
// </respiratory-tb-treatment-interruption>
// <respiratory-montelukast-theophylline-oral>
topics.push({
  id: "respiratory-montelukast-theophylline-oral",
  title: "Montelukast, Theophylline and Oral Drugs in Airway Disease",
  oneLiner: "Oral drugs are **add-ons, not substitutes for inhalers**: **montelukast** has a small role in asthma with a **neuropsychiatric warning**, **theophylline and oral salbutamol** give little benefit for real toxicity, and **roflumilast or azithromycin** are kept for selected COPD patients who keep having exacerbations.",
  frequency: "common",
  keywords: [
    "montelukast",
    "leukotriene receptor antagonist",
    "LTRA",
    "theophylline",
    "aminophylline",
    "doxofylline",
    "acebrophylline",
    "etofylline",
    "Deriphyllin",
    "oral salbutamol",
    "levosalbutamol syrup",
    "bambuterol",
    "terbutaline",
    "roflumilast",
    "PDE4 inhibitor",
    "azithromycin prophylaxis",
    "neuropsychiatric warning",
    "theophylline toxicity",
    "CYP1A2",
    "fixed-dose combinations"
  ],
  sections: [
    {
      heading: "Overview: where oral drugs fit",
      points: [
        "**Inhaled treatment is the base** of asthma and COPD care. It puts a small dose on the airway; a tablet has to pass through the whole body. [Standard teaching]",
        "**Asthma**: every patient needs an **ICS-containing inhaler**. No oral bronchodilator treats the inflammation. [Standard teaching]",
        "**COPD**: long-acting inhaled bronchodilators come first. Oral drugs are for selected patients with repeated exacerbations. [Standard teaching]",
        "**Four groups to know**: leukotriene receptor antagonists, methylxanthines, oral beta2-agonists, and exacerbation-preventing drugs (roflumilast, azithromycin). [Standard teaching]",
        "**In Indian practice** oral salbutamol, etofylline-theophylline, doxofylline and montelukast-antihistamine tablets are used widely, often because families fear inhalers. [Standard teaching]",
        "**Three questions before any oral airway drug**: Is the diagnosis proved? Is the inhaler used correctly every day? What will this tablet add? [Standard teaching]",
        "**Oral corticosteroids** are rescue drugs for attacks, not maintenance. See the Acute severe asthma and AECOPD topics. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanisms that explain effect and harm",
      points: [
        "**Montelukast** blocks the **CysLT1 receptor**. Leukotrienes C4, D4 and E4 cause bronchospasm, mucosal swelling, mucus and eosinophil entry. [Standard teaching]",
        "It blocks **one mediator**; ICS switch off many. This is why ICS work better. [Standard teaching]",
        "**Theophylline** weakly blocks **phosphodiesterase** (raises cyclic AMP, relaxes muscle) and blocks **adenosine receptors**. [Standard teaching]",
        "**Adenosine blockade explains the toxicity**: tachycardia, arrhythmia, tremor, seizures and diuresis. [Standard teaching]",
        "**Low-dose theophylline** was thought to restore histone deacetylase-2 and make steroids work better. Large trials did not show clinical gain. [Standard teaching]",
        "**Doxofylline** has less adenosine receptor binding, so fewer cardiac and stomach effects are expected. It is still a weak bronchodilator. [Standard teaching]",
        "**Oral beta2-agonists** act on beta2 receptors everywhere: tremor from skeletal muscle, fast heart by reflex and direct effect, low potassium from entry into cells. [Standard teaching]",
        "**Roflumilast** blocks **PDE4** in neutrophils and other inflammatory cells. It reduces inflammation; it is not a bronchodilator. [Standard teaching]",
        "**Azithromycin** at low long-term dose works mainly by calming neutrophilic inflammation and changing mucus and airway bacteria. [Standard teaching]"
      ]
    },
    {
      heading: "Montelukast: real indications",
      points: [
        "**Asthma, alternative controller**: for a patient who truly cannot or will not use ICS. Tell them it is **less effective than ICS**, especially for preventing attacks. [Standard teaching]",
        "**Asthma, add-on**: to ICS or ICS-LABA when control is incomplete and technique and adherence are already good. [Standard teaching]",
        "**Aspirin-exacerbated respiratory disease**: leukotrienes are high, so the drug may help. It does **not** make NSAIDs safe. [Standard teaching]",
        "**Exercise-induced symptoms**: 10 mg at least 2 hours before exercise is an option; as-needed ICS-formoterol is usually better. [Standard teaching]",
        "**Asthma with allergic rhinitis**: may help both, but a nasal steroid is the main drug for the nose. [Standard teaching]",
        "**Children 6 months to 5 years**: a second choice after low-dose ICS for frequent wheeze. [Standard teaching]",
        "**Not indicated**: acute attack, simple cold, cough without asthma, COPD, acute bronchitis or bronchiolitis. [Standard teaching]",
        "**Allergic rhinitis alone**: keep for patients who fail or cannot take other treatment, because of the boxed warning. [FDA 2020]",
        "**Stop if no benefit after 4-8 weeks.** Many patients take it for years without anyone checking. [Standard teaching]"
      ]
    },
    {
      heading: "Montelukast: neuropsychiatric warning",
      points: [
        "**Boxed warning**: the FDA added its strongest warning in **March 2020** for serious behaviour and mood changes. [FDA 2020]",
        "**UK review 2024**: the regulator kept the overall view of risk but asked for more prominent warnings in all patient leaflets. [MHRA 2024]",
        "**All ages are affected.** Behaviour change, depression and suicidality have been reported in adults, adolescents and children. [UK product label 2026]",
        "**What to look for**: nightmares, sleep-walking, irritability, aggression, anxiety, low mood, new stammer or tics, obsessive symptoms, hallucinations, suicidal thoughts. [Standard teaching]",
        "**Timing**: often within days to weeks of starting, but it may begin later. Symptoms usually settle after stopping; some persist. [Standard teaching]",
        "**Before prescribing**: ask about past mental illness, sleep and self-harm. Explain the warning to the patient and carer, and write that you did. [Standard teaching]",
        "**If symptoms appear**: **stop the drug the same day**, assess suicide risk, and do not restart. Keep the asthma covered with ICS. [Standard teaching]",
        "**Do not explain it away** as exam stress or bad parenting. Ask about the tablet first. [Standard teaching]",
        "**Large cohort studies conflict** on how much the drug raises the risk. The advice to warn and watch does not depend on the exact size. [Standard teaching]"
      ]
    },
    {
      heading: "Montelukast: other safety and practical points",
      points: [
        "**Once daily in the evening** for asthma, with or without food. For rhinitis alone the time may suit the patient. [Standard teaching]",
        "**Kidney disease**: no dose change. **Mild to moderate liver disease**: no change; avoid in active hepatitis. [Standard teaching]",
        "**Common effects**: headache, abdominal pain, thirst, mild rise in liver enzymes. [Standard teaching]",
        "**Eosinophilic granulomatosis with polyangiitis** may appear when steroids are reduced after starting it. Think of it with new neuropathy, purpura or marked eosinophilia. [Standard teaching]",
        "**Interactions are few**: rifampicin, phenytoin and phenobarbital lower its level; gemfibrozil raises it. [Standard teaching]",
        "**Pregnancy**: no clear pattern of birth defects. Continue only if it clearly helped before; ICS remains the main drug. [Standard teaching]",
        "**Chewable tablets** may contain aspartame, which matters in phenylketonuria. [Standard teaching]",
        "**Fixed-dose tablets** with levocetirizine, fexofenadine, or ambroxol and acebrophylline hide the drug. Ask to see the strip. [Standard teaching]"
      ]
    },
    {
      heading: "Theophylline group: what is left of it",
      points: [
        "**Asthma**: sustained-release theophylline is a weak add-on with frequent side effects. It is not a routine choice at any step. [Standard teaching]",
        "**COPD**: a small bronchodilator effect only. Use it only when long-acting inhaled drugs cannot be obtained or afforded. [Standard teaching]",
        "**TWICS trial**: low-dose theophylline added to ICS in about 1,570 people with COPD did not reduce exacerbations (2.24 versus 2.23 a year). [TWICS, JAMA 2018]",
        "**Acute asthma or COPD attack**: **do not give IV aminophylline routinely**. It adds vomiting and arrhythmia with little gain. [Standard teaching]",
        "**Doxofylline** 400 mg twice daily is often sold as safe. It is better tolerated, but evidence that it prevents attacks is weak. [Standard teaching]",
        "**Acebrophylline** joins a theophylline derivative to ambroxol. The same cautions apply, and good outcome evidence is lacking. [Standard teaching]",
        "**Etofylline-theophylline** (such as Deriphyllin) by injection in every breathless patient is an old habit without support. [Standard teaching]",
        "**Patient already taking theophylline**: ask about symptoms of toxicity, smoking, new antibiotics. Do not add aminophylline on top. [Standard teaching]"
      ]
    },
    {
      heading: "Theophylline: levels and clearance",
      points: [
        "**Target level**: 5-15 mg/L is now preferred; older texts give 10-20 mg/L. **Toxicity is common above 20 mg/L** and can occur below it. [Standard teaching]",
        "**Sampling**: at steady state, after about 3 days of a fixed dose; 4-8 hours after a sustained-release tablet. [Standard teaching]",
        "**Metabolism**: liver, mainly **CYP1A2**. The metabolism saturates, so a small dose rise may cause a large jump in level. [Standard teaching]",
        "**Clearance falls (level rises)**: old age, heart failure, cirrhosis, high fever, viral illness, third trimester. [Standard teaching]",
        "**Clearance rises (level falls)**: cigarette or bidi smoking, rifampicin, phenytoin, carbamazepine. [Standard teaching]",
        "**Stopping smoking raises the level.** Reduce the dose by about **one quarter to one third** in the first week and re-check. [Standard teaching]",
        "**Smoke induces the enzyme, not nicotine.** Nicotine replacement does not keep the level down. [Standard teaching]",
        "**Do not crush or chew** sustained-release tablets; the whole dose is released at once. [Standard teaching]"
      ]
    },
    {
      heading: "Theophylline toxicity: recognition",
      points: [
        "**Early**: nausea, **repeated vomiting**, tremor, headache, insomnia, palpitation. [Standard teaching]",
        "**Severe**: ventricular or supraventricular arrhythmia, hypotension, **seizures**. A seizure may be the **first sign** in chronic toxicity. [Standard teaching]",
        "**Metabolic clue**: low potassium, high glucose, lactic acidosis, low phosphate. These are marked in acute overdose. [Standard teaching]",
        "**Acute overdose**: vomiting and low potassium stand out; harm relates to a very high level. [Standard teaching]",
        "**Chronic toxicity**: older patient, new interacting drug or illness, potassium often normal, seizures at a **lower** level. [Standard teaching]",
        "**Typical Indian story**: an elderly man on theophylline tablets is given **ciprofloxacin** for fever and comes back vomiting, then has a seizure. [Standard teaching]",
        "**Sustained-release tablets** may peak **12 hours or more** later. One early level can mislead; repeat every 2-4 hours. [Standard teaching]",
        "**Differential**: sepsis, salbutamol excess, digoxin toxicity, thyrotoxicosis, alcohol withdrawal. [Standard teaching]"
      ]
    },
    {
      heading: "Theophylline toxicity: management",
      points: [
        "**Stop the drug, admit, and monitor ECG.** Secure airway, breathing and circulation; get a level, potassium, glucose and blood gas. [Standard teaching]",
        "**Activated charcoal** 1 g/kg (50 g in adults) by mouth if awake with a safe airway, then **25-50 g every 4 hours**. It clears drug even after absorption. [Standard teaching]",
        "**Vomiting**: ondansetron 4-8 mg IV. Avoid metoclopramide in high dose, which may lower the seizure threshold. [Standard teaching]",
        "**Seizures**: lorazepam 4 mg IV, or midazolam 10 mg IM; then phenobarbital. **Phenytoin does not work** and should be avoided. [Standard teaching]",
        "**Low potassium**: replace carefully. It has moved into cells, and rebound high potassium may follow. [Standard teaching]",
        "**Fast supraventricular rhythm**: a short-acting beta-blocker (esmolol) in ICU; caution in asthma. Adenosine is often ineffective. [Standard teaching]",
        "**Hypotension**: fluids, then noradrenaline. [Standard teaching]",
        "**Haemodialysis**: seizures, life-threatening arrhythmia, shock, a level **above 100 mg/L** in acute overdose, or a level still rising despite treatment. [Standard teaching]",
        "**Chronic toxicity**: use a lower line for dialysis, about **60 mg/L**, and about 50 mg/L in people over 60 years. [Standard teaching]"
      ]
    },
    {
      heading: "Interactions to check every time",
      points: [
        "**Theophylline with ciprofloxacin**: level may double. Use another antibiotic, or cut the dose and monitor. [Standard teaching]",
        "**Theophylline with erythromycin or clarithromycin**: level rises. Azithromycin and doxycycline have little effect. [Standard teaching]",
        "**Theophylline with fluvoxamine**: avoid. Cimetidine, allopurinol in high dose and oral contraceptives also raise the level. [Standard teaching]",
        "**Theophylline with rifampicin**: level falls in TB treatment and **rises again when TB drugs stop**. [Standard teaching]",
        "**Theophylline with beta2-agonist and steroid**: potassium falls further. Check it in an attack. [Standard teaching]",
        "**Theophylline with beta-blocker**: each blocks the other, and bronchospasm may follow. [Standard teaching]",
        "**Azithromycin with QT-prolonging drugs**: ondansetron, haloperidol, amiodarone, some antimalarials. Do an ECG. [Standard teaching]",
        "**Roflumilast with rifampicin or carbamazepine**: level falls, so avoid. **With theophylline**: do not combine; both inhibit phosphodiesterase. [Standard teaching]",
        "**Oral salbutamol with digoxin, diuretics or tricyclics**: arrhythmia risk. [Standard teaching]"
      ]
    },
    {
      heading: "Oral salbutamol and other oral beta2-agonists",
      points: [
        "**Why it is worse than the inhaler**: 2-4 mg by mouth against 100-200 mcg inhaled. The dose is about 20 times higher, onset is about **30 minutes** against 5, and side effects are more. [Standard teaching]",
        "**Misuse in India**: syrups for every coughing child, and tablets bought for years by adults with untreated asthma. [Standard teaching]",
        "**Oral salbutamol does not treat ordinary cough** or acute bronchitis without airflow obstruction. [Standard teaching]",
        "**Harm**: tremor, palpitation, restlessness, poor sleep, cramps, low potassium; angina or arrhythmia in heart disease. [Standard teaching]",
        "**Hidden harm**: the family believes asthma is treated, so ICS is never started. This is **SABA-only treatment** in a bottle. [Standard teaching]",
        "**Bambuterol and terbutaline tablets** share the same problems. A long-acting tablet without ICS is still LABA without ICS. [Standard teaching]",
        "**Theophylline-salbutamol combinations** add two causes of fast heart rate together. [Standard teaching]",
        "**Switching**: teach inhaler with spacer in the clinic, let the family see the effect, then stop the syrup or tablet. [Standard teaching]",
        "**If no inhaler can be had at all**, use the lowest oral dose for the shortest time and arrange an inhaler. [Standard teaching]"
      ]
    },
    {
      heading: "Roflumilast and azithromycin in COPD",
      points: [
        "**First check**: diagnosis by spirometry, technique, adherence, smoking, home smoke, vaccines, and blood eosinophils. See the COPD topic for the inhaler ladder. [Standard teaching]",
        "**Roflumilast fits**: **FEV1 below 50%**, **chronic bronchitis**, and exacerbations despite LABA-LAMA or triple therapy, best with an earlier admission. [Standard teaching]",
        "**Start roflumilast at 250 mcg daily for 4 weeks**, then 500 mcg daily. The low start improves tolerance; it is not the treatment dose. [Standard teaching]",
        "**Roflumilast harms**: diarrhoea, nausea, **weight loss**, headache, insomnia, anxiety and depression. Weigh at every visit. [Standard teaching]",
        "**Do not give roflumilast** in moderate or severe liver disease (Child-Pugh B or C), or with a history of depression with suicidal thoughts. Avoid it in the underweight. [Standard teaching]",
        "**Azithromycin 250 mg daily or 500 mg three times a week** for one year lowers exacerbations, mainly in people who **no longer smoke**. [Standard teaching]",
        "**Before azithromycin**: ECG for QTc, hearing history, liver tests, and **sputum for TB and non-tuberculous mycobacteria**. [Standard teaching]",
        "**Stop azithromycin** for hearing loss, tinnitus, QTc above 500 ms, or no benefit at 6-12 months. [Standard teaching]",
        "**In asthma**, azithromycin 500 mg three times a week is a specialist add-on for severe disease only. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups",
      points: [
        "**Children**: ask parents about sleep, anger and mood on montelukast. Avoid theophylline; levels swing with fever and viral illness. [Standard teaching]",
        "**Older adults**: theophylline is a high-risk drug. Clearance is low, and heart disease and interacting drugs are common. [Standard teaching]",
        "**Pregnancy**: keep ICS and inhaled drugs. Theophylline clearance falls late in pregnancy, and the baby may be jittery. [Standard teaching]",
        "**Breastfeeding**: inhaled drugs are preferred. Avoid roflumilast. [Standard teaching]",
        "**Heart disease**: avoid theophylline and oral beta2-agonists in recent infarction, arrhythmia or unstable angina. [Standard teaching]",
        "**Epilepsy**: avoid theophylline. It lowers the seizure threshold. [Standard teaching]",
        "**Liver disease**: halve theophylline or avoid it; avoid roflumilast in Child-Pugh B or C. [Standard teaching]",
        "**TB suspects**: do not start long-term azithromycin or repeated fluoroquinolone. They can mask disease and breed resistance. [Standard teaching]",
        "**Low-income patients**: generic beclometasone or budesonide-formoterol inhalers from a public pharmacy or Jan Aushadhi store may cost less than long-term branded tablets. [Standard teaching]"
      ]
    },
    {
      heading: "OPD plan: deprescribing and follow-up",
      points: [
        "**Step 1**: list every tablet and syrup, including injections from the local clinic. [Standard teaching]",
        "**Step 2**: prove the diagnosis with spirometry or peak-flow variability. [Standard teaching]",
        "**Step 3**: start or correct the inhaler. Watch the technique. [Standard teaching]",
        "**Step 4**: stop oral salbutamol first, then theophylline. A low maintenance dose can be stopped without tapering once inhalers are working; review in 2-4 weeks. [Standard teaching]",
        "**Step 5**: give montelukast a fixed 4-8 week trial with a written end date. [Standard teaching]",
        "**Follow-up**: montelukast at 2-4 weeks for mood and sleep; roflumilast at 4 and 12 weeks for weight and mood; azithromycin at 1, 3 and 6 months. [Standard teaching]",
        "**Refer** for uncontrolled asthma on medium-dose ICS-LABA, 2 or more steroid courses a year, or COPD exacerbations on triple therapy. [Standard teaching]",
        "**Emergency referral** for seizure, arrhythmia, repeated vomiting on theophylline, or suicidal thoughts on montelukast. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates",
      points: [
        "**FDA 2020**: boxed warning for montelukast. [FDA 2020]",
        "**MHRA 2024**: warnings made more prominent; patients and carers told to seek help at once if symptoms appear. [MHRA 2024]",
        "**GINA 2026** keeps the main message: never treat with a short-acting beta-agonist alone, and prefer as-needed ICS-formoterol. [GINA 2026 summary]",
        "**GOLD 2026 and 2027** favour a long-acting muscarinic antagonist to start in group A, which leaves still less room for oral bronchodilators. [GOLD 2026 and 2027 summaries]",
        "**Dupilumab and mepolizumab** are now options in eosinophilic COPD that still flares on triple therapy. Roflumilast and azithromycin suit the low-eosinophil patient better. [GOLD 2027 summary]",
        "**Theophylline trials** have ended the hope that a low dose adds benefit to ICS in COPD. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Viva: \"Why is ICS better than montelukast?\"** It suppresses many inflammatory genes, lowers attacks more, and acts locally. [Standard teaching]",
        "**Viva: \"A child on montelukast has nightmares.\"** Stop it today, assess mood and safety, use ICS, report the reaction to the pharmacovigilance programme (PvPI). [Standard teaching]",
        "**Viva: \"Which antibiotic is unsafe with theophylline?\"** Ciprofloxacin, erythromycin and clarithromycin. [Standard teaching]",
        "**Viva: \"Which anticonvulsant in theophylline seizures?\"** A benzodiazepine, then phenobarbital. Not phenytoin. [Standard teaching]",
        "**Viva: \"He stopped smoking; what of his theophylline?\"** Level rises. Cut by one quarter to one third. [Standard teaching]",
        "**Common mistake**: writing Deriphyllin injection in the plan for acute asthma. [Standard teaching]",
        "**Common mistake**: calling roflumilast a bronchodilator. [Standard teaching]",
        "**Common mistake**: starting azithromycin prophylaxis before excluding TB and checking QTc. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Oral airway drugs: doses and cautions",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Montelukast",
          "Oral at night: 10 mg from 15 years; 5 mg at 6-14 years; 4 mg at 6 months to 5 years",
          "Trial of 4-8 weeks; stop if no benefit",
          "Boxed warning: mood, sleep, suicidal thoughts"
        ],
        [
          "Theophylline sustained-release",
          "Oral 200-300 mg twice daily (lower in the elderly)",
          "Start low; level after 3 days",
          "Vomiting, arrhythmia, seizure; avoid in epilepsy"
        ],
        [
          "Doxofylline",
          "Oral 400 mg twice daily",
          "Review at 4 weeks",
          "Nausea, headache, palpitation"
        ],
        [
          "Acebrophylline",
          "Oral 100 mg twice daily",
          "Review at 4 weeks",
          "As for theophylline; limited evidence"
        ],
        [
          "Salbutamol tablet or syrup",
          "Adult 2-4 mg three times daily; best avoided",
          "Shortest time only",
          "Tremor, palpitation, low potassium"
        ],
        [
          "Bambuterol",
          "Oral 10-20 mg at night; best avoided",
          "Never without ICS",
          "Tremor, arrhythmia"
        ],
        [
          "Roflumilast",
          "Oral 250 mcg daily, then 500 mcg daily",
          "4 weeks low dose, then long-term",
          "Diarrhoea, weight loss, depression; Child-Pugh B or C"
        ],
        [
          "Azithromycin",
          "Oral 250 mg daily or 500 mg three times a week",
          "Up to 1 year, then review",
          "Hearing loss, long QT, resistance; exclude TB and NTM"
        ]
      ]
    },
    {
      heading: "What changes the theophylline level",
      columns: [
        "Level rises (toxicity)",
        "Level falls (loss of effect)"
      ],
      rows: [
        [
          "Ciprofloxacin, erythromycin, clarithromycin",
          "Rifampicin"
        ],
        [
          "Fluvoxamine, cimetidine, allopurinol, contraceptive pill",
          "Phenytoin, carbamazepine, phenobarbital"
        ],
        [
          "Heart failure, cirrhosis, old age",
          "Cigarette or bidi smoking"
        ],
        [
          "Fever and viral illness",
          "Hyperthyroidism"
        ],
        [
          "Stopping smoking or stopping rifampicin",
          "High-protein, low-carbohydrate diet"
        ]
      ]
    },
    {
      heading: "Theophylline level and what you may see",
      columns: [
        "Level (mg/L)",
        "Typical findings",
        "Action"
      ],
      rows: [
        [
          "5-15",
          "Weak bronchodilation",
          "Continue only if clearly useful"
        ],
        [
          "15-20",
          "Nausea, insomnia, tremor in some",
          "Reduce dose"
        ],
        [
          "Over 20",
          "Vomiting, fast heart rate",
          "Stop; ECG, potassium, repeat level"
        ],
        [
          "Over 40",
          "Arrhythmia and seizures more likely",
          "Admit to monitored bed; charcoal"
        ],
        [
          "Over 60 in chronic use",
          "Seizure risk high",
          "Discuss dialysis"
        ],
        [
          "Over 100 in acute overdose",
          "Life-threatening",
          "Haemodialysis"
        ]
      ]
    },
    {
      heading: "Which oral drug, for which patient?",
      columns: [
        "Patient",
        "Suitable",
        "Not suitable"
      ],
      rows: [
        [
          "Mild asthma, refuses ICS after counselling",
          "Montelukast with warning",
          "Oral salbutamol alone"
        ],
        [
          "Aspirin-exacerbated asthma on ICS-LABA",
          "Montelukast add-on",
          "Any COX-1 NSAID"
        ],
        [
          "COPD, FEV1 40%, daily sputum, 2 attacks on triple",
          "Roflumilast",
          "Long-term prednisolone"
        ],
        [
          "COPD ex-smoker, 3 attacks, normal QTc, TB excluded",
          "Azithromycin",
          "Rotating antibiotics"
        ],
        [
          "Child with a cold and cough",
          "None",
          "Montelukast, salbutamol syrup"
        ],
        [
          "COPD with no access to inhaled LABA or LAMA",
          "Low-dose theophylline, monitored",
          "High dose without a level"
        ]
      ]
    },
    {
      heading: "Acute versus chronic theophylline toxicity",
      columns: [
        "Feature",
        "Acute overdose",
        "Chronic toxicity"
      ],
      rows: [
        [
          "Setting",
          "Single large intake",
          "Old age, interaction, illness"
        ],
        [
          "Vomiting",
          "Severe",
          "May be mild"
        ],
        [
          "Potassium",
          "Low",
          "Often normal"
        ],
        [
          "Seizures",
          "At very high levels",
          "At lower levels, may be first sign"
        ],
        [
          "Dialysis line",
          "Above 100 mg/L or severe signs",
          "About 60 mg/L (50 if over 60 years) or severe signs"
        ]
      ]
    }
  ],
  redFlags: [
    "Suicidal thoughts, hallucinations or sudden aggression on montelukast",
    "Seizure in anyone taking theophylline, doxofylline or aminophylline",
    "Repeated vomiting with fast or irregular pulse on theophylline",
    "Broad-complex tachycardia, syncope or QTc above 500 ms on azithromycin or theophylline",
    "Potassium below 3.0 mmol/L with high-dose beta2-agonist or theophylline",
    "Breathlessness at rest, unable to complete a sentence, or SpO2 below 92% while relying on tablets",
    "Unexplained weight loss over 10% or new depression on roflumilast",
    "New foot drop, purpura and eosinophilia after montelukast with steroid reduction (EGPA)"
  ],
  pearls: [
    "**Montelukast blocks one mediator; ICS switches off many.**",
    "**Nightmares on montelukast: stop the tablet first**, then look for other causes.",
    "**Theophylline plus ciprofloxacin** is the classic exam interaction.",
    "**Stop smoking, cut theophylline by one quarter to one third.**",
    "**Phenytoin fails** in theophylline seizures; use a benzodiazepine.",
    "**Oral salbutamol is SABA-only treatment in a bottle.**",
    "**Roflumilast rule**: FEV1 below 50, bronchitis, still flaring. Weigh every visit.",
    "**Azithromycin checklist - EARS**: **E**CG, **A**cid-fast bacilli and NTM excluded, **R**eview at 6-12 months, **S**ound (hearing)."
  ],
  mcqs: [
    {
      id: "respiratory-montelukast-theophylline-oral-q1",
      stem: "A 9-year-old boy with asthma started montelukast 3 weeks ago. He now has nightmares and is aggressive at school. What should you do?",
      options: [
        "Reassure and review in 3 months",
        "Halve the montelukast dose",
        "Stop montelukast and assess his mood and safety",
        "Add a sedating antihistamine at night"
      ],
      answer: 2,
      explanation: "New nightmares and aggression match the boxed neuropsychiatric warning, so the drug is stopped the same day and asthma is covered with ICS. Waiting is unsafe, the reaction is not clearly dose related, and a sedating antihistamine hides the symptom.",
      difficulty: "easy"
    },
    {
      id: "respiratory-montelukast-theophylline-oral-q2",
      stem: "A 72-year-old man with COPD on sustained-release theophylline gets an antibiotic for a urine infection. Two days later he vomits repeatedly and has a seizure. Which antibiotic is most likely?",
      options: [
        "Ciprofloxacin",
        "Nitrofurantoin",
        "Amoxicillin",
        "Cefixime"
      ],
      answer: 0,
      explanation: "Ciprofloxacin inhibits CYP1A2 and can double the theophylline level, giving vomiting, arrhythmia and seizures. Nitrofurantoin, amoxicillin and cefixime do not block this enzyme in a meaningful way.",
      difficulty: "easy"
    },
    {
      id: "respiratory-montelukast-theophylline-oral-q3",
      stem: "Which drug should NOT be used to control a seizure caused by theophylline?",
      options: [
        "Lorazepam",
        "Midazolam",
        "Phenobarbital",
        "Phenytoin"
      ],
      answer: 3,
      explanation: "Phenytoin is ineffective in theophylline-induced seizures and may worsen outcome. Benzodiazepines are first-line and phenobarbital is the next step, because these act on GABA receptors.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-montelukast-theophylline-oral-q4",
      stem: "A 66-year-old ex-smoker with COPD, FEV1 38% and daily sputum has had 3 exacerbations on correctly used triple therapy. Eosinophils are 80/microlitre. BMI is 25, and he has no depression. Which oral drug fits his profile?",
      options: [
        "Prednisolone 10 mg daily long-term",
        "Roflumilast 250 mcg daily for 4 weeks, then 500 mcg daily",
        "Montelukast 10 mg daily",
        "Salbutamol 4 mg three times daily"
      ],
      answer: 1,
      explanation: "FEV1 below 50%, chronic bronchitis and exacerbations despite triple therapy are the roflumilast profile. Long-term prednisolone causes harm without preventing attacks, montelukast has no proven role in COPD, and oral salbutamol adds side effects only.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-montelukast-theophylline-oral-q5",
      stem: "A man on a stable theophylline dose stops smoking and uses nicotine gum. What is expected in the next week?",
      options: [
        "The level falls because nicotine induces CYP1A2",
        "The level does not change because gum replaces the inducer",
        "The level falls because appetite improves",
        "The level rises because smoke no longer induces CYP1A2"
      ],
      answer: 3,
      explanation: "Hydrocarbons in tobacco smoke, not nicotine, induce CYP1A2. When smoking stops, enzyme activity falls and theophylline accumulates, so the dose is cut by about one quarter to one third. Nicotine gum does not replace the enzyme inducer.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "respiratory-montelukast-theophylline-oral-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "Discuss the role of oral drugs in asthma and COPD. Add a note on the toxicity and drug interactions of theophylline.",
      openingLines: [
        "Inhaled drugs are the base of treatment in asthma and COPD; oral drugs are add-ons for selected patients.",
        "Every oral airway drug needs a clear indication, a stop date and a safety check."
      ],
      answer: [
        {
          heading: "Principles",
          points: [
            "Prove the diagnosis; correct technique and adherence before adding a tablet.",
            "Asthma needs an ICS-containing inhaler; COPD needs long-acting inhaled bronchodilators."
          ]
        },
        {
          heading: "Montelukast",
          points: [
            "CysLT1 receptor blocker; 10 mg at night in adults.",
            "Alternative when ICS is refused, or add-on; helps in aspirin-exacerbated disease.",
            "Less effective than ICS; boxed warning for mood and suicidal thoughts."
          ]
        },
        {
          heading: "Theophylline and doxofylline",
          points: [
            "Weak bronchodilators, narrow safety range; not routine in asthma or COPD.",
            "No fall in exacerbations when low dose was added to ICS (TWICS).",
            "Target level 5-15 mg/L."
          ]
        },
        {
          heading: "Theophylline toxicity and interactions",
          points: [
            "Vomiting, tremor, arrhythmia, seizures, low potassium.",
            "Raised by ciprofloxacin, macrolides, heart failure, liver disease, stopping smoking; lowered by rifampicin and smoking.",
            "Treat: stop, ECG monitoring, repeated charcoal, benzodiazepine, haemodialysis if severe."
          ]
        },
        {
          heading: "Oral beta2-agonists",
          points: [
            "Higher dose, slower onset, more tremor and arrhythmia than the inhaler.",
            "Hides the need for ICS; avoid."
          ]
        },
        {
          heading: "Roflumilast and azithromycin",
          points: [
            "Roflumilast: FEV1 below 50%, chronic bronchitis, exacerbations; watch weight and mood.",
            "Azithromycin: mainly ex-smokers with exacerbations; check QTc, hearing, TB and NTM."
          ]
        },
        {
          heading: "Follow-up",
          points: [
            "Mood at 2-4 weeks on montelukast; stop at 4-8 weeks if no benefit.",
            "Deprescribe syrups and tablets once inhalers work."
          ]
        }
      ],
      mustDraw: [
        "Table: oral drug, right patient, main harm"
      ],
      markSplit: [
        {
          part: "Principles",
          marks: 1
        },
        {
          part: "Montelukast",
          marks: 2
        },
        {
          part: "Theophylline, toxicity and interactions",
          marks: 4
        },
        {
          part: "Oral beta2-agonists",
          marks: 1
        },
        {
          part: "Roflumilast and azithromycin",
          marks: 2
        }
      ],
      keywords: [
        "CysLT1",
        "boxed warning",
        "CYP1A2",
        "ciprofloxacin",
        "charcoal",
        "roflumilast",
        "azithromycin"
      ]
    },
    {
      id: "respiratory-montelukast-theophylline-oral-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on montelukast: indications, dose and safety.",
      openingLines: [
        "Montelukast is an oral CysLT1 receptor antagonist used as a second-line controller in asthma.",
        "It is less effective than ICS and carries a boxed neuropsychiatric warning."
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "Blocks leukotriene D4 action: less bronchospasm, oedema, mucus and eosinophil entry."
          ]
        },
        {
          heading: "Indications",
          points: [
            "Alternative to ICS when refused; add-on to ICS; aspirin-exacerbated disease; exercise symptoms.",
            "Rhinitis only when other drugs fail. Not for acute attack, cold or COPD."
          ]
        },
        {
          heading: "Dose",
          points: [
            "10 mg from 15 years; 5 mg at 6-14 years; 4 mg at 6 months to 5 years, once at night."
          ]
        },
        {
          heading: "Safety",
          points: [
            "Nightmares, aggression, depression, suicidal thoughts; rarely EGPA when steroids are reduced.",
            "Ask before, warn, review at 2-4 weeks, stop the same day if symptoms appear."
          ]
        }
      ],
      mustDraw: [
        "Small table: age and dose"
      ],
      markSplit: [
        {
          part: "Mechanism",
          marks: 1
        },
        {
          part: "Indications and non-indications",
          marks: 1.5
        },
        {
          part: "Dose",
          marks: 1
        },
        {
          part: "Safety and counselling",
          marks: 1.5
        }
      ],
      keywords: [
        "CysLT1 receptor",
        "boxed warning",
        "add-on",
        "less effective than ICS"
      ]
    }
  ],
  references: [
    "GINA Global Strategy for Asthma Management and Prevention, 2026",
    "GOLD Report: Global Strategy for Prevention, Diagnosis and Management of COPD, 2026",
    "FDA Drug Safety Communication: boxed warning for montelukast, March 2020",
    "MHRA Drug Safety Update: Montelukast, reminder of the risk of neuropsychiatric reactions, 2024",
    "Devereux G et al. TWICS trial: theophylline with inhaled corticosteroids in COPD. JAMA 2018",
    "EXTRIP Workgroup: extracorporeal treatment for theophylline poisoning, 2015",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025"
  ]
});
// </respiratory-montelukast-theophylline-oral>
export default topics;
