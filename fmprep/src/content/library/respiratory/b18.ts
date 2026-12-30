import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <respiratory-tb-diagnostic-tests>
topics.push({
  id: "respiratory-tb-diagnostic-tests",
  title: "TB Diagnostics: Smear, CBNAAT, Truenat, LPA and Culture",
  oneLiner: "TB is confirmed by finding **the bacillus or its DNA**, not by antibodies or immune tests: an **upfront rapid molecular test (CBNAAT or Truenat)** gives TB plus rifampicin status on the same day, **line probe assay (LPA)** adds isoniazid and second-line resistance, **liquid culture** is the reference standard, and **smear** is now mainly for follow-up.",
  frequency: "core",
  keywords: [
    "CBNAAT",
    "Xpert MTB/RIF Ultra",
    "Truenat",
    "NAAT",
    "sputum smear",
    "Ziehl-Neelsen",
    "LED fluorescence",
    "line probe assay",
    "LPA",
    "MGIT",
    "liquid culture",
    "drug susceptibility testing",
    "trace result",
    "rifampicin indeterminate",
    "IGRA",
    "universal DST",
    "rpoB",
    "katG",
    "inhA",
    "LF-LAM",
    "sputum collection"
  ],
  sections: [
    {
      heading: "Definition and burden: why the test matters",
      points: [
        "**Bacteriologically confirmed TB** means a positive smear, culture or WHO-recommended rapid molecular test on a specimen from the patient. [Standard teaching]",
        "**Clinically diagnosed TB** has no bacteriological proof but a doctor starts treatment on imaging, histology and clinical grounds; it is still notified. [Standard teaching]",
        "India's estimated incidence was **187 per lakh in 2024**, down from 237 in 2015. [WHO Global TB Report 2025]",
        "National policy is **upfront NAAT for all presumptive TB**, but reports of 2023 programme data still showed smear doing about three in four tests; order NAAT by name. [India TB Report 2024, press summaries]",
        "The national prevalence survey (2019-21) found many confirmed cases had **no symptoms and were picked up by chest X-ray**, so a symptom screen alone misses disease. [Standard teaching]",
        "**Three separate questions** need three kinds of test: is TB present, which drugs will work, and is treatment working? [Standard teaching]"
      ]
    },
    {
      heading: "Who should be tested",
      points: [
        "**Presumptive pulmonary TB**: cough or fever for 2 weeks or more, weight loss, haemoptysis, night sweats, or any suggestive chest X-ray. [Standard teaching]",
        "**Any duration of cough** counts in people with HIV, household contacts, diabetes, undernutrition, silicosis, or on immunosuppressants. [Standard teaching]",
        "**Suspect drug resistance** with past TB treatment, contact with a resistant case, no response to treatment, or a positive follow-up smear. [Standard teaching]",
        "**Elderly and diabetic patients** may have only fatigue, poor sugar control or lower-zone shadows. [Standard teaching]",
        "**Extrapulmonary clues**: a node over 2 cm for 2 weeks, one-sided effusion, chronic back pain, subacute headache with fever. [Standard teaching]",
        "**A child** with persistent fever or cough, poor weight gain and a TB contact needs a specimen, not just a Mantoux. [Standard teaching]"
      ]
    },
    {
      heading: "How each test works, and why their limits differ",
      points: [
        "**Smear** sees the mycolic-acid cell wall that holds carbol fuchsin or auramine after acid; it needs about **5,000-10,000 bacilli per mL** and cannot tell TB from non-tuberculous mycobacteria (NTM) or live from dead. [Standard teaching]",
        "**NAAT** copies *M. tuberculosis* DNA, so it needs far fewer bacilli: about **110-130 CFU/mL for Xpert MTB/RIF** and about **16 CFU/mL for Ultra**. [Standard teaching]",
        "**Ultra** adds two multicopy targets (**IS6110 and IS1081**) to *rpoB*; this raises sensitivity but may pick up dead DNA from old TB. [Standard teaching]",
        "**Rifampicin resistance** is read in the **81-base-pair region of *rpoB***, where over 95% of resistance mutations lie. [Standard teaching]",
        "**LPA** amplifies DNA and lets it bind to probes on a strip: loss of a wild-type band or gain of a mutant band means resistance. [Standard teaching]",
        "**Culture** grows live bacilli, so it detects as few as **10-100 per mL**, proves viability and allows phenotypic drug testing, but it is slow. [Standard teaching]",
        "**IGRA and skin tests** measure T-cell memory to TB antigens; they never look for the organism. [Standard teaching]"
      ]
    },
    {
      heading: "Sputum collection: where most errors start",
      points: [
        "**Collect two samples**: one supervised spot and one early-morning sample; if that risks losing the patient, take two spot samples at least an hour apart. [Standard teaching]",
        "Collect in the **open air or a ventilated booth**, never in a toilet or a closed consulting room. [Standard teaching]",
        "**Say to the patient**: \"Rinse your mouth, breathe in deeply twice, then cough hard from the chest. I need thick phlegm, not saliva.\" [Standard teaching]",
        "Aim for **2-5 mL** of mucoid or purulent sputum in a sterile, leak-proof, wide-mouth cup; label the **cup, not the lid**. [Standard teaching]",
        "**Use the best sample for NAAT first** when only one can be obtained; keep the second for LPA and culture. [Standard teaching]",
        "Send the same day or refrigerate at **2-8 degrees C**; delay lets oral bacteria overgrow and contaminates culture. [Standard teaching]",
        "Take specimens **before starting ATT** when possible, but do not delay treatment in a very sick patient. [Standard teaching]",
        "**Cannot cough?** Use nebulised 3% saline induction with airborne precautions, gastric aspirate in children, or bronchoscopy lavage. [Standard teaching]"
      ]
    },
    {
      heading: "Smear microscopy: use and grading",
      points: [
        "**Ziehl-Neelsen** is read with the oil lens; **LED fluorescence** is faster and roughly 10% more sensitive. [Standard teaching]",
        "Overall sensitivity is about **50-60%** against culture and lower in HIV, children and extrapulmonary TB; specificity is high in India. [Standard teaching]",
        "**Grading** (oil immersion): scanty 1-9 bacilli per 100 fields, **1+** 10-99 per 100, **2+** 1-10 per field, **3+** over 10 per field. [Standard teaching]",
        "**Current role**: follow-up at the end of the intensive phase and end of treatment, and first test only where NAAT cannot be reached. [Standard teaching]",
        "**Positive smear with negative NAAT**: suspect NTM, poor sampling or a laboratory error; send culture with species identification. [Standard teaching]",
        "**A negative smear never excludes TB**; the patient still needs NAAT and a chest X-ray. [Standard teaching]"
      ]
    },
    {
      heading: "Rapid molecular tests: CBNAAT (Xpert MTB/RIF, Ultra) and Truenat",
      points: [
        "A closed cartridge extracts and amplifies DNA; result in **about 2 hours**, or **under 80 minutes for Ultra**. [Standard teaching]",
        "Against culture, **Xpert detects about 85%** and **Ultra about 90%**, with specificity near 98% and 96%; Ultra gains most in smear-negative, HIV and childhood TB. [Standard teaching]",
        "**Report line 1**: MTB not detected, or detected with a load grade (high, medium, low, very low and, on Ultra, **trace**). [Standard teaching]",
        "**Report line 2**: rifampicin resistance detected, not detected or **indeterminate**. [Standard teaching]",
        "**Error, invalid or no result is not a negative test**: repeat with a fresh sample. [Standard teaching]",
        "**Do not use NAAT for treatment follow-up**, because DNA from dead bacilli can stay positive for months or years. [Standard teaching]",
        "**False rifampicin resistance** is more likely with a very low load or in a patient with low pre-test risk. [Standard teaching]",
        "**Truenat** is an Indian (Goa), chip-based, battery-run real-time PCR suited to a primary health centre without steady power or air-conditioning. [Standard teaching]",
        "**Two steps**: MTB or MTB Plus chip first; if positive, the same extracted DNA goes on a separate **MTB-RIF Dx** chip (about 1 hour each); neither CBNAAT nor Truenat shows isoniazid resistance. [Standard teaching]",
        "**Report the second chip**: \"Truenat positive\" alone is an incomplete result; check that rifampicin status is written. [Standard teaching]"
      ]
    },
    {
      heading: "The trace result",
      points: [
        "**Trace** means Ultra found the multicopy targets but **not enough *rpoB* DNA**: TB DNA is present in tiny amounts and **rifampicin status is always indeterminate**. [Standard teaching]",
        "**Trace counts as positive** in people with HIV, children and extrapulmonary samples such as CSF, node or pleural fluid. [WHO guidance; MSF guide 2022]",
        "**HIV-negative adult without previous TB**: WHO guidance since 2020 accepts one trace as a true positive; repeat testing is not needed merely to confirm TB. [WHO guidance]",
        "**Adult treated for TB within the last 5 years**: trace may be old dead DNA; judge symptoms and X-ray, and **send culture**. [MSF guide 2022]",
        "**Send a fresh sample for LPA or culture** because the trace test cannot give rifampicin status; do not label it rifampicin sensitive or resistant. [Standard teaching]",
        "**Say to the patient**: \"The machine found a very small amount of TB material. I will match it with your symptoms, X-ray and past treatment before deciding.\" [Standard teaching]"
      ]
    },
    {
      heading: "Line probe assay",
      points: [
        "**First-line LPA** reads *rpoB* (rifampicin), ***katG*** (isoniazid, usually high-level) and the ***inhA* promoter** (isoniazid, low-level, with ethionamide cross-resistance). [Standard teaching]",
        "**Second-line LPA** reads *gyrA/gyrB* (fluoroquinolones) and *rrs/eis* (amikacin and other injectables). [Standard teaching]",
        "Laboratory time is **1-3 days**, but transport and batching make the real wait about a week. [Standard teaching]",
        "It works on **smear-positive sputum or a culture isolate**; smear-negative samples often give uninterpretable strips, so culture first. [Standard teaching]",
        "**When to send**: first-line LPA for isoniazid in rifampicin-sensitive TB; first- and second-line LPA in rifampicin-resistant TB. [Standard teaching]",
        "**Isoniazid resistance with rifampicin sensitivity** is missed by NAAT alone and changes the regimen; see the Drug-resistant TB topic. [Standard teaching]"
      ]
    },
    {
      heading: "Culture and drug susceptibility testing",
      points: [
        "**Liquid culture (MGIT)** usually turns positive in **1-3 weeks** and is called negative at **42 days**; solid Lowenstein-Jensen takes 3-8 weeks. [Standard teaching]",
        "A positive liquid culture needs **identification** (MPT64 rapid test or molecular), since NTM also grow. [Standard teaching]",
        "**Phenotypic DST** compares growth with and without a drug at a **critical concentration**; it takes a further 1-3 weeks. [Standard teaching]",
        "**Send culture for**: suspected TB with negative NAAT, rifampicin resistance, failure of treatment, recent past TB with trace, suspected NTM and most tissue samples. [Standard teaching]",
        "**Contamination** in about 5-10% of liquid cultures is not a negative result; send another sample. [Standard teaching]",
        "**Discordant results** (NAAT resistant, phenotypic sensitive) may be true low-level *rpoB* mutations; discuss with the DR-TB centre rather than ignoring the NAAT. [Standard teaching]"
      ]
    },
    {
      heading: "The NTEP pathway in practice",
      points: [
        "**Step 1**: presumptive TB gets **chest X-ray and upfront NAAT**; record HIV status and blood glucose at the same visit. [Standard teaching]",
        "**Step 2, MTB detected and rifampicin sensitive**: notify, start first-line ATT and send **first-line LPA** for isoniazid. [Standard teaching]",
        "**Step 3, rifampicin resistant**: refer to the DR-TB centre and send first- and second-line LPA plus culture DST. In a low-risk new patient, a repeat NAAT on a fresh sample guards against a false result. [Standard teaching]",
        "**Step 4, MTB detected with rifampicin indeterminate**: repeat on a second sample; start first-line ATT meanwhile if the risk of resistance is low. [Standard teaching]",
        "**Step 5, not detected but X-ray or symptoms suggest TB**: treat likely bacterial infection without a fluoroquinolone, repeat NAAT, send culture and review; diagnose clinically if still convincing. [Standard teaching]",
        "**Do not label a smear- or NAAT-negative patient \"no TB\"** when haemoptysis, cavity or weight loss remains unexplained. [Standard teaching]",
        "**Private patients** can use free programme NAAT; notification on Ni-kshay is mandatory. [Standard teaching]"
      ]
    },
    {
      heading: "Special specimens and patients",
      points: [
        "**CSF**: send a large volume (at least 6 mL if safe) for Ultra and culture; a negative test does not stop treatment of likely TB meningitis. [Standard teaching]",
        "**Pleural fluid**: NAAT often misses TB; use ADA, cell count and pleural biopsy. [Standard teaching]",
        "**Lymph node**: ask for NAAT, cytology and culture; send tissue in **normal saline, not formalin**. [Standard teaching]",
        "**Children**: gastric aspirate, induced sputum or **stool for Ultra**; a negative result does not exclude paucibacillary TB. [Standard teaching]",
        "**HIV**: Ultra plus **urine LF-LAM** in serious illness or low CD4; LF-LAM is a bedside strip read in 25 minutes and a negative strip never rules out TB. [Standard teaching]",
        "**Pregnancy**: do not delay NAAT or a shielded chest X-ray; the fetal dose is negligible. [Standard teaching]",
        "**CKD, transplant and diabetes**: disease is often atypical, so use NAAT and culture early, including bronchoscopy when sputum is absent. [Standard teaching]"
      ]
    },
    {
      heading: "IGRA misuse and other tests to avoid",
      points: [
        "**IGRA or Mantoux cannot diagnose or exclude active TB**; a positive result is common in healthy Indian adults because about 3 in 10 have TB infection. [Standard teaching]",
        "**About 1 in 5 people with active TB have a negative IGRA**, more so with HIV, malnutrition or severe disease. [Standard teaching]",
        "**Correct IGRA use**: choosing TB preventive treatment after active TB has been excluded, for example before anti-TNF therapy or in contacts. [Standard teaching]",
        "**QuantiFERON-Plus** is positive when a TB tube minus nil is **0.35 IU/mL or more** (and at least 25% of nil); a low mitogen response makes it **indeterminate, not negative**. [Standard teaching]",
        "**Do not repeat IGRA to judge cure**; it may stay positive for life. [Standard teaching]",
        "**Serology (IgG/IgM ELISA) is banned in India since 2012** because it gives wrong answers both ways. [Standard teaching]",
        "**ADA and ESR are supportive only**; blood \"TB PCR\" is not a routine test for pulmonary TB. [Standard teaching]"
      ]
    },
    {
      heading: "Interpreting results with pre-test probability",
      points: [
        "**Worked example**: in 1,000 people with 5% TB prevalence, a test with 88% sensitivity and 98% specificity finds 44 true and 19 false positives, so the positive predictive value is **70%**. [Standard teaching]",
        "In a clinic where 30% have TB, the same test has a positive predictive value of about **95%**; the patient in front of you changes the meaning of the result. [Standard teaching]",
        "**Rifampicin resistance in a new patient**: if only 3% are resistant, a test with 96% sensitivity and 98% specificity gives about **60%** true positives, which is why a second sample helps. [Standard teaching]",
        "**Positive NAAT after recent treatment** may be dead DNA; ask for the date of the last treatment on every request form. [Standard teaching]",
        "**Negative NAAT with a strong story** needs a better sample or a different site, not reassurance. [Standard teaching]",
        "**Reporting time counts as test quality**: a perfect culture lost in the system helps nobody, so fix a review date. [Standard teaching]"
      ]
    },
    {
      heading: "Monitoring, biosafety, referral and counselling",
      points: [
        "**Follow-up smear** at the end of the intensive phase and end of treatment; if positive, send NAAT for rifampicin, LPA and culture. [Standard teaching]",
        "**Refer** for repeated negative tests with high suspicion, rifampicin resistance, suspected NTM, or tissue sampling. [Standard teaching]",
        "**Infection control**: good ventilation, patient wears a surgical mask, staff use **N95** for induction and bronchoscopy. [Standard teaching]",
        "**Before the patient leaves**: confirm phone number, how the result will reach them, and a review in **2-3 days for NAAT**. [Standard teaching]",
        "**Check household contacts** and offer HIV and glucose testing to every confirmed patient. [Standard teaching]",
        "**Say to the patient**: \"This test tells us whether TB is present and whether the main medicine will work. Please do not start antibiotics from a shop while we wait.\" [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates",
      points: [
        "**WHO, April 2025**: one combined guideline now covers TB infection, disease and drug resistance, with new test classes for initial detection. [WHO Module 3, 2025]",
        "**WHO operational handbook**, the \"how to do it\" companion, was updated in **August 2025**. [WHO 2025]",
        "**WHO has announced first recommendations** for near-point-of-care molecular tests, **tongue swabs** and **sputum pooling**; the expert group met in November 2025. Check the final text before using them. [WHO NPOC page]",
        "**Tongue swabs** are for people who cannot give sputum, because sensitivity is lower; the recommendation was not extended to children for low-complexity NAATs. [WHO NPOC page]",
        "**Indian rifampicin-plus-isoniazid NAATs** (for example PathoDetect) have multicentre validation; it is not confirmed here that NTEP has replaced LPA with them. [IJMR 2025]",
        "**Targeted next-generation sequencing** gives many drug results from one sample in reference centres. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**\"First test for presumptive TB?\"** Upfront NAAT, not smear. [Standard teaching]",
        "**\"Reference standard?\"** Liquid culture; NAAT is the best initial test, culture the most sensitive. [Standard teaching]",
        "**\"Which test shows isoniazid resistance quickly?\"** First-line LPA (*katG*, *inhA*). [Standard teaching]",
        "**\"Which test for follow-up?\"** Smear or culture, never NAAT. [Standard teaching]",
        "**\"What does trace mean?\"** TB detected at a very low load, rifampicin unknown. [Standard teaching]",
        "**Common mistakes**: ordering IGRA for a cough, calling an error result negative, sending biopsy in formalin only, and forgetting isoniazid resistance. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "What each test shows",
      columns: [
        "Test",
        "Detects",
        "Time to result",
        "Approximate limit or sensitivity",
        "Best use",
        "Main weakness"
      ],
      rows: [
        [
          "ZN or LED smear",
          "Acid-fast bacilli",
          "Same day",
          "5,000-10,000 bacilli/mL; 50-60%",
          "Follow-up; no-NAAT sites",
          "No species, no resistance"
        ],
        [
          "Xpert MTB/RIF",
          "MTB DNA, rifampicin",
          "About 2 hours",
          "110-130 CFU/mL; about 85%",
          "Upfront test",
          "No isoniazid result"
        ],
        [
          "Xpert Ultra",
          "MTB DNA, rifampicin",
          "Under 80 minutes",
          "About 16 CFU/mL; about 90%",
          "HIV, child, CSF, smear-negative",
          "Trace results; old DNA"
        ],
        [
          "Truenat MTB Plus and RIF",
          "MTB DNA, then rifampicin",
          "About 1 hour plus 1 hour",
          "Similar to Xpert",
          "Primary health centre",
          "Two-step; no isoniazid result"
        ],
        [
          "First-line LPA",
          "rpoB, katG, inhA",
          "1-3 laboratory days",
          "Needs smear-positive sample or isolate",
          "Isoniazid resistance",
          "Poor on smear-negative samples"
        ],
        [
          "Second-line LPA",
          "gyrA/B, rrs, eis",
          "1-3 laboratory days",
          "As above",
          "Rifampicin-resistant TB",
          "No bedaquiline or linezolid result"
        ],
        [
          "Liquid culture and DST",
          "Live bacilli, many drugs",
          "1-6 weeks, plus DST",
          "10-100 bacilli/mL",
          "Reference standard",
          "Slow; contamination"
        ],
        [
          "Urine LF-LAM",
          "Mycobacterial antigen",
          "25 minutes",
          "Best in advanced HIV",
          "Bedside HIV test",
          "Low sensitivity in others"
        ]
      ]
    },
    {
      heading: "Read the NAAT report and act",
      columns: [
        "Result",
        "Meaning",
        "Action"
      ],
      rows: [
        [
          "MTB detected, rifampicin not detected",
          "TB, rifampicin sensitive",
          "First-line ATT; first-line LPA"
        ],
        [
          "MTB detected, rifampicin resistance detected",
          "Probable or confirmed resistant TB",
          "DR-TB centre; LPA and culture; repeat if low risk"
        ],
        [
          "MTB detected, rifampicin indeterminate",
          "TB; too little DNA for resistance",
          "Repeat on a fresh sample"
        ],
        [
          "Trace, no TB in last 5 years",
          "Accept as TB in the right setting",
          "Treat; fresh sample for resistance"
        ],
        [
          "Trace, treated within 5 years",
          "Active TB or old DNA",
          "X-ray, culture, specialist decision"
        ],
        [
          "MTB not detected",
          "TB less likely, not excluded",
          "X-ray, repeat, culture if suspicion stays"
        ],
        [
          "Error, invalid, no result",
          "No test result",
          "Repeat with a fresh sample"
        ]
      ]
    },
    {
      heading: "Specimen guide",
      columns: [
        "Suspected site",
        "Send",
        "Container and tip"
      ],
      rows: [
        [
          "Lung, adult",
          "Two sputum samples, 2-5 mL each",
          "Sterile cup, open air"
        ],
        [
          "Lung, child",
          "Gastric aspirate, induced sputum or stool",
          "Early-morning gastric sample; quick transport"
        ],
        [
          "Lymph node",
          "FNAC or excision tissue",
          "Saline for microbiology; formalin only for histology"
        ],
        [
          "Pleura",
          "Fluid plus pleural biopsy",
          "ADA, cell count, NAAT, culture"
        ],
        [
          "Meninges",
          "CSF, large volume",
          "Do not discard the last tube; process fast"
        ],
        [
          "Spine or joint",
          "Pus or guided biopsy",
          "NAAT, culture, bacterial culture, histology"
        ],
        [
          "Urinary tract",
          "Early-morning urine on 3 days",
          "NAAT and culture; acid-fast smear may show NTM"
        ]
      ]
    },
    {
      heading: "Smear, NAAT, culture or IGRA?",
      columns: [
        "Question",
        "Right test",
        "Wrong test"
      ],
      rows: [
        [
          "Is this cough TB?",
          "NAAT with chest X-ray",
          "IGRA, Mantoux, serology"
        ],
        [
          "Is rifampicin likely to work?",
          "CBNAAT or Truenat RIF chip",
          "Smear"
        ],
        [
          "Is isoniazid likely to work?",
          "First-line LPA",
          "CBNAAT or Truenat alone"
        ],
        [
          "Is treatment working?",
          "Smear or culture",
          "NAAT, IGRA"
        ],
        [
          "Does this well contact have TB infection?",
          "IGRA or skin test after excluding disease",
          "Sputum smear"
        ],
        [
          "Is it an NTM?",
          "Culture with identification",
          "Smear alone"
        ]
      ]
    },
    {
      heading: "Drugs that disturb TB testing",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / cautions"
      ],
      rows: [
        [
          "Fluoroquinolone for a \"chest infection\"",
          "Avoid as a trial antibiotic",
          "Even a short course may mask TB",
          "False-negative culture, delay, resistance"
        ],
        [
          "Amoxicillin for suspected bacterial infection",
          "500 mg to 1 g oral three times daily",
          "5-7 days, then review",
          "No useful TB activity; allergy"
        ],
        [
          "3% saline for sputum induction",
          "3-5 mL nebulised",
          "Once, about 15 minutes",
          "Bronchospasm; give salbutamol first; airborne precautions"
        ],
        [
          "Salbutamol before induction",
          "200-400 micrograms inhaled",
          "Once, 10-15 minutes before",
          "Tremor, tachycardia"
        ],
        [
          "Previous first-line ATT",
          "Record dates and drugs",
          "Any past course matters",
          "Culture turns negative while DNA persists"
        ]
      ]
    }
  ],
  redFlags: [
    "**Rifampicin resistance detected** - same-week DR-TB centre referral; do not simply continue first-line ATT",
    "**Fever, headache, vomiting or altered sensorium** - possible TB meningitis; admit, do not wait for results",
    "**Breathlessness, SpO2 under 94% or respiratory rate over 30/min** - admit",
    "**Haemoptysis of more than streaks** - urgent referral",
    "**HIV with danger signs** - Ultra and LF-LAM the same day and inpatient care",
    "**Back pain with leg weakness or bladder symptoms** - spinal TB with cord compression",
    "**Smear or culture still positive at the end of the intensive phase** - resistance testing now",
    "**Miliary shadows on X-ray** - admit for work-up and early treatment"
  ],
  pearls: [
    "**NAAT to diagnose, smear to follow, culture to settle.**",
    "**CBNAAT and Truenat tell you rifampicin, not isoniazid** - LPA fills the gap.",
    "**Trace = TB yes, rifampicin unknown.**",
    "**Error is not negative.**",
    "**katG high, inhA low**: high-level isoniazid resistance versus low-level with ethionamide cross-resistance.",
    "**IGRA shows memory, not disease.**",
    "**Saline for the TB lab, formalin for the pathologist.**",
    "**The past-TB date belongs on every request form**, because old DNA can look like new disease."
  ],
  mcqs: [
    {
      id: "respiratory-tb-diagnostic-tests-q1",
      stem: "A 34-year-old man with HIV-negative status has cough for 3 weeks and an upper-zone infiltrate. He has never had TB. Which is the best first microbiological test?",
      options: [
        "Two Ziehl-Neelsen smears only",
        "Interferon-gamma release assay",
        "Upfront sputum NAAT by CBNAAT or Truenat",
        "Solid culture with treatment delayed until growth"
      ],
      answer: 2,
      explanation: "Upfront NAAT gives TB detection and rifampicin status quickly and is national policy. Smear misses nearly half of cases and gives no resistance result, IGRA shows infection rather than disease, and waiting weeks for solid culture delays care.",
      difficulty: "easy"
    },
    {
      id: "respiratory-tb-diagnostic-tests-q2",
      stem: "Xpert Ultra on sputum of a 45-year-old HIV-negative man reports 'MTB detected, trace; rifampicin indeterminate'. He completed ATT 14 months ago and has a mild cough with old fibrotic scars. What is the best next step?",
      options: [
        "Clinical and X-ray review with sputum culture",
        "Label rifampicin-resistant TB and start BPaLM",
        "Declare the result a laboratory error",
        "Order IGRA to decide whether TB is active"
      ],
      answer: 0,
      explanation: "With TB treated in the past 5 years, trace may be residual dead DNA, so clinical correlation and culture are needed. Trace gives no rifampicin result, so resistance cannot be assumed; it is not an error, and IGRA stays positive after old TB.",
      difficulty: "hard"
    },
    {
      id: "respiratory-tb-diagnostic-tests-q3",
      stem: "CBNAAT shows MTB detected with rifampicin resistance not detected. Which test best looks for isoniazid resistance quickly?",
      options: [
        "Repeat CBNAAT",
        "First-line line probe assay",
        "Urine LF-LAM",
        "Second-line line probe assay"
      ],
      answer: 1,
      explanation: "First-line LPA reads katG and the inhA promoter and so detects isoniazid resistance within days. Repeating CBNAAT again reads only rpoB, LF-LAM detects antigen without resistance, and second-line LPA covers fluoroquinolones and injectables.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-tb-diagnostic-tests-q4",
      stem: "A patient on first-line ATT feels better at 2 months and gained 3 kg. The end of intensive phase smear is negative, but a relative arranged a CBNAAT that is positive. What is the best interpretation?",
      options: [
        "Treatment failure; add levofloxacin",
        "Rifampicin resistance is likely",
        "Active disease proven; restart from day one",
        "DNA from dead bacilli; continue and follow clinically"
      ],
      answer: 3,
      explanation: "NAAT may remain positive because dead bacilli still contain DNA, so it is not used to monitor treatment. With clinical improvement and a negative smear, treatment continues. Adding a single drug is dangerous, and a positive test alone does not prove resistance or failure.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-tb-diagnostic-tests-q5",
      stem: "Excision biopsy is planned for a suspected tuberculous neck node. How should the tissue be sent?",
      options: [
        "All tissue in formalin",
        "Tissue in normal saline for NAAT and culture, and part in formalin for histology",
        "Dry in a paper envelope",
        "All tissue in absolute alcohol"
      ],
      answer: 1,
      explanation: "Saline keeps bacilli viable for NAAT and culture, while a separate formalin portion preserves architecture for histology. Formalin and alcohol kill organisms and ruin culture, and drying damages both viability and tissue structure.",
      difficulty: "easy"
    }
  ],
  theory: [
    {
      id: "respiratory-tb-diagnostic-tests-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "Describe the laboratory tests for pulmonary tuberculosis available under NTEP. Outline the diagnostic algorithm and explain how you would interpret a trace result.",
      openingLines: [
        "Pulmonary TB should be confirmed by demonstrating the bacillus or its DNA in a good sputum sample before treatment.",
        "Upfront NAAT is the initial test because it also gives rifampicin status; LPA and culture complete the resistance profile."
      ],
      answer: [
        {
          heading: "Whom to test and how to collect",
          points: [
            "Cough or fever 2 weeks or more, weight loss, haemoptysis or abnormal X-ray; any cough in high-risk people.",
            "Two samples of 2-5 mL, one supervised and one early morning, in open air."
          ]
        },
        {
          heading: "Tests and what they show",
          points: [
            "Smear: 5,000-10,000 bacilli/mL, same day, follow-up role.",
            "CBNAAT and Truenat: TB plus rifampicin in about 2 hours.",
            "LPA: isoniazid (katG, inhA) and second-line drugs in days.",
            "Liquid culture: reference standard, 1-6 weeks."
          ]
        },
        {
          heading: "Algorithm",
          points: [
            "Chest X-ray with NAAT for all presumptive cases.",
            "Rifampicin sensitive: ATT and first-line LPA. Resistant: DR-TB centre, LPA and culture DST.",
            "Not detected but suspicious: repeat, culture, clinical decision."
          ]
        },
        {
          heading: "Trace",
          points: [
            "Very low DNA load on Ultra; rifampicin indeterminate.",
            "Accept as TB in HIV, children, extrapulmonary samples and adults without recent TB.",
            "If treated within 5 years, correlate and send culture."
          ]
        },
        {
          heading: "Tests not to use",
          points: [
            "IGRA, Mantoux and serology do not diagnose active TB; NAAT is not for follow-up."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: presumptive TB, X-ray and NAAT, then three arms (sensitive, resistant, not detected)",
        "Table comparing smear, NAAT, LPA and culture"
      ],
      markSplit: [
        {
          part: "Collection and whom to test",
          marks: 1.5
        },
        {
          part: "Tests compared",
          marks: 3.5
        },
        {
          part: "Algorithm",
          marks: 3
        },
        {
          part: "Trace",
          marks: 1.5
        },
        {
          part: "Tests to avoid",
          marks: 0.5
        }
      ],
      keywords: [
        "upfront NAAT",
        "universal DST",
        "LPA",
        "MGIT",
        "trace",
        "IGRA"
      ]
    },
    {
      id: "respiratory-tb-diagnostic-tests-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "core",
      question: "Differentiate between CBNAAT and Truenat, and between NAAT and IGRA, in the diagnosis of tuberculosis.",
      openingLines: [
        "CBNAAT and Truenat both detect TB DNA and rifampicin resistance; they differ in platform and place of use.",
        "IGRA detects immune memory of infection and has no role in confirming active disease."
      ],
      answer: [
        {
          heading: "CBNAAT versus Truenat",
          points: [
            "CBNAAT: closed cartridge, one step, needs stable power, about 2 hours or less.",
            "Truenat: chip-based, battery-run, suited to a health centre, separate chip for rifampicin.",
            "Both: initial WHO-recommended tests; neither gives isoniazid resistance."
          ]
        },
        {
          heading: "NAAT versus IGRA",
          points: [
            "NAAT: sputum or site specimen, organism DNA, diagnoses disease.",
            "IGRA: blood, T-cell gamma interferon, shows infection only.",
            "IGRA use: preventive treatment decisions after active TB is excluded."
          ]
        },
        {
          heading: "Pitfalls",
          points: [
            "NAAT positive after recent treatment may be dead DNA.",
            "Negative IGRA does not exclude active TB."
          ]
        }
      ],
      mustDraw: [
        "Two comparison tables"
      ],
      markSplit: [
        {
          part: "CBNAAT versus Truenat",
          marks: 2
        },
        {
          part: "NAAT versus IGRA",
          marks: 2
        },
        {
          part: "Pitfalls",
          marks: 1
        }
      ],
      keywords: [
        "CBNAAT",
        "Truenat",
        "IGRA",
        "rpoB",
        "battery-operated"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "WHO consolidated guidelines on tuberculosis, Module 3: Diagnosis, 2025",
    "WHO operational handbook on tuberculosis, Module 3: Diagnosis, 2025 update",
    "WHO Global Tuberculosis Report 2025",
    "Central TB Division, MoHFW: NTEP technical and operational guidance (confirm the current edition)",
    "ICMR Standard Treatment Workflows: Tuberculosis, 2022"
  ]
});
// </respiratory-tb-diagnostic-tests>
// <respiratory-first-line-att-drugs>
topics.push({
  id: "respiratory-first-line-att-drugs",
  title: "First-Line Anti-TB Drugs: Pharmacology, Dosing and Side Effects",
  oneLiner: "First-line ATT is **isoniazid (H), rifampicin (R), pyrazinamide (Z) and ethambutol (E)**, given **daily by weight band as fixed-dose tablets** - 2 months HRZE then 4 months HRE in India - with **pyridoxine**, a baseline **vision check**, a **drug-interaction review** and a plan for hepatitis, rash and visual loss.",
  frequency: "core",
  keywords: [
    "isoniazid",
    "rifampicin",
    "pyrazinamide",
    "ethambutol",
    "streptomycin",
    "HRZE",
    "fixed-dose combination",
    "FDC",
    "weight band",
    "pyridoxine",
    "optic neuritis",
    "colour vision",
    "Ishihara",
    "ototoxicity",
    "hyperuricaemia",
    "NAT2",
    "slow acetylator",
    "enzyme inducer",
    "rifabutin",
    "rifapentine",
    "drug reintroduction"
  ],
  sections: [
    {
      heading: "Definition and place in treatment",
      points: [
        "**First-line drugs** are the most effective and best tolerated drugs for drug-sensitive TB: **H, R, Z and E**; **streptomycin** is an older injectable, now only a reserve drug. [Standard teaching]",
        "**India's standard regimen** is 2HRZE then 4HRE, every day, as fixed-dose combination (FDC) tablets in weight bands. [ICMR STW 2022]",
        "**India keeps ethambutol for all 6 months** because isoniazid resistance is common; the WHO standard continuation phase is HR. [Standard teaching]",
        "With an estimated incidence of **187 per lakh in 2024**, every family physician will follow patients on these drugs. [WHO Global TB Report 2025]",
        "**Three jobs of a regimen**: kill dividing bacilli fast, prevent resistance, and sterilise the persisters that cause relapse. [Standard teaching]",
        "For diagnosis see TB Diagnostics; for regimens by site and follow-up see Pulmonary tuberculosis under NTEP. [Standard teaching]"
      ]
    },
    {
      heading: "Why four drugs and why six months",
      points: [
        "A cavity may hold about **100 million or more bacilli**, so naturally resistant mutants to any single drug are already there. [Standard teaching]",
        "Spontaneous resistance is about **1 in a million for isoniazid** and **1 in 100 million for rifampicin**; resistance to both together is very unlikely, so combinations protect each other. [Standard teaching]",
        "**Rapidly dividing extracellular bacilli** are killed best by isoniazid in the first days; this is early bactericidal activity and makes the patient less infectious. [Standard teaching]",
        "**Slow, intermittently active bacilli** are killed best by rifampicin, the main sterilising drug. [Standard teaching]",
        "**Bacilli in acid, inflamed tissue** are killed by pyrazinamide; this shortened treatment from 9 to 6 months. [Standard teaching]",
        "**Ethambutol protects** the other drugs if there is unknown isoniazid resistance. [Standard teaching]",
        "**Never add one new drug to a failing regimen**: that is monotherapy and creates the next resistance. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanisms and resistance genes",
      points: [
        "**Isoniazid** is a prodrug activated by the bacterial enzyme **KatG**; it blocks **InhA** and stops mycolic acid synthesis. *katG* loss gives high-level and *inhA* promoter change gives low-level resistance. [Standard teaching]",
        "**Rifampicin** binds the beta subunit of **RNA polymerase (*rpoB*)** and stops RNA synthesis. [Standard teaching]",
        "**Pyrazinamide** is converted by pyrazinamidase (***pncA***) to pyrazinoic acid, active at acid pH; *M. bovis* is naturally resistant. [Standard teaching]",
        "**Ethambutol** blocks **arabinosyl transferase (*embB*)**, so the cell wall lacks arabinogalactan; it is bacteriostatic at usual doses. [Standard teaching]",
        "**Streptomycin** binds the **30S ribosome** (*rpsL*, *rrs* genes) and works outside cells at alkaline pH. [Standard teaching]",
        "**Clinical use**: NAAT reads only *rpoB*; send first-line LPA for *katG* and *inhA*. [Standard teaching]"
      ]
    },
    {
      heading: "Absorption, metabolism and excretion",
      points: [
        "**Take on an empty stomach**, 1 hour before or 2 hours after food; if nausea threatens adherence, a light meal is better than missed doses. [Standard teaching]",
        "**Isoniazid** is acetylated by **NAT2**: slow acetylators have higher levels and more neuropathy and hepatitis. Aluminium antacids reduce its absorption. [Standard teaching]",
        "**Rifampicin** is cleared by the liver into bile and induces its own metabolism within 1-2 weeks. [Standard teaching]",
        "**Pyrazinamide and ethambutol** depend on the kidney (as metabolites or unchanged drug), so they accumulate in renal failure. [Standard teaching]",
        "**CSF entry**: isoniazid and pyrazinamide good, rifampicin low, ethambutol and streptomycin poor unless meninges are inflamed. [Standard teaching]",
        "**Low levels** are a risk with diabetes, HIV, malabsorption, vomiting and severe undernutrition; think of this when response is slow despite good adherence. [Standard teaching]"
      ]
    },
    {
      heading: "Weight bands and dose calculation",
      points: [
        "**Weigh the patient at every visit**; the adult bands are **25-34, 35-49, 50-64, 65-75 and over 75 kg**. [NTEP dosing table]",
        "These bands take **2, 3, 4, 5 and 6 tablets daily**, with the same number in both phases. [NTEP dosing table]",
        "One adult **4-drug tablet contains H 75, R 150, Z 400 and E 275 mg**; the continuation tablet has H 75, R 150 and E 275 mg. [ICMR STW 2022]",
        "**Per-kg adult targets**: H 5 mg/kg (max 300 mg), R 10 mg/kg (max 600 mg), Z about 25 mg/kg, E about 15 mg/kg. The maxima are for loose drugs; the top two FDC bands go above them. [Standard teaching]",
        "**Worked example**: a 52 kg man takes 4 tablets, that is H 300, R 600, Z 1600 and E 1100 mg. [Standard teaching]",
        "**Change the band** if weight rises by more than 5 kg and crosses into the next band. [ICMR STW 2022]",
        "**Children** need higher per-kg doses (H 10, R 15, Z 35, E 20 mg/kg) as dispersible tablets; never split an adult FDC. [Standard teaching]"
      ]
    },
    {
      heading: "History before the first dose",
      points: [
        "**Previous ATT**: dates, drugs, reactions and whether it was completed. [Standard teaching]",
        "**All medicines**, including the contraceptive pill, warfarin, antiepileptics, antiretrovirals, diabetes tablets, steroids and herbal products. [Standard teaching]",
        "**Liver risk**: alcohol, hepatitis B or C, previous jaundice, age over 35, pregnancy or recent delivery, undernutrition. [Standard teaching]",
        "**Vision risk**: known optic nerve disease, one good eye, kidney disease, linezolid use, inability to report symptoms (young child). [Standard teaching]",
        "**Nerve risk**: diabetes, alcohol, HIV, CKD, pregnancy, undernutrition, vegan diet or tingling already present. [Standard teaching]",
        "**Say to the patient**: \"Your urine and tears may turn orange; that is harmless. Yellow eyes, vomiting, a rash or blurred vision are not harmless. Stop the tablets and call us the same day.\" [Standard teaching]"
      ]
    },
    {
      heading: "Baseline examination and tests",
      points: [
        "**Weight, height and BMI** for dose and nutrition. [Standard teaching]",
        "**Each eye separately**: Snellen acuity and **Ishihara red-green colour plates**; write the result before ethambutol. [Standard teaching]",
        "**Feet**: ankle jerks, vibration and light touch before isoniazid. [Standard teaching]",
        "**Eyes and skin**: jaundice, pallor and rash; look for signs of liver disease. [Standard teaching]",
        "**Blood tests**: ALT, AST, bilirubin, creatinine, blood glucose, HIV, and full blood count where available; do not hold treatment while waiting in a well patient. [Standard teaching]",
        "**Hearing and creatinine** before any aminoglycoside. [Standard teaching]",
        "**Uric acid** only if there is previous gout; routine testing leads to needless stopping. [Standard teaching]"
      ]
    },
    {
      heading: "Classifying side effects: continue or stop?",
      points: [
        "**Minor, continue**: nausea, orange urine, mild joint pain, burning feet, itching without rash, sleepiness. [Standard teaching]",
        "**Major, stop the responsible drug or all drugs**: jaundice, visual loss, generalised rash, mucosal ulcers, bleeding, shock, kidney failure, seizures, deafness. [Standard teaching]",
        "**Time clue**: rash and vomiting appear in the first weeks; hepatitis usually in the first 2 months; ethambutol eye toxicity usually after **2 months or later**. [Standard teaching]",
        "**Overlapping**: H, R and Z all injure the liver; isoniazid and ethambutol can both injure the optic nerve. [Standard teaching]",
        "**Record and report** every serious reaction on Ni-kshay and to the pharmacovigilance programme (PvPI helpline **1800-180-3024**). [Standard teaching]",
        "**Do not stop all drugs for a minor symptom**; unnecessary gaps breed failure and resistance. [Standard teaching]"
      ]
    },
    {
      heading: "Isoniazid",
      points: [
        "**Peripheral neuropathy** starts as burning or tingling feet because isoniazid makes pyridoxine unusable and increases its loss. [Standard teaching]",
        "**Pyridoxine 10 mg daily** for prevention; many use **25-50 mg daily** in pregnancy, diabetes, HIV, alcohol use, CKD or undernutrition. [Standard teaching]",
        "**Established neuropathy**: pyridoxine **50-100 mg daily**; long-term high doses can themselves damage sensory nerves. [Standard teaching]",
        "**Hepatitis** is the most serious common toxicity; rifampicin given with it raises the risk. [Standard teaching]",
        "**Brain effects**: poor sleep, psychosis and seizures. Isoniazid **slows phenytoin and carbamazepine breakdown**, so watch for ataxia and nystagmus. [Standard teaching]",
        "**Overdose**: seizures, high-gap acidosis and coma. Give IV pyridoxine **gram for gram**, or **5 g** if the amount is unknown, plus a benzodiazepine. [Standard teaching]",
        "**Less common**: drug-induced lupus, acne, pellagra, and flushing after cheese or some fish. [Standard teaching]"
      ]
    },
    {
      heading: "Rifampicin and its interactions",
      points: [
        "**Harmless orange-red colour** of urine, sweat and tears; it can stain soft contact lenses. [Standard teaching]",
        "**Hepatitis** is often cholestatic; early isolated bilirubin rise can be harmless competition for excretion. [Standard teaching]",
        "**Immune reactions**, mostly with intermittent doses: flu-like illness, **thrombocytopenia, haemolysis, shock or acute kidney injury**. After any of the last four, **never give rifampicin again**. [Standard teaching]",
        "**It strongly induces CYP3A4, CYP2C9 and P-glycoprotein**; the effect builds over about 2 weeks and lasts about 2 weeks or more after stopping. [Standard teaching]",
        "**Contraception**: pills, patches, rings and implants may fail. Use **copper IUD, LNG-IUD or DMPA**, continuing alternative cover for **4 weeks after rifampicin**. [Standard teaching]",
        "**HIV**: give **dolutegravir 50 mg twice daily**; avoid boosted protease inhibitors and bictegravir with rifampicin; **rifabutin** is the alternative. [Standard teaching]",
        "**Other drugs**: raise prednisolone (often double), adjust warfarin by INR, avoid DOACs, monitor glucose with sulfonylureas, and expect low levels of azoles, calcium channel blockers, methadone and calcineurin inhibitors. [Standard teaching]",
        "**When rifampicin stops**, warfarin and other raised doses must come down again or toxicity follows. [Standard teaching]"
      ]
    },
    {
      heading: "Pyrazinamide, then ethambutol and the eye check",
      points: [
        "**Hepatotoxicity is dose-related** and pyrazinamide is the drug most often left out after severe hepatitis. [Standard teaching]",
        "**Hyperuricaemia** is almost universal, because pyrazinoic acid blocks uric acid excretion; most patients have no symptoms. [Standard teaching]",
        "**Joint pain** of shoulders, knees and fingers: paracetamol or a short NSAID course if kidneys are normal; **continue ATT**. Acute gout is uncommon but is a reason to stop pyrazinamide. [Standard teaching]",
        "**Without pyrazinamide**, 6 months is not enough for ordinary TB; the usual alternative is **9 months** with HR-based treatment. [Standard teaching]",
        "**Ethambutol retrobulbar optic neuritis** is painless and usually affects both eyes: blurred central vision, **loss of red-green discrimination** and central scotoma. [Standard teaching]",
        "**The disc may look normal early**, so a normal fundus does not clear the drug. [Standard teaching]",
        "**Risk rises with dose, duration and poor kidney function**: about 1% or less at 15 mg/kg, and clearly higher at 25 mg/kg or more. [Standard teaching]",
        "**Ask at every visit**: \"Can you read the newspaper and tell red from green with each eye?\" Repeat acuity and colour plates monthly where possible, and always in CKD or treatment beyond 2 months. [Standard teaching]",
        "**Stop at the first real symptom** and send to an ophthalmologist the same day; recovery takes weeks to months and may be incomplete. Do not re-challenge. [Standard teaching]",
        "**Young children** can receive ethambutol at the correct dose; inability to do colour testing is not an automatic bar. [Standard teaching]"
      ]
    },
    {
      heading: "Streptomycin and the ear check",
      points: [
        "**Dose**: about **15 mg/kg IM once daily (max 1 g)**, with lower doses in older adults; it is no longer part of the standard Indian regimen. [Standard teaching]",
        "**Vestibular damage** comes first: imbalance, vertigo and oscillopsia; high-frequency hearing loss may follow and is **often permanent**. [Standard teaching]",
        "**Do audiometry and creatinine at baseline** and repeat regularly, about monthly; ask about tinnitus and walking in the dark. [Standard teaching]",
        "**At the bedside** check whispered voice, Romberg test and head-impulse test. [Standard teaching]",
        "**Contraindicated in pregnancy** because it can deafen the fetus; avoid in myasthenia gravis and existing hearing loss. [Standard teaching]",
        "**Avoid with** other ototoxic or nephrotoxic drugs such as furosemide, amphotericin and other aminoglycosides. [Standard teaching]"
      ]
    },
    {
      heading: "Managing reactions and reintroduction in outline",
      points: [
        "**Nausea without jaundice**: check ALT, give the dose with a light meal or at bedtime, add an antiemetic, and avoid splitting the FDC. [Standard teaching]",
        "**Hepatitis stopping rule**: stop H, R and Z when ALT is over **3 times the upper limit with symptoms or jaundice**, or over **5 times without symptoms**. [Standard teaching]",
        "**Restart after hepatitis** when ALT is under **2 times the upper limit** and the patient is well: usually rifampicin with ethambutol, then isoniazid 3-7 days later, and pyrazinamide last or never. See the TB in special situations topic and gastro topics for detail. [Standard teaching]",
        "**Itch without rash**: antihistamine and emollient, and continue under review. [Standard teaching]",
        "**Generalised rash, fever or mucosal lesion**: stop **all** drugs; wait for full recovery and reintroduce **one at a time in small rising doses** in hospital or with specialist advice. [Standard teaching]",
        "**Stevens-Johnson syndrome, anaphylaxis or DRESS**: do not re-challenge the likely culprit. [Standard teaching]",
        "**If the patient is very ill while drugs are stopped**, a specialist chooses at least a temporary non-hepatotoxic combination; never leave TB meningitis or miliary TB untreated. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups",
      points: [
        "**Pregnancy and breastfeeding**: H, R, Z and E are used; add pyridoxine, avoid streptomycin, and continue breastfeeding. [Standard teaching]",
        "**Creatinine clearance under 30 mL/min or dialysis**: H and R daily at usual doses; **Z 25 mg/kg and E 15 mg/kg three times weekly**, after dialysis. Daily FDC is unsuitable. [Standard teaching]",
        "**Chronic liver disease**: reduce the number of hepatotoxic drugs under a specialist. [Standard teaching]",
        "**HIV**: check ART first; start ATT, then ART as advised, usually within 2 weeks except in TB meningitis. [Standard teaching]",
        "**Diabetes**: rifampicin worsens control with sulfonylureas; metformin is usually continued and insulin added if needed. Watch eyes, feet and renal function. [Standard teaching]",
        "**Elderly**: more hepatitis and interactions; calculate creatinine clearance and review every medicine. [Standard teaching]",
        "**Epilepsy**: isoniazid and rifampicin pull drug levels in opposite directions; check phenytoin or carbamazepine levels and see the patient early. [Standard teaching]"
      ]
    },
    {
      heading: "Monitoring, referral and prevention",
      points: [
        "**Review at 2 weeks, then monthly**: weight, adherence, jaundice, vomiting, vision, tingling, rash and new medicines. [Standard teaching]",
        "**Repeat liver tests** when symptoms arise, and monthly in high-risk patients; routine testing of every well young adult is not essential. [Standard teaching]",
        "**Missed doses**: take it the same day if remembered; never double the next day. **An interruption of 1 month or more** needs fresh sputum tests. [Standard teaching]",
        "**Refer the same day** for jaundice, visual loss, mucosal rash, bleeding, seizures or new deafness. [Standard teaching]",
        "**Prevention**: stop alcohol, avoid unprescribed herbal medicines, use FDC rather than loose drugs, and give an emergency phone number. [Standard teaching]",
        "**Programme support**: free drugs, Ni-kshay notification and nutrition support of **Rs 1,000 a month** help patients finish treatment. [Standard teaching]",
        "**Contacts**: screen the household, exclude disease and offer preventive treatment. [Standard teaching]"
      ]
    },
    {
      heading: "Updates and exam angle",
      points: [
        "**4-month option abroad**: isoniazid, rifapentine, moxifloxacin and pyrazinamide (2HPZM/2HPM) is conditionally recommended for pulmonary TB at age 12 or older. [ATS/CDC/ERS/IDSA 2025]",
        "**In India** the programme regimen remains the reference for practice; do not improvise a 4-month course with ordinary rifampicin. [Standard teaching]",
        "**Daily treatment** has replaced thrice-weekly treatment, and the old streptomycin-based Category II regimen is no longer used. [Standard teaching]",
        "**Classic question**: \"Write mechanism, dose and side effects of first-line ATT\". Draw one table with five columns. [Standard teaching]",
        "**Classic viva**: which drug affects eyes (E), nerves (H), joints (Z), urine colour and pills (R), ears (S). [Standard teaching]",
        "**Common mistakes**: stopping ATT for raised uric acid, forgetting contraception, giving daily Z and E in dialysis, and adding a single drug to a failing regimen. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "First-line drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Isoniazid (H)",
          "5 mg/kg oral daily, max 300 mg; child 10 mg/kg",
          "6 months in India's standard regimen",
          "Neuropathy, hepatitis, seizures; acute liver disease"
        ],
        [
          "Rifampicin (R)",
          "10 mg/kg oral daily, max 600 mg; child 15 mg/kg",
          "6 months",
          "Hepatitis, interactions, thrombocytopenia, orange urine; previous immune reaction"
        ],
        [
          "Pyrazinamide (Z)",
          "About 25 mg/kg oral daily; child 35 mg/kg",
          "First 2 months",
          "Hepatitis, joint pain, gout; severe liver disease"
        ],
        [
          "Ethambutol (E)",
          "About 15 mg/kg oral daily; child 20 mg/kg",
          "6 months in India",
          "Optic neuritis; existing optic neuritis"
        ],
        [
          "Streptomycin (S)",
          "About 15 mg/kg IM daily, max 1 g",
          "Reserve use only",
          "Vestibular loss, deafness, kidney injury; pregnancy"
        ],
        [
          "Pyridoxine",
          "10 mg oral daily; 25-50 mg if high risk",
          "Throughout isoniazid",
          "Neuropathy with prolonged very high dose"
        ]
      ]
    },
    {
      heading: "Adult daily FDC tablets by weight",
      columns: [
        "Weight",
        "HRZE 75/150/400/275 mg, 2 months",
        "HRE 75/150/275 mg, 4 months",
        "Daily H/R dose"
      ],
      rows: [
        [
          "25-34 kg",
          "2",
          "2",
          "150/300 mg"
        ],
        [
          "35-49 kg",
          "3",
          "3",
          "225/450 mg"
        ],
        [
          "50-64 kg",
          "4",
          "4",
          "300/600 mg"
        ],
        [
          "65-75 kg",
          "5",
          "5",
          "375/750 mg"
        ],
        [
          "Over 75 kg",
          "6",
          "6",
          "450/900 mg"
        ]
      ]
    },
    {
      heading: "Mechanism, resistance and special property",
      columns: [
        "Drug",
        "Target",
        "Resistance gene",
        "Kills best",
        "CSF entry"
      ],
      rows: [
        [
          "Isoniazid",
          "Mycolic acid (InhA)",
          "katG, inhA",
          "Rapidly dividing bacilli",
          "Good"
        ],
        [
          "Rifampicin",
          "RNA polymerase",
          "rpoB",
          "Intermittently active persisters",
          "Low"
        ],
        [
          "Pyrazinamide",
          "Membrane and energy, acid pH",
          "pncA",
          "Bacilli in acid sites",
          "Good"
        ],
        [
          "Ethambutol",
          "Arabinosyl transferase",
          "embB",
          "Prevents resistance",
          "Poor"
        ],
        [
          "Streptomycin",
          "30S ribosome",
          "rpsL, rrs",
          "Extracellular bacilli",
          "Poor"
        ]
      ]
    },
    {
      heading: "Which drug caused it?",
      columns: [
        "Complaint",
        "Likely drug",
        "Look-alike",
        "What to do"
      ],
      rows: [
        [
          "Burning feet",
          "Isoniazid",
          "Diabetes, B12 deficiency, alcohol",
          "Pyridoxine 50-100 mg; continue ATT"
        ],
        [
          "Blurred vision, red looks dull",
          "Ethambutol",
          "Cataract, diabetic eye, linezolid",
          "Stop E; same-day eye review"
        ],
        [
          "Jaundice, vomiting",
          "Z, H, R",
          "Viral hepatitis, gallstones",
          "Stop H, R, Z; ALT and bilirubin"
        ],
        [
          "Shoulder and knee pain",
          "Pyrazinamide",
          "Gout, arthritis",
          "Paracetamol; continue"
        ],
        [
          "Purpura or bleeding",
          "Rifampicin",
          "Dengue, ITP",
          "Stop; platelet count; never restart R"
        ],
        [
          "Vertigo, poor hearing",
          "Streptomycin",
          "BPPV, wax",
          "Stop S; audiometry"
        ],
        [
          "Orange urine",
          "Rifampicin",
          "Jaundice, haematuria",
          "Reassure after checking eyes"
        ]
      ]
    },
    {
      heading: "Rifampicin interactions to act on",
      columns: [
        "Medicine",
        "Effect",
        "Action"
      ],
      rows: [
        [
          "Combined pill, POP, implant",
          "Contraceptive failure",
          "Copper IUD, LNG-IUD or DMPA"
        ],
        [
          "Dolutegravir",
          "Low level",
          "50 mg twice daily"
        ],
        [
          "Warfarin",
          "Low INR",
          "Frequent INR; reduce again after ATT"
        ],
        [
          "Apixaban, rivaroxaban, dabigatran",
          "Low level",
          "Avoid; choose another anticoagulant"
        ],
        [
          "Prednisolone",
          "Reduced effect",
          "Often double the dose"
        ],
        [
          "Sulfonylurea",
          "High glucose",
          "Monitor; insulin if needed"
        ],
        [
          "Tacrolimus, ciclosporin",
          "Graft rejection",
          "Transplant team; consider rifabutin"
        ],
        [
          "Phenytoin, carbamazepine",
          "Level changes both ways with H and R",
          "Check level and symptoms"
        ]
      ]
    },
    {
      heading: "Test-dose plan after a skin reaction (specialist supervised)",
      columns: [
        "Drug",
        "Day 1",
        "Day 2",
        "Day 3"
      ],
      rows: [
        [
          "Isoniazid",
          "50 mg",
          "300 mg",
          "300 mg"
        ],
        [
          "Rifampicin",
          "75 mg",
          "300 mg",
          "Full dose"
        ],
        [
          "Pyrazinamide",
          "250 mg",
          "1,000 mg",
          "Full dose"
        ],
        [
          "Ethambutol",
          "100 mg",
          "500 mg",
          "Full dose"
        ]
      ]
    }
  ],
  redFlags: [
    "**Jaundice, repeated vomiting or drowsiness** - stop H, R and Z; urgent liver tests, INR and admission if confused or bleeding",
    "**Any fall in vision or colour discrimination** - stop ethambutol and get same-day eye review",
    "**Rash with fever, blisters or mouth ulcers** - stop all drugs and admit",
    "**Purpura, dark urine with pallor, shock or low urine output** - rifampicin immune reaction; admit",
    "**Seizure** in a patient on isoniazid - consider overdose, TB meningitis and drug interactions",
    "**Vertigo, hearing loss or tinnitus** on an aminoglycoside - stop it now",
    "**Bleeding or thrombosis on warfarin** after starting or stopping rifampicin",
    "**Pregnancy on a hormonal pill** taken with rifampicin - test and counsel early"
  ],
  pearls: [
    "**E for Eyes, H for Hands and feet, R for Red urine, Z for joints, S for Stato-acoustic nerve.**",
    "**2-3-4-5-6 tablets** for the five adult weight bands.",
    "**Pyridoxine: 10 to prevent, 50-100 to treat.**",
    "**High uric acid alone never stops pyrazinamide.**",
    "**3 with symptoms, 5 without**: ALT stopping rule.",
    "**Rifampicin starts trouble in 2 weeks and leaves it 2 weeks behind**: adjust other drugs both ways.",
    "**In dialysis, Z and E go thrice weekly; H and R stay daily.**",
    "**Never re-challenge rifampicin after thrombocytopenia, haemolysis, shock or kidney injury.**"
  ],
  mcqs: [
    {
      id: "respiratory-first-line-att-drugs-q1",
      stem: "A 52 kg man with new rifampicin-sensitive pulmonary TB is starting treatment in India. How many adult HRZE fixed-dose tablets should he take daily?",
      options: [
        "2",
        "3",
        "5",
        "4"
      ],
      answer: 3,
      explanation: "The 50-64 kg band takes 4 tablets daily, giving isoniazid 300 mg and rifampicin 600 mg. Two tablets suit 25-34 kg, three suit 35-49 kg and five suit 65-75 kg.",
      difficulty: "easy"
    },
    {
      id: "respiratory-first-line-att-drugs-q2",
      stem: "In the third month of ATT a 60-year-old woman says red cloth looks brown and newspaper print is blurred. Discs are normal. What is the best action?",
      options: [
        "Give pyridoxine and review in a month",
        "Stop ethambutol and arrange same-day eye assessment",
        "Stop rifampicin and continue the rest",
        "Reassure because the fundus is normal"
      ],
      answer: 1,
      explanation: "Red-green loss and blurred central vision suggest ethambutol retrobulbar optic neuritis, in which the disc can look normal early. Delay risks permanent loss, pyridoxine is not a substitute for stopping the drug, and rifampicin is not the cause.",
      difficulty: "easy"
    },
    {
      id: "respiratory-first-line-att-drugs-q3",
      stem: "A woman on HRZE wishes to avoid pregnancy and takes a combined oral pill. Which is the best advice?",
      options: [
        "Continue the pill unchanged",
        "Change to an etonogestrel implant",
        "Use a copper IUD or DMPA",
        "Take the pill with food"
      ],
      answer: 2,
      explanation: "Rifampicin induces hormone metabolism, so combined pills and implants may fail. A copper IUD has no interaction and DMPA remains effective; food does not correct enzyme induction.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-first-line-att-drugs-q4",
      stem: "At 5 weeks of ATT a man has shoulder and knee pain without swelling. ALT is normal and uric acid is 9.2 mg/dL. What should you do?",
      options: [
        "Give paracetamol and continue ATT",
        "Stop all ATT",
        "Start allopurinol and stop pyrazinamide permanently",
        "Replace pyrazinamide with streptomycin"
      ],
      answer: 0,
      explanation: "Pyrazinamide commonly raises uric acid and causes mild arthralgia, which responds to simple analgesia. Raised uric acid without gout does not need allopurinol or withdrawal, and stopping ATT endangers cure.",
      difficulty: "moderate"
    },
    {
      id: "respiratory-first-line-att-drugs-q5",
      stem: "A patient on maintenance haemodialysis needs treatment for drug-sensitive TB. Which schedule is most suitable?",
      options: [
        "All four drugs at half dose daily",
        "Daily HRZE FDC before dialysis",
        "H and R thrice weekly; Z and E daily",
        "H and R daily; Z and E thrice weekly after dialysis"
      ],
      answer: 3,
      explanation: "Isoniazid and rifampicin are mainly cleared by the liver and stay daily, whereas pyrazinamide metabolites and ethambutol accumulate, so they are given three times weekly after dialysis. Reducing all doses risks failure and daily ethambutol risks optic neuritis.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "respiratory-first-line-att-drugs-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "Discuss the first-line anti-tuberculosis drugs under mechanism of action, weight-band dosing, adverse effects and important drug interactions. How will you monitor a patient on treatment?",
      openingLines: [
        "First-line drugs are isoniazid, rifampicin, pyrazinamide and ethambutol, given together daily to kill different bacillary populations and prevent resistance.",
        "In India drug-sensitive TB receives 2HRZE and 4HRE as weight-band fixed-dose tablets with pyridoxine."
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "H blocks mycolic acid; R blocks RNA polymerase; Z acts in acid sites; E blocks arabinogalactan.",
            "Resistance genes: katG and inhA, rpoB, pncA, embB."
          ]
        },
        {
          heading: "Dose",
          points: [
            "25-34 kg 2 tablets, 35-49 kg 3, 50-64 kg 4, 65-75 kg 5, over 75 kg 6.",
            "Per kg: H 5, R 10, Z 25, E 15 mg/kg."
          ]
        },
        {
          heading: "Adverse effects",
          points: [
            "H neuropathy and hepatitis; R interactions and immune reactions; Z hepatitis and arthralgia; E optic neuritis.",
            "Stop H, R and Z if ALT over 3 times with symptoms or 5 times without."
          ]
        },
        {
          heading: "Interactions",
          points: [
            "Rifampicin lowers pills, warfarin, DOACs, dolutegravir, steroids, sulfonylureas and azoles.",
            "Isoniazid raises phenytoin and carbamazepine."
          ]
        },
        {
          heading: "Monitoring",
          points: [
            "Baseline weight, liver tests, creatinine, vision, nerve examination and medicine list.",
            "Review at 2 weeks and monthly; ask about jaundice, vision, tingling and rash."
          ]
        }
      ],
      mustDraw: [
        "Table: drug, mechanism, dose, side effect, action",
        "Weight-band table"
      ],
      markSplit: [
        {
          part: "Mechanism",
          marks: 2
        },
        {
          part: "Weight-band dose",
          marks: 2
        },
        {
          part: "Adverse effects",
          marks: 3
        },
        {
          part: "Interactions",
          marks: 1.5
        },
        {
          part: "Monitoring",
          marks: 1.5
        }
      ],
      keywords: [
        "HRZE",
        "FDC",
        "weight band",
        "pyridoxine",
        "optic neuritis",
        "enzyme induction"
      ]
    },
    {
      id: "respiratory-first-line-att-drugs-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "core",
      question: "Write a short note on ocular, neurological and ear toxicity of anti-TB drugs and their prevention.",
      openingLines: [
        "Ethambutol damages the optic nerve, isoniazid the peripheral nerves, and streptomycin the vestibulocochlear nerve.",
        "All three are found early by asking simple questions and doing a baseline examination."
      ],
      answer: [
        {
          heading: "Eye",
          points: [
            "Ethambutol: dose-related retrobulbar neuritis with blurred vision and red-green loss.",
            "Baseline Snellen and Ishihara for each eye; monthly questions; stop at first symptom."
          ]
        },
        {
          heading: "Nerve",
          points: [
            "Isoniazid: pyridoxine deficiency, burning feet.",
            "Prevent with pyridoxine 10 mg daily (25-50 mg if high risk); treat with 50-100 mg daily."
          ]
        },
        {
          heading: "Ear",
          points: [
            "Streptomycin: imbalance, tinnitus, permanent deafness.",
            "Baseline and repeated audiometry with creatinine; contraindicated in pregnancy."
          ]
        },
        {
          heading: "High-risk patients",
          points: [
            "CKD, elderly, diabetes, alcohol use, HIV and undernutrition."
          ]
        }
      ],
      mustDraw: [
        "Table: drug, nerve, first symptom, test, action"
      ],
      markSplit: [
        {
          part: "Eye",
          marks: 2
        },
        {
          part: "Peripheral nerve",
          marks: 1.5
        },
        {
          part: "Ear",
          marks: 1
        },
        {
          part: "High-risk groups",
          marks: 0.5
        }
      ],
      keywords: [
        "ethambutol",
        "Ishihara",
        "pyridoxine",
        "audiometry"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Goodman and Gilman's The Pharmacological Basis of Therapeutics, 14th edition, 2022",
    "ICMR Standard Treatment Workflows: Tuberculosis, 2022",
    "Central TB Division, MoHFW: NTEP training resource on adult and paediatric FDC dosing",
    "WHO consolidated guidelines on tuberculosis, Module 4: Treatment and care, 2025",
    "ATS/CDC/ERS/IDSA: Updates on the treatment of drug-susceptible and drug-resistant tuberculosis, 2025"
  ]
});
// </respiratory-first-line-att-drugs>
export default topics;
