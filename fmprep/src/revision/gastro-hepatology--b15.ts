import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-lactose-intolerance": {
    checked: "2026-12",
    updated: [
      "European breath test guideline 2022 - symptom scoring is needed alongside hydrogen values; 40-50 g lactose doses over-diagnose.",
      "JGH Open 2021 - Indian crossover trial supports chewable lactase in proven intolerance.",
      "No India-specific guideline for lactose intolerance was found for 2023-2026.",
    ],
    master: {
      heading: "Lactose intolerance in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Lactose malabsorption plus symptoms** (bloating, cramps, flatus, loose stool) from low lactase."],
        ["Epidemiology", "Abnormal breath test in **78.9% of southern and 57.1% of northern** healthy Indians (Babu 2010)."],
        ["Types", "**Primary** (non-persistence), **secondary** (mucosal injury), **developmental** (preterm), **congenital** (rare)."],
        ["Pathophysiology", "Lactose stays in the lumen: **osmotic water**, then **colonic fermentation** to hydrogen, methane, CO2 and short-chain fatty acids."],
        ["Key history", "Symptoms **30 minutes to a few hours** after milk, dose-dependent; curd and paneer tolerated."],
        ["Key examination", "Normal; weight loss, pallor, clubbing or a mass means **another disease**."],
        ["Differential", "IBS, **cow's milk protein allergy**, coeliac disease, giardiasis, SIBO, other FODMAPs."],
        ["Investigations", "**2-week restriction and rechallenge**; breath test **rise 20 ppm or more**; glucose rise **under 20 mg/dL**; stool pH under 5.5 in a child."],
        ["Treatment - diet", "Restrict, reintroduce, maintain at threshold: about **12 g per sitting with food**; curd, paneer, cheese, lactose-free milk."],
        ["Treatment - drugs", "**Lactase 3000-9000 FCC units** with the first bite; calcium and vitamin D if short; treat giardiasis with tinidazole 2 g."],
        ["Special groups", "**Never stop breastfeeding**; milk protein allergy needs hydrolysed formula, not lactose-free milk."],
        ["Complications", "Low **calcium, vitamin D and B12** from needless dairy avoidance; missed coeliac disease."],
        ["Referral", "Weight loss, blood, anaemia, nocturnal stool, growth faltering, persistent diarrhoea."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Symptoms after milk - OPD work-up",
        caption: "History and a dietary trial answer most cases.",
        steps: [
          { label: "Bloating or loose stool after milk", detail: "Ask dose, form, timing, onset, recent diarrhoea" },
          { label: "Urticaria, wheeze or blood in stool?", detail: "Think milk protein allergy", tone: "warn" },
          { label: "Alarm feature or poor growth?", detail: "Weight loss, anaemia, fever, nocturnal stool", tone: "decision" },
          { label: "Yes - look for a secondary cause", detail: "CBC, ferritin, tTG-IgA, Giardia test, biopsy", tone: "warn" },
          { label: "No - restrict lactose for 2 weeks", detail: "Then rechallenge with milk" },
          { label: "Unclear - hydrogen breath test", detail: "25 g lactose; rise 20 ppm or more with symptoms" },
          { label: "Confirmed - find the threshold", detail: "Protect calcium intake", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        caption: "Go up a step only when symptoms remain.",
        steps: [
          { label: "Explain: enzyme shortage, not allergy" },
          { label: "Milk with meals, small divided portions", detail: "About 12 g lactose per sitting" },
          { label: "Switch to curd, paneer, cheese", detail: "Keep calcium near 1000 mg per day" },
          { label: "Lactose-free milk or lactase enzyme", detail: "3000-9000 FCC units with first bite" },
          { label: "Still symptomatic: rethink the diagnosis", detail: "IBS, SIBO, coeliac disease, other FODMAPs", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Lactose intolerance versus milk protein allergy",
        columns: ["Feature", "Lactose intolerance", "Milk protein allergy"],
        rows: [
          ["Trigger", "Sugar", "Protein"],
          ["Mechanism", "Low lactase", "Immune"],
          ["Age", "Older child, adult", "Infant"],
          ["Signs", "Gas, cramps, watery stool", "Eczema, urticaria, blood in stool"],
          ["Curd", "Tolerated", "Avoid"],
          ["Treatment", "Reduce lactose", "Hydrolysed formula; carry adrenaline if anaphylaxis"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Lactose intolerance** means lactose malabsorption that causes symptoms.",
            "Many people malabsorb lactose but have **no symptoms** and need no diet.",
            "Breath test is abnormal in **78.9% of southern and 57.1% of northern** healthy Indians.",
            "Loss of lactase after childhood is **normal human biology**; persistence is the mutation.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Primary**: genetic non-persistence, C/C genotype, lifelong and gradual.",
            "**Secondary**: gastroenteritis, giardiasis, coeliac disease, sprue, Crohn disease, malnutrition; it recovers.",
            "**Developmental**: preterm infants below about 34 weeks.",
            "**Congenital**: very rare, watery diarrhoea from the first milk feeds.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Lactase lies at the **villus tip**, so it is lost first and recovers last.",
            "Undigested lactose draws water into the bowel by **osmosis**.",
            "Colonic bacteria ferment it to **hydrogen, methane, CO2 and short-chain fatty acids**.",
            "Only bacteria make hydrogen, which is the basis of the **breath test**.",
            "Curd is easier because its bacteria supply **beta-galactosidase**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Bloating, cramps, flatus and loose stool start **30 minutes to a few hours** after milk.",
            "Symptoms are **dose-dependent**; tea, curd and paneer are often tolerated.",
            "Examination and weight are **normal** in the primary form.",
            "Sudden onset after diarrhoea suggests a **secondary** cause.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Cow's milk protein allergy**: infant with eczema, urticaria or blood in stool.",
            "**IBS**: pain linked to defaecation, many triggers, often coexists.",
            "**Coeliac disease**: anaemia, weight loss, positive tTG-IgA.",
            "**Giardiasis**: foul greasy stool and belching for weeks.",
            "**Galactosaemia**: jaundiced, vomiting neonate with cataract; stop lactose at once.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "First step: **2 weeks of restriction, then rechallenge**.",
            "**Breath test**: 25 g lactose, hydrogen rise **20 ppm or more** with symptoms.",
            "**Tolerance test**: 50 g lactose, glucose rise **under 20 mg/dL**.",
            "Young child: stool **pH under 5.5** and reducing substances 0.5% or more.",
            "False negative: methane producers and recent antibiotics.",
            "False positive: bacterial overgrowth, smoking and poor preparation.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Aim for the **largest tolerated amount** of dairy, not zero.",
            "Most adults manage about **12 g lactose (one cup of milk)** with food.",
            "Prefer **curd, chaas, paneer, cheese and lactose-free milk**.",
            "Limit khoya sweets, milk powder, condensed milk and ice cream.",
            "Keep calcium near **1000 mg per day**: ragi, sesame, greens and small fish.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Lactase 3000-9000 FCC units** with the first bite of dairy.",
            "Treat giardiasis with **tinidazole 2 g** once.",
            "No relief after 2 weeks of true restriction means **rethink the diagnosis**.",
            "Do not prescribe probiotics or repeated metronidazole.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Never stop breastfeeding** for post-diarrhoea lactose intolerance.",
            "Persistent diarrhoea in a child: **reduced-lactose diet first**, then lactose-free.",
            "Milk protein allergy: lactose-free cow's milk is still **unsafe**.",
            "Vegetarians who stop dairy need **calcium, protein and B12** replacement.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2 weeks** and again at **4-6 weeks**.",
            "Refer for weight loss, blood, anaemia, fever or nocturnal stool.",
            "Refer any child with **growth faltering** or diarrhoea lasting 14 days.",
            "Secondary intolerance recovers within weeks of mucosal healing.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and supplements",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lactase enzyme", "3000-9000 FCC units oral", "With each dairy meal", "Not for milk allergy or galactosaemia"],
            ["Calcium carbonate", "500 mg elemental once or twice daily", "While diet is short", "Constipation; separate from iron, thyroxine"],
            ["Cholecalciferol", "60,000 IU oral weekly", "8 weeks if deficient", "Hypercalcaemia in excess"],
            ["Tinidazole", "2 g oral (child 50 mg/kg, max 2 g)", "Single dose", "No alcohol; avoid in first trimester"],
            ["Rifaximin (SIBO)", "400 mg three times daily", "10-14 days", "Nausea, cost"],
          ],
        },
        {
          heading: "Types of lactase deficiency",
          columns: ["Type", "Onset", "Reversible", "Action"],
          rows: [
            ["Primary", "Teens or adult", "No", "Threshold diet"],
            ["Secondary", "After gut illness", "Yes", "Treat the cause"],
            ["Developmental", "Preterm", "Yes", "Graded feeds"],
            ["Congenital", "First feeds", "No", "Lifelong exclusion"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Milk protein allergy", "Infant, eczema, blood in stool", "Elimination and supervised challenge"],
            ["IBS", "Pain with defaecation", "Symptom criteria"],
            ["Coeliac disease", "Anaemia, weight loss", "tTG-IgA, biopsy"],
            ["Giardiasis", "Greasy foul stool", "Stool antigen or microscopy"],
            ["SIBO", "Diabetes, surgery, early hydrogen peak", "Glucose breath test"],
          ],
        },
      ],
      remember: [
        "**Malabsorption + symptoms = intolerance.**",
        "Sugar is intolerance; protein is allergy.",
        "**20-20 rule**: breath hydrogen up by 20 ppm or more; blood glucose up by less than 20 mg/dL.",
        "Villus tip enzyme: first to go, last to return.",
        "One cup of milk has about 12 g lactose.",
        "Curd in, khoya out.",
        "Weight loss is never primary lactose intolerance.",
      ],
    },
  },
  "gastro-hepatology-hepatitis-b-screening-community": {
    checked: "2026-12",
    updated: [
      "WHO hepatitis B guideline 2024 - APRI above 0.5 or DNA above 2000 IU/mL with raised ALT; tenofovir option for all HBsAg-positive pregnant women.",
      "CDC 2023 - one lifetime triple-panel test for every adult.",
      "WHO hepatitis C 2021-2022 - self-testing, reflex and point-of-care RNA, task-sharing to primary care.",
      "MoHFW July 2026 - over 21 crore screened and 1,153 treatment centres under NVHCP.",
    ],
    master: {
      heading: "Community hepatitis screening in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Offer **HBsAg and anti-HCV** to well people, then confirm, treat, test contacts and vaccinate."],
        ["Burden", "India 2022: **2.98 crore hepatitis B, 55 lakh hepatitis C**; serosurvey HBsAg **0.95%**."],
        ["Why screen", "Long silent phase, cheap test, **C curable, B controllable and preventable**."],
        ["Whom", "**All pregnant women**; injecting drug users, sex workers, MSM, prisoners, dialysis, transfused, HIV, healthcare workers, contacts, before immunosuppression."],
        ["Tests", "**Triple panel** (HBsAg, anti-HBc, anti-HBs); **anti-HCV then reflex RNA**."],
        ["Interpretation", "All negative: susceptible. Anti-HBs alone: vaccine. Both antibodies: past infection. HBsAg: current infection."],
        ["Test performance", "PPV about **66% at 1%** and **96% at 10%** prevalence; confirm reactive cards."],
        ["Positive B", "ALT, platelets, creatinine, HBeAg, DNA, APRI; **tenofovir 300 mg daily** if eligible."],
        ["Positive C", "RNA positive: **pan-genotypic tablets for 12 weeks**; SVR12 proves cure."],
        ["Vaccination", "Adult **20 mcg at 0, 1, 6 months**; dialysis **40 mcg at 0, 1, 2, 6 months**; protective anti-HBs **10 mIU/mL**."],
        ["Mother and baby", "Tenofovir if DNA **200,000 IU/mL or more**; birth dose within **24 h**, HBIG ideally within **12 h**; breastfeed."],
        ["Programme", "**NVHCP, 28 July 2018**: free tests, drugs, HBIG and high-risk vaccination."],
        ["Refer", "Cirrhosis, INR above 1.5, co-infection, pregnancy, child, CKD, liver mass."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "HBsAg screening pathway",
        caption: "Every result leads to an action.",
        steps: [
          { label: "Consent and test: HBsAg, anti-HBc, anti-HBs", detail: "HBsAg card alone if resources are short" },
          { label: "HBsAg positive?", tone: "decision" },
          { label: "Yes - stage the disease", detail: "ALT, platelets, creatinine, HBeAg, HBV DNA, APRI, ultrasound" },
          { label: "Eligible - tenofovir 300 mg daily", detail: "APRI above 0.5, or DNA above 2000 with raised ALT, or special risk", tone: "good" },
          { label: "Not eligible - review every 6-12 months", detail: "Never discharge as a harmless carrier", tone: "warn" },
          { label: "Test and vaccinate contacts" },
          { label: "No and susceptible - vaccinate", detail: "20 mcg at 0, 1, 6 months", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Hepatitis C: test to cure",
        steps: [
          { label: "Anti-HCV by card or ELISA" },
          { label: "Positive - reflex HCV RNA", detail: "Same blood sample", tone: "decision" },
          { label: "RNA negative - past infection", detail: "No treatment; retest RNA if risk continues" },
          { label: "RNA positive - APRI, HBsAg, HIV, ultrasound", detail: "Genotype not needed" },
          { label: "Treat for 12 weeks", detail: "Sofosbuvir with daclatasvir or velpatasvir" },
          { label: "SVR12 - cured", detail: "RNA undetectable 12 weeks after treatment", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "HBsAg-positive pregnant woman",
        root: "HBsAg positive at antenatal visit",
        arms: [
          { label: "Mother", steps: ["HBeAg, DNA, ALT, platelets", "Tenofovir 300 mg if DNA 200,000 or more", "ALT check after stopping"] },
          { label: "Newborn", tone: "good", steps: ["Vaccine plus HBIG, ideally within 12 hours", "Pentavalent at 6, 10, 14 weeks", "Breastfeed; test at 9-12 months"] },
          { label: "Family", steps: ["Test husband and children", "Vaccinate the susceptible", "Condoms until partner is immune"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Screen for **hepatitis B and C**, because both stay silent and become chronic.",
            "India 2022: about **2.98 crore** people with hepatitis B and **55 lakh** with hepatitis C.",
            "Only about **2.4% of hepatitis B** infections in India were diagnosed.",
            "National serosurvey found HBsAg in **0.95%** of adults of reproductive age.",
            "Never screen without a **referral and treatment pathway**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Test **every pregnant woman** for HBsAg in each pregnancy.",
            "Test people who inject drugs, sex workers, men who have sex with men and prisoners.",
            "Test dialysis, transfused and HIV patients, and healthcare workers.",
            "Test **household and sexual contacts** of an infected person.",
            "Test before **chemotherapy, rituximab, biologics or transplant**, including anti-HBc.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hepatitis B spreads by **birth, blood and sex**; hepatitis C mainly by blood.",
            "Chronic hepatitis B follows **90% of newborn** but under 5% of adult infections.",
            "**cccDNA** persists in the liver, so hepatitis B can reactivate.",
            "Hepatitis C has no nuclear reservoir, so it can be **cured**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Triple panel**: HBsAg, total anti-HBc and anti-HBs.",
            "**Anti-HBs alone** means vaccine immunity; with anti-HBc it means past infection.",
            "**Anti-HCV positive** needs HCV RNA before any treatment.",
            "**Reflex testing** runs RNA on the same sample.",
            "At 1% prevalence only about **two in three** reactive cards are true positives.",
            "Normal ALT does **not** exclude hepatitis B or C.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "WHO 2024: treat if **APRI is above 0.5** or stiffness above 7 kPa.",
            "Also treat **DNA above 2000 IU/mL with raised ALT**, or special risk conditions.",
            "**Tenofovir 300 mg once daily** is first line for hepatitis B.",
            "Hepatitis C: **sofosbuvir with daclatasvir or velpatasvir for 12 weeks**.",
            "**SVR12** means RNA undetectable 12 weeks after treatment.",
            "Never stop tenofovir suddenly; never give sofosbuvir with **amiodarone**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Vaccinate susceptible adults**: 20 mcg IM deltoid at 0, 1 and 6 months.",
            "**Dialysis**: 40 mcg at 0, 1, 2 and 6 months.",
            "Continue an interrupted series; **never restart** it.",
            "Check anti-HBs after 1-2 months in healthcare workers; **10 mIU/mL** protects.",
            "Give the first dose on the **same day** as the blood test in high-risk groups.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: tenofovir if **DNA is 200,000 IU/mL or more** or HBeAg is positive.",
            "WHO 2024 also allows tenofovir for **all HBsAg-positive pregnant women**.",
            "Newborn: vaccine within 24 hours, with **HBIG 100 IU ideally within 12 hours**.",
            "Breastfeeding is **safe**; caesarean is not needed for hepatitis B alone.",
            "Test the baby at **9-12 months**.",
            "HIV co-infection: ART must contain **tenofovir and lamivudine**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Jaundice with confusion or **INR above 1.5** is an emergency.",
            "Ascites, bleeding or encephalopathy means **decompensated cirrhosis**.",
            "Hepatitis B can cause **liver cancer without cirrhosis**.",
            "Several cases from one clinic or dialysis unit need **outbreak investigation**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer cirrhosis, co-infection, pregnancy, children, CKD and any liver mass.",
            "Untreated hepatitis B: ALT and DNA every **6-12 months**.",
            "Cirrhosis: ultrasound with AFP every **6 months**.",
            "Tell patients that food, hugging and utensils **do not spread** the virus.",
            "Protect privacy; results must not be shared with employers.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024**: wider hepatitis B treatment and simpler pregnancy prophylaxis.",
            "**CDC 2023**: every adult tested once with the triple panel.",
            "**NVHCP by July 2026**: over 21 crore screened, 1,153 treatment centres.",
            "India's national technical guidelines still date from **2018-2019**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and vaccines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hepatitis B vaccine", "20 mcg IM deltoid", "0, 1, 6 months", "Sore arm; not in buttock"],
            ["Vaccine in dialysis", "40 mcg IM", "0, 1, 2, 6 months", "Yearly anti-HBs"],
            ["HBIG newborn", "100 IU (0.5 mL) IM", "Once, ideally within 12 h", "Separate thigh from vaccine"],
            ["Tenofovir disoproxil", "300 mg oral daily", "Long term", "Kidney, bone; flare if stopped"],
            ["Entecavir", "0.5 mg oral daily, empty stomach", "Long term", "Adjust in CKD; avoid in pregnancy"],
            ["Sofosbuvir + daclatasvir", "400 + 60 mg oral daily", "12 weeks, no cirrhosis", "No amiodarone or rifampicin"],
            ["Sofosbuvir + velpatasvir", "400 + 100 mg oral daily", "12 weeks", "No amiodarone; limit PPI"],
          ],
        },
        {
          heading: "Triple panel",
          columns: ["HBsAg / anti-HBc / anti-HBs", "Meaning", "Action"],
          rows: [
            ["- / - / -", "Susceptible", "Vaccinate"],
            ["- / - / +", "Vaccine immunity", "Nothing"],
            ["- / + / +", "Past infection", "Care before immunosuppression"],
            ["+ / + / -", "Current infection", "Stage and treat"],
            ["- / + / -", "Unclear", "Repeat; DNA if needed"],
          ],
        },
        {
          heading: "Hepatitis B versus C",
          columns: ["Point", "Hepatitis B", "Hepatitis C"],
          rows: [
            ["Screen", "HBsAg", "Anti-HCV"],
            ["Active infection", "HBsAg, DNA", "RNA"],
            ["Treatment", "Long-term control", "12-week cure"],
            ["Vaccine", "Yes", "No"],
            ["Reinfection", "Rare", "Possible"],
          ],
        },
      ],
      remember: [
        "**12-24 rule**: HBIG within 12 hours, vaccine within 24 hours.",
        "Anti-HCV: met it. RNA: has it.",
        "Anti-HBc never comes from a vaccine.",
        "Four people per report: patient, partner, children, next baby.",
        "Low prevalence, low PPV: confirm before you label.",
        "Test, treat, trace, vaccinate.",
        "Normal ALT is not a negative test.",
      ],
    },
  },
};

export default revision;
