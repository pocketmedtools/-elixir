import type { RevisionSet } from "./index";

const revision: RevisionSet = {
// <respiratory-sputum-negative-tb>
"respiratory-sputum-negative-tb": {
  checked: "2026-12",
  updated: [
    "WHO March 2026: near-point-of-care NAAT, tongue swabs when sputum is unobtainable, and sputum pooling",
    "Cochrane 2025 update: Ultra 80.7% sensitive and 94.0% specific in smear-negative patients",
    "ACT-TB trial 2023: routine antibiotic trial gives no better clinical outcome",
    "WHO Global TB Report 2025: India incidence 187 per lakh in 2024"
  ],
  master: {
    heading: "Sputum-negative TB in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Suspected pulmonary TB with adequate sputum tests negative; may still be NAAT or culture positive"],
      ["Why negative", "Poor sample, few bacilli, HIV, child, blocked bronchus, recent quinolone, or not TB"],
      ["First step", "Fresh early-morning sputum, 2-5 mL, for NAAT and liquid culture"],
      ["X-ray", "Cavity, upper-lobe shadow, miliary, nodes; compare with old film"],
      ["Baseline", "HIV, glucose, blood count, LFT, creatinine"],
      ["Better sample", "3% saline induction after salbutamol; child: gastric aspirate or stool"],
      ["Bronchoscopy", "Induction negative, cancer suspected, immunosuppressed"],
      ["Antibiotics", "Amoxicillin or doxycycline 5-7 days if bacterial; 67% and 73% accuracy; no quinolone"],
      ["Mimics", "Cancer, CPA, bronchiectasis, NTM, sarcoid, pneumonia, PCP"],
      ["Clinical diagnosis", "Symptoms, X-ray, tests exhausted, mimics excluded: full 2HRZE + 4HRE"],
      ["Programme", "Notify on Ni-kshay; contacts; nutrition benefit"],
      ["Follow-up", "2 weeks, monthly, X-ray at 2 months; no response means rethink"]
    ]
  },
  flows: [
    { kind: "flow", heading: "Suspected TB, sputum negative", steps: [
      { label: "Check the sample and the test", detail: "Saliva? Smear only? Error result?", tone: "decision" },
      { label: "Repeat NAAT and send liquid culture", detail: "Early-morning sample, 2-5 mL" },
      { label: "Chest X-ray, HIV, glucose, blood count", detail: "Compare with an old film" },
      { label: "NAAT positive?", detail: "Treat as confirmed TB by rifampicin status", tone: "good" },
      { label: "Still negative but suggestive", detail: "Induced sputum, then CT and BAL", tone: "decision" },
      { label: "Exclude mimics", detail: "Cancer, CPA, NTM, bronchiectasis, sarcoidosis", tone: "warn" },
      { label: "TB still most likely: clinical diagnosis", detail: "2HRZE + 4HRE, notify, screen contacts", tone: "good" }
    ] },
    { kind: "branch", heading: "After a good negative NAAT", root: "How ill, and how strong is the TB picture?", arms: [
      { label: "Danger signs or advanced HIV", tone: "warn", steps: ["Admit and isolate", "LF-LAM, blood cultures, bacterial cover", "Early ATT if TB is likely"] },
      { label: "Stable, X-ray suggestive", tone: "decision", steps: ["Culture and induced sputum", "Chest physician, CT or BAL", "Clinical diagnosis if mimics excluded"] },
      { label: "Stable, X-ray normal", tone: "good", steps: ["Treat the other cause", "Review in 1-2 weeks", "Repeat tests if symptoms persist"] }
    ] },
    { kind: "ladder", heading: "Getting a better sample", steps: [
      { label: "Supervised plus early-morning sputum" },
      { label: "Induced sputum", detail: "Salbutamol, then 3% saline; N95 for staff" },
      { label: "Tongue swab, or stool in a child", detail: "When sputum cannot be obtained; less sensitive" },
      { label: "Bronchoscopy with BAL", detail: "NAAT, culture, fungal tests, cytology" },
      { label: "Tissue from a node, pleura or lung", detail: "Saline for NAAT and culture; formalin for histology" }
    ] }
  ],
  notes: {
    sections: [
      { title: "Definition and key facts", points: [
        "**Smear-negative** is not the same as unconfirmed; NAAT or culture may be positive.",
        "**Clinically diagnosed TB** has no positive test but gets a full course of ATT.",
        "Smear needs **5,000-10,000 bacilli/mL** and misses about half of cases.",
        "Clinically diagnosed TB is **notified and followed** like any other case."
      ] },
      { title: "Causes and risk factors", points: [
        "**Poor sample**: saliva, small volume, spot only, long delay.",
        "**Few bacilli**: early disease, no cavity, child, miliary or pleural TB.",
        "**HIV, malnutrition and steroids** reduce cavities, so sputum is often negative.",
        "**Recent quinolone or linezolid** suppresses TB and hides it.",
        "The last cause is simple: **it may not be TB**."
      ] },
      { title: "Clinical features", points: [
        "Cough or fever for **2 weeks or more**, weight loss, night sweats, haemoptysis.",
        "Ask about contacts, past TB, HIV, diabetes, smoking and silica dust.",
        "**Danger signs**: respiratory rate over 30, temperature over 39 C, pulse over 120, cannot walk.",
        "Search for nodes, effusion or neck stiffness; **another site may give the diagnosis**.",
        "**Clubbing** should make you think of cancer, bronchiectasis or abscess."
      ] },
      { title: "Differential diagnosis", points: [
        "**Lung cancer**: smoker, mass, collapse or hoarseness; never try ATT first.",
        "**Chronic pulmonary aspergillosis**: old cavity, haemoptysis, Aspergillus IgG.",
        "**NTM**: AFB seen but NAAT negative for *M. tuberculosis*.",
        "**Sarcoidosis**: symmetrical hilar nodes in a fairly well patient.",
        "**Pneumocystis**: HIV, dry cough and falling SpO2 on walking."
      ] },
      { title: "Investigations", points: [
        "If only a smear was done, **send NAAT now** with culture.",
        "**Ultra still misses about 1 in 5** smear-negative cases.",
        "**Compare with an old X-ray**; a new or growing shadow is active until proved otherwise.",
        "**Induced sputum**: salbutamol first, 3% saline, N95 for staff; avoid in hypoxia or haemoptysis.",
        "**Bronchoscopy** has a similar yield but also finds cancer and fungus.",
        "**IGRA, Mantoux and antibody tests** do not settle this question."
      ] },
      { title: "Treatment - first line", points: [
        "Give **amoxicillin or doxycycline for 5-7 days** only if bacterial infection is likely.",
        "Antibiotic response is a poor TB test: **sensitivity 67%, specificity 73%**.",
        "**Never use a fluoroquinolone** as the trial drug.",
        "Clinical diagnosis: **2HRZE then 4HRE** by weight band with pyridoxine.",
        "There is **no two-week trial of ATT**; diagnose, then complete."
      ] },
      { title: "Inpatient / emergency care", points: [
        "Admit for **danger signs, SpO2 under 94%**, large haemoptysis, miliary or meningeal picture.",
        "Isolate, give oxygen, take cultures and cover bacterial sepsis.",
        "**Advanced HIV**: NAAT and urine LF-LAM the same day.",
        "Start ATT early if TB is likely and the patient is very ill."
      ] },
      { title: "Special groups", points: [
        "**Children** are often never confirmed; use contact, growth, X-ray and scoring.",
        "**Pregnancy**: shielded X-ray and HRZE are safe; avoid aminoglycosides.",
        "**Diabetes**: lower-zone cavities; consider melioidosis.",
        "**Elderly**: weight loss without cough; exclude cancer early."
      ] },
      { title: "Referral and follow-up", points: [
        "Review at 2 weeks, then monthly, with weight.",
        "**Repeat X-ray at 2 months**, since smear cannot show response.",
        "No response: check adherence, then **resistance, wrong diagnosis or second disease**.",
        "**Improvement on rifampicin does not prove TB**; it treats other bacteria too."
      ] },
      { title: "Latest updates", points: [
        "**WHO 2026** supports tongue swabs for adults and adolescents who cannot give sputum.",
        "In HIV, WHO prefers **NAAT and LF-LAM together**.",
        "**ACT-TB 2023** found no better outcome from a routine antibiotic trial."
      ] }
    ],
    tables: [
      { heading: "Drugs in sputum-negative TB", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
        ["Amoxicillin", "500 mg-1 g oral three times daily", "5-7 days", "Allergy, diarrhoea"],
        ["Doxycycline", "100 mg oral twice daily", "5-7 days", "Oesophagitis; not in pregnancy"],
        ["3% saline", "Nebulised after salbutamol", "Up to 15-20 minutes", "Bronchospasm"],
        ["HRZE then HRE", "Weight-band tablets daily", "2 + 4 months", "Hepatitis, optic neuritis"],
        ["Pyridoxine", "10 mg oral daily", "Throughout ATT", "Higher dose if high risk"]
      ] },
      { heading: "Mimics", columns: ["Condition", "Clue", "Test"], rows: [
        ["Cancer", "Smoker, mass", "CT, biopsy"],
        ["Aspergillosis", "Old cavity, haemoptysis", "Aspergillus IgG"],
        ["NTM", "AFB seen, MTB NAAT negative", "Culture and species"],
        ["Bronchiectasis", "Cupful sputum for years", "HRCT"],
        ["Sarcoidosis", "Bilateral hilar nodes", "Biopsy"]
      ] },
      { heading: "Active or old on X-ray", columns: ["Feature", "Active", "Old"], rows: [
        ["Edge", "Soft", "Sharp bands"],
        ["Cavity", "Thick wall, nodules", "Thin, stable"],
        ["Old film", "New or growing", "Unchanged"]
      ] }
    ],
    remember: [
      "**SPUTUM**: Sample again, Picture, Ultra and culture, Try induction, Uncover mimics, Make a clinical diagnosis.",
      "An **error result** is not a negative result.",
      "**AFB positive, NAAT negative**: think NTM.",
      "Pre-test chance 60% leaves **26%** after a negative Ultra.",
      "Antibiotics treat pneumonia; they do not diagnose TB.",
      "Always ask for the **old X-ray**."
    ]
  }
},
// </respiratory-sputum-negative-tb>
// <respiratory-inhaled-steroids-bronchodilators>
"respiratory-inhaled-steroids-bronchodilators": {
  checked: "2026-12",
  updated: [
    "GOLD 2027: LAMA is the preferred initial drug for Group A",
    "GINA 2026: 'maximum daily dose' for AIR and MART replaced by a seek-care count",
    "GINA 2026: as-needed low-dose budesonide-formoterol is an option at 6-11 years, Steps 1-2",
    "GOLD 2026: mepolizumab joins dupilumab for selected patients"
  ],
  master: {
    heading: "Inhaled drugs in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Core rule", "Asthma: ICS for all. COPD: LAMA and LABA first"],
      ["SABA", "Salbutamol 100-200 mcg; 4-6 hours; not alone in asthma"],
      ["LABA", "Formoterol fast; salmeterol slow; never without ICS in asthma"],
      ["LAMA", "Tiotropium 18 mcg DPI or 5 mcg soft mist daily; dry mouth, retention"],
      ["Low-dose ICS", "Budesonide 200-400, FP 100-250, BDP 200-500 mcg/day"],
      ["High-dose ICS", "Budesonide over 800, FP over 500 mcg/day"],
      ["SMART", "Budesonide-formoterol 200/6, 1-2 twice daily plus as needed"],
      ["Alarm count", "Over 12 puffs in 24 hours; over 8 at 6-11 years"],
      ["COPD", "A: LAMA. B: LABA-LAMA. E: add ICS if eosinophils 300 or more"],
      ["No ICS in COPD", "Pneumonia, eosinophils under 100, past TB or NTM"],
      ["ICS harm", "Thrush, hoarseness, growth, adrenal, pneumonia"],
      ["Interaction", "Ritonavir or itraconazole with fluticasone or budesonide"]
    ]
  },
  flows: [
    { kind: "branch", heading: "Which inhaler?", root: "Obstructive airway disease", arms: [
      { label: "Asthma", tone: "good", steps: ["ICS-formoterol as needed", "Add regular ICS-formoterol (SMART)", "Add LAMA or refer at Step 5"] },
      { label: "COPD", tone: "decision", steps: ["LAMA for Group A", "LABA-LAMA for Groups B and E", "Triple if attacks and eosinophils are 300 or more"] },
      { label: "Features of both", tone: "warn", steps: ["Treat as asthma: ICS is compulsory", "Add LABA and LAMA as needed", "Refer for lung function"] }
    ] },
    { kind: "flow", heading: "Poor control: before stepping up", steps: [
      { label: "Watch the inhaler being used", tone: "decision" },
      { label: "Check refills and reliever count", detail: "3 or more SABA canisters a year is a warning" },
      { label: "Remove triggers and interacting drugs", detail: "Smoke, NSAID, beta-blocker, work dust" },
      { label: "Confirm the diagnosis", detail: "Heart failure, TB, bronchiectasis, vocal cords", tone: "warn" },
      { label: "Step up one level and review in 4-12 weeks", tone: "good" }
    ] },
    { kind: "compare", heading: "Formoterol versus salmeterol", columns: ["Point", "Formoterol", "Salmeterol"], rows: [
      ["Onset", "1-3 minutes", "10-20 minutes"],
      ["Duration", "About 12 hours", "About 12 hours"],
      ["Agonist type", "Near full", "Partial"],
      ["Reliever use", "Yes, with budesonide or beclometasone", "No"],
      ["Alone in asthma", "No", "No"]
    ] }
  ],
  notes: {
    sections: [
      { title: "Definition and key facts", points: [
        "**Relievers** act in minutes; **controllers** reduce inflammation and attacks.",
        "**Asthma always needs an ICS.** COPD needs long-acting bronchodilators first.",
        "**Unsafe**: SABA alone or LABA alone in asthma; ICS alone in COPD.",
        "Inhaled drugs work faster, at smaller doses, than tablets or syrups."
      ] },
      { title: "Pathophysiology", points: [
        "**Beta2-agonists** raise cyclic AMP and relax smooth muscle.",
        "**Antimuscarinics** block M3 receptors and reduce vagal tone.",
        "**ICS** turns off inflammatory genes using HDAC2.",
        "Smoking reduces HDAC2, so **ICS works less in smokers and COPD**.",
        "Most ICS benefit comes at **low dose**; high dose adds mainly harm."
      ] },
      { title: "Classification that matters", points: [
        "**SABA**: salbutamol, levosalbutamol. **SAMA**: ipratropium.",
        "**LABA**: formoterol and salmeterol twice daily; vilanterol and indacaterol once daily.",
        "**LAMA**: tiotropium, umeclidinium, glycopyrronium.",
        "**ICS**: budesonide, beclometasone, fluticasone, mometasone, ciclesonide.",
        "Low, medium and high ICS doses are **groups, not exact swaps**."
      ] },
      { title: "Investigations", points: [
        "**Spirometry** separates variable from fixed obstruction.",
        "**Eosinophils in COPD**: 300 favours ICS; 100-299 consider; under 100 avoid.",
        "Repeat a high count after thinking of worms, filaria and allergy.",
        "Check **morning cortisol** for fatigue or low sugar on high-dose ICS."
      ] },
      { title: "Treatment - first line", points: [
        "Asthma from 12 years: **budesonide-formoterol 200/6**, 1 puff as needed.",
        "If unaffordable, take a low-dose ICS **each time** salbutamol is used.",
        "**COPD Group A**: LAMA. **Group B**: LABA-LAMA.",
        "**COPD Group E**: LABA-LAMA; triple if eosinophils are 300 or more."
      ] },
      { title: "Treatment - next steps", points: [
        "**SMART**: 1-2 puffs twice daily plus 1 puff as needed.",
        "SMART gives **32% fewer attacks** than the same ICS-LABA dose with SABA.",
        "**Seek care** if over 12 puffs in 24 hours; over 8 at 6-11 years.",
        "**Salmeterol, vilanterol and fluticasone combinations** are not for SMART.",
        "Add **tiotropium 5 mcg** soft mist in asthma only after ICS-LABA."
      ] },
      { title: "Inpatient / emergency care", points: [
        "Salbutamol **4-10 puffs by spacer** or 2.5-5 mg nebulised every 20 minutes for 1 hour.",
        "Add **ipratropium 0.5 mg** and early prednisolone in severe attacks.",
        "Check **potassium and ECG** with repeated salbutamol.",
        "Suspected **adrenal crisis**: hydrocortisone 100 mg IV and saline at once."
      ] },
      { title: "Special groups", points: [
        "**Pregnancy**: continue ICS and ICS-formoterol.",
        "**Child**: about 1 cm less final height; still safer than uncontrolled asthma.",
        "**Ritonavir or itraconazole**: avoid fluticasone and budesonide; prefer beclometasone.",
        "**Prostate or angle-closure disease**: use a LAMA with care."
      ] },
      { title: "Complications and red flags", points: [
        "**ICS**: thrush, hoarseness, bruising, cataract, bone loss, adrenal suppression.",
        "**ICS in COPD**: pneumonia; avoid after TB or NTM.",
        "**Beta2-agonists**: tremor, palpitations, low potassium, raised lactate.",
        "**LAMA**: dry mouth, urinary retention, angle closure."
      ] },
      { title: "Latest updates", points: [
        "**GOLD 2027**: LAMA preferred for Group A.",
        "**GINA 2026**: budesonide-formoterol as needed is now an option at 6-11 years.",
        "**GINA 2026**: a seek-care count replaces the maximum daily dose."
      ] }
    ],
    tables: [
      { heading: "Inhaled drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
        ["Salbutamol", "100-200 mcg inhaled as needed", "4-6 hours", "Tremor, low potassium"],
        ["Tiotropium", "18 mcg DPI or 5 mcg soft mist daily", "24 hours", "Dry mouth, retention"],
        ["Budesonide", "200-400 mcg/day (low)", "Long term", "Thrush, hoarseness"],
        ["Budesonide-formoterol", "200/6: 1 as needed or 1-2 twice daily", "Long term", "Seek care over 12 puffs/day"],
        ["Fluticasone-salmeterol", "125/25: 1-2 puffs twice daily", "Long term", "Not a reliever"],
        ["Triple FF-UMEC-VI", "100/62.5/25 mcg once daily", "Long term COPD", "Pneumonia, retention"]
      ] },
      { heading: "Adult ICS doses (mcg/day)", columns: ["Drug", "Low", "Medium", "High"], rows: [
        ["Budesonide", "200-400", "over 400-800", "over 800"],
        ["Fluticasone propionate", "100-250", "over 250-500", "over 500"],
        ["Beclometasone standard", "200-500", "over 500-1,000", "over 1,000"],
        ["Fluticasone furoate", "100", "100", "200"]
      ] },
      { heading: "Asthma or COPD", columns: ["Point", "Asthma", "COPD"], rows: [
        ["Base", "ICS", "LAMA and LABA"],
        ["LABA alone", "Never", "Allowed"],
        ["ICS alone", "Allowed", "Never"],
        ["LAMA", "Late add-on", "First-line"]
      ] }
    ],
    remember: [
      "**Asthma never without ICS; COPD never ICS alone.**",
      "**FORmoterol is FOR relief; Salmeterol is Slow.**",
      "Eosinophils in COPD: **300 favours, 100 stops**.",
      "Budesonide 400 is about fluticasone propionate 200-250.",
      "**200/6 metered equals 160/4.5 delivered.**",
      "Check the hand (technique) before changing the drug."
    ]
  }
},
// </respiratory-inhaled-steroids-bronchodilators>
// <respiratory-asthma-triggers-action-plan>
"respiratory-asthma-triggers-action-plan": {
  checked: "2026-12",
  updated: [
    "GINA 2026: action plans use a seek-care count instead of a maximum daily ICS-formoterol dose",
    "GINA 2026: new acute asthma flow charts; as-needed budesonide-formoterol option at 6-11 years",
    "Supreme Court, October 2025: only listed green crackers in Delhi-NCR, on fixed dates and hours; check yearly"
  ],
  master: {
    heading: "Triggers and action plan in one table",
    columns: ["Heading", "What to write"],
    rows: [
      ["Core idea", "ICS first, smoke second, proven allergens third"],
      ["Ask", "Home, bed, kitchen, school, work, season, medicines, reliever count"],
      ["Dust mite", "Package if sensitised; one measure alone fails"],
      ["Pets", "Separate only if sensitised and symptomatic"],
      ["Diwali and smog", "Review 2 weeks before; indoors; refill; N95"],
      ["Cold drinks", "No general ban; avoid only repeatable trigger"],
      ["Green", "Well; PEF 80% or more; usual treatment"],
      ["Yellow", "Night cough, more reliever; PEF 50-79%; extra treatment"],
      ["Red", "Breathless at rest; PEF under 50%; emergency"],
      ["Alarms", "SABA again in 4 hours; over 12 ICS-formoterol puffs in 24 hours; 3 canisters a year"],
      ["School", "Plan copy, reachable inhaler and spacer, trained teacher, sport allowed"],
      ["Work", "PEF at work and away; remove early if sensitiser"]
    ]
  },
  flows: [
    { kind: "flow", heading: "Finding and handling a trigger", steps: [
      { label: "Confirm asthma and correct ICS use", detail: "Technique, adherence, refill" },
      { label: "Two-week diary", detail: "Symptoms, exposure, puffs, PEF" },
      { label: "Is the pattern repeatable?", detail: "Home, school, work, food or season", tone: "decision" },
      { label: "Test allergy only if it changes action" },
      { label: "Remove smoke; use a package for proven allergens", tone: "good" },
      { label: "Review in 4 weeks; stop useless restrictions", tone: "good" }
    ] },
    { kind: "ladder", heading: "Action plan zones", steps: [
      { label: "Green: well", detail: "PEF 80% or more. Usual ICS-containing inhaler", tone: "good" },
      { label: "Yellow: getting worse", detail: "PEF 50-79%. Extra ICS-formoterol, or SABA with higher ICS", tone: "decision" },
      { label: "Alarm: see a doctor today", detail: "SABA again in 4 hours, over 12 puffs in 24 hours, PEF under 60%", tone: "warn" },
      { label: "Red: emergency", detail: "PEF under 50% or breathless at rest. Call 108/112", tone: "warn" }
    ] },
    { kind: "branch", heading: "Asthma worse at work", root: "PEF at work and away from work", arms: [
      { label: "Clear work pattern, new asthma", tone: "warn", steps: ["Suspect a sensitiser", "Refer early", "Remove from exposure"] },
      { label: "Old asthma, worse at work", tone: "decision", steps: ["Reduce dust and fumes", "Change task", "Optimise ICS"] },
      { label: "No work pattern", tone: "neutral", steps: ["Look at home triggers", "Check technique and adherence"] }
    ] }
  ],
  notes: {
    sections: [
      { title: "Definition and key facts", points: [
        "A **trigger** worsens existing asthma; an **inducer** causes new asthma or sensitisation.",
        "A **written action plan** covers usual medicine, warning signs, medicine changes and emergency help.",
        "**Everyone with asthma** needs a plan that they can read or see in pictures.",
        "**ICS comes first**; cleaning the house does not replace it."
      ] },
      { title: "Causes and risk factors", points: [
        "**Viral colds** cause most attacks, especially in children.",
        "**Home**: tobacco, stove smoke, mosquito coil, agarbatti, mites, cockroach, pets and damp.",
        "**Outside**: smog, fireworks, pollen, dust and cold air.",
        "**Medicines**: NSAIDs in sensitive patients, and beta-blockers including eye drops.",
        "**Work**: flour, isocyanate paint, wood dust, latex and cleaners."
      ] },
      { title: "Pathophysiology", points: [
        "**Allergens** act through IgE, with early and late phases, so night symptoms may follow daytime exposure.",
        "**Smoke** irritates directly and reduces steroid response; allergy tests stay normal.",
        "**Triggers add up**: a cold, smoke and missed ICS together cause an attack."
      ] },
      { title: "Classification that matters", points: [
        "**Green**: well, PEF 80% or more of personal best.",
        "**Yellow**: night waking or more reliever, PEF 50-79%.",
        "**Red**: breathless at rest, PEF under 50%.",
        "**Example**: best 400 gives green 320 or more, yellow 200-319, red under 200.",
        "Symptom-based plans are **preferred in children**."
      ] },
      { title: "Clinical features", points: [
        "Ask where, when and what happened **in the hours before** the last attack.",
        "**Better on leave** suggests asthma linked to work.",
        "**Three or more SABA canisters a year** is a danger sign.",
        "Look for rhinitis, polyps, eczema and hand dermatitis."
      ] },
      { title: "Treatment - first line", points: [
        "**Smoke-free home** is the best single rule.",
        "**Mites**: hot wash, covers and damp mopping together, only if sensitised.",
        "**Pets**: separate if sensitised and symptomatic; allergen stays for months.",
        "**Diwali**: review 2 weeks before, refill, stay indoors at bursting time.",
        "**Cold drinks**: no general ban; avoid only what repeatedly causes symptoms."
      ] },
      { title: "Treatment - next steps", points: [
        "**Yellow on ICS-formoterol**: one extra puff each time symptoms occur.",
        "**Yellow on SABA track**: salbutamol 2-4 puffs; adults may raise ICS for 1-2 weeks.",
        "**Prednisolone 40-50 mg for 5-7 days** only if written in the plan; tell the clinic.",
        "**Seek care** after more than 12 ICS-formoterol puffs in 24 hours; 8 at 6-11 years."
      ] },
      { title: "Inpatient / emergency care", points: [
        "**Red zone**: salbutamol 4-10 puffs by spacer every 20 minutes while going to hospital.",
        "Admit for silent chest, drowsiness or **SpO2 under 92%**.",
        "Wheeze with hives or shock is **anaphylaxis**: adrenaline IM first."
      ] },
      { title: "Special groups", points: [
        "**School**: plan copy, inhaler within reach, trained teacher and no sport ban.",
        "**Work sensitiser**: early complete removal; a mask alone is not enough.",
        "**Pregnancy**: continue ICS and use the same plan.",
        "**Low literacy**: colours, pictures and local-language video."
      ] },
      { title: "Referral and follow-up", points: [
        "Review **2-7 days** after an attack and rewrite the plan.",
        "Check the plan by **teach-back** at every visit.",
        "Refer for repeated attacks, work asthma, food anaphylaxis or NSAID-sensitive disease.",
        "**GINA 2026** wording: seek care at the stated count, not \"maximum dose\"."
      ] }
    ],
    tables: [
      { heading: "Drugs in the action plan", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
        ["Budesonide-formoterol 200/6", "1 puff as needed plus usual puffs", "Until settled", "Seek care over 12 puffs/24 hours"],
        ["Salbutamol", "2-4 puffs; 4-10 if severe, by spacer", "Every 4-6 hours; every 20 minutes if severe", "Tremor, low potassium"],
        ["Prednisolone, adult", "40-50 mg oral daily", "5-7 days", "High sugar, mood change"],
        ["Prednisolone, child", "1-2 mg/kg/day, maximum 40 mg", "3-5 days", "After medical assessment"],
        ["Higher ICS, adult", "Up to 4 times usual", "1-2 weeks", "Not routine in children"]
      ] },
      { heading: "Three zones", columns: ["Zone", "Signs", "PEF", "Action"], rows: [
        ["Green", "Well", "80% or more", "Usual inhaler"],
        ["Yellow", "Night cough, more reliever", "50-79%", "Extra treatment; call if no better in 48 hours"],
        ["Red", "Breathless at rest", "Under 50%", "Reliever and emergency"]
      ] },
      { heading: "Belief or fact", columns: ["Belief", "Fact"], rows: [
        ["Cold drinks cause asthma", "No; a few patients react to ice water"],
        ["Green crackers are safe", "Less smoke, not smoke-free"],
        ["Children with asthma must not play", "Sport is encouraged when controlled"],
        ["Mattress cover cures dust allergy", "One step alone does not help clearly"],
        ["Inhalers are addictive", "No; stopping ICS brings attacks back"]
      ] }
    ],
    remember: [
      "**PLAN**: Puffs, Look for signs, Adjust, Now-go signs.",
      "**80 and 50** divide green, yellow and red.",
      "**12 in 24 for adults; 8 in 24 for ages 6-11.**",
      "**Third blue inhaler in a year**: review, not refill.",
      "**Better on leave**: ask about work.",
      "Control the lung before the house: **ICS first**."
    ]
  }
},
// </respiratory-asthma-triggers-action-plan>
};

export default revision;
