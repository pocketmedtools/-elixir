import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <respiratory-sputum-negative-tb>
topics.push({
  id: "respiratory-sputum-negative-tb",
  title: "Suspected TB with Negative Sputum",
  oneLiner: "Sputum-negative TB is **suspected pulmonary TB in which adequate sputum tests do not find the bacillus**; the answer is **better samples, NAAT and culture, a careful search for mimics**, and then a **clinical diagnosis with a full course of ATT** if TB remains the most likely cause.",
  frequency: "core",
  keywords: ["sputum negative TB", "smear-negative pulmonary TB", "NAAT-negative TB", "clinically diagnosed TB", "paucibacillary TB", "induced sputum", "hypertonic saline", "gastric aspirate", "bronchoalveolar lavage", "antibiotic trial", "trial of ATT", "Xpert Ultra", "CBNAAT", "Truenat", "empirical ATT", "TB mimics", "NTEP"],
  sections: [
    {
      heading: "Definition and burden",
      points: [
        "**Smear-negative TB** means no acid-fast bacilli on microscopy; many of these patients are still **NAAT or culture positive**, so smear-negative is not the same as unconfirmed.  [Standard teaching]",
        "**Microbiologically confirmed TB** has a positive smear, NAAT or culture; **clinically diagnosed TB** has none, but a doctor judges that it is active TB and decides on a **full course of ATT**.  [Standard teaching]",
        "**Clinically diagnosed TB is a real case**: it is notified, treated, followed up and entitled to the same benefits as a confirmed case.  [Standard teaching]",
        "**India's burden**: estimated incidence was **187 per lakh in 2024**, down from 237 per lakh in 2015. [WHO Global TB Report 2025]",
        "**Smear needs about 5,000-10,000 bacilli/mL** and misses close to half of culture-positive patients; test details are in the TB Diagnostics topic.  [Standard teaching]",
        "**Two opposite errors**: missing infectious TB because one test was negative, and giving 6 months of toxic drugs to someone with cancer, fungus or bronchiectasis.  [Standard teaching]"
      ]
    },
    {
      heading: "Why the sputum is negative: causes",
      points: [
        "**Poor sample**: saliva, under 2 mL, a single spot sample, long transport in heat, or leakage. This is the first thing to correct.  [Standard teaching]",
        "**Few bacilli (paucibacillary disease)**: early disease, no cavity, children, miliary, pleural and nodal TB.  [Standard teaching]",
        "**Weak immunity**: HIV with low CD4, malnutrition, steroids, transplant and anti-TNF drugs reduce cavity formation.  [Standard teaching]",
        "**Site does not drain to the airway**: a blocked bronchus, closed cavity or pleural disease gives negative sputum despite active disease.  [Standard teaching]",
        "**Partly treated disease**: recent ATT, or a **fluoroquinolone, linezolid or aminoglycoside** given for \"chest infection\", suppresses bacilli.  [Standard teaching]",
        "**Test failure**: an invalid, error or no-result NAAT is **not a negative test** and must be repeated.  [Standard teaching]",
        "**It is not TB**: the chance of this rises with every good-quality negative test.  [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism: cavity, immunity and bacillary load",
      points: [
        "**A cavity is the bacillary factory**: liquefied caseous material, oxygen and an open bronchus allow up to **10^7-10^9 bacilli** to grow and reach the sputum.  [Standard teaching]",
        "**A solid granuloma** holds few bacilli in low oxygen; the patient can be ill, with an abnormal film, and still cough out almost none.  [Standard teaching]",
        "**Cavities need T-cell driven tissue damage**. In advanced HIV this response is weak, so there is no cavity and the smear is negative although the body load is high.  [Standard teaching]",
        "**Shedding is intermittent**, which explains why a second sample on another day may be positive.  [Standard teaching]",
        "**Overnight pooling of secretions** makes the early-morning sample richer than a spot sample.  [Standard teaching]",
        "**Smear-negative patients do transmit TB**, but less than smear-positive patients, so contacts still need screening.  [Standard teaching]"
      ]
    },
    {
      heading: "Classification: decide which negative this is",
      points: [
        "**Group 1, inadequate test**: poor sample, one smear only, or test error. Action: repeat properly.  [Standard teaching]",
        "**Group 2, smear negative but NAAT or culture positive**: confirmed TB. Action: treat by resistance result.  [Standard teaching]",
        "**Group 3, good tests negative, strong clinical and X-ray picture**: probable TB. Action: induced sputum or BAL, culture, then clinical diagnosis.  [Standard teaching]",
        "**Group 4, good tests negative, weak or odd picture**: TB unlikely. Action: look for the mimic.  [Standard teaching]",
        "**Group 5, very ill or HIV with danger signs**: act the same day; do not wait for culture.  [Standard teaching]",
        "**Group 6, previous TB with new symptoms**: consider relapse, resistant TB, **chronic pulmonary aspergillosis**, bronchiectasis and cancer.  [Standard teaching]"
      ]
    },
    {
      heading: "History in the OPD",
      points: [
        "**Core symptoms**: cough or fever for 2 weeks or more, weight loss, night sweats, haemoptysis, chest pain, tiredness and poor appetite.  [Standard teaching]",
        "**Ask how the sample was given**: how many, what time, watched or not, sputum or spit, and which test (smear or NAAT).  [Standard teaching]",
        "**Ask what was already taken**: any levofloxacin, ciprofloxacin, linezolid, steroids or earlier ATT, with dates.  [Standard teaching]",
        "**Risk list**: TB contact, past TB, HIV, diabetes, malnutrition, tobacco, alcohol, silica dust, CKD, steroids, prison, hostel or crowded home.  [Standard teaching]",
        "**Clues against TB**: sudden high fever with rigors (pneumonia), years of cupful sputum (bronchiectasis), orthopnoea (heart failure), or exposure to birds or damp hay (hypersensitivity pneumonitis).  [Standard teaching]",
        "**Cancer clues**: age over 40, smoker, hoarseness, bone pain, persistent haemoptysis.  [Standard teaching]",
        "**Atypical TB**: older people have weight loss, confusion or falls with little cough; asymptomatic disease is found only on X-ray.  [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "**Measure** temperature, pulse, respiratory rate, BP, SpO2, weight and BMI; repeat weight at each review.  [Standard teaching]",
        "**Danger signs**: respiratory rate over **30/min**, temperature over **39 C**, pulse over **120/min**, or cannot walk unaided.  [Standard teaching]",
        "**Apical crackles, bronchial breathing or a flat upper chest** support upper-lobe TB, but the chest is often normal.  [Standard teaching]",
        "**Search for a second site**: neck nodes, effusion, ascites, tender spine, thickened epididymis and neck stiffness. A node or fluid may give the diagnosis when sputum does not.  [Standard teaching]",
        "**Clubbing** is uncommon in simple TB; think of **bronchiectasis, lung cancer, abscess or interstitial lung disease**.  [Standard teaching]",
        "**Fixed localised wheeze** suggests endobronchial TB, foreign body or tumour and needs bronchoscopy.  [Standard teaching]",
        "**Oral thrush, wasting or herpes zoster scars** point to HIV; offer the test to every patient.  [Standard teaching]"
      ]
    },
    {
      heading: "Mimics: what else it may be",
      points: [
        "**Bacterial pneumonia**: acute, high neutrophils, improves in 2-3 days; the film may take 6 weeks or more to clear.  [Standard teaching]",
        "**Lung cancer**: mass, collapse, thick irregular cavity wall or nodes. Refer; do not try ATT first.  [Standard teaching]",
        "**Chronic pulmonary aspergillosis**: old TB cavity, haemoptysis, fungal ball, **Aspergillus IgG** positive.  [Standard teaching]",
        "**Bronchiectasis and post-TB lung disease**: daily sputum, coarse crackles, stable old film, flares with bacteria.  [Standard teaching]",
        "**NTM disease**: slow course, structural lung disease; smear positive with NAAT negative for *M. tuberculosis* is a strong clue.  [Standard teaching]",
        "**Sarcoidosis**: symmetrical hilar nodes, well patient, non-caseating granuloma, often negative Mantoux.  [Standard teaching]",
        "**Melioidosis, nocardiosis and abscess**: diabetic or immunosuppressed patient with cavity and high fever; send bacterial culture.  [Standard teaching]",
        "**Tropical pulmonary eosinophilia and paragonimiasis**: eosinophils high, night wheeze in the first, raw crab and rusty sputum in the second.  [Standard teaching]"
      ]
    },
    {
      heading: "Step 1: repeat the right sample",
      points: [
        "**If only a smear was done, send a NAAT now.** Upfront NAAT is the first test for presumptive TB.  [Standard teaching]",
        "**Collect a fresh sample**: rinse mouth with water, breathe deeply 2-3 times, cough from the chest, give **2-5 mL**, in open air.  [Standard teaching]",
        "**Use an early-morning sample** and send at least one part for **liquid culture with drug testing**, because culture finds the lowest load.  [Standard teaching]",
        "**Ultra finds more than the older cartridge** in smear-negative, culture-positive TB: sensitivity **77.5% against 60.6%**, specificity 95.8% against 98.8%. [Cochrane 2021]",
        "**An updated review gives 80.7% sensitivity and 94.0% specificity** for Ultra in smear-negative patients, so about 1 in 5 is still missed. [Cochrane 2025]",
        "**Do not use IGRA, Mantoux or antibody tests** to settle a negative sputum; they do not separate infection from active disease.  [Standard teaching]",
        "**At the same visit**: HIV test, blood glucose, blood count with eosinophils, creatinine and liver tests.  [Standard teaching]"
      ]
    },
    {
      heading: "Step 2: read the chest X-ray",
      points: [
        "**Suggests active TB**: upper-lobe patchy shadow, **cavity**, tree-in-bud nodules, miliary mottling, unilateral effusion, hilar or paratracheal nodes.  [Standard teaching]",
        "**Suggests old TB**: fibrous bands, calcified nodules, volume loss, and **no change on comparison with an old film**.  [Standard teaching]",
        "**Always ask for the old film**: a new or growing shadow is active disease until proved otherwise.  [Standard teaching]",
        "**Lower-zone shadows** do not exclude TB in diabetes, HIV, pregnancy and old age.  [Standard teaching]",
        "**Normal X-ray** makes adult pulmonary TB unlikely but does not exclude it in HIV or endobronchial disease.  [Standard teaching]",
        "**HRCT helps** when the film is unclear: tree-in-bud, centrilobular nodules and thick-walled cavity favour activity, but **no CT sign is specific**.  [Standard teaching]",
        "**AI reading of X-rays** is for screening; it selects people for NAAT and does not diagnose TB.  [Standard teaching]"
      ]
    },
    {
      heading: "Step 3: induced sputum, gastric aspirate and bronchoscopy",
      points: [
        "**Induced sputum** is for a dry cough or poor sample: give salbutamol **200-400 mcg by spacer**, then nebulise **3% saline for up to 15-20 minutes** and collect.  [Standard teaching]",
        "**Safety**: do it in a ventilated or negative-pressure space with staff in **N95**; watch SpO2; stop for wheeze or distress.  [Standard teaching]",
        "**Avoid induction** in low oxygen on room air, uncontrolled asthma, current haemoptysis, pneumothorax or recent heart attack.  [Standard teaching]",
        "**Induced sputum and bronchoscopy give similar yield** in smear-negative TB (smear sensitivity 35% and 38%), so try the simpler test first. [Luo meta-analysis 2020]",
        "**Bronchoscopy with BAL** is for negative induced sputum, suspected cancer, fixed wheeze, immunosuppression or fungal disease; send NAAT, AFB culture, bacterial and fungal tests, and cytology.  [Standard teaching]",
        "**Post-bronchoscopy sputum** should also be sent; it is sometimes the only positive sample.  [Standard teaching]",
        "**Young children**: gastric aspirate, induced sputum, nasopharyngeal aspirate or **stool for Ultra**.  [Standard teaching]",
        "**Tongue swab NAAT** is a new choice for adults and adolescents who cannot give sputum; sputum remains better and the advice does not extend to children. [WHO 2026]"
      ]
    },
    {
      heading: "The antibiotic trial: what it can and cannot do",
      points: [
        "**Purpose**: to **treat a likely bacterial infection**. It is not a TB test.  [Standard teaching]",
        "**Accuracy is poor**: pooled sensitivity **67%** and specificity **73%**, below the minimum for a TB test. [Divala, Lancet Infect Dis 2020]",
        "**Randomised evidence**: in 1,583 Malawian adults, amoxicillin or azithromycin raised specificity from about 79% to 88-89% but did not change death, admission or missed TB. [ACT-TB, Lancet Glob Health 2023]",
        "**Improvement does not exclude TB**: viral illness settles by itself, TB symptoms fluctuate and patients may carry both infections.  [Standard teaching]",
        "**If bacterial infection is likely**: amoxicillin **500 mg-1 g three times daily for 5-7 days**, or doxycycline **100 mg twice daily for 5-7 days**.  [Standard teaching]",
        "**Never use a fluoroquinolone, linezolid, amikacin or streptomycin** for the trial; they act on TB, hide the diagnosis and risk resistance.  [Standard teaching]",
        "**Do the NAAT and culture before or with the antibiotic**, never after a failed course, and give a fixed review date.  [Standard teaching]"
      ]
    },
    {
      heading: "Making a clinical diagnosis and starting ATT",
      points: [
        "**Diagnose clinically when all four fit**: compatible symptoms, compatible X-ray, good NAAT and culture sent without an answer, and mimics reasonably excluded.  [Standard teaching]",
        "**Worked example**: if the chance of TB before testing is 30%, a negative Ultra leaves about **9%**; if it was 60%, about **26%** remains. A strong story survives a negative test. [Calculated from Cochrane 2021]",
        "**Regimen**: **2HRZE then 4HRE daily by weight band** with pyridoxine 10 mg; see the Pulmonary tuberculosis topic for bands.  [Standard teaching]",
        "**Before the first dose**: weight, LFT, creatinine, HIV, glucose, visual acuity and colour vision, pregnancy test where relevant, and drug interactions.  [Standard teaching]",
        "**Rifampicin status is unknown**, so ask about contact with resistant TB and past ATT; if present, discuss with the DR-TB centre before a standard regimen.  [Standard teaching]",
        "**Do not give a 2-week \"trial of ATT\"**. Once TB is diagnosed, complete the course unless another disease is proved.  [Standard teaching]",
        "**Write the reason in the notes**: list findings for TB, tests done, mimics considered and the review date.  [Standard teaching]",
        "**Notify on Ni-kshay** as clinically diagnosed and start contact screening.  [Standard teaching]"
      ]
    },
    {
      heading: "Inpatient and emergency care",
      points: [
        "**Admit** for danger signs, SpO2 under 94%, large haemoptysis, suspected meningitis or miliary disease, or inability to eat and drink.  [Standard teaching]",
        "**First hour**: oxygen to **94-98%** (88-92% if CO2 retention risk), airborne isolation, IV access, sugar, lactate if shocked, X-ray, NAAT and blood cultures.  [Standard teaching]",
        "**Cover bacterial sepsis**: for example ceftriaxone **1-2 g IV daily plus azithromycin 500 mg daily** or doxycycline; avoid levofloxacin while TB is unproved.  [Standard teaching]",
        "**Seriously ill with HIV**: send NAAT and **urine LF-LAM** the same day; if TB is likely, start ATT without waiting.  [Standard teaching]",
        "**Suspected Pneumocystis**: cotrimoxazole **15-20 mg/kg/day of trimethoprim in 3-4 doses for 21 days**; add prednisolone if PaO2 is under 70 mmHg.  [Standard teaching]",
        "**Miliary or meningeal picture**: start ATT on clinical grounds after samples; add dexamethasone for meningitis.  [Standard teaching]",
        "**Reassess at 48-72 hours**; if there is no improvement, repeat tests and arrange CT and BAL.  [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**HIV**: a negative sputum is common at low CD4. Give **NAAT plus LF-LAM together**, and start ART within 2 weeks of ATT unless TB meningitis is present.  [Standard teaching]",
        "**Children**: usually cannot be confirmed; use contact history, poor weight gain, X-ray and a **scored treatment-decision approach**. Do not wait for a positive test in a sick child.  [Standard teaching]",
        "**Pregnancy**: a shielded chest X-ray is safe; standard HRZE is used; avoid aminoglycosides.  [Standard teaching]",
        "**Diabetes**: lower-zone and cavitary disease; rule out melioidosis and other infection, and check HbA1c.  [Standard teaching]",
        "**Elderly**: sample quality is poor and cancer is more likely; use induced sputum and CT early.  [Standard teaching]",
        "**CKD or transplant**: disease is often extrapulmonary; use BAL or tissue early; give Z and E three times weekly in severe CKD.  [Standard teaching]",
        "**Silica-exposed worker**: nodules hide TB; compare films and send culture; see the Occupational lung disease topic.  [Standard teaching]",
        "**Remote centre without CT or bronchoscopy**: repeat NAAT, transport culture, tele-consult a chest physician and keep a fixed review date.  [Standard teaching]"
      ]
    },
    {
      heading: "Follow-up, prognosis, referral and counselling",
      points: [
        "**While results are pending**: review in 3-7 days, sooner if worse; give a phone number and ask the patient to wear a mask.  [Standard teaching]",
        "**On ATT**: review at **2 weeks, then monthly**. Fever and appetite should improve within 2-4 weeks and weight by 2 months.  [Standard teaching]",
        "**Repeat the X-ray at 2 months** in clinically diagnosed TB, since smear conversion cannot be used to show response.  [Standard teaching]",
        "**No response at 2 months**: check adherence, dose and absorption; then think of **drug resistance, wrong diagnosis or a second disease**; repeat NAAT, culture and CT.  [Standard teaching]",
        "**Trap**: improvement on rifampicin does not prove TB, because rifampicin also treats some bacteria.  [Standard teaching]",
        "**Refer** for haemoptysis, mass, suspected resistant TB or NTM, negative tests with worsening illness, and need for bronchoscopy or biopsy.  [Standard teaching]",
        "**Prognosis**: early smear-negative disease usually does well with full treatment; delay leads to cavities, spread and scarring.  [Standard teaching]",
        "**Say to the patient**: \"Your sputum test is negative, but this does not fully rule out TB. We need a better sample. Please do not take shop antibiotics or stop coming.\"  [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**WHO, March 2026**: near-point-of-care NAAT, tongue swabs when sputum cannot be obtained, and pooled sputum testing were recommended. [WHO 2026]",
        "**For people with HIV**, WHO prefers **NAAT and urine LF-LAM done together**; for children, NAAT on respiratory and stool samples together. [WHO 2026]",
        "**TB Mukt Bharat Abhiyaan** screens vulnerable groups with X-ray and upfront NAAT. [MoHFW 2026]",
        "**Viva: \"Smear negative twice, X-ray upper-lobe shadow. Next?\"** NAAT on a good sample and culture; not a fluoroquinolone and not immediate blind ATT.  [Standard teaching]",
        "**Viva: \"Is an antibiotic trial required?\"** No. Treat bacterial infection if likely, but its result neither proves nor excludes TB.  [Standard teaching]",
        "**Common mistakes**: accepting saliva, calling an error result negative, ordering IGRA, forgetting HIV, and not comparing old films.  [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Which negative is it, and what next?",
      columns: ["Situation", "Meaning", "Next step"],
      rows: [
        ["One smear negative", "Weak evidence against TB", "Good sample for NAAT"],
        ["NAAT error or invalid", "No result", "Repeat with a fresh sample"],
        ["Smear negative, NAAT positive", "Confirmed TB", "Treat by rifampicin status; send LPA"],
        ["NAAT negative, X-ray suggestive", "TB still possible", "Repeat NAAT, culture, induced sputum, chest physician"],
        ["NAAT negative, X-ray normal, patient well", "TB unlikely", "Treat other cause; review; keep culture result in view"],
        ["AFB seen, NAAT negative for MTB", "Possible NTM", "Repeat, culture and species identification"]
      ]
    },
    {
      heading: "Mimics of sputum-negative TB",
      columns: ["Condition", "Clue", "Test that settles it"],
      rows: [
        ["Bacterial pneumonia", "Acute fever, lobar shadow", "Response in 48-72 hours; clearing film"],
        ["Lung cancer", "Smoker, mass, clubbing, hoarseness", "CT and biopsy"],
        ["Chronic pulmonary aspergillosis", "Old cavity, haemoptysis, fungal ball", "Aspergillus IgG, CT"],
        ["Bronchiectasis", "Daily purulent sputum, coarse crackles", "HRCT, bacterial culture"],
        ["NTM lung disease", "Slow course, AFB seen but MTB NAAT negative", "Repeated culture with species"],
        ["Sarcoidosis", "Bilateral hilar nodes, uveitis, erythema nodosum", "EBUS or biopsy: non-caseating granuloma"],
        ["Pneumocystis pneumonia", "HIV, dry cough, low SpO2 on walking", "Induced sputum or BAL PCR or stain"],
        ["Tropical pulmonary eosinophilia", "Night cough and wheeze, high eosinophils", "Eosinophils over 3,000/microlitre, filarial antibody"]
      ]
    },
    {
      heading: "Ways to obtain a better sample",
      columns: ["Method", "Best for", "Key limit"],
      rows: [
        ["Supervised and early-morning sputum", "Everyone who can cough", "Needs clear teaching"],
        ["Induced sputum with 3% saline", "Dry cough, poor sample", "Bronchospasm; airborne risk to staff"],
        ["Gastric aspirate", "Young children who swallow sputum", "Fasting early morning; uncomfortable"],
        ["Stool for Ultra", "Children", "Negative does not exclude TB"],
        ["Tongue swab NAAT", "Adult or adolescent without sputum", "Less sensitive than sputum"],
        ["Bronchoscopy with BAL", "Induced sputum negative, cancer or immunosuppression", "Cost, access, bleeding, hypoxia"],
        ["Node or pleural sampling", "Second site present", "Send tissue in saline for NAAT and culture, formalin for histology"]
      ]
    },
    {
      heading: "Drugs in this pathway",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Amoxicillin", "500 mg-1 g oral three times daily", "5-7 days if bacterial infection is likely", "Rash, diarrhoea; avoid in penicillin allergy"],
        ["Doxycycline", "100 mg oral twice daily", "5-7 days", "Oesophagitis, photosensitivity; avoid in pregnancy"],
        ["Salbutamol before induction", "200-400 mcg by pMDI and spacer", "Once, before saline", "Tremor, tachycardia"],
        ["3% saline", "Nebulised, small volume", "Up to 15-20 minutes", "Bronchospasm; avoid in severe hypoxia"],
        ["HRZE then HRE", "Weight-band fixed-dose tablets once daily", "2 months then 4 months", "Hepatitis, optic neuritis (E), gout (Z), interactions (R)"],
        ["Pyridoxine", "10 mg oral daily; more if high risk", "Throughout ATT", "Neuropathy only with prolonged high dose"],
        ["Fluoroquinolone", "Do not use as a trial", "Not applicable", "Masks TB and risks resistance"]
      ]
    },
    {
      heading: "Active or old TB on X-ray",
      columns: ["Feature", "Active more likely", "Old more likely"],
      rows: [
        ["Shadow edge", "Soft, ill-defined", "Sharp fibrous bands"],
        ["Cavity", "Thick wall, nearby nodules", "Thin clean wall, stable"],
        ["Calcification", "Does not exclude activity", "Dense calcified nodules"],
        ["Old film", "New or larger", "Same for 6 months or more"],
        ["Patient", "Fever, weight loss", "Well, stable weight"]
      ]
    }
  ],
  redFlags: [
    "Respiratory rate over 30/min, SpO2 under 94% or unable to walk unaided",
    "Large or repeated haemoptysis",
    "Headache, vomiting, confusion or neck stiffness (possible TB meningitis)",
    "HIV with fever and rapid weight loss, even if sputum and X-ray are unhelpful",
    "Miliary mottling on chest X-ray",
    "Mass, lobar collapse or hoarseness: urgent cancer work-up",
    "Contact with drug-resistant TB or failure of earlier ATT",
    "Worsening after 2 weeks or more of ATT started without confirmation"
  ],
  pearls: [
    "**A negative test on a bad sample is a bad test, not a negative patient.**",
    "**SPUTUM**: Sample again, Picture (X-ray), Ultra and culture, Try induction, Uncover mimics, Make a clinical diagnosis.",
    "**Error or invalid NAAT is never negative.**",
    "**Antibiotics treat pneumonia; they do not diagnose TB.**",
    "**No fluoroquinolone** for an undiagnosed cough in India.",
    "**AFB positive with NAAT negative**: think NTM.",
    "**No \"trial of ATT\"**: diagnose, then complete the course.",
    "**Ask for the old X-ray** before ordering the new CT."
  ],
  mcqs: [
    { id: "respiratory-sputum-negative-tb-q1", stem: "A 32-year-old man has 4 weeks of cough and weight loss with a right upper-lobe infiltrate. Two spot smears are negative; no NAAT has been done. What is the best next step?", options: ["Levofloxacin for 7 days, then review", "IGRA to confirm active TB", "NAAT on a good early-morning sample, with culture", "Start prednisolone for possible sarcoidosis"], answer: 2, explanation: "Smear misses about half of culture-positive TB, so NAAT with culture on a good sample is next. Levofloxacin can mask TB, IGRA cannot separate infection from disease, and steroids may worsen untreated TB.", difficulty: "easy" },
    { id: "respiratory-sputum-negative-tb-q2", stem: "Which statement about the trial of antibiotics in suspected TB is correct?", options: ["It improves death rates when given to all patients", "Improvement neither proves nor excludes TB", "Ciprofloxacin is the preferred drug", "It must be completed before NAAT is sent"], answer: 1, explanation: "Pooled sensitivity is 67% and specificity 73%, so the response is a poor test. The ACT-TB trial showed no gain in death, admission or missed TB. Fluoroquinolones mask TB, and NAAT should be sent before or with antibiotics.", difficulty: "moderate" },
    { id: "respiratory-sputum-negative-tb-q3", stem: "A 58-year-old man treated for TB 6 years ago has 5 months of haemoptysis and weight loss. NAAT is negative twice. CT shows a cavity with thick pleura and a mobile internal mass. Which test is most useful?", options: ["Aspergillus IgG", "Mantoux test", "Serum ACE", "Sputum for eosinophils"], answer: 0, explanation: "An old TB cavity with a fungal ball and months of symptoms suggests chronic pulmonary aspergillosis, supported by Aspergillus IgG. Mantoux is often positive after TB, ACE is non-specific for sarcoidosis, and sputum eosinophils do not address this lesion.", difficulty: "moderate" },
    { id: "respiratory-sputum-negative-tb-q4", stem: "A patient's chance of TB before testing is 60%. Ultra on a good sputum is negative. Using 77.5% sensitivity and 95.8% specificity, about what chance of TB remains?", options: ["Under 1%", "About 5%", "About 60%", "About 26%"], answer: 3, explanation: "In 1,000 such patients 600 have TB; 135 test negative. Of 400 without TB, 383 test negative. So 135/518 is about 26%. Figures under 5% ignore missed cases, and 60% ignores the information in the test.", difficulty: "hard" },
    { id: "respiratory-sputum-negative-tb-q5", stem: "Before inducing sputum with 3% saline, which patient should NOT undergo the procedure in the OPD?", options: ["A woman with a dry cough and SpO2 98%", "A man with current haemoptysis and SpO2 88%", "A diabetic man with a poor salivary sample", "A stable patient with HIV and a normal chest film"], answer: 1, explanation: "Active haemoptysis and hypoxia make induction unsafe because it causes hard coughing and bronchospasm. Dry cough, poor samples and stable HIV are common reasons to do it, with salbutamol first and N95 protection for staff.", difficulty: "easy" }
  ],
  theory: [
    {
      id: "respiratory-sputum-negative-tb-t1", paper: "I", kind: "long", marks: 10, minutes: 18, frequency: "core",
      question: "A 40-year-old man has cough, evening fever and weight loss for 6 weeks. Two sputum smears are negative. Discuss your approach to diagnosis and management.",
      openingLines: ["A negative smear does not exclude pulmonary TB, because it needs 5,000-10,000 bacilli/mL and misses about half of culture-positive patients.", "I would repeat a good sample for NAAT and culture, read the chest X-ray, look for mimics, and make a clinical diagnosis if TB remains most likely."],
      answer: [
        { heading: "Why sputum may be negative", points: ["Poor sample, few bacilli, HIV, children, blocked bronchus, recent quinolone, or not TB."] },
        { heading: "Clinical assessment", points: ["Symptoms, contact, past TB, HIV, diabetes, smoking and dust.", "Vital signs, SpO2, BMI, nodes, effusion and clubbing."] },
        { heading: "Investigations in order", points: ["Early-morning sputum for NAAT and liquid culture; chest X-ray compared with old film.", "HIV, glucose, blood count, LFT and creatinine.", "Induced sputum with 3% saline, then CT and bronchoscopy with BAL."] },
        { heading: "Differential diagnosis", points: ["Pneumonia, cancer, bronchiectasis, chronic pulmonary aspergillosis, NTM, sarcoidosis, PCP."] },
        { heading: "Role of antibiotics", points: ["Amoxicillin or doxycycline 5-7 days only if bacterial infection is likely.", "Sensitivity 67% and specificity 73%, so not a TB test; avoid fluoroquinolones."] },
        { heading: "Treatment", points: ["Clinical diagnosis with reasons recorded: 2HRZE then 4HRE by weight band with pyridoxine.", "Notify on Ni-kshay; screen contacts."] },
        { heading: "Follow-up", points: ["2 weeks, monthly, X-ray at 2 months; no response means resistance or another diagnosis."] }
      ],
      mustDraw: ["Flow chart from negative smear to NAAT, X-ray, induced sputum, BAL and clinical diagnosis", "Table of mimics with one clue each"],
      markSplit: [{ part: "Causes of negative sputum", marks: 1.5 }, { part: "Assessment and investigations", marks: 3.5 }, { part: "Differential diagnosis", marks: 1.5 }, { part: "Antibiotic trial", marks: 1 }, { part: "Treatment and follow-up", marks: 2.5 }],
      keywords: ["NAAT", "liquid culture", "induced sputum", "clinically diagnosed TB", "Ni-kshay", "mimics"]
    },
    {
      id: "respiratory-sputum-negative-tb-t2", paper: "I", kind: "short-note", marks: 5, minutes: 9, frequency: "common",
      question: "Write a short note on the trial of antibiotics in suspected pulmonary tuberculosis.",
      openingLines: ["A trial of antibiotics is a short course of a drug without anti-TB action, given to a patient with suspected TB and negative or pending tests.", "It treats bacterial infection; it is not a reliable test for or against TB."],
      answer: [
        { heading: "Drugs", points: ["Amoxicillin 500 mg-1 g three times daily or doxycycline 100 mg twice daily, 5-7 days."] },
        { heading: "Drugs to avoid", points: ["Fluoroquinolones, linezolid and aminoglycosides: they mask TB and cause resistance."] },
        { heading: "Evidence", points: ["2020 review: sensitivity 67%, specificity 73%.", "ACT-TB 2023: small rise in specificity, no better clinical outcome."] },
        { heading: "Correct practice", points: ["Send NAAT and culture first; review in 3-7 days.", "Do not repeat courses; a sick patient needs admission and early ATT if TB is likely."] }
      ],
      mustDraw: ["Small table: response seen, what it means, what to do"],
      markSplit: [{ part: "Definition and drugs", marks: 1.5 }, { part: "Drugs to avoid", marks: 1 }, { part: "Evidence", marks: 1.5 }, { part: "Practice", marks: 1 }],
      keywords: ["ACT-TB", "amoxicillin", "fluoroquinolone", "specificity"]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025: Tuberculosis",
    "WHO consolidated guidelines on tuberculosis, Module 3: Diagnosis, 2025, and WHO recommendations on near-point-of-care tests, tongue swabs and sputum pooling, 2026",
    "Central TB Division, MoHFW: Training Modules on Programmatic Management of TB and current NTEP guidance",
    "Zifodya JS et al. Xpert Ultra versus Xpert MTB/RIF for pulmonary tuberculosis. Cochrane Database of Systematic Reviews, 2021 (updated 2025)",
    "Divala TH et al. Trial-of-antibiotics for tuberculosis diagnosis: systematic review. Lancet Infectious Diseases, 2020",
    "Divala TH et al. ACT-TB randomised trial. Lancet Global Health, 2023",
    "Luo W et al. Sputum induction and bronchoscopy in smear-negative pulmonary TB: meta-analysis, 2020"
  ]
});
// </respiratory-sputum-negative-tb>
// <respiratory-inhaled-steroids-bronchodilators>
topics.push({
  id: "respiratory-inhaled-steroids-bronchodilators",
  title: "Inhaled Steroids and Bronchodilators: Drug Choice in Airway Disease",
  oneLiner: "Inhaled airway drugs are **bronchodilators** (SABA, SAMA, LABA, LAMA) that open the airway and **inhaled corticosteroids (ICS)** that control inflammation: **asthma always needs an ICS**, while **COPD needs long-acting bronchodilators first**, with ICS only for selected patients.",
  frequency: "core",
  keywords: ["ICS", "SABA", "SAMA", "LABA", "LAMA", "salbutamol", "levosalbutamol", "formoterol", "salmeterol", "vilanterol", "tiotropium", "glycopyrronium", "budesonide", "fluticasone", "beclometasone", "mometasone", "SMART", "MART", "AIR", "triple therapy", "ICS dose equivalence", "Foracort", "fixed-dose combination inhaler"],
  sections: [
    {
      heading: "Definition and why drug choice matters in India",
      points: [
        "**Reliever**: works in minutes for symptoms (salbutamol, or formoterol combined with ICS). **Controller**: taken daily to reduce inflammation and attacks (ICS, ICS-LABA).  [Standard teaching]",
        "**The central rule**: **ICS is the base of asthma care; LAMA and LABA are the base of COPD care.**  [Standard teaching]",
        "**Three unsafe patterns**: SABA alone in asthma, LABA alone in asthma, and ICS alone in COPD.  [Standard teaching]",
        "**Reliever overuse is common**: in the Indian SABINA data, **23.9%** of patients were prescribed 3 or more SABA canisters in a year. [SABINA India]",
        "**Oral salbutamol, theophylline syrups and steroid tablets** are still used in place of inhalers; they give more side effects for less benefit.  [Standard teaching]",
        "**A microgram dose inhaled replaces a milligram dose swallowed**: 100-200 mcg inhaled salbutamol acts faster than a 2-4 mg tablet.  [Standard teaching]"
      ]
    },
    {
      heading: "How bronchodilators work",
      points: [
        "**Beta2-agonists** switch on adenylyl cyclase, raise **cyclic AMP** and relax smooth muscle, whatever the cause of the spasm.  [Standard teaching]",
        "**Formoterol** enters the membrane and also reaches the receptor directly, so it starts in **1-3 minutes and lasts about 12 hours**. This is why it can be a reliever.  [Standard teaching]",
        "**Salmeterol** starts in **10-20 minutes** and is a partial agonist, so it can never be used as a reliever.  [Standard teaching]",
        "**Antimuscarinics** block **M3** receptors on muscle and glands. **Tiotropium leaves M3 slowly**, so one dose lasts 24 hours.  [Standard teaching]",
        "**Why they matter in COPD**: vagal tone is the main reversible part, and less air trapping improves breathlessness even if FEV1 changes little.  [Standard teaching]",
        "**LABA plus LAMA** acts by two routes, giving more bronchodilation than doubling one drug.  [Standard teaching]",
        "**Regular SABA alone** reduces beta2 receptors and hides rising inflammation, so attacks become more likely.  [Standard teaching]"
      ]
    },
    {
      heading: "How inhaled steroids work",
      points: [
        "**ICS enters the cell**, binds the glucocorticoid receptor and turns off inflammatory genes by recruiting **HDAC2**.  [Standard teaching]",
        "**Effect**: fewer eosinophils, mast cells and cytokines, less oedema and mucus, and more beta2 receptors.  [Standard teaching]",
        "**Timing**: symptoms ease in days, attacks fall in weeks, and full benefit takes **3-4 months**.  [Standard teaching]",
        "**Flat dose-response curve**: most asthma benefit comes at **low dose**; high dose mainly adds side effects.  [Standard teaching]",
        "**Why ICS works less in COPD**: smoke reduces HDAC2 and the disease is mostly neutrophilic. Benefit follows **blood eosinophils**.  [Standard teaching]",
        "**Where the drug goes**: much of a pMDI dose lands in the throat and is swallowed. Spacer, rinse and spit reduce throat and gut exposure, not lung absorption.  [Standard teaching]",
        "**Smoking makes ICS weaker** in asthma as well, so stopping tobacco is part of the prescription.  [Standard teaching]"
      ]
    },
    {
      heading: "Classification of inhaled drugs",
      points: [
        "**SABA**: salbutamol, levosalbutamol, terbutaline; act for 4-6 hours.  [Standard teaching]",
        "**SAMA**: ipratropium; starts in 15-30 minutes and lasts 4-6 hours.  [Standard teaching]",
        "**LABA 12-hourly**: formoterol, salmeterol. **LABA once daily**: vilanterol, indacaterol, olodaterol.  [Standard teaching]",
        "**LAMA**: tiotropium, umeclidinium and glycopyrronium once daily; aclidinium twice daily. Some Indian glycopyrronium combinations are twice daily.  [Standard teaching]",
        "**ICS**: beclometasone, budesonide, fluticasone propionate, fluticasone furoate, mometasone, ciclesonide.  [Standard teaching]",
        "**Dual inhalers**: ICS-LABA for asthma; LABA-LAMA for COPD. **Triple**: ICS-LABA-LAMA.  [Standard teaching]",
        "**Newer inhaled anti-inflammatory bronchodilator**: ensifentrine blocks PDE3 and PDE4 in COPD; check local availability.  [Standard teaching]"
      ]
    },
    {
      heading: "ICS dose equivalence",
      points: [
        "**\"Low, medium and high\" are potency groups, not exact swaps.** Reassess control and side effects after every change of drug.  [Standard teaching]",
        "**Quick adult low doses per day**: budesonide **200-400 mcg**, fluticasone propionate **100-250 mcg**, standard beclometasone **200-500 mcg**.  [Standard teaching]",
        "**Rough swap**: budesonide 400 mcg is close to fluticasone propionate 200-250 mcg or fluticasone furoate 100 mcg per day.  [Standard teaching]",
        "**Extra-fine beclometasone** needs about half the standard-particle dose.  [Standard teaching]",
        "**High dose in adults**: budesonide **over 800 mcg**, fluticasone propionate **over 500 mcg**, fluticasone furoate **200 mcg** per day.  [Standard teaching]",
        "**Children 6-11 years** have lower limits: budesonide DPI low 100-200 mcg, high over 400 mcg per day.  [Standard teaching]",
        "**Add the whole day**: maintenance 200 mcg twice daily plus 4 reliever puffs of a 200/6 inhaler is **1,200 mcg budesonide that day**.  [Standard teaching]",
        "**Label trap**: budesonide-formoterol **200/6 (metered) is the same as 160/4.5 (delivered)**.  [Standard teaching]"
      ]
    },
    {
      heading: "History before prescribing",
      points: [
        "**Asthma or COPD?** Ask age at onset, variation, atopy, tobacco, biomass smoke and past TB. If features overlap, **include an ICS**.  [Standard teaching]",
        "**Count the reliever**: ask for empty canisters or strips; do not accept \"sometimes\".  [Standard teaching]",
        "**Count attacks**: steroid courses, emergency visits and admissions in the past year.  [Standard teaching]",
        "**Ask about pneumonia, TB and NTM** before giving ICS in COPD.  [Standard teaching]",
        "**Ask about heart rhythm, angina, prostate symptoms and glaucoma** before a new bronchodilator.  [Standard teaching]",
        "**Drug list**: beta-blocker tablets and eye drops, diuretics, digoxin, **ritonavir, itraconazole**, anticholinergic medicines.  [Standard teaching]",
        "**Ask cost, literacy and belief**: \"Which inhaler can you buy every month?\" is as useful as spirometry.  [Standard teaching]"
      ]
    },
    {
      heading: "Examination and side effects to look for",
      points: [
        "**Mouth and voice**: white plaques (candida), sore throat and hoarseness from ICS.  [Standard teaching]",
        "**Skin and body**: bruising, thin skin, moon face and proximal weakness suggest high total steroid dose.  [Standard teaching]",
        "**Child**: plot height every visit; a slowing growth line needs a dose and diagnosis review.  [Standard teaching]",
        "**Pulse and hands**: tachycardia and tremor follow beta2-agonists; an irregular pulse needs an ECG.  [Standard teaching]",
        "**Eyes**: a painful red eye with haloes after nebulised ipratropium is **acute angle closure**.  [Standard teaching]",
        "**Abdomen**: a palpable bladder after a LAMA means urinary retention.  [Standard teaching]",
        "**Watch one dose being taken** before changing the drug; technique is covered in the Inhaler devices topic.  [Standard teaching]"
      ]
    },
    {
      heading: "Differential: when the inhaler seems to fail",
      points: [
        "**Not taken or taken wrongly**: the commonest reason. Check refills and observe use.  [Standard teaching]",
        "**Wrong diagnosis**: heart failure, bronchiectasis, TB, upper airway obstruction, vocal cord dysfunction, anaemia.  [Standard teaching]",
        "**Wrong drug for the disease**: LAMA alone in asthma, or ICS alone in COPD.  [Standard teaching]",
        "**Wrong combination used as reliever**: fluticasone-salmeterol taken for sudden symptoms.  [Standard teaching]",
        "**Trigger continues**: smoke, work dust, NSAID, beta-blocker, reflux or rhinitis.  [Standard teaching]",
        "**Drug side effect mistaken for disease**: ACE inhibitor cough, palpitations from SABA, or cough and wheeze immediately after a puff (**paradoxical bronchospasm**).  [Standard teaching]",
        "**True severe disease**: only after the above are corrected; see the Severe asthma topic.  [Standard teaching]"
      ]
    },
    {
      heading: "Tests that guide drug choice",
      points: [
        "**Spirometry** before and after **salbutamol 200-400 mcg**: FEV1 rise over **12% and 200 mL** supports asthma; FEV1/FVC under **0.70** after bronchodilator supports COPD.  [Standard teaching]",
        "**A bronchodilator response does not choose the drug in COPD**; symptoms, attacks and eosinophils do.  [Standard teaching]",
        "**Blood eosinophils in COPD**: **300/microlitre or more** favours ICS with LABA-LAMA; **100-299** consider if attacks continue; **under 100** avoid.  [Standard teaching]",
        "**In India repeat a high count** after considering worms, filaria, allergy and recent steroids.  [Standard teaching]",
        "**FeNO**: a high value supports ICS-responsive asthma but is not essential.  [Standard teaching]",
        "**Before ICS in COPD**: chest X-ray, with TB testing if symptoms or shadow suggest it.  [Standard teaching]",
        "**On high-dose ICS**: check glucose, bone risk and eyes; test **early-morning cortisol** if there is fatigue, weight loss, low sugar or hypotension.  [Standard teaching]"
      ]
    },
    {
      heading: "Asthma: choosing the inhaler",
      points: [
        "**Every asthma patient gets an ICS**, as needed or daily. See the Asthma topic for the full GINA steps.  [Standard teaching]",
        "**First choice from 12 years**: **budesonide-formoterol 200/6**, 1 puff as needed; add regular puffs if needed.  [Standard teaching]",
        "**If only separate drugs are affordable**: take a low-dose ICS **every time** salbutamol is taken, or low-dose ICS daily.  [Standard teaching]",
        "**LABA is given only in one device with ICS** in asthma. LABA alone is linked to severe attacks and death.  [Standard teaching]",
        "**LAMA is an add-on** at Step 5 after ICS-LABA, for example tiotropium soft mist **5 mcg once daily**. It never replaces ICS.  [Standard teaching]",
        "**Before stepping up** check technique, adherence, triggers and diagnosis.  [Standard teaching]",
        "**Step down after about 3 months of good control**, to the lowest dose that works; do not stop ICS completely.  [Standard teaching]"
      ]
    },
    {
      heading: "SMART: one inhaler for maintenance and relief",
      points: [
        "**SMART (also called MART)** means the same **ICS-formoterol** inhaler is used daily and for symptoms. **AIR-only** means it is used only when symptoms occur.  [Standard teaching]",
        "**Why it works**: each reliever puff adds steroid just when inflammation rises, days before a full attack.  [Standard teaching]",
        "**Evidence**: 32% fewer exacerbations than the same ICS-LABA dose with SABA, and 23% fewer than a higher ICS-LABA dose with SABA. [Sobieraj, JAMA 2018]",
        "**Step 3**: budesonide-formoterol 200/6 **1 puff twice daily plus 1 as needed**. **Step 4**: **2 puffs twice daily plus 1 as needed**.  [Standard teaching]",
        "**Suitable drugs**: **budesonide-formoterol or beclometasone-formoterol 100/6**. Do not use the 400/12 budesonide or 200/6 beclometasone strength for this. [GINA 2026]",
        "**Alarm count, adults**: need for **more than 12 puffs in 24 hours** means seek care the same day; in children 6-11 years the count is **8**.  [Standard teaching]",
        "**Wording change**: GINA 2026 replaced \"maximum daily dose\" with advice to **seek medical care** at the stated count. [GINA 2026]",
        "**Beclometasone-formoterol limit**: with the 100/6 strength, seek care if more than **8 puffs in 24 hours** are needed. Some short-term advice allows up to 12; the count of 12 is for budesonide-formoterol. [GINA 2026]"
      ]
    },
    {
      heading: "COPD: choosing the inhaler",
      points: [
        "**Group A** (few symptoms, no attacks): a **LAMA** is now the preferred start (GOLD 2026: LAMA or LABA). [GOLD 2027]",
        "**Group B** (more symptoms): **LABA plus LAMA in one inhaler**.  [Standard teaching]",
        "**Group E** (any attack in the past year): **LABA plus LAMA**; start **triple therapy if eosinophils are 300/microlitre or more**.  [Standard teaching]",
        "**ICS reduces attacks but raises pneumonia risk**; it is never given alone in COPD.  [Standard teaching]",
        "**Avoid ICS** with repeated pneumonia, eosinophils under 100, or past mycobacterial disease. This matters in India.  [Standard teaching]",
        "**COPD with asthma features**: treat as asthma, so ICS is compulsory.  [Standard teaching]",
        "**Stopping ICS**: reasonable after pneumonia or if never indicated, while keeping LABA-LAMA; relapse is more likely if eosinophils are **300 or more**.  [Standard teaching]",
        "**Do not add ipratropium regularly to a LAMA**; it adds dry mouth and retention, not benefit.  [Standard teaching]"
      ]
    },
    {
      heading: "Fixed-dose combinations in India",
      points: [
        "**Useful combinations**: ICS-LABA, LABA-LAMA and ICS-LABA-LAMA in one device improve adherence and prevent LABA use without ICS in asthma.  [Standard teaching]",
        "**Budesonide-formoterol** is sold as 100/6, 200/6 and 400/12 strengths; write the strength, device and number of puffs.  [Standard teaching]",
        "**Look-alike names are a real error**: a brand prefix may cover ICS-LABA, LABA-LAMA and triple products. **Write generic names.**  [Standard teaching]",
        "**First single-inhaler triple in India**: fluticasone furoate-umeclidinium-vilanterol, launched in **2022** for COPD in adults, once daily. [GSK India 2022]",
        "**Fluticasone furoate-glycopyrronium-vilanterol** DPI was reported approved and launched in India in **2023**. [Business Today 2023]",
        "**Formoterol combined with fluticasone or mometasone** is for regular use; it has no accepted AIR or MART role.  [Standard teaching]",
        "**Avoid** oral mixtures of bronchodilator with cough suppressant or sedating antihistamine; several are prohibited in India.  [Standard teaching]",
        "**Affordable choice**: generic single-dose DPI capsules and Jan Aushadhi inhalers; an inhaler the patient can buy monthly beats an ideal one used for 10 days.  [Standard teaching]"
      ]
    },
    {
      heading: "Emergency and inpatient use",
      points: [
        "**Acute asthma**: salbutamol **4-10 puffs by spacer** or **2.5-5 mg nebulised every 20 minutes for 1 hour**; add ipratropium **0.5 mg** in severe attacks.  [Standard teaching]",
        "**Give prednisolone early**: 40-50 mg orally for 5-7 days. Inhalers do not replace it in a moderate or severe attack.  [Standard teaching]",
        "**Acute COPD**: salbutamol with ipratropium, prednisolone **40 mg for 5 days**, antibiotic if sputum is purulent, oxygen target **88-92%**.  [Standard teaching]",
        "**Watch potassium**: repeated nebulised salbutamol moves potassium into cells; check it with ECG in severe attacks.  [Standard teaching]",
        "**Lactate may rise from salbutamol** and cause fast breathing without worse wheeze; do not simply give more.  [Standard teaching]",
        "**Continue the ICS-containing inhaler** in hospital and correct it before discharge.  [Standard teaching]",
        "**Adrenal crisis** in a patient on long-term high-dose ICS: hypotension, vomiting, low sugar. Give **hydrocortisone 100 mg IV** at once with saline.  [Standard teaching]"
      ]
    },
    {
      heading: "Special groups, side effects and follow-up",
      points: [
        "**Pregnancy**: continue ICS, SABA and ICS-formoterol; budesonide has the most data. Poor control is the greater risk.  [Standard teaching]",
        "**Children**: low-dose ICS may reduce final height by about **1 cm**; uncontrolled asthma also harms growth and can kill.  [Standard teaching]",
        "**Heart disease**: beta2-agonists are usable with care. Use a **cardioselective beta-blocker** when there is a strong cardiac need, not propranolol.  [Standard teaching]",
        "**Ritonavir, cobicistat or itraconazole** can cause Cushing syndrome with **fluticasone or budesonide**; beclometasone is usually safer.  [Standard teaching]",
        "**Diabetes**: low-dose ICS has little effect; high dose can raise sugar.  [Standard teaching]",
        "**Thrush**: clotrimazole mouth paint or nystatin, spacer, rinse and spit; do not stop ICS.  [Standard teaching]",
        "**Review** 4-12 weeks after starting or changing treatment, then every 3-12 months: control, attacks, technique, reliever count, height or bone risk.  [Standard teaching]",
        "**Refer** if attacks continue on medium-dose ICS-LABA, high-dose ICS is needed, or the diagnosis is uncertain.  [Standard teaching]"
      ]
    },
    {
      heading: "Counselling, latest updates and viva angle",
      points: [
        "**Say to the patient**: \"This inhaler sends a very small dose straight to the lungs. It is not addictive. Rinse and spit after use.\"  [Standard teaching]",
        "**Say on relief**: \"If the blue inhaler is needed often, the disease is not controlled. Do not just buy another.\"  [Standard teaching]",
        "**GINA 2026** offers as-needed low-dose budesonide-formoterol at Steps 1-2 for children aged **6-11 years**. [GINA 2026]",
        "**GOLD 2027** changed one initial drug choice: **LAMA for Group A**. [GOLD 2027]",
        "**GOLD 2026** added mepolizumab beside dupilumab for selected patients who still have attacks. [GOLD 2026]",
        "**Viva: \"Why formoterol and not salmeterol in SMART?\"** Fast onset, full agonist and dose-related effect.  [Standard teaching]",
        "**Common mistakes**: LABA without ICS in asthma, ICS for every COPD patient, and changing drug before checking technique.  [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Daily ICS dose groups (micrograms per day)",
      columns: ["Drug", "Adult low", "Adult medium", "Adult high", "Child 6-11: low / medium / high"],
      rows: [
        ["Beclometasone, standard particle", "200-500", "over 500-1,000", "over 1,000", "100-200 / over 200-400 / over 400"],
        ["Beclometasone, extra-fine", "100-200", "over 200-400", "over 400", "50-100 / over 100-200 / over 200"],
        ["Budesonide DPI", "200-400", "over 400-800", "over 800", "100-200 / over 200-400 / over 400"],
        ["Fluticasone propionate", "100-250", "over 250-500", "over 500", "50-100 / over 100-200 / over 200"],
        ["Fluticasone furoate DPI", "100", "100", "200", "50 / 50 / not used"],
        ["Ciclesonide", "80-160", "over 160-320", "over 320", "80 / over 80-160 / over 160"]
      ]
    },
    {
      heading: "Drug table: inhaled bronchodilators and steroids",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Salbutamol", "100-200 mcg inhaled as needed", "Acts 4-6 hours", "Tremor, tachycardia, low potassium"],
        ["Levosalbutamol", "50-100 mcg inhaled as needed", "Acts 4-6 hours", "As salbutamol; no proven major advantage"],
        ["Ipratropium", "20-40 mcg inhaled 3-4 times daily; 0.5 mg nebulised", "Acts 4-6 hours", "Dry mouth, retention, angle closure"],
        ["Salmeterol", "50 mcg inhaled twice daily", "Regular use only", "Never alone in asthma"],
        ["Tiotropium", "18 mcg DPI or 5 mcg soft mist once daily", "24 hours", "Dry mouth, retention; caution in glaucoma"],
        ["Glycopyrronium", "50 mcg DPI once daily; product-dependent", "24 hours", "As tiotropium; caution in severe CKD"],
        ["Budesonide", "200-400 mcg inhaled daily (low dose)", "Review at 4-12 weeks", "Thrush, hoarse voice"],
        ["Budesonide-formoterol 200/6", "1 puff as needed; or 1-2 twice daily plus as needed", "Seek care over 12 puffs in 24 hours", "Tremor, thrush"],
        ["Fluticasone propionate-salmeterol", "125/25 pMDI 1-2 puffs or 250/50 DPI 1 dose, twice daily", "Regular use only", "Needs separate reliever; pneumonia in COPD"],
        ["Fluticasone furoate-umeclidinium-vilanterol", "100/62.5/25 mcg once daily", "Long-term COPD", "Pneumonia, retention, palpitations"]
      ]
    },
    {
      heading: "Asthma versus COPD: drug logic",
      columns: ["Point", "Asthma", "COPD"],
      rows: [
        ["Base drug", "ICS", "LAMA, LABA or both"],
        ["LABA alone", "Contraindicated", "Acceptable"],
        ["LAMA", "Step 5 add-on", "First-line"],
        ["ICS alone", "Correct at low step", "Incorrect"],
        ["ICS decision", "Everyone", "Attacks plus eosinophils 300 or more; consider at 100-299"],
        ["Preferred reliever", "ICS-formoterol", "Salbutamol with or without ipratropium"],
        ["Main ICS harm", "Thrush, growth", "Pneumonia, TB risk"]
      ]
    },
    {
      heading: "Which combination can be a reliever?",
      columns: ["Combination", "Reliever?", "Reason"],
      rows: [
        ["Budesonide-formoterol 200/6", "Yes", "Fast onset with strong evidence"],
        ["Beclometasone-formoterol 100/6", "Yes, adults", "Fast onset; evidence for MART"],
        ["Salbutamol-beclometasone", "Yes, as needed", "SABA with ICS; not MART"],
        ["Fluticasone-formoterol", "No", "No MART evidence"],
        ["Fluticasone-salmeterol", "No", "Slow onset"],
        ["Fluticasone furoate-vilanterol", "No", "Once-daily maintenance only"]
      ]
    },
    {
      heading: "Side effect, cause and action",
      columns: ["Problem", "Usual cause", "Action"],
      rows: [
        ["White patches in mouth", "ICS", "Antifungal, spacer, rinse and spit"],
        ["Hoarse voice", "ICS on larynx", "Technique, lower dose, change device; examine larynx if over 3 weeks"],
        ["Tremor or palpitations", "Beta2-agonist", "Check overuse, potassium and ECG"],
        ["Cannot pass urine", "LAMA or ipratropium", "Stop, catheterise, treat prostate"],
        ["Fatigue, vomiting, low sugar", "Adrenal suppression", "Hydrocortisone if ill; cortisol test"],
        ["Fever and new crackles in COPD", "Pneumonia with ICS", "X-ray, antibiotics, review ICS need"]
      ]
    }
  ],
  redFlags: [
    "More than 12 budesonide-formoterol puffs in 24 hours in an adult (8 in a child aged 6-11)",
    "Reliever needed again within 4 hours",
    "Breathless at rest, cannot finish a sentence, silent chest or SpO2 under 92%",
    "Hypotension, vomiting or low glucose on long-term high-dose ICS (adrenal crisis)",
    "Painful red eye with haloes after an antimuscarinic",
    "Acute urinary retention after starting a LAMA",
    "Palpitations with chest pain, syncope or low potassium",
    "New fever and lung shadow in a COPD patient on ICS"
  ],
  pearls: [
    "**Asthma: never without ICS. COPD: never ICS alone.**",
    "**FORmoterol is FOR relief; Salmeterol is Slow.**",
    "**Budesonide 400 is about fluticasone propionate 200-250.**",
    "**SMART needs formoterol with budesonide or beclometasone.**",
    "**Eosinophils in COPD: 300 favours, 100 stops.**",
    "**200/6 metered equals 160/4.5 delivered.**",
    "**Ritonavir plus fluticasone** can cause Cushing syndrome.",
    "**Check the hand before changing the drug**: technique first."
  ],
  mcqs: [
    { id: "respiratory-inhaled-steroids-bronchodilators-q1", stem: "Which inhaler is suitable for single maintenance and reliever therapy in asthma?", options: ["Fluticasone propionate-salmeterol", "Fluticasone furoate-vilanterol", "Budesonide-formoterol", "Umeclidinium-vilanterol"], answer: 2, explanation: "Formoterol acts within 1-3 minutes and budesonide adds steroid with each puff. Salmeterol is slow, vilanterol products are once-daily maintenance only, and umeclidinium-vilanterol has no steroid.", difficulty: "easy" },
    { id: "respiratory-inhaled-steroids-bronchodilators-q2", stem: "An adult takes budesonide 400 mcg twice daily. In which GINA dose group is this?", options: ["Medium", "Low", "High", "Below low"], answer: 0, explanation: "The total is 800 mcg a day, which is the top of the medium group (over 400 to 800). Low is 200-400 and high is over 800. Counting only one dose of 400 gives the wrong answer of low.", difficulty: "moderate" },
    { id: "respiratory-inhaled-steroids-bronchodilators-q3", stem: "A 66-year-old man with COPD on LABA-LAMA had 2 pneumonias this year. He was treated for TB before. Eosinophils are 70/microlitre. What about ICS?", options: ["Add high-dose fluticasone", "Replace LAMA with ICS", "Use ICS alone", "Do not add ICS"], answer: 3, explanation: "Repeated pneumonia, eosinophils under 100 and past mycobacterial disease all argue against ICS. High-dose fluticasone raises pneumonia risk, removing the LAMA worsens bronchodilation, and ICS alone has no role in COPD.", difficulty: "moderate" },
    { id: "respiratory-inhaled-steroids-bronchodilators-q4", stem: "A man on ritonavir-boosted HIV treatment uses inhaled fluticasone. He has a moon face and low morning cortisol. What is the mechanism?", options: ["Ritonavir stimulates ACTH", "CYP3A4 inhibition raises systemic fluticasone", "Fluticasone induces CYP3A4", "HIV destroys fluticasone receptors"], answer: 1, explanation: "Ritonavir strongly inhibits CYP3A4, so absorbed fluticasone builds up, causing Cushing features and adrenal suppression. Do not stop steroid suddenly; seek advice and usually change to beclometasone. ACTH is suppressed, not stimulated.", difficulty: "hard" },
    { id: "respiratory-inhaled-steroids-bronchodilators-q5", stem: "A 24-year-old woman with asthma uses only inhaled salmeterol twice daily and salbutamol. What is the main correction?", options: ["Add an ICS in the same device as the LABA", "Add ipratropium", "Double the salmeterol", "Change salbutamol to oral tablets"], answer: 0, explanation: "LABA without ICS in asthma is linked to severe attacks and death; one ICS-LABA device prevents this, ideally ICS-formoterol. Ipratropium, more salmeterol and oral salbutamol all leave the inflammation untreated.", difficulty: "easy" }
  ],
  theory: [
    {
      id: "respiratory-inhaled-steroids-bronchodilators-t1", paper: "I", kind: "long", marks: 10, minutes: 18, frequency: "core",
      question: "Classify inhaled drugs used in obstructive airway disease. Discuss how you would choose between them in asthma and COPD, and explain the SMART concept.",
      openingLines: ["Inhaled drugs are bronchodilators (SABA, SAMA, LABA, LAMA) and anti-inflammatory corticosteroids, given alone or in fixed combinations.", "ICS is the foundation of asthma treatment, whereas long-acting bronchodilators are the foundation of COPD treatment."],
      answer: [
        { heading: "Classification", points: ["SABA, SAMA, LABA, LAMA, ICS with one example and duration each.", "Dual and triple combinations."] },
        { heading: "Mechanism", points: ["Beta2: cyclic AMP. Antimuscarinic: M3 block. ICS: gene switching through HDAC2."] },
        { heading: "Choice in asthma", points: ["ICS for all; ICS-formoterol preferred from 12 years; LABA only with ICS; LAMA at Step 5."] },
        { heading: "SMART", points: ["Budesonide-formoterol 200/6, 1-2 puffs twice daily plus as needed.", "Steroid rises with symptoms; 32% fewer attacks than same-dose ICS-LABA with SABA.", "Seek care if over 12 puffs in 24 hours."] },
        { heading: "Choice in COPD", points: ["Group A LAMA; Group B LABA-LAMA; Group E LABA-LAMA, triple if eosinophils are 300 or more.", "Avoid ICS with pneumonia, eosinophils under 100 or past TB."] },
        { heading: "Side effects and monitoring", points: ["ICS: thrush, hoarseness, growth, adrenal, pneumonia. Beta2: tremor, low potassium. LAMA: dry mouth, retention.", "Technique, adherence and reliever count at each visit."] }
      ],
      mustDraw: ["Table comparing asthma and COPD drug choice", "Table of low, medium and high ICS doses"],
      markSplit: [{ part: "Classification and mechanism", marks: 3 }, { part: "Asthma choice", marks: 2 }, { part: "SMART", marks: 2 }, { part: "COPD choice", marks: 2 }, { part: "Side effects", marks: 1 }],
      keywords: ["ICS", "LABA", "LAMA", "SMART", "eosinophils", "dose equivalence"]
    },
    {
      id: "respiratory-inhaled-steroids-bronchodilators-t2", paper: "I", kind: "short-note", marks: 5, minutes: 9, frequency: "common",
      question: "Write a short note on the adverse effects of inhaled corticosteroids and how to reduce them.",
      openingLines: ["Inhaled steroids are safe at low dose; harm rises with dose, duration and drug interactions.", "The aim is the lowest dose that keeps the patient controlled."],
      answer: [
        { heading: "Local", points: ["Oral thrush, hoarseness, throat irritation and cough."] },
        { heading: "Systemic", points: ["Adrenal suppression, about 1 cm height loss in children, bruising, cataract, bone loss, raised sugar.", "Pneumonia and mycobacterial infection in COPD."] },
        { heading: "High-risk patients", points: ["High dose, repeated oral steroids, ritonavir or itraconazole, children and elderly."] },
        { heading: "Prevention", points: ["Spacer, rinse and spit, step down after 3 months of control.", "Correct indication in COPD; monitor height, eyes and bone risk; do not stop suddenly."] }
      ],
      mustDraw: ["Two-column table: local and systemic effects"],
      markSplit: [{ part: "Local effects", marks: 1 }, { part: "Systemic effects", marks: 2 }, { part: "Prevention and monitoring", marks: 2 }],
      keywords: ["candidiasis", "dysphonia", "adrenal suppression", "pneumonia", "spacer"]
    }
  ],
  references: [
    "Global Initiative for Asthma: Global Strategy for Asthma Management and Prevention, 2026",
    "Global Initiative for Chronic Obstructive Lung Disease: GOLD Report 2026 and GOLD Report 2027",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025: Asthma; COPD",
    "Goodman and Gilman's The Pharmacological Basis of Therapeutics, 14th edition, 2023",
    "Sobieraj DM et al. Single maintenance and reliever therapy in persistent asthma: meta-analysis. JAMA, 2018",
    "Ministry of Health and Family Welfare: National List of Essential Medicines, 2022"
  ]
});
// </respiratory-inhaled-steroids-bronchodilators>
// <respiratory-asthma-triggers-action-plan>
topics.push({
  id: "respiratory-asthma-triggers-action-plan",
  title: "Asthma Trigger Control and the Written Action Plan",
  oneLiner: "Trigger control means **finding and reducing the exposures that worsen this patient's asthma**, and a **written asthma action plan** tells the patient how to **recognise worsening, what medicine to change, and when to get urgent help**; neither replaces an ICS-containing inhaler.",
  frequency: "core",
  keywords: ["asthma triggers", "house dust mite", "pet allergy", "cockroach", "Diwali smoke", "firecrackers", "air pollution", "AQI", "agarbatti", "mosquito coil", "cold drinks", "written asthma action plan", "green yellow red zone", "peak flow", "personal best", "reliever count", "school asthma", "occupational asthma", "self-management"],
  sections: [
    {
      heading: "Definition and importance",
      points: [
        "**Trigger**: brings on symptoms in a person who already has asthma, such as smoke or a cold. **Cause (inducer)**: creates sensitisation or asthma, such as flour or isocyanate at work.  [Standard teaching]",
        "**Written asthma action plan (WAAP)**: a one-page personal guide with usual treatment, early warning signs, medicine changes and emergency steps.  [Standard teaching]",
        "**Everyone with asthma needs one**, suited to age, treatment and reading level. [GINA 2025]",
        "**The full self-care package** is information, self-monitoring, written plan and regular review; paper alone does little.  [Standard teaching]",
        "**Reliever overuse in India**: 23.9% of patients in the Indian SABINA data were prescribed 3 or more SABA canisters a year. [SABINA India]",
        "**Priority order**: ICS taken correctly first, tobacco and smoke second, proven personal allergens third.  [Standard teaching]"
      ]
    },
    {
      heading: "Triggers: ask about home, air, work and medicines",
      points: [
        "**Infection**: colds from rhinovirus, influenza and RSV cause most attacks, above all in children.  [Standard teaching]",
        "**Indoor allergens**: house dust mite, cockroach, cat, dog, rodents and damp mould.  [Standard teaching]",
        "**Indoor smoke**: tobacco, biomass, kerosene, **mosquito coil, agarbatti and dhoop**.  [Standard teaching]",
        "**Outdoor**: traffic, crop burning, winter smog, pollen, thunderstorms, building dust and fireworks.  [Standard teaching]",
        "**Irritants**: phenyl, bleach, perfume, room spray, paint, incense and deep-frying fumes.  [Standard teaching]",
        "**Medicines**: aspirin and other NSAIDs in sensitive patients, and **beta-blockers including eye drops**.  [Standard teaching]",
        "**Physical and emotional**: exercise, cold dry air, laughter, crying and stress.  [Standard teaching]",
        "**Work**: flour, isocyanate paint, wood dust, latex, cleaning agents, cotton and grain dust.  [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism: how a trigger becomes an attack",
      points: [
        "**Allergen**: cross-links IgE on mast cells, giving spasm in **10-20 minutes** and a second inflammatory phase at **3-8 hours**. A morning exposure can cause a night attack.  [Standard teaching]",
        "**Virus**: damages epithelium, which releases TSLP, IL-33 and IL-25; the attack often peaks over several days.  [Standard teaching]",
        "**Smoke and fine particles (PM2.5)** cause oxidant injury, nerve reflexes and steroid resistance. No IgE is needed, so allergy tests are normal.  [Standard teaching]",
        "**Cold dry air and exercise** dry the airway surface and release mediators, usually 5-15 minutes after exercise.  [Standard teaching]",
        "**Triggers add up**: a mild cold plus smoke plus missed ICS causes an attack when each alone would not.  [Standard teaching]",
        "**ICS raises the threshold**, so the same dust causes less trouble. This is why treatment comes before expensive cleaning.  [Standard teaching]"
      ]
    },
    {
      heading: "Classification: zones of the action plan",
      points: [
        "**Green, well**: no night waking, normal activity, reliever 2 days a week or less, PEF **80% or more** of personal best.  [Standard teaching]",
        "**Yellow, getting worse**: cough, wheeze, night waking, limited activity, more reliever, or PEF **50-79%**.  [Standard teaching]",
        "**Red, danger**: breathless at rest or while talking, little relief, or PEF **under 50%**.  [Standard teaching]",
        "**Cut-offs vary**: some national plans use 85% and 60%. Write the actual litres per minute, not only percentages.  [Standard teaching]",
        "**Personal best** is the highest PEF over **2 weeks of good control**; update it yearly and in growing children more often.  [Standard teaching]",
        "**Worked example**: best PEF 400 L/min means green is 320 or more, yellow 200-319, red below 200.  [Standard teaching]",
        "**Symptom-based plans work well** for most patients and are preferred in children. Use PEF for poor perceivers, severe asthma or past sudden attacks.  [Standard teaching]"
      ]
    },
    {
      heading: "History in the OPD: find the personal trigger",
      points: [
        "**Ask open first**: \"What makes your breathing bad? What did you do in the hours before the last attack?\"  [Standard teaching]",
        "**Ask place and time**: worse in bed, while sweeping, at the temple, in the kitchen, at school, at work, or in one season.  [Standard teaching]",
        "**Ask work clearly**: \"Are you better on weekly off days or on leave?\"  [Standard teaching]",
        "**Count relievers**: 200-dose canisters or strips bought in 12 months. **3 or more** is a warning and **12 or more** suggests high risk of death.  [Standard teaching]",
        "**Mortality evidence**: Swedish hazard ratios were 1.26 for 3-5, 1.67 for 6-10 and **2.35 for 11 or more** canisters a year, compared with 2 or fewer. [SABINA Sweden]",
        "**Risk of fatal attack**: past ICU care, admission in the last year, no ICS, recent oral steroid, food allergy, and psychosocial problems.  [Standard teaching]",
        "**Use a 2-week diary**: symptoms, exposure, reliever puffs and PEF. It exposes false beliefs without argument.  [Standard teaching]"
      ]
    },
    {
      heading: "Examination and home clues",
      points: [
        "**Chest may be clear** between attacks; a normal chest does not cancel a clear trigger history.  [Standard teaching]",
        "**Nose**: pale swollen turbinates, crease or polyps. Treating rhinitis improves comfort and control.  [Standard teaching]",
        "**Skin**: flexural eczema supports atopy; hand dermatitis suggests work exposure.  [Standard teaching]",
        "**Nasal polyps with NSAID reaction** suggest aspirin-exacerbated respiratory disease.  [Standard teaching]",
        "**Home visit**: look for damp wall, kitchen smoke, coil, smoker, cotton mattress, pets and cockroaches.  [Standard teaching]",
        "**Check the plan by teach-back**: ask the patient to show the inhaler and say what they would do if they woke at 2 am breathless.  [Standard teaching]"
      ]
    },
    {
      heading: "Differential: is it really that trigger?",
      points: [
        "**Hyperventilation or panic**: tingling, sighing, normal PEF and SpO2 during symptoms.  [Standard teaching]",
        "**Inducible laryngeal obstruction**: throat tightness and inspiratory noise with perfume or exercise.  [Standard teaching]",
        "**Reflux**: cough after meals or lying down; treat reflux symptoms, not silent reflux as routine.  [Standard teaching]",
        "**Food allergy with anaphylaxis**: wheeze with hives, vomiting or low BP within minutes to 2 hours; give **adrenaline IM first**.  [Standard teaching]",
        "**Hypersensitivity pneumonitis**: fever, cough and crackles 4-8 hours after birds or mouldy hay.  [Standard teaching]",
        "**Heart failure**: breathless on lying down, crackles, raised JVP.  [Standard teaching]",
        "**COPD from biomass smoke**: older, constant breathlessness and fixed obstruction.  [Standard teaching]"
      ]
    },
    {
      heading: "Investigations: use few, use well",
      points: [
        "**Confirm asthma** by spirometry or PEF variation before blaming a trigger.  [Standard teaching]",
        "**PEF method**: stand, deep breath, short hard blow; record the **best of 3**, morning and evening.  [Standard teaching]",
        "**PEF swing** over **10% in adults and 13% in children**, averaged over 2 weeks, shows variable obstruction.  [Standard teaching]",
        "**Skin prick or specific IgE** only when the result will change action, such as pet removal or immunotherapy. A positive test without symptoms is only sensitisation.  [Standard teaching]",
        "**Suspected work asthma**: PEF **4 times a day for 2 weeks at work and 2 weeks away**; test while still exposed.  [Standard teaching]",
        "**Check the air**: use the CPCB AQI. **Over 200 is poor**, over 300 very poor and over 400 severe.  [Standard teaching]",
        "**Do not order** large food IgG panels or hair tests; they lead to needless food bans.  [Standard teaching]"
      ]
    },
    {
      heading: "House dust, cockroach, mould and pets",
      points: [
        "**Mites live in bedding**, not mainly in visible dust. Wash sheets weekly in hot water, about **55-60 C**, and dry in the sun.  [Standard teaching]",
        "**One measure alone fails**: a review of 55 trials found no clear clinical benefit from mite control methods. [Cochrane 2008]",
        "**Mattress and pillow covers** are advised only as part of a package in people sensitised to mites. [NAEPP 2020]",
        "**Low-cost package for a mite-sensitive patient**: washable covers, damp mopping, fewer soft toys, dry room, and another person does the sweeping.  [Standard teaching]",
        "**Cockroach**: closed food and bins, repair leaks, gel bait. Avoid spray while the patient is at home.  [Standard teaching]",
        "**Mould**: repair the leak, ventilate and remove damp material; painting over it fails.  [Standard teaching]",
        "**Pets**: remove or rehome only if the patient is sensitised **and** has symptoms with the animal. Allergen can remain for months.  [Standard teaching]",
        "**HEPA filter**: cuts airborne cat allergen by about **30-40%** but not settled allergen, so it does not replace separation. [Review data]"
      ]
    },
    {
      heading: "Diwali smoke, winter smog and kitchen smoke",
      points: [
        "**Evidence**: a North Indian survey found cough complaints rose from **6.7% to 28.9%** after Diwali. [Indian study, PMC]",
        "**Two weeks before Diwali**: review control, restart or correct daily ICS, check technique, refill inhalers and update the plan.  [Standard teaching]",
        "**On the night**: stay indoors with windows closed near bursting times, avoid lighting crackers, and keep reliever and spacer at hand.  [Standard teaching]",
        "**\"Green\" crackers are not safe crackers**: they are said to cut emissions by about 30-35%, not to zero. [Press reports 2025]",
        "**Law changes yearly**: in 2025 the Supreme Court allowed only listed green crackers in Delhi-NCR on **18-21 October, 6-7 am and 8-10 pm**. Check the current order. [Supreme Court 2025]",
        "**High AQI days**: move exercise indoors, avoid traffic hours, keep taking ICS. A well-fitted **N95** helps with particles, but should be removed if breathing is difficult.  [Standard teaching]",
        "**Kitchen**: LPG through PM Ujjwala, chimney or open window, no child near the stove.  [Standard teaching]",
        "**Replace coils and agarbatti** with bed nets and smoke-free prayer. **No smoking inside** is the best home rule.  [Standard teaching]"
      ]
    },
    {
      heading: "Cold drinks, curd, banana and other food beliefs",
      points: [
        "**Main message**: cold drinks do not cause asthma, and a blanket ban on cold water, curd, rice, banana or citrus is not needed.  [Standard teaching]",
        "**Honest exception**: some patients cough or wheeze after ice water. In one challenge study, **47%** of children with that history reacted, against 4% of comparison children. [Lin and Hsieh 1997]",
        "**So individualise**: avoid only the item that **repeatedly** causes symptoms in this patient.  [Standard teaching]",
        "**Possible reasons for a real reaction**: airway cooling, reflux from fizzy drinks, or sulphites in some preserved foods, wine and dried fruit.  [Standard teaching]",
        "**Harm from bans**: poor nutrition, family conflict and a false feeling that the inhaler is unnecessary.  [Standard teaching]",
        "**Colds are caught from people, not from ice cream**; a virus is the usual reason for an attack after a party.  [Standard teaching]",
        "**Say to the parent**: \"He may eat normally. If one food troubles him every time, write it down and we will check. The inhaler must continue.\"  [Standard teaching]"
      ]
    },
    {
      heading: "Writing the plan: medicines by zone",
      points: [
        "**Green**: write the inhaler name, strength, puffs and times; add the pre-exercise dose if needed.  [Standard teaching]",
        "**Yellow, on ICS-formoterol**: take **1 extra puff of budesonide-formoterol 200/6** whenever symptoms occur, and continue regular puffs.  [Standard teaching]",
        "**Yellow, on ICS or ICS-LABA with SABA**: salbutamol **2-4 puffs by spacer**, repeat every 4-6 hours as needed; adults may raise ICS up to **4 times for 1-2 weeks** if the plan says so.  [Standard teaching]",
        "**Children**: quadrupling a regular ICS has not been shown to help and is not routine.  [Standard teaching]",
        "**Prednisolone at home** for selected adults: **40-50 mg daily for 5-7 days** if no better in 48 hours, PEF under 60%, or sudden worsening; inform the clinic the same day.  [Standard teaching]",
        "**Child dose**: prednisolone **1-2 mg/kg/day, maximum 40 mg, for 3-5 days**, normally after medical assessment.  [Standard teaching]",
        "**Red**: go to hospital now. On the way take salbutamol **4-10 puffs by spacer every 20 minutes**, or 1 puff of ICS-formoterol repeated every few minutes as the plan states.  [Standard teaching]",
        "**Add phone numbers**: clinic, nearest emergency unit and **108/112**. Use pictures and the patient's language.  [Standard teaching]"
      ]
    },
    {
      heading: "The reliever-count alarm",
      points: [
        "**Within hours**: salbutamol needed again **in less than 4 hours** means get medical help today.  [Standard teaching]",
        "**ICS-formoterol, 12 years and over**: more than **12 puffs in 24 hours** means get medical help today.  [Standard teaching]",
        "**ICS-formoterol, 6-11 years**: more than **8 puffs in 24 hours** is the alarm.  [Standard teaching]",
        "**Within a week**: reliever on more than **2 days a week** means poor control if the patient uses SABA; book a review.  [Standard teaching]",
        "**Within a year**: a third 200-dose SABA canister should trigger a review, not another refill.  [Standard teaching]",
        "**Simple refill rule**: one 200-dose canister at 2 puffs a day lasts 100 days. If it lasts a month, use is about **6-7 puffs a day**.  [Standard teaching]",
        "**Ask the pharmacist and family** to report early repeat purchase.  [Standard teaching]"
      ]
    },
    {
      heading: "School, sport and work",
      points: [
        "**School copy of the plan**: name, photo, triggers, reliever dose, parent phone and emergency number.  [Standard teaching]",
        "**Reliever and spacer must be reachable**, not locked in an office. Older children can carry their own.  [Standard teaching]",
        "**Teacher's 4 steps**: sit the child up, give **4 puffs of salbutamol one at a time by spacer**, wait 4 minutes and repeat; call an ambulance if no better. Never leave the child alone.  [Standard teaching]",
        "**Do not ban sport**. Warm up, use pre-exercise ICS-formoterol or SABA if advised, and review control if symptoms continue.  [Standard teaching]",
        "**Classroom**: wet-wipe the board, seat away from chalk dust, avoid sweeping during class, no furry class pet.  [Standard teaching]",
        "**Work-aggravated asthma**: reduce dust, improve ventilation, change task, provide a fitted respirator, optimise ICS.  [Standard teaching]",
        "**Sensitiser-induced asthma**: early complete removal from exposure gives the best chance of recovery; a mask alone is not enough.  [Standard teaching]",
        "**Do not advise resignation at the first visit**. Record PEF, refer to an occupational physician, then guide on transfer and ESI or compensation.  [Standard teaching]"
      ]
    },
    {
      heading: "Emergency care, special groups, prognosis and referral",
      points: [
        "**Admit or refer** if drowsy, silent chest, SpO2 under **92%**, PEF under 50% after treatment, or past ICU care with a new attack. See the Acute severe asthma topic.  [Standard teaching]",
        "**After any attack**: review in **2-7 days**, ask what triggered it, correct ICS and rewrite the plan before discharge.  [Standard teaching]",
        "**Pregnancy**: smoke avoidance and the same plan; continue ICS; seek help early for fewer fetal movements or low oxygen.  [Standard teaching]",
        "**Elderly**: large print, one device, caregiver copy; look for beta-blocker, NSAID and heart disease.  [Standard teaching]",
        "**Low literacy**: colour, pictures, numbers of puffs and a voice note or video in the local language.  [Standard teaching]",
        "**Vaccines**: yearly influenza, with pneumococcal and COVID-19 vaccine as advised.  [Standard teaching]",
        "**Benefit**: action plans with education and review reduce emergency visits, admissions and lost work or school.  [Standard teaching]",
        "**Refer** for repeated attacks, suspected work asthma, food anaphylaxis, NSAID-sensitive disease or need for immunotherapy.  [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and viva angle",
      points: [
        "**GINA 2026** replaced the \"maximum daily dose\" of ICS-formoterol with a **seek-medical-care** message, so old action plans need new wording. [GINA 2026]",
        "**GINA 2026** also added new flow charts for acute asthma by age and care setting. [GINA 2026]",
        "**ICS-formoterol as needed** is now an option at 6-11 years in Steps 1-2; the child's school plan must name the correct inhaler. [GINA 2026]",
        "**Viva: \"First advice for dust allergy?\"** Correct ICS use, then a package for proven mite allergy; not a vacuum cleaner alone.  [Standard teaching]",
        "**Viva: \"Is cold water banned?\"** No, unless it repeatedly causes symptoms in that person.  [Standard teaching]",
        "**Viva: \"Four parts of a plan?\"** Usual medicine, how to recognise worsening, what to change, when and where to get help.  [Standard teaching]",
        "**Common mistakes**: giving a plan without teaching it, percentages without PEF numbers, no reliever limit, and advice the family cannot afford.  [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Written asthma action plan: adult example (budesonide-formoterol 200/6, best PEF 400)",
      columns: ["Zone", "How I feel", "PEF (L/min)", "What I do"],
      rows: [
        ["Green", "No night waking, normal work", "320 or more", "1 puff morning and night; 1 puff if symptoms; rinse and spit"],
        ["Yellow", "Cough, wheeze, night waking, more reliever", "200-319", "Regular puffs plus 1 puff each time symptoms occur; call clinic if no better in 48 hours"],
        ["Orange alarm", "More than 12 puffs in 24 hours, or worsening fast", "Under 240", "See a doctor today; start prednisolone only if written in my plan"],
        ["Red", "Cannot speak full sentence, blue lips, drowsy", "Under 200", "Call 108/112; repeat reliever on the way; do not lie down or go alone"]
      ]
    },
    {
      heading: "Triggers: what is worth doing",
      columns: ["Trigger", "Practical action", "Limit"],
      rows: [
        ["Tobacco smoke", "Stop; smoke-free home and vehicle", "Opening a window is not enough"],
        ["House dust mite", "Package: hot wash, covers, damp mop", "No single step works well"],
        ["Pets", "Separate if sensitised and symptomatic", "Allergen stays for months"],
        ["Cockroach", "Sealed food, gel bait, repair leaks", "Spray can trigger an attack"],
        ["Diwali and smog", "Pre-season review, indoors, N95", "Mask does not stop gases"],
        ["Virus", "Influenza vaccine, hand washing, early yellow zone", "Cannot be avoided fully"],
        ["Cold drinks", "No general ban; avoid if repeatable", "Do not stop ICS"],
        ["NSAID, beta-blocker", "Record reaction; choose another drug", "Not all patients react to NSAIDs"]
      ]
    },
    {
      heading: "Drugs in the action plan",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Budesonide-formoterol 200/6", "1 puff as needed, with or without 1-2 puffs twice daily", "Seek care over 12 puffs in 24 hours (8 at 6-11 years, using 100/6)", "Tremor, thrush"],
        ["Salbutamol 100 mcg", "2-4 puffs by spacer; 4-10 puffs if severe", "Every 4-6 hours; every 20 minutes for 1 hour if severe", "Tremor, low potassium"],
        ["ICS increase (adult)", "Up to 4 times the usual dose", "1-2 weeks, then return", "Hoarseness, thrush; not routine in children"],
        ["Prednisolone, adult", "40-50 mg oral daily", "5-7 days, no taper needed", "High sugar, mood change, gastritis"],
        ["Prednisolone, child", "1-2 mg/kg/day, maximum 40 mg", "3-5 days", "Vomiting, behaviour change"],
        ["Adrenaline 1 mg/mL, if anaphylaxis", "0.01 mg/kg IM thigh, maximum 0.5 mg", "Repeat after 5 minutes if needed", "Palpitations; never delay for wheeze with hives or shock"]
      ]
    },
    {
      heading: "Asthma linked to work",
      columns: ["Type", "Clue", "Action"],
      rows: [
        ["Sensitiser-induced", "Weeks to years of exposure, then symptoms at tiny doses", "Confirm early; remove from exposure"],
        ["Irritant-induced", "Starts within 24 hours of a large spill or fume", "ICS, avoid repeat; follow lung function"],
        ["Work-aggravated", "Existing asthma worse at work", "Reduce dust, change task, step up ICS"],
        ["Not work-related", "Same on leave and at work", "Look for home triggers and adherence"]
      ]
    },
    {
      heading: "Symptoms after a trigger: what else?",
      columns: ["Condition", "Clue", "First step"],
      rows: [
        ["Anaphylaxis", "Hives, vomiting, low BP", "Adrenaline IM"],
        ["Laryngeal obstruction", "Throat noise on breathing in", "Laryngoscopy during symptoms"],
        ["Panic", "Tingling, normal SpO2 and PEF", "Slow breathing after danger is excluded"],
        ["Hypersensitivity pneumonitis", "Fever 4-8 hours after birds or hay", "HRCT and avoid exposure"],
        ["Heart failure", "Orthopnoea, raised JVP", "ECG, NT-proBNP, echo"]
      ]
    }
  ],
  redFlags: [
    "Cannot complete a sentence, drowsy, confused or blue",
    "Silent chest or SpO2 under 92%",
    "PEF under 50% of personal best after reliever",
    "Reliever needed again in under 4 hours",
    "More than 12 ICS-formoterol puffs in 24 hours (8 at 6-11 years)",
    "Wheeze with hives, vomiting, collapse or throat swelling",
    "Previous ICU admission or intubation with a new attack",
    "A child who stops feeding, talking or playing because of breathing"
  ],
  pearls: [
    "**Control inside the lung before control inside the house**: ICS first.",
    "**80 and 50**: green at 80% or more, red under 50% of personal best.",
    "**12 in 24 for adults, 8 in 24 for children aged 6-11.**",
    "**Third blue inhaler in a year** means review, not refill.",
    "**Better on leave** means ask about work.",
    "**Green cracker does not mean safe cracker.**",
    "**No general ban on cold drinks**; avoid only what repeatedly troubles this patient.",
    "**PLAN**: Puffs for daily use, Look for warning signs, Adjust medicine, Now-go signs and numbers."
  ],
  mcqs: [
    { id: "respiratory-asthma-triggers-action-plan-q1", stem: "A woman's personal best PEF is 400 L/min. Today it is 260 L/min with night cough. Using 80% and 50% limits, which zone is she in?", options: ["Green", "Yellow", "Red", "Zone cannot be decided without FEV1"], answer: 1, explanation: "260 is 65% of 400, which falls in the yellow range of 50-79%. Green would need at least 320 and red is below 200. Action plans use personal best PEF and symptoms, so FEV1 is not needed.", difficulty: "easy" },
    { id: "respiratory-asthma-triggers-action-plan-q2", stem: "A mother has stopped curd, banana and cold water for her 8-year-old with asthma. No food has ever caused repeated symptoms. What is the best advice?", options: ["Continue the ban until age 12", "Order a food IgG panel", "Replace ICS with diet control", "Allow normal food and continue ICS"], answer: 3, explanation: "Without repeatable reactions there is no reason to restrict food, and bans harm nutrition. IgG panels do not diagnose allergy. Diet cannot replace ICS, which prevents severe attacks.", difficulty: "easy" },
    { id: "respiratory-asthma-triggers-action-plan-q3", stem: "A 35-year-old spray painter has new asthma that improves on leave. What is the best way to support the diagnosis in primary care?", options: ["Serial PEF at work and away from work", "Single PEF on a holiday", "Total IgE alone", "Trial of mattress covers"], answer: 0, explanation: "PEF about 4 times daily for 2 weeks at work and 2 weeks away shows a work pattern while he is still exposed. One holiday reading may be normal, total IgE is non-specific, and mattress covers do not address isocyanate exposure.", difficulty: "moderate" },
    { id: "respiratory-asthma-triggers-action-plan-q4", stem: "An adult on budesonide-formoterol maintenance and reliever therapy has used 14 puffs since yesterday evening. What should the action plan say?", options: ["Add oral salbutamol and wait 3 days", "Stop the inhaler because of toxicity", "Seek medical care today", "Change to salmeterol as reliever"], answer: 2, explanation: "More than 12 puffs in 24 hours signals a failing plan and needs same-day care. Stopping the inhaler removes both steroid and bronchodilator, oral salbutamol delays care, and salmeterol is too slow for relief.", difficulty: "moderate" },
    { id: "respiratory-asthma-triggers-action-plan-q5", stem: "Which advice on house dust mite is best supported by evidence?", options: ["Mattress covers alone for every asthma patient", "A combined package for patients with proven sensitisation and symptoms", "Chemical mite spray instead of ICS", "Daily dry sweeping by the patient"], answer: 1, explanation: "Trials of single mite measures show no clear clinical gain, so guidance supports a package only in sensitised, symptomatic patients. Covers alone for all are not advised, sprays do not replace ICS, and dry sweeping raises allergen into the air.", difficulty: "hard" }
  ],
  theory: [
    {
      id: "respiratory-asthma-triggers-action-plan-t1", paper: "I", kind: "long", marks: 10, minutes: 18, frequency: "core",
      question: "A 14-year-old schoolgirl with asthma has attacks every winter and at Diwali. Describe how you would identify and control her triggers, and prepare a written asthma action plan for home and school.",
      openingLines: ["Trigger control is the identification and reduction of exposures that worsen asthma in the individual patient, on top of regular ICS-containing treatment.", "A written action plan tells her how to recognise worsening, what medicine to change and when to seek urgent help."],
      answer: [
        { heading: "Assessment", points: ["Confirm asthma; control, attacks, technique, adherence and reliever count.", "Two-week diary, home and school exposures, rhinitis, NSAID reaction and allergy test only if it changes action."] },
        { heading: "Trigger control", points: ["Smoke-free home, clean fuel, no coil or agarbatti.", "Mite package if sensitised; damp mopping; pet separation if relevant.", "No blanket ban on cold drinks or sport."] },
        { heading: "Before Diwali and winter", points: ["Review 2 weeks before, regular ICS, refill, influenza vaccine.", "Indoors at bursting time; follow AQI; N95 outside."] },
        { heading: "Action plan", points: ["Green: usual ICS-formoterol.", "Yellow: 1 extra puff with symptoms; contact clinic if no better in 48 hours.", "Red: breathless at rest, over 12 puffs in 24 hours or PEF under 50%: emergency care."] },
        { heading: "School", points: ["Plan copy, reachable inhaler, teacher training, 4 puffs by spacer and call for help."] },
        { heading: "Follow-up", points: ["Teach-back, review in 2-7 days after attacks and every 3 months.", "Refer after repeated or life-threatening attacks."] }
      ],
      mustDraw: ["Three-zone action plan table with symptoms, PEF and medicine", "Trigger table with practical actions"],
      markSplit: [{ part: "Assessment", marks: 2 }, { part: "Trigger control", marks: 3 }, { part: "Action plan zones", marks: 3 }, { part: "School and follow-up", marks: 2 }],
      keywords: ["written asthma action plan", "zones", "AQI", "reliever count", "school plan"]
    },
    {
      id: "respiratory-asthma-triggers-action-plan-t2", paper: "I", kind: "chart-flow", marks: 5, minutes: 9, frequency: "common",
      question: "Draw a zone-based written asthma action plan for an adult and state the reliever-count alarms.",
      openingLines: ["The plan uses symptoms, with or without PEF as a percentage of personal best.", "Each zone must state what the patient feels and exactly what to do."],
      answer: [
        { heading: "Green", points: ["No symptoms; PEF 80% or more; usual treatment."] },
        { heading: "Yellow", points: ["Night cough, more reliever; PEF 50-79%; extra ICS-formoterol with symptoms, or SABA with higher ICS."] },
        { heading: "Red", points: ["Breathless at rest; PEF under 50%; reliever and emergency care."] },
        { heading: "Alarms", points: ["SABA again within 4 hours.", "Over 12 ICS-formoterol puffs in 24 hours.", "3 or more SABA canisters in a year."] }
      ],
      mustDraw: ["Green, yellow and red boxes with PEF values and actions"],
      markSplit: [{ part: "Three zones", marks: 3 }, { part: "Alarms", marks: 1.5 }, { part: "Contacts and review", marks: 0.5 }],
      keywords: ["green", "yellow", "red", "personal best", "reliever count"]
    }
  ],
  references: [
    "Global Initiative for Asthma: Global Strategy for Asthma Management and Prevention, 2026",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025: Asthma",
    "Gotzsche PC, Johansen HK. House dust mite control measures for asthma. Cochrane Database of Systematic Reviews, 2008",
    "NAEPP Expert Panel Working Group: 2020 Focused Updates to the Asthma Management Guidelines, NIH, 2020",
    "Lin and Hsieh. Asthma induced by ice water ingestion in ethnic Chinese asthmatic children: a challenge, 1997",
    "Supreme Court of India: order on green firecrackers in Delhi-NCR, 15 October 2025",
    "Central Pollution Control Board: National Air Quality Index"
  ]
});
// </respiratory-asthma-triggers-action-plan>
export default topics;
