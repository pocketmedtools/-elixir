import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "renal-urology-renal-transplant-followup",
  title: "Care of the Kidney Transplant Recipient",
  oneLiner: "Care of the kidney transplant recipient is **lifelong shared care** that protects the graft with **uninterrupted immunosuppression (usually tacrolimus, mycophenolate and prednisolone)**, treats **every fever or creatinine rise as urgent**, checks **every new prescription for a tacrolimus interaction**, gives **inactivated but never live vaccines**, and controls the cardiovascular, metabolic and cancer risks that now cause most late deaths.",
  frequency: "less-common",
  keywords: [
    "renal transplant",
    "kidney allograft",
    "tacrolimus",
    "ciclosporin",
    "mycophenolate mofetil",
    "azathioprine",
    "sirolimus",
    "basiliximab",
    "calcineurin inhibitor",
    "acute rejection",
    "BK virus nephropathy",
    "CMV",
    "valganciclovir",
    "Pneumocystis prophylaxis",
    "PTLD",
    "post-transplant diabetes",
    "live vaccines",
    "donor-specific antibody",
    "NOTTO",
    "THOTA"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Kidney transplantation** places a living or deceased donor kidney, usually extraperitoneally in the **iliac fossa**, and is the best treatment for suitable patients with kidney failure because it gives longer survival and better quality of life than dialysis. [Standard teaching]",
        "A transplant recipient **still has CKD** whatever the eGFR: write the diagnosis with the suffix T, for example **CKD G2 A1 T**, and continue CKD care. [Standard teaching]",
        "India recorded **18,911 organ transplants in 2024, of which 13,476 were kidneys**; living donors far outnumber the 1,128 deceased donors, and the deceased donation rate is below 1 per million population. [NOTTO annual report 2024-25]",
        "Transplantation is governed by the **Transplantation of Human Organs and Tissues Act (THOTA) 1994**, amended in 2011 with rules in 2014 (rules amended again in 2025 and 2026); **NOTTO, ROTTO and SOTTO** run the national, regional and state registries and allocation. [Standard teaching]",
        "**Pre-emptive transplantation** (before dialysis starts) gives the best results, so refer suitable patients for assessment when the eGFR is falling towards **20 mL/min/1.73 m2**. [Standard teaching]",
        "The family physician sees these patients for **fever, diarrhoea, cough, BP, diabetes, vaccines and drug refills** - every one of these can cost the graft if handled as routine. [Standard teaching]"
      ]
    },
    {
      heading: "Causes of graft loss and who is at risk",
      points: [
        "The two leading causes of late graft loss are **death with a functioning graft** (cardiovascular disease, infection, cancer) and **chronic antibody-mediated rejection**. [Standard teaching]",
        "**Non-adherence** is the commonest preventable cause of late rejection; adolescents, patients paying out of pocket and those who feel well are at greatest risk. [Standard teaching]",
        "**Immunological risk** is higher with previous transplant, blood transfusion or pregnancy (**sensitisation**), HLA mismatch, donor-specific antibodies and an ABO-incompatible graft. [Standard teaching]",
        "**Donor and surgical factors**: deceased donor, long cold ischaemia time, older donor and delayed graft function shorten graft life. [Standard teaching]",
        "**Recurrence of the original disease** is typical of **primary FSGS** (may recur within days), membranous nephropathy, IgA nephropathy, C3 glomerulopathy, atypical HUS and primary hyperoxaluria; **ADPKD and Alport syndrome do not recur**. [Standard teaching]",
        "**Infection risk** equals the **net state of immunosuppression multiplied by exposure** - recent induction or rejection treatment, high tacrolimus levels, neutropenia, diabetes, TB contact and unsafe water all add up. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism - three signals and where the drugs act",
      points: [
        "**Signal 1**: recipient T cells recognise donor HLA and activate **calcineurin**, which dephosphorylates NFAT and switches on the **IL-2 gene**; **tacrolimus and ciclosporin** block calcineurin. [Standard teaching]",
        "**Signal 2** is co-stimulation (CD80/86 with CD28); **belatacept** blocks it and has no nephrotoxicity, but must not be used in **EBV-seronegative** recipients because of lymphoproliferative disease. [Standard teaching]",
        "**Signal 3** is IL-2 driving proliferation: **basiliximab** blocks the IL-2 receptor, **sirolimus and everolimus** block mTOR, and **mycophenolate and azathioprine** block purine synthesis in dividing lymphocytes. [Standard teaching]",
        "**Calcineurin inhibitor nephrotoxicity** begins as reversible **afferent arteriolar vasoconstriction** (creatinine rises with the level) and ends as irreversible striped fibrosis and arteriolar hyalinosis. [Standard teaching]",
        "The same afferent constriction and sodium retention explain **hypertension, hyperkalaemia, hyperuricaemia and hypomagnesaemia** on tacrolimus or ciclosporin. [Standard teaching]",
        "Tacrolimus damages **beta cells** and steroids cause insulin resistance, which together cause **post-transplant diabetes**. [Standard teaching]",
        "Tacrolimus is cleared by **CYP3A4/3A5 and P-glycoprotein** in the gut and liver, so inhibitors cause toxicity, inducers cause rejection, and **diarrhoea can raise the level** by damaging gut metabolism. [Standard teaching]",
        "Loss of T-cell surveillance lets latent viruses return: **CMV, EBV (lymphoma), BK virus (nephropathy), HHV-8 (Kaposi sarcoma) and HPV (skin and cervical cancer)**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification - rejection and time after transplant",
      points: [
        "**Hyperacute rejection** occurs within minutes to hours from **preformed antibodies**; the graft thromboses and must be removed. The pre-transplant crossmatch prevents it. [Standard teaching]",
        "**Acute T-cell-mediated rejection** is commonest in the first months; biopsy shows interstitial inflammation, **tubulitis** or arteritis, and it usually responds to steroids. [Standard teaching]",
        "**Acute antibody-mediated rejection** shows microvascular inflammation, often **C4d** in peritubular capillaries, with **donor-specific antibodies**; it is harder to treat. [Standard teaching]",
        "**Chronic active antibody-mediated rejection** appears after months to years as slowly rising creatinine and proteinuria with **transplant glomerulopathy**. [Standard teaching]",
        "The **Banff classification** is the international biopsy system used to report all of these. [Standard teaching]",
        "For infection think in **three periods**: under 1 month (surgical and hospital infections), **1-6 months (opportunistic infections)**, and over 6 months (community infections, TB, zoster, late CMV). [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - what to ask in the OPD",
      points: [
        "Rejection is usually **silent** - a rising creatinine is often the only sign; fever, graft pain, oliguria, weight gain and rising BP are the classic but now uncommon features. [Standard teaching]",
        "Ask at every visit: **transplant date and donor, baseline creatinine, last tacrolimus level, present doses, any missed doses or brand change**. [Standard teaching]",
        "Ask about **every new drug**, including clarithromycin, antifungals, TB drugs, antiepileptics, painkillers, herbal and Ayurvedic products and grapefruit. [Standard teaching]",
        "**Fever may be absent or low** because of steroids; malaise, loss of appetite or a fall in urine output can be the only sign of serious infection. [Standard teaching]",
        "**Diarrhoea** has four main causes: infection (including CMV, norovirus, Cryptosporidium, C. difficile), **mycophenolate**, other drugs such as metformin, and lymphoma. It also causes prerenal injury and tacrolimus toxicity. [Standard teaching]",
        "**CMV syndrome** is fever, malaise, leucopenia, thrombocytopenia and raised transaminases, often **after prophylaxis stops**; tissue disease is most often gastrointestinal. [Standard teaching]",
        "**Tremor, headache, insomnia, paraesthesia or seizures** suggest tacrolimus toxicity. [Standard teaching]",
        "Ask about cough over 2 weeks, night sweats, weight loss and TB contact, because post-transplant TB is common in India and often **extrapulmonary**. [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "Palpate the **graft in the iliac fossa**: a tender swollen graft means rejection, pyelonephritis, obstruction or vascular thrombosis.",
        "A **bruit over the graft** with resistant hypertension or a creatinine rise after an ACE inhibitor suggests **transplant renal artery stenosis**; a soft bruit alone can be normal.",
        "Record **BP, weight, postural drop, oedema and hydration** - dehydration alone can raise creatinine in a single denervated kidney.",
        "Look at **drug signs**: gum hypertrophy and hirsutism (ciclosporin), alopecia and tremor (tacrolimus), Cushingoid face, bruising and proximal weakness (steroids).",
        "Examine the **whole skin** yearly for warts, actinic keratosis, squamous cell carcinoma and Kaposi sarcoma, and the mouth for candida, ulcers and gum overgrowth.",
        "Feel all **lymph nodes, tonsils, liver and spleen** - enlargement suggests post-transplant lymphoproliferative disease (PTLD) or TB.",
        "Do not take BP or blood from an arm with a working **arteriovenous fistula**, which may be needed again."
      ]
    },
    {
      heading: "Differential diagnosis of a rising creatinine",
      points: [
        "A rise of **20-25% or more above baseline** is graft dysfunction until explained; compare with the patient's own baseline, not the laboratory range. [Standard teaching]",
        "**Prerenal**: diarrhoea, vomiting, diuretics, sepsis, ACE inhibitor with renal artery stenosis. [Standard teaching]",
        "**Drug**: high tacrolimus or ciclosporin level, NSAID, aminoglycoside, co-trimoxazole (also blocks creatinine secretion), contrast. [Standard teaching]",
        "**Immune**: acute T-cell-mediated or antibody-mediated rejection, suspected most after missed doses or an enzyme-inducing drug. [Standard teaching]",
        "**Infective**: graft pyelonephritis and **BK virus nephropathy**, which mimics rejection but needs **less**, not more, immunosuppression. [Standard teaching]",
        "**Urological and vascular**: ureteric stenosis, lymphocele, stone, enlarged prostate, renal artery stenosis or thrombosis. [Standard teaching]",
        "**Glomerular**: recurrent or new glomerulonephritis and diabetic nephropathy, suggested by new proteinuria or haematuria. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and their interpretation",
      points: [
        "**Same-day set for any unwell recipient**: creatinine, potassium, CBC, glucose, LFT, urine microscopy and culture, and a **12-hour tacrolimus trough** (blood drawn before the morning dose). [Standard teaching]",
        "Add **blood culture, chest X-ray and malaria/dengue tests** for fever; test for CMV by **quantitative plasma PCR**, because IgM and IgG do not diagnose active disease after transplant. [Standard teaching]",
        "**Graft ultrasound with Doppler** excludes obstruction, collection and vascular occlusion; do it early in any unexplained rise. [Standard teaching]",
        "**Kidney biopsy** (Banff report, C4d, SV40 stain for BK virus) is the only test that separates rejection, BK nephropathy, drug toxicity and recurrence. [Standard teaching]",
        "**Donor-specific antibodies** support antibody-mediated rejection and suggest under-immunosuppression or missed doses. [Standard teaching]",
        "Screen **plasma BK virus DNA monthly to month 9, then every 3 months to 2 years** in adults; urine cytology for decoy cells is the minimum where PCR is unavailable. [TTS BK Polyomavirus Consensus 2024]",
        "For suspected TB send sputum or tissue for **CBNAAT/Truenat, culture and histology**; TST and IGRA may be falsely negative. [Standard teaching]",
        "Low magnesium, high potassium and mild hyperchloraemic acidosis are expected **calcineurin inhibitor effects** (a type 4 RTA pattern). [Standard teaching]"
      ]
    },
    {
      heading: "Immunosuppressive regimen and monitoring",
      points: [
        "**Induction** in hospital: **basiliximab 20 mg IV on day 0 and day 4** for standard risk, or **anti-thymocyte globulin** for high immunological risk. [Standard teaching]",
        "**Standard maintenance** is triple therapy: **tacrolimus + mycophenolate + prednisolone** reduced to about 5 mg daily; some centres withdraw steroids in low-risk patients. [Standard teaching]",
        "**Tacrolimus** is given 12-hourly on a consistent relation to food, adjusted to trough; many centres aim for **about 8-10 ng/mL in the first 3 months and 5-8 ng/mL later**. Follow the transplant centre's written target. [Standard teaching]",
        "**Prescribe tacrolimus by brand name.** Immediate-release and once-daily prolonged-release products are not interchangeable; recheck the trough after any switch. [Standard teaching]",
        "**Mycophenolate mofetil 1 g twice daily** (or enteric-coated sodium 720 mg twice daily): watch for diarrhoea and leucopenia; it is **teratogenic**. [Standard teaching]",
        "**Azathioprine 1-2 mg/kg daily** is the substitute for pregnancy or cost; never combine at full dose with **allopurinol or febuxostat** (fatal marrow suppression). [Standard teaching]",
        "**Sirolimus or everolimus** may be chosen after skin cancer; they cause proteinuria, mouth ulcers, hyperlipidaemia, pneumonitis and poor wound healing. [Standard teaching]",
        "The family physician **never stops or changes** an immunosuppressant alone; phone the transplant team, and if the patient cannot take tablets for a day, arrange admission. [Standard teaching]",
        "Continue a **physiological steroid dose** during illness and increase it for major stress or surgery in long-term users. [Standard teaching]"
      ]
    },
    {
      heading: "Drug interactions - safe prescribing in primary care",
      points: [
        "**Raise tacrolimus (toxicity)**: clarithromycin, erythromycin, fluconazole, itraconazole, voriconazole, diltiazem, verapamil, ritonavir and grapefruit. [Standard teaching]",
        "**Lower tacrolimus (rejection)**: rifampicin, phenytoin, carbamazepine, phenobarbital and St John's wort. [Standard teaching]",
        "**Safer choices**: azithromycin with ECG caution, amlodipine, levetiracetam, paracetamol, beta-lactam antibiotics at renal dose. [Standard teaching]",
        "**Nirmatrelvir-ritonavir** can push tacrolimus to toxic levels within 1-2 days; use **remdesivir** or give it only with a specialist plan to hold tacrolimus. [Standard teaching]",
        "If an interacting drug is unavoidable, the transplant team adjusts the dose and the **trough is checked within 3-5 days of starting and again after stopping**. [Standard teaching]",
        "**Avoid NSAIDs, aminoglycosides, potassium supplements and potassium-rich salt substitutes**; watch potassium on ACE inhibitors, spironolactone and co-trimoxazole. [Standard teaching]",
        "**Ciclosporin** greatly raises statin levels: avoid simvastatin and use a low dose of pravastatin, fluvastatin or rosuvastatin; tacrolimus interacts much less. [Standard teaching]",
        "**Colchicine** with ciclosporin can cause neuromyopathy; treat acute gout with a short rise in prednisolone after discussion. [Standard teaching]"
      ]
    },
    {
      heading: "Infection prevention and treatment",
      points: [
        "**Pneumocystis**: co-trimoxazole **480 mg daily or 960 mg three times a week** for at least 6 months, restarted after rejection treatment; it also protects against Toxoplasma, Nocardia and many UTIs. [Standard teaching]",
        "**CMV risk** is high in donor positive/recipient negative pairs, intermediate in any seropositive recipient and low if both are negative. [TTS CMV Consensus 2025]",
        "**CMV prophylaxis**: valganciclovir **900 mg once daily adjusted to renal function**, usually 6 months for D+/R- and 3 months for seropositive recipients, or pre-emptive PCR monitoring. [Standard teaching]",
        "**CMV disease**: oral valganciclovir **900 mg twice daily** if mild, or IV ganciclovir **5 mg/kg 12-hourly** if severe (both renally adjusted), for at least 2 weeks and until PCR clears. [Standard teaching]",
        "**BK virus**: reduce immunosuppression when plasma DNA stays **above 1,000 copies/mL, exceeds 10,000 copies/mL, or nephropathy is proven**; first cut the antimetabolite dose by at least 50%. [TTS BK Polyomavirus Consensus 2024]",
        "**Tuberculosis**: exclude active disease, then give **isoniazid 300 mg daily with pyridoxine** to candidates and recipients at risk according to the centre's plan. [Standard teaching]",
        "**Active TB**: rifampicin can cut tacrolimus exposure several-fold; specialists use **rifabutin** or a rifamycin-sparing regimen with frequent troughs. Notify on Ni-kshay. [Standard teaching]",
        "**UTI** is the commonest bacterial infection; treat symptomatic infection by culture, and do **not** treat asymptomatic bacteriuria after the first 2 months. [Standard teaching]",
        "**Dengue, malaria and enteric fever** are treated on standard lines, with closer review, level checks and early admission. [Standard teaching]"
      ]
    },
    {
      heading: "Vaccination",
      points: [
        "**Vaccinate before transplantation** whenever possible: response is better, and live vaccines are possible only then, at least **4 weeks before** surgery. [Standard teaching]",
        "**All live vaccines are contraindicated after transplant**: MMR, varicella, BCG, oral polio, yellow fever, oral typhoid, nasal influenza, live zoster, **live hepatitis A and live JE (SA 14-14-2)** - the last two are widely sold in India, so read the vial. [Standard teaching]",
        "**Inactivated vaccines** restart at **3-6 months**; influenza can be given from 1 month during an outbreak. They do not cause rejection. [Standard teaching]",
        "**Influenza (injectable)** every year for the patient and all household contacts. [Standard teaching]",
        "**Pneumococcal**: one dose of **PCV20**, or PCV13/PCV15 followed by **PPSV23 at least 8 weeks later**. [Standard teaching]",
        "**Hepatitis B**: double-dose schedule before transplant; check **anti-HBs yearly** and boost if below **10 mIU/mL**. [Standard teaching]",
        "**Recombinant zoster vaccine**: two doses IM, 2-6 months apart, or 1-2 months apart in the immunosuppressed. It is not live. [Standard teaching]",
        "Also give **Td/Tdap, COVID-19, HPV (3 doses if eligible), typhoid conjugate and inactivated hepatitis A** as indicated. [Standard teaching]",
        "**Household contacts** may receive MMR and varicella, but not oral polio vaccine. A recipient bitten by an animal needs a full rabies vaccine course, with **immunoglobulin for category II as well as category III** wounds. [Standard teaching]",
        "After **chickenpox or measles exposure** in a non-immune recipient, call the team the same day for immunoglobulin or antiviral cover. [Standard teaching]"
      ]
    },
    {
      heading: "Emergency and inpatient care",
      points: [
        "**Admit** for fever of 38 C or more with any systemic sign, AKI, persistent vomiting, suspected rejection, sepsis, new neurological signs or inability to take tablets. [Standard teaching]",
        "**Septic recipient**: cultures, broad-spectrum antibiotic within 1 hour, fluids, lactate, and **stress-dose hydrocortisone (50 mg IV 6-hourly) if shocked** on long-term steroids. [Standard teaching]",
        "In **life-threatening infection** the team usually stops mycophenolate first, reduces the calcineurin inhibitor and keeps the steroid. [Standard teaching]",
        "**Acute T-cell-mediated rejection**: after biopsy, **methylprednisolone 500 mg IV daily for 3 days**; anti-thymocyte globulin for severe or steroid-resistant disease. [Standard teaching]",
        "**Antibody-mediated rejection**: plasma exchange, IV immunoglobulin and optimised baseline drugs in a transplant unit. [Standard teaching]",
        "**Sudden anuria** early after surgery means thrombosis, obstruction or a urine leak until urgent Doppler ultrasound proves otherwise. [Standard teaching]",
        "**Hyperkalaemia of 6.5 mmol/L or more or ECG change**: IV calcium, insulin with glucose and transfer; see the Hyponatraemia and hyperkalaemia topic. [Standard teaching]",
        "Convert to an **approved IV or sublingual route** only on specialist advice; IV tacrolimus dose is far lower than oral. [Standard teaching]"
      ]
    },
    {
      heading: "Long-term problems - heart, metabolic, bone and cancer",
      points: [
        "**BP target under 130/80 mmHg**; a dihydropyridine such as **amlodipine 5-10 mg** or an ARB is first line. Use an ARB for proteinuria once the graft is stable, checking creatinine and potassium. [Standard teaching]",
        "**Post-transplant diabetes** is diagnosed only after discharge on stable immunosuppression; **OGTT** is the most sensitive test and **HbA1c misses cases in the early months** because of anaemia and new red cells. [Standard teaching]",
        "Manage it with diet, metformin if eGFR allows, a DPP-4 inhibitor (linagliptin needs no renal change) or insulin; **SGLT2 inhibitors** are used in selected stable recipients with warning about genital and urinary infection. [Standard teaching]",
        "**Statin** for most adult recipients, checked for ciclosporin interaction. [Standard teaching]",
        "**Cancer** risk is raised about 2-4-fold overall and far more for **squamous cell skin cancer**: sun protection, yearly skin check, cervical screening, and age-appropriate breast and bowel screening. [Standard teaching]",
        "**PTLD** is an **EBV-driven B-cell** disease presenting with fever, nodes, tonsil or gut masses; first step is reducing immunosuppression, then rituximab-based therapy. [Standard teaching]",
        "**Bone disease**: steroid osteoporosis, persistent hyperparathyroidism and vitamin D deficiency; check calcium, phosphate, PTH and vitamin D and consider DXA. [Standard teaching]",
        "**Anaemia, erythrocytosis and gout** are common; post-transplant erythrocytosis (haematocrit over 51%) responds to an ACE inhibitor or ARB. [Standard teaching]"
      ]
    },
    {
      heading: "Pregnancy, contraception and other special situations",
      points: [
        "**Fertility returns within weeks to months**; start contraception before discharge. Progestogen-only methods and intrauterine devices are suitable; avoid oestrogen if hypertensive or thrombotic. [Standard teaching]",
        "Plan pregnancy **at least 1 year after transplant** with stable function (creatinine ideally under 1.5 mg/dL), minimal proteinuria, controlled BP and no recent rejection. [Standard teaching]",
        "**Stop mycophenolate at least 6 weeks before conception** and change to azathioprine; stop mTOR and ACE inhibitors or ARBs. Tacrolimus, azathioprine and prednisolone continue. [Standard teaching]",
        "**Children**: growth failure, adherence at adolescence and primary EBV/CMV infection dominate; plan transfer to adult care early. [Standard teaching]",
        "**Older recipients** reject less but die more of infection and heart disease, so lighter immunosuppression is often chosen. [Standard teaching]",
        "**Travel**: carry double medicines in hand luggage and a summary letter; no yellow fever vaccine; check antimalarials for interactions. [Standard teaching]",
        "**Dental and surgical procedures**: continue immunosuppression, avoid clarithromycin and NSAIDs, and plan steroid cover. [Standard teaching]"
      ]
    },
    {
      heading: "Follow-up, latest updates and exam angle",
      points: [
        "**Typical laboratory schedule**: about twice weekly in month 1, weekly to month 3, monthly to 1 year, then **every 2-3 months for life**; urine protein and lipids at least yearly. [Standard teaching]",
        "**At each visit**: missed doses, BP, weight, graft, creatinine, potassium, CBC, glucose, trough, urine, vaccine status and contraception. [Standard teaching]",
        "**CMV update**: the fourth international consensus, published in 2025, gives an expanded role to **letermovir** and to immune monitoring for tailoring prophylaxis in seropositive kidney recipients. [TTS CMV Consensus 2025]",
        "**BK update**: the second consensus links screening to clear viral-load triggers and makes **reduction of immunosuppression** the primary treatment. [TTS BK Polyomavirus Consensus 2024]",
        "**Post-transplant diabetes update**: the third international consensus report was published in 2024 as expert opinion rather than graded recommendations. [International PTDM Consensus 2024]",
        "**Classic viva**: 'A transplant patient on tacrolimus is given clarithromycin' - expect toxicity, AKI and hyperkalaemia; stop, measure the trough and use azithromycin or doxycycline instead. [Standard teaching]",
        "**Common mistakes**: giving a live vaccine, treating a creatinine rise as 'normal for a transplant', stopping steroids abruptly, and starting rifampicin without a call. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Immunosuppressants: dose, monitoring and toxicity",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Tacrolimus",
          "Oral, 12-hourly; start about 0.1 mg/kg/day in 2 doses at the centre",
          "Lifelong; adjust to 12-hour trough (often 5-8 ng/mL after 3 months)",
          "Nephrotoxicity, tremor, diabetes, hyperkalaemia, low magnesium, alopecia"
        ],
        [
          "Ciclosporin",
          "Oral, 12-hourly; maintenance about 3-5 mg/kg/day",
          "Lifelong; trough or 2-hour level",
          "Nephrotoxicity, hypertension, gum hypertrophy, hirsutism, statin interaction"
        ],
        [
          "Mycophenolate mofetil",
          "1 g oral twice daily",
          "Lifelong; reduce for leucopenia or diarrhoea",
          "Diarrhoea, leucopenia, CMV; contraindicated in pregnancy"
        ],
        [
          "Azathioprine",
          "1-2 mg/kg oral once daily",
          "Lifelong alternative; check CBC and LFT",
          "Marrow suppression (TPMT/NUDT15), hepatitis; avoid allopurinol and febuxostat"
        ],
        [
          "Prednisolone",
          "Tapered to about 5 mg oral daily",
          "Lifelong or early withdrawal by protocol",
          "Diabetes, osteoporosis, cataract; never stop abruptly"
        ],
        [
          "Sirolimus",
          "1-5 mg oral once daily",
          "Adjusted to trough",
          "Proteinuria, mouth ulcers, hyperlipidaemia, pneumonitis, slow healing"
        ],
        [
          "Basiliximab",
          "20 mg IV on day 0 and day 4",
          "Induction only",
          "Rare hypersensitivity"
        ]
      ]
    },
    {
      heading: "Interactions that a family physician must recognise",
      columns: [
        "Problem to treat",
        "Avoid",
        "Effect on graft",
        "Prefer"
      ],
      rows: [
        [
          "Chest or throat infection",
          "Clarithromycin, erythromycin",
          "Tacrolimus rises: AKI",
          "Amoxicillin, azithromycin, doxycycline"
        ],
        [
          "Fungal infection",
          "Systemic fluconazole or itraconazole without dose plan",
          "Tacrolimus rises",
          "Topical therapy; terbinafine if eGFR allows"
        ],
        [
          "Tuberculosis",
          "Rifampicin without specialist plan",
          "Tacrolimus falls: rejection",
          "Rifabutin-based or rifamycin-sparing regimen"
        ],
        [
          "Epilepsy",
          "Phenytoin, carbamazepine, phenobarbital",
          "Tacrolimus falls: rejection",
          "Levetiracetam (renal dose)"
        ],
        [
          "Hypertension",
          "Diltiazem, verapamil without level checks",
          "Tacrolimus rises",
          "Amlodipine"
        ],
        [
          "Pain or gout",
          "NSAIDs; allopurinol with azathioprine",
          "AKI; marrow failure",
          "Paracetamol; short prednisolone rise"
        ],
        [
          "COVID-19",
          "Nirmatrelvir-ritonavir without a plan",
          "Severe tacrolimus toxicity",
          "Remdesivir"
        ]
      ]
    },
    {
      heading: "Infection by time after transplant",
      columns: [
        "Period",
        "Typical infections",
        "Prevention"
      ],
      rows: [
        [
          "Under 1 month",
          "Wound, urinary, line and chest infection; donor-derived infection",
          "Early catheter and stent removal, hand hygiene"
        ],
        [
          "1-6 months",
          "CMV, Pneumocystis, BK virus, EBV, Toxoplasma, Listeria, Nocardia, TB, fungi",
          "Co-trimoxazole, valganciclovir, BK screening, isoniazid where indicated"
        ],
        [
          "Over 6 months",
          "Pneumonia, UTI, zoster, late CMV, TB, Cryptococcus, skin infection",
          "Vaccines, prophylaxis after rejection treatment, safe food and water"
        ]
      ]
    },
    {
      heading: "Vaccines after kidney transplantation",
      columns: [
        "Vaccine",
        "After transplant",
        "Note"
      ],
      rows: [
        [
          "Influenza, injectable",
          "Yes, yearly",
          "From 1 month in an outbreak, otherwise 3-6 months"
        ],
        [
          "Pneumococcal",
          "Yes",
          "PCV20 once, or PCV13/15 then PPSV23"
        ],
        [
          "Hepatitis B",
          "Yes",
          "Check anti-HBs yearly; boost under 10 mIU/mL"
        ],
        [
          "Recombinant zoster",
          "Yes",
          "Two doses, not live"
        ],
        [
          "Typhoid conjugate, inactivated hepatitis A, inactivated JE",
          "Yes",
          "Choose the inactivated product"
        ],
        [
          "MMR, varicella, BCG, OPV, yellow fever",
          "No",
          "Give before transplant, at least 4 weeks earlier"
        ],
        [
          "Live hepatitis A, live JE, oral typhoid, nasal influenza",
          "No",
          "Common error in India: read the label"
        ]
      ]
    },
    {
      heading: "Rising creatinine: telling the causes apart",
      columns: [
        "Cause",
        "Clue",
        "Key test"
      ],
      rows: [
        [
          "Dehydration",
          "Diarrhoea, postural drop",
          "Improves with fluids"
        ],
        [
          "Calcineurin inhibitor toxicity",
          "New macrolide or azole, tremor",
          "High trough"
        ],
        [
          "Acute rejection",
          "Missed doses, rifampicin, often silent",
          "Biopsy; donor-specific antibody"
        ],
        [
          "BK virus nephropathy",
          "First 2 years, bland urine or decoy cells",
          "Plasma BK PCR; SV40 on biopsy"
        ],
        [
          "Obstruction",
          "Falling urine, prostate, lymphocele",
          "Ultrasound"
        ],
        [
          "Renal artery stenosis",
          "Resistant hypertension, ACE inhibitor-related rise",
          "Doppler, then angiography"
        ],
        [
          "Recurrent glomerular disease",
          "New proteinuria or haematuria",
          "Urine ACR, biopsy"
        ]
      ]
    }
  ],
  redFlags: [
    "Fever of 38 C or more, or feeling unwell without fever, at any time after transplant",
    "Creatinine 20-25% or more above the patient's own baseline",
    "Missed immunosuppression, or vomiting or diarrhoea that prevents absorption",
    "Graft pain or swelling, sudden fall in urine output or anuria",
    "Seizure, confusion, severe headache or visual change on tacrolimus",
    "Breathlessness or oxygen saturation under 94% - think Pneumocystis, CMV, TB or overload",
    "Potassium 6.5 mmol/L or more, or any ECG change",
    "Chickenpox, shingles or measles, or exposure in a non-immune recipient"
  ],
  pearls: [
    "**Compare with baseline, not the normal range**: a creatinine of 1.4 mg/dL is an emergency if last month it was 1.0.",
    "**Clarithromycin raises, rifampicin ruins**: one causes toxicity, the other rejection.",
    "**BK looks like rejection but is treated the opposite way** - less immunosuppression.",
    "**Live = leave it out** after transplant; in India check hepatitis A and JE vials.",
    "**Diarrhoea raises tacrolimus** and drops volume, so it hits the kidney twice.",
    "**CMV comes after the tablets stop**: think of it in the months after valganciclovir ends.",
    "**Azathioprine plus allopurinol = aplasia.**",
    "**ADPKD and Alport do not recur; FSGS can recur within days.**"
  ],
  mcqs: [
    {
      id: "renal-urology-renal-transplant-followup-q1",
      stem: "A 42-year-old man, 2 years after a kidney transplant, takes tacrolimus, mycophenolate and prednisolone. Five days after starting clarithromycin for a sore throat he has tremor; creatinine has risen from 1.1 to 1.9 mg/dL and potassium is 5.9 mmol/L. What is the most likely cause?",
      options: [
        "Acute T-cell-mediated rejection",
        "Tacrolimus toxicity from CYP3A4 inhibition",
        "BK virus nephropathy",
        "Mycophenolate-induced interstitial nephritis"
      ],
      answer: 1,
      explanation: "Clarithromycin inhibits CYP3A4 and P-glycoprotein, so tacrolimus rises, causing tremor, afferent vasoconstriction and hyperkalaemia. Rejection follows low levels, BK nephropathy is subacute with viraemia, and mycophenolate typically causes diarrhoea and leucopenia rather than nephrotoxicity.",
      difficulty: "easy"
    },
    {
      id: "renal-urology-renal-transplant-followup-q2",
      stem: "Which vaccine can safely be given to a stable patient 8 months after kidney transplantation?",
      options: [
        "Live attenuated Japanese encephalitis vaccine",
        "Varicella vaccine",
        "Yellow fever vaccine",
        "Recombinant zoster vaccine"
      ],
      answer: 3,
      explanation: "Recombinant zoster vaccine contains an adjuvanted glycoprotein, not live virus, and is suitable for immunosuppressed adults. Varicella, yellow fever and SA 14-14-2 Japanese encephalitis vaccines are live and are contraindicated after transplantation.",
      difficulty: "easy"
    },
    {
      id: "renal-urology-renal-transplant-followup-q3",
      stem: "Ten months after transplant a patient has a slow creatinine rise. Biopsy shows tubular intranuclear inclusions with positive SV40 staining. What is the primary treatment?",
      options: [
        "Reduce maintenance immunosuppression",
        "Pulse methylprednisolone 500 mg for 3 days",
        "IV ganciclovir 5 mg/kg twice daily",
        "Plasma exchange with IV immunoglobulin"
      ],
      answer: 0,
      explanation: "SV40-positive inclusions prove BK polyomavirus nephropathy, and restoring antiviral immunity by reducing immunosuppression is the primary treatment. Pulse steroid would worsen viral replication, ganciclovir acts on CMV and not BK virus, and plasma exchange is for antibody-mediated rejection.",
      difficulty: "moderate"
    },
    {
      id: "renal-urology-renal-transplant-followup-q4",
      stem: "A transplant recipient on tacrolimus develops tuberculous lymphadenitis. Which problem most needs planning before treatment starts?",
      options: [
        "Isoniazid will raise mycophenolate to toxic levels",
        "Pyrazinamide will cause graft thrombosis",
        "Rifampicin will lower tacrolimus and risk rejection",
        "Ethambutol will block tacrolimus absorption"
      ],
      answer: 2,
      explanation: "Rifampicin strongly induces CYP3A4 and P-glycoprotein and can reduce tacrolimus exposure several-fold, so rifabutin or a rifamycin-sparing regimen with frequent troughs is planned. The other drugs do not have the interactions described, although ethambutol needs renal dose adjustment.",
      difficulty: "moderate"
    },
    {
      id: "renal-urology-renal-transplant-followup-q5",
      stem: "A 28-year-old woman, 18 months after transplant with creatinine 1.1 mg/dL, wants to conceive. She takes tacrolimus, mycophenolate, prednisolone and telmisartan. What is the best advice?",
      options: [
        "Stop tacrolimus and continue mycophenolate",
        "Change mycophenolate to azathioprine at least 6 weeks before conception and stop telmisartan",
        "Continue all drugs because the graft is the priority",
        "Avoid pregnancy permanently after transplantation"
      ],
      answer: 1,
      explanation: "Mycophenolate causes ear, facial and other malformations and must be changed to azathioprine at least 6 weeks before conception, while ARBs harm the fetal kidney. Tacrolimus and prednisolone continue, and pregnancy is reasonable after 1 year with stable function, so a permanent ban is wrong.",
      difficulty: "moderate"
    }
  ],
  theory: [
    {
      id: "renal-urology-renal-transplant-followup-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 45-year-old man who had a kidney transplant 3 years ago attends your clinic for regular care. Discuss the role of the family physician in long-term follow-up, including immunosuppression, infections, drug interactions and vaccination.",
      openingLines: [
        "A kidney transplant recipient has CKD with suffix T and needs lifelong shared care between the transplant unit and the family physician.",
        "My aims are to keep immunosuppression uninterrupted, detect graft dysfunction and infection early, prescribe safely, vaccinate and reduce cardiovascular and cancer risk."
      ],
      answer: [
        {
          heading: "Assessment at each visit",
          points: [
            "Transplant date, donor, baseline creatinine, doses, missed tablets and new drugs.",
            "BP, weight, graft palpation, skin, nodes, mouth and fistula arm.",
            "Creatinine, potassium, CBC, glucose, urine and **12-hour tacrolimus trough**."
          ]
        },
        {
          heading: "Immunosuppression",
          points: [
            "Tacrolimus, mycophenolate and prednisolone: name one key toxicity of each.",
            "Never stop or change alone; prescribe by brand; steroid cover in illness."
          ]
        },
        {
          heading: "Drug interactions",
          points: [
            "Clarithromycin, azoles, diltiazem and ritonavir **raise** tacrolimus.",
            "Rifampicin, phenytoin and carbamazepine **lower** it.",
            "Avoid NSAIDs; avoid allopurinol with azathioprine."
          ]
        },
        {
          heading: "Infections by time",
          points: [
            "Under 1 month: surgical and hospital.",
            "1-6 months: CMV, Pneumocystis, BK virus, TB.",
            "Over 6 months: community infection, zoster, TB. Fever needs same-day assessment."
          ]
        },
        {
          heading: "Vaccination",
          points: [
            "Inactivated: influenza, pneumococcal, hepatitis B, recombinant zoster, Td, COVID-19.",
            "No live vaccines: MMR, varicella, yellow fever, BCG, OPV, live hepatitis A and live JE."
          ]
        },
        {
          heading: "Long-term risk",
          points: [
            "BP under 130/80 mmHg, statin, diabetes screening, bone health, skin and cervical cancer checks, contraception."
          ]
        },
        {
          heading: "When to refer",
          points: [
            "Creatinine up 20-25%, fever, graft pain, anuria, neurological signs, or cannot take tablets."
          ]
        }
      ],
      mustDraw: [
        "Timeline of infections after transplant",
        "Two-column table of drugs that raise and lower tacrolimus"
      ],
      markSplit: [
        {
          part: "Definition and assessment",
          marks: 2
        },
        {
          part: "Immunosuppression and interactions",
          marks: 3
        },
        {
          part: "Infections",
          marks: 2
        },
        {
          part: "Vaccination",
          marks: 2
        },
        {
          part: "Long-term risk and referral",
          marks: 1
        }
      ],
      keywords: [
        "tacrolimus trough",
        "CMV",
        "live vaccines",
        "rejection",
        "shared care"
      ]
    },
    {
      id: "renal-urology-renal-transplant-followup-t2",
      paper: "I",
      kind: "chart-flow",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Draw a flow chart for the approach to a rising creatinine in a kidney transplant recipient.",
      openingLines: [
        "A creatinine 20-25% or more above the patient's baseline is graft dysfunction until proved otherwise.",
        "The order is volume, drugs, urine infection, obstruction, virus, then biopsy for rejection."
      ],
      answer: [
        {
          heading: "Step 1 - same day",
          points: [
            "Repeat creatinine and potassium; volume status, BP, graft tenderness and new drugs."
          ]
        },
        {
          heading: "Step 2 - easy causes",
          points: [
            "Correct dehydration; stop NSAID or interacting drug; **tacrolimus trough**; urine culture."
          ]
        },
        {
          heading: "Step 3 - imaging and virology",
          points: [
            "Doppler ultrasound for obstruction and perfusion; plasma BK and CMV PCR."
          ]
        },
        {
          heading: "Step 4 - biopsy at the transplant unit",
          points: [
            "T-cell rejection: methylprednisolone 500 mg for 3 days.",
            "Antibody-mediated: plasma exchange and IVIG.",
            "BK nephropathy: reduce immunosuppression."
          ]
        }
      ],
      mustDraw: [
        "Flow chart ending in biopsy with three treatment arms"
      ],
      markSplit: [
        {
          part: "Definition and bedside steps",
          marks: 2
        },
        {
          part: "Investigations",
          marks: 1.5
        },
        {
          part: "Biopsy arms and treatment",
          marks: 1.5
        }
      ],
      keywords: [
        "graft dysfunction",
        "BK virus",
        "biopsy",
        "Banff"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "KDIGO Clinical Practice Guideline for the Care of Kidney Transplant Recipients, 2009",
    "The Second International Consensus Guidelines on the Management of BK Polyomavirus in Kidney Transplantation, Transplantation 2024",
    "The Fourth International Consensus Guidelines on the Management of Cytomegalovirus in Solid Organ Transplantation, Transplantation 2025",
    "International consensus on post-transplantation diabetes mellitus, Nephrology Dialysis Transplantation 2024",
    "NOTTO Annual Report 2024-25, Ministry of Health and Family Welfare",
    "Transplantation of Human Organs and Tissues Act 1994 (amended 2011) and Rules 2014"
  ]
});

topics.push({
  id: "renal-urology-polycystic-kidney",
  title: "Polycystic Kidney Disease and Renal Cysts",
  oneLiner: "**Autosomal dominant polycystic kidney disease (ADPKD)** is the commonest inherited kidney disease, caused mainly by **PKD1 or PKD2** variants, in which **bilateral cysts slowly enlarge the kidneys** and cause **early hypertension, haematuria, pain and kidney failure in mid to late adult life**; care rests on **family screening by age-specific ultrasound criteria, tight BP control with an ACE inhibitor or ARB, and tolvaptan for rapid progressors**.",
  frequency: "less-common",
  keywords: [
    "ADPKD",
    "autosomal dominant polycystic kidney disease",
    "ARPKD",
    "PKD1",
    "PKD2",
    "polycystin",
    "tolvaptan",
    "Mayo imaging classification",
    "total kidney volume",
    "Pei ultrasound criteria",
    "berry aneurysm",
    "subarachnoid haemorrhage",
    "polycystic liver disease",
    "cyst infection",
    "cyst haemorrhage",
    "simple renal cyst",
    "Bosniak classification",
    "tuberous sclerosis",
    "von Hippel-Lindau",
    "PROPKD score"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**ADPKD** is an inherited disorder with progressive bilateral renal cysts, kidney enlargement and features outside the kidney; it is a **systemic disease**, not only a kidney disease. [Standard teaching]",
        "It affects roughly **1 in 1,000 to 1 in 2,500 people** worldwide, all ethnic groups and both sexes equally, and many are undiagnosed. [Standard teaching]",
        "It accounts for about **5-10% of patients with kidney failure** in most countries; Indian population figures are limited because there is no national ADPKD registry. [Standard teaching]",
        "**Simple renal cysts** are acquired, benign and common with age - present in about a quarter to a third of people over 50 - and must not be labelled polycystic kidneys. [Standard teaching]",
        "**ARPKD** is a rare childhood disease (about 1 in 20,000 births) with large echogenic kidneys and **congenital hepatic fibrosis**. [Standard teaching]",
        "About half of people with ADPKD reach kidney failure by around **age 60**, but the range is wide even inside one family. [Standard teaching]"
      ]
    },
    {
      heading: "Genetics and risk factors for progression",
      points: [
        "Inheritance is **autosomal dominant**: each child of an affected parent has a **50% risk**, and males and females are equally affected. [Standard teaching]",
        "**PKD1 (chromosome 16, polycystin-1)** causes about 75-80% and gives earlier, larger cysts, with kidney failure at a mean of about 55-60 years. [Standard teaching]",
        "**PKD2 (chromosome 4, polycystin-2)** causes about 15% and is milder, with kidney failure in the 70s. [Standard teaching]",
        "Rare genes include **GANAB, DNAJB11, ALG9 and IFT140**, usually with atypical or mild disease. [Standard teaching]",
        "**No family history in 10-25%**: new variant, mosaicism, mild disease in a parent, a parent who died early, or unknown parentage. [Standard teaching]",
        "**Faster progression** goes with a truncating PKD1 variant, male sex, **hypertension before 35**, haematuria or other urological event before 35, large kidney volume and albuminuria. [Standard teaching]",
        "Modifiable factors are **uncontrolled BP, high salt intake, obesity, smoking and low fluid intake**. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism - why cysts grow",
      points: [
        "Polycystins sit on the **primary cilium** of tubular cells, where they sense flow and control **intracellular calcium**. [Standard teaching]",
        "Loss of function follows a **two-hit or threshold model**: an inherited variant plus a second somatic loss, so only a small share of nephrons form cysts. [Standard teaching]",
        "Low intracellular calcium raises **cyclic AMP**, which drives cell division and **chloride secretion through CFTR**; fluid follows and the cyst grows. [Standard teaching]",
        "**Vasopressin acting on V2 receptors** in the collecting duct is the main stimulus for cyclic AMP - the reason for **high water intake and tolvaptan**. [Standard teaching]",
        "Cysts compress nearby vessels, causing local ischaemia and **renin-angiotensin activation**, so **hypertension comes before the eGFR falls**. [Standard teaching]",
        "Surviving nephrons **hyperfilter**, so eGFR stays normal for decades while kidney volume climbs; volume is therefore the better early marker. [Standard teaching]",
        "Polycystins are also present in vascular smooth muscle and bile ducts, explaining **aneurysms, valve disease and liver cysts**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification and risk staging",
      points: [
        "Write the diagnosis as **ADPKD (gene if known), CKD G and A stage, and Mayo class**. [Standard teaching]",
        "The **Mayo Imaging Classification** uses height-adjusted total kidney volume (TKV) and age: class **1A is slowest and 1E fastest**; it applies to typical diffuse disease (class 1), and class 2 is atypical. [Standard teaching]",
        "KDIGO recommends the Mayo classification to predict future decline in kidney function and the timing of kidney failure. [KDIGO ADPKD 2025]",
        "**Rapid progression** is shown by **Mayo class 1C to 1E**, or by an eGFR fall of **3 mL/min/1.73 m2 or more per year**. [KDIGO ADPKD 2025]",
        "The **PROPKD score (0-9)** uses sex, hypertension before 35, urological event before 35 and gene type; a score **over 6** predicts kidney failure before age 60. [Standard teaching]",
        "**Bosniak classification** (I, II, IIF, III, IV) grades single complex cysts for cancer risk on contrast CT or MRI; it is **not** a staging for ADPKD. [Standard teaching]",
        "Causes of multiple cysts group into **inherited** (ADPKD, ARPKD, tuberous sclerosis, von Hippel-Lindau), **acquired** (simple cysts, dialysis-associated) and **developmental** (multicystic dysplastic kidney, medullary sponge kidney). [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "Many are found by chance on ultrasound, by family screening, or during work-up of **hypertension before 40**. [Standard teaching]",
        "**Hypertension** is the commonest early finding, present in over half before any fall in eGFR, at a mean age of about 30. [Standard teaching]",
        "**Flank or back pain** is the commonest symptom: chronic dull ache from size, or acute pain from **cyst bleeding, infection or a stone**. [Standard teaching]",
        "**Visible haematuria** occurs in about 40% at some time, usually from cyst rupture, and settles within a week with rest. [Standard teaching]",
        "**Nocturia, polyuria and thirst** come from an early concentrating defect. [Standard teaching]",
        "**Early satiety, fullness and breathlessness** suggest a massive polycystic liver. [Standard teaching]",
        "Ask for a **three-generation family history**: dialysis, transplant, 'big kidneys', sudden death or **brain haemorrhage before 50**. [Standard teaching]",
        "A **thunderclap headache** is subarachnoid haemorrhage until excluded, even if BP is normal. [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "**Bilateral ballotable, irregular flank masses** that move with respiration are typical in established disease.",
        "**Nodular hepatomegaly** without jaundice or signs of liver failure indicates polycystic liver.",
        "Measure **BP in every patient and every at-risk relative**, including children from about 5 years.",
        "Listen for a **mid-systolic click and late systolic murmur** (mitral valve prolapse, up to about a quarter) or aortic regurgitation.",
        "Check for **inguinal, incisional and umbilical hernias**, which are more common than in other kidney disease.",
        "Look for **other syndromes**: facial angiofibromas, ash-leaf macules and shagreen patch (tuberous sclerosis); retinal or cerebellar haemangioblastoma (von Hippel-Lindau).",
        "**Pallor is late**: haemoglobin is often better preserved than in other CKD because cyst tissue makes erythropoietin."
      ]
    },
    {
      heading: "Differential diagnosis of renal cysts",
      points: [
        "**Simple cysts**: older patient, few cysts, normal-sized kidneys, normal function and no family history. [Standard teaching]",
        "**Acquired cystic disease**: long-standing CKD or dialysis with **small** kidneys and many small cysts, and a raised risk of renal cell carcinoma. [Standard teaching]",
        "**Tuberous sclerosis**: cysts with **fat-containing angiomyolipomas**, skin signs, epilepsy; TSC2 lies next to PKD1 and both may be deleted together. [Standard teaching]",
        "**Von Hippel-Lindau**: cysts with **clear cell carcinoma**, phaeochromocytoma, haemangioblastoma and pancreatic cysts. [Standard teaching]",
        "**ARPKD**: infant or child, parents' scans normal, portal hypertension from hepatic fibrosis. [Standard teaching]",
        "**Autosomal dominant tubulointerstitial kidney disease**: normal or small kidneys, few cysts, bland urine, early gout. [Standard teaching]",
        "**Medullary sponge kidney**: papillary ectasia with stones and normal function; **hydronephrosis** can mimic cysts on a poor scan. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and diagnostic criteria",
      points: [
        "**Ultrasound KUB** is the first test: cheap, safe and good enough from age 15-40 upward for most families. [Standard teaching]",
        "**With a positive family history** use the age-specific criteria: **age 15-39, three or more cysts in total; age 40-59, two or more in each kidney; age 60 and over, four or more in each kidney**. [Standard teaching]",
        "**To exclude**: fewer than two cysts at age 40 or over excludes ADPKD in an at-risk relative. A normal scan **before 40 does not fully exclude PKD2 disease**. [Standard teaching]",
        "**MRI** is more sensitive: more than 10 cysts in total supports the diagnosis and fewer than 5 excludes it in an at-risk young adult - useful for a **potential kidney donor**. [Standard teaching]",
        "**Without family history**, bilateral enlarged kidneys with more than about 10 cysts in each and no other syndrome make ADPKD likely; consider genetic testing. [Standard teaching]",
        "**Genetic testing** helps when imaging is unclear, there is no family history, disease is very early or atypical, a young relative wants to donate, or reproductive testing is planned. [Standard teaching]",
        "**Baseline tests**: creatinine with eGFR, urine ACR and microscopy, electrolytes, uric acid, lipids, CBC and LFT. Heavy proteinuria (over 1 g/day) is unusual and suggests a second glomerular disease. [Standard teaching]",
        "**CT or MRI total kidney volume** gives the Mayo class; **non-contrast CT** is best for stones, and **FDG PET-CT** is the most sensitive test for an infected cyst. [Standard teaching]",
        "Request an **echocardiogram** only for a murmur, symptoms or a family history of aortic disease. [Standard teaching]"
      ]
    },
    {
      heading: "Management in the OPD - BP and lifestyle",
      points: [
        "**Age 18-49, CKD G1-G2 and BP above 130/85 mmHg**: aim for home BP of **110/75 mmHg or less** if tolerated. [KDIGO ADPKD 2025]",
        "**Age 50 or over**: aim for a standardised office **systolic below 120 mmHg** if tolerated. [KDIGO ADPKD 2025]",
        "**ACE inhibitor or ARB first**, titrated to the maximum tolerated dose; for example **telmisartan 40-80 mg daily** or **ramipril 2.5-10 mg daily**. Never combine the two. [Standard teaching]",
        "Check **creatinine and potassium at 2-4 weeks**; accept a creatinine rise under 30%. [Standard teaching]",
        "Second choice is a **thiazide-like diuretic, calcium channel blocker or beta-blocker** according to other conditions; diuretics may raise vasopressin and uric acid. [Standard teaching]",
        "**Diet**: sodium under **2 g/day** (about 5 g salt), protein **0.8-1 g/kg/day**, and at least **2 litres of water daily** unless fluid is restricted for low eGFR or heart failure. [KDIGO ADPKD 2025]",
        "Keep a **healthy weight, stop smoking and exercise**; advise against contact sport if kidneys or liver are very large. [Standard teaching]",
        "**Statin** according to CKD and cardiovascular risk (see the Chronic kidney disease topic). [Standard teaching]",
        "**SGLT2 inhibitors, mTOR inhibitors and metformin are not established treatments to slow cyst growth**; use SGLT2 inhibitors or metformin only for another proven indication and with specialist advice. [Standard teaching]"
      ]
    },
    {
      heading: "Tolvaptan and specialist treatment",
      points: [
        "**Tolvaptan is recommended for adults with eGFR 25 mL/min/1.73 m2 or more who are at risk of rapid progression**. [KDIGO ADPKD 2025]",
        "It is a **vasopressin V2 receptor antagonist** that lowers cyclic AMP; the TEMPO 3:4 and REPRISE trials showed slower eGFR decline, not cure. [Standard teaching]",
        "**Dose**: start **45 mg on waking and 15 mg 8 hours later**, then 60/30 mg and 90/30 mg at weekly or longer steps if tolerated. [Standard teaching]",
        "**Aquaresis** is expected: thirst, polyuria (often over 5 litres daily) and nocturia; the patient must have free access to water and **stop on sick days**. [Standard teaching]",
        "**Liver injury**: check LFT at baseline, **monthly for 18 months, then every 3 months**; stop and refer for raised transaminases or jaundice. [KDIGO ADPKD 2025]",
        "**Avoid** in liver disease (other than liver cysts), pregnancy, breastfeeding, hypovolaemia, hypernatraemia, urinary obstruction, inability to sense thirst and with **strong CYP3A4 inhibitors**. [Standard teaching]",
        "In India low-dose tolvaptan tablets are sold for hyponatraemia; **cost, tablet strength and monitoring** limit use for ADPKD, so a nephrologist should start it. [Standard teaching]",
        "**Kidney failure**: transplantation is the treatment of choice and ADPKD **does not recur** in the graft; both haemodialysis and peritoneal dialysis are possible. [Standard teaching]"
      ]
    },
    {
      heading: "Acute complications and inpatient care",
      points: [
        "**Cyst haemorrhage**: rest, fluids and paracetamol; usually settles in 2-7 days. Hold ACE inhibitor, diuretic, tolvaptan and antiplatelets while bleeding or volume-depleted, and scan if it lasts over a week. [Standard teaching]",
        "**Severe bleeding**: admit, cross-match and consider **tranexamic acid at renal dose** and embolisation; avoid clots causing retention. [Standard teaching]",
        "**Cyst infection**: fever 38 C or more, localised flank or right upper quadrant pain and raised CRP; **urine culture can be negative**, so take blood cultures. [Standard teaching]",
        "Use **lipid-soluble antibiotics that enter cysts**: **ciprofloxacin 500 mg twice daily or co-trimoxazole 960 mg twice daily**, renal dose and culture-guided, for **4-6 weeks**. Start with IV ceftriaxone or a carbapenem if septic, given Indian fluoroquinolone resistance. [Standard teaching]",
        "**Drain** large infected cysts over about 5 cm or any that fail to respond in 3-5 days. [Standard teaching]",
        "**Stones** occur in about 20-25%, commonly **uric acid** and calcium oxalate, helped by low urine pH and stasis; image with non-contrast CT. [Standard teaching]",
        "**Avoid NSAIDs** for pain and avoid urethral instrumentation unless essential. [Standard teaching]",
        "**Thunderclap headache**: immediate non-contrast CT, then CT angiography or lumbar puncture, and neurosurgical transfer. [Standard teaching]"
      ]
    },
    {
      heading: "Features outside the kidney",
      points: [
        "**Liver cysts** are the commonest extrarenal feature - over 80% by age 30 on MRI - and are larger in women; synthetic function stays normal. [Standard teaching]",
        "With severe polycystic liver, **avoid oestrogen-containing contraception and hormone therapy**; options include somatostatin analogues, aspiration with sclerotherapy, resection and transplant. [Standard teaching]",
        "**Intracranial aneurysms** occur in about **9-12%** against 2-3% of the general population, and cluster in families. [Standard teaching]",
        "Consider aneurysm screening in specific settings such as **evaluation for kidney or liver transplant or before major elective surgery**, after **shared decision-making**. [KDIGO ADPKD 2025]",
        "A **family or personal history of subarachnoid haemorrhage or aneurysm** is the strongest reason to offer screening; **MR angiography without gadolinium** is suitable. [Standard teaching]",
        "A negative high-risk patient is rescreened at an individual interval, usually **5-10 years**; screening does not exclude a later aneurysm. [KDIGO ADPKD 2025]",
        "**Mitral valve prolapse**, aortic root dilatation, pericardial effusion, pancreatic cysts, **colonic diverticula**, hernias and seminal vesicle cysts also occur. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations - family, children, pregnancy and simple cysts",
      points: [
        "**Counsel before screening**: explain benefits, insurance and marriage concerns, and the right not to know. Offer testing to adult first-degree relatives. [Standard teaching]",
        "**Children at risk**: check BP and urine regularly from early childhood; imaging is a shared decision with the parents, because early BP treatment helps but the label is lifelong. [Standard teaching]",
        "**Pregnancy** is usually successful if BP and eGFR are normal; the risk of **pre-eclampsia** is higher. Stop ACE inhibitor, ARB and tolvaptan before or as soon as pregnancy is confirmed; use labetalol or nifedipine. [Standard teaching]",
        "**Reproductive choices** include prenatal diagnosis at a centre registered under the **PCPNDT Act** and preimplantation genetic testing. [Standard teaching]",
        "**Living related donors** must have ADPKD excluded by age-appropriate imaging and, if young or uncertain, genetic testing. [Standard teaching]",
        "**Simple cyst (Bosniak I)**: thin wall, clear fluid, no enhancement - **no treatment and no follow-up**. Treat only pain, infection or obstruction. [Standard teaching]",
        "**Complex cyst**: septa, thick wall, calcification or enhancement needs contrast CT or MRI; **IIF is followed, III and IV go to urology**. [Standard teaching]"
      ]
    },
    {
      heading: "Prognosis, referral and follow-up",
      points: [
        "**Causes of death** are cardiovascular disease first, then infection and ruptured aneurysm. [Standard teaching]",
        "Refer **every newly diagnosed patient once to a nephrologist** for risk staging and a tolvaptan decision, then share care. [Standard teaching]",
        "**Low risk and stable**: BP, creatinine and ACR **once a year**; **CKD G3 or rapid progressor**: every 3-6 months. [Standard teaching]",
        "**Repeat ultrasound yearly is not needed**; repeat imaging only if it will change care or for new symptoms. [Standard teaching]",
        "**Plan for transplant early**, at eGFR about 20, and look for living donors without the disease. [Standard teaching]",
        "**Native nephrectomy** is kept for lack of space for a graft, recurrent infection, bleeding or severe pain. [Standard teaching]",
        "Give a **safety-net card**: call for thunderclap headache, fever with flank pain, heavy or prolonged haematuria, or persistent vomiting. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**KDIGO 2025** is the first KDIGO guideline on ADPKD, combining graded recommendations with practice points. [KDIGO ADPKD 2025]",
        "It sets **age-based BP targets**: home 110/75 mmHg or less at 18-49 years with CKD G1-G2, and office systolic below 120 mmHg from 50 years. [KDIGO ADPKD 2025]",
        "It uses the **Mayo Imaging Classification** as the preferred risk tool and defines who should get tolvaptan. [KDIGO ADPKD 2025]",
        "It gives practical limits for **salt, protein and water**, replacing vague advice to 'drink more'. [KDIGO ADPKD 2025]",
        "It supports **selective, shared-decision aneurysm screening** rather than scanning everyone. [KDIGO ADPKD 2025]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic stem**: man of 38 with hypertension, flank mass, haematuria and a parent on dialysis or dead from brain haemorrhage.",
        "**Ultrasound criteria** are the most asked table: remember **3 total, 2 each, 4 each** for 15-39, 40-59 and 60 plus.",
        "**Always name three extrarenal features**: liver cysts, berry aneurysm and mitral valve prolapse.",
        "**Common mistakes**: calling two simple cysts in a 65-year-old polycystic disease, using the Bosniak system for ADPKD, giving NSAIDs, and offering a relative as donor without screening.",
        "**Viva**: 'Why is hypertension early?' - cysts compress vessels, renin rises. 'Why water?' - it suppresses vasopressin.",
        "**Large kidneys in CKD**: ADPKD, diabetic nephropathy, amyloidosis, HIV nephropathy and hydronephrosis."
      ]
    }
  ],
  tables: [
    {
      heading: "Ultrasound criteria for a person with an affected first-degree relative",
      columns: [
        "Age",
        "Diagnosis confirmed if",
        "Exclusion"
      ],
      rows: [
        [
          "15-39 years",
          "3 or more cysts in total (one or both kidneys)",
          "A normal scan does not fully exclude disease; consider MRI or genetics"
        ],
        [
          "40-59 years",
          "2 or more cysts in each kidney",
          "Fewer than 2 cysts excludes"
        ],
        [
          "60 years and over",
          "4 or more cysts in each kidney",
          "Fewer than 2 cysts excludes"
        ],
        [
          "MRI, young adult",
          "More than 10 cysts in total",
          "Fewer than 5 cysts in total excludes"
        ]
      ]
    },
    {
      heading: "Differential diagnosis of multiple renal cysts",
      columns: [
        "Condition",
        "Kidney size",
        "Discriminating clue"
      ],
      rows: [
        [
          "ADPKD",
          "Large, both sides",
          "Affected parent, liver cysts, early hypertension"
        ],
        [
          "Simple cysts",
          "Normal",
          "Age over 50, few cysts, normal eGFR"
        ],
        [
          "Acquired cystic disease",
          "Small",
          "Years of CKD or dialysis; cancer risk"
        ],
        [
          "ARPKD",
          "Large, echogenic",
          "Infant or child, hepatic fibrosis"
        ],
        [
          "Tuberous sclerosis",
          "Normal or large",
          "Angiomyolipoma, epilepsy, angiofibromas"
        ],
        [
          "Von Hippel-Lindau",
          "Variable",
          "Clear cell carcinoma, haemangioblastoma, phaeochromocytoma"
        ],
        [
          "Medullary sponge kidney",
          "Normal",
          "Stones and nephrocalcinosis"
        ]
      ]
    },
    {
      heading: "Drugs used in ADPKD",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Telmisartan (ARB)",
          "40-80 mg oral once daily",
          "Long term to BP target; creatinine and potassium at 2-4 weeks",
          "Hyperkalaemia, AKI; contraindicated in pregnancy"
        ],
        [
          "Ramipril (ACE inhibitor)",
          "2.5-10 mg oral once daily",
          "As above; alternative to ARB",
          "Cough, angioedema, hyperkalaemia; contraindicated in pregnancy"
        ],
        [
          "Tolvaptan",
          "45 mg morning + 15 mg after 8 hours, oral; up to 90/30 mg",
          "Until near kidney failure; LFT monthly for 18 months, then 3-monthly",
          "Polyuria, thirst, liver injury, hypernatraemia; no strong CYP3A4 inhibitors"
        ],
        [
          "Ciprofloxacin",
          "500 mg oral twice daily (renal dose)",
          "4-6 weeks for cyst infection, by culture",
          "Tendon and nerve injury, QT prolongation, resistance"
        ],
        [
          "Co-trimoxazole",
          "960 mg oral twice daily (renal dose)",
          "4-6 weeks, by culture",
          "Hyperkalaemia, rash, creatinine rise"
        ],
        [
          "Paracetamol",
          "500 mg-1 g oral, maximum 3 g/day",
          "Short courses for pain",
          "Liver toxicity in overdose; preferred over NSAIDs"
        ]
      ]
    },
    {
      heading: "Bosniak classification of a cystic renal mass",
      columns: [
        "Class",
        "Appearance",
        "Approximate cancer risk",
        "Action"
      ],
      rows: [
        [
          "I",
          "Thin wall, water content, no septa",
          "Close to 0%",
          "None"
        ],
        [
          "II",
          "Few thin septa, fine calcification",
          "Close to 0%",
          "None"
        ],
        [
          "IIF",
          "More septa, minimal wall thickening",
          "About 5-10%",
          "Follow-up imaging"
        ],
        [
          "III",
          "Thick or irregular enhancing wall or septa",
          "About 50%",
          "Urology: surgery or surveillance"
        ],
        [
          "IV",
          "Enhancing soft-tissue nodule",
          "About 90%",
          "Urology: treat as cancer"
        ]
      ]
    },
    {
      heading: "Who is progressing fast",
      columns: [
        "Marker",
        "Slow",
        "Fast"
      ],
      rows: [
        [
          "Mayo Imaging Class",
          "1A-1B",
          "1C-1E"
        ],
        [
          "eGFR fall per year",
          "Under 3 mL/min/1.73 m2",
          "3 mL/min/1.73 m2 or more"
        ],
        [
          "Gene",
          "PKD2",
          "Truncating PKD1"
        ],
        [
          "PROPKD score",
          "0-3",
          "Over 6"
        ],
        [
          "Hypertension or urological event",
          "After 35 years or none",
          "Before 35 years"
        ]
      ]
    }
  ],
  redFlags: [
    "Thunderclap headache, neck stiffness, collapse or new focal deficit",
    "Fever with flank or right upper quadrant pain - infected cyst or pyelonephritis",
    "Heavy haematuria with clots, retention, falling haemoglobin or bleeding beyond a week",
    "Anuria or rapid creatinine rise, especially with a stone",
    "Jaundice, dark urine or raised transaminases on tolvaptan",
    "Severe vomiting or no access to water while taking tolvaptan",
    "BP 180/110 mmHg or more with headache, visual loss, breathlessness or AKI",
    "Enhancing or nodular cyst on imaging, or rapid growth of one cyst"
  ],
  pearls: [
    "**3 total, 2 each, 4 each** - ultrasound criteria for ages 15-39, 40-59 and 60 plus.",
    "**PKD1 is on 16 and is worse; PKD2 is on 4 and is milder.**",
    "Hypertension comes **before** the eGFR falls, so measure BP in every relative.",
    "**Urine culture can be sterile** in cyst infection because the cyst is closed.",
    "**Lipid-soluble antibiotics** enter cysts: ciprofloxacin and co-trimoxazole.",
    "**Small kidneys with cysts** mean acquired cystic disease, not ADPKD.",
    "**ADPKD does not recur** after transplant.",
    "**Bosniak is for one complex cyst; Mayo is for ADPKD.**",
    "**Tolvaptan needs three things**: thirst, toilets and transaminases."
  ],
  mcqs: [
    {
      id: "renal-urology-polycystic-kidney-q1",
      stem: "A 34-year-old man whose father has ADPKD has an ultrasound showing two cysts in the right kidney and one in the left. What is the correct interpretation?",
      options: [
        "ADPKD is confirmed",
        "ADPKD is excluded",
        "At least two cysts in each kidney are needed at this age",
        "The findings are normal for his age"
      ],
      answer: 0,
      explanation: "With an affected first-degree relative, three or more cysts in total confirm ADPKD between 15 and 39 years, whether in one or both kidneys. Two cysts in each kidney is the rule for ages 40-59, and cysts are uncommon at 34, so the scan is not normal.",
      difficulty: "easy"
    },
    {
      id: "renal-urology-polycystic-kidney-q2",
      stem: "Why does hypertension often appear in ADPKD before the eGFR falls?",
      options: [
        "Polycystin loss directly raises aldosterone secretion",
        "Early sodium wasting raises vasopressin",
        "Liver cysts reduce angiotensinogen clearance",
        "Expanding cysts compress vessels and activate the renin-angiotensin system"
      ],
      answer: 3,
      explanation: "Cyst growth distorts intrarenal vessels, causing local ischaemia and renin release, which is why ACE inhibitors or ARBs are first choice. Sodium wasting would lower pressure, liver function is preserved, and polycystin does not directly control the adrenal gland.",
      difficulty: "moderate"
    },
    {
      id: "renal-urology-polycystic-kidney-q3",
      stem: "A 45-year-old woman with ADPKD has fever of 39 C and localised left flank pain. Urine microscopy and culture are negative; CRP is high. What is the best treatment plan?",
      options: [
        "Nitrofurantoin for 5 days",
        "Observation because the urine culture is sterile",
        "Blood cultures and a cyst-penetrating antibiotic for 4-6 weeks",
        "Immediate nephrectomy"
      ],
      answer: 2,
      explanation: "An infected cyst may not communicate with the urinary tract, so urine can be sterile; lipid-soluble drugs such as ciprofloxacin or co-trimoxazole, guided by blood culture, are needed for weeks. Nitrofurantoin does not reach tissue levels, observation risks sepsis, and nephrectomy is a last resort.",
      difficulty: "moderate"
    },
    {
      id: "renal-urology-polycystic-kidney-q4",
      stem: "Which patient with ADPKD has the clearest indication to discuss tolvaptan?",
      options: [
        "A 62-year-old with Mayo class 1A and stable eGFR of 70",
        "A 36-year-old with Mayo class 1D and eGFR of 58",
        "A 30-year-old with Mayo class 1C who is pregnant",
        "A 50-year-old with eGFR of 12 awaiting transplant"
      ],
      answer: 1,
      explanation: "KDIGO 2025 recommends tolvaptan for adults with eGFR 25 or more at risk of rapid progression, shown by Mayo class 1C-1E or a fall of 3 mL/min or more a year. Class 1A is slow, pregnancy is a contraindication, and an eGFR of 12 is below the starting range.",
      difficulty: "hard"
    },
    {
      id: "renal-urology-polycystic-kidney-q5",
      stem: "A 66-year-old man on haemodialysis for 9 years has small kidneys containing many small cysts and new haematuria. What is the main concern?",
      options: [
        "Undiagnosed ADPKD",
        "Tuberous sclerosis",
        "Renal cell carcinoma in acquired cystic disease",
        "Medullary sponge kidney"
      ],
      answer: 2,
      explanation: "Multiple cysts in small end-stage kidneys indicate acquired cystic disease, which carries a raised risk of renal cell carcinoma, so haematuria needs imaging. ADPKD kidneys are large, tuberous sclerosis shows angiomyolipomas and skin signs, and medullary sponge kidney causes stones with normal function.",
      difficulty: "moderate"
    }
  ],
  theory: [
    {
      id: "renal-urology-polycystic-kidney-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 36-year-old man has BP 150/96 mmHg and bilateral flank masses; his mother is on dialysis. Discuss the diagnosis, family screening and management of autosomal dominant polycystic kidney disease.",
      openingLines: [
        "The most likely diagnosis is autosomal dominant polycystic kidney disease, a systemic inherited disorder caused mainly by PKD1 or PKD2 variants.",
        "It presents with early hypertension, pain, haematuria and large kidneys, and each child has a 50% risk."
      ],
      answer: [
        {
          heading: "Clinical assessment",
          points: [
            "History: pain, haematuria, stones, headache, three-generation family tree.",
            "Examination: BP, flank masses, liver, murmur, hernia."
          ]
        },
        {
          heading: "Diagnosis",
          points: [
            "Ultrasound criteria: **15-39: 3 total; 40-59: 2 each; 60 plus: 4 each**.",
            "Creatinine, eGFR, ACR, electrolytes, urine; MRI for kidney volume and Mayo class."
          ]
        },
        {
          heading: "Management of BP and lifestyle",
          points: [
            "ACE inhibitor or ARB; home BP **110/75 mmHg or less** at 18-49 years with CKD G1-G2; systolic under 120 mmHg from 50 years.",
            "Salt restriction, 2 litres of water, no NSAIDs, no smoking."
          ]
        },
        {
          heading: "Slowing progression",
          points: [
            "Tolvaptan if eGFR 25 or more and Mayo 1C-1E or eGFR loss 3 mL/min or more a year; monitor liver tests."
          ]
        },
        {
          heading: "Complications",
          points: [
            "Cyst bleeding, infection (4-6 weeks of cyst-penetrating antibiotic), stones, liver cysts, aneurysm, CKD."
          ]
        },
        {
          heading: "Family screening and counselling",
          points: [
            "Offer BP and ultrasound to adult first-degree relatives after counselling; selected aneurysm screening."
          ]
        },
        {
          heading: "Referral and kidney failure plan",
          points: [
            "Nephrology at diagnosis; transplant planning at eGFR about 20; screen related donors."
          ]
        }
      ],
      mustDraw: [
        "Table of age-specific ultrasound criteria",
        "Pathway from polycystin loss to cyclic AMP, cyst growth, renin and hypertension"
      ],
      markSplit: [
        {
          part: "Definition and clinical features",
          marks: 2
        },
        {
          part: "Diagnosis and criteria",
          marks: 2
        },
        {
          part: "BP, lifestyle and tolvaptan",
          marks: 3
        },
        {
          part: "Complications",
          marks: 1.5
        },
        {
          part: "Family screening and referral",
          marks: 1.5
        }
      ],
      keywords: [
        "PKD1",
        "tolvaptan",
        "Mayo class",
        "aneurysm",
        "ARB"
      ]
    },
    {
      id: "renal-urology-polycystic-kidney-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Differentiate simple renal cysts from autosomal dominant polycystic kidney disease.",
      openingLines: [
        "Simple cysts are acquired, benign and age-related; ADPKD is inherited, progressive and systemic.",
        "Age, family history, number of cysts and kidney size separate the two."
      ],
      answer: [
        {
          heading: "Simple renal cyst",
          points: [
            "Usually over 50 years, one or few cysts, normal kidney size and eGFR.",
            "Bosniak I: no follow-up."
          ]
        },
        {
          heading: "ADPKD",
          points: [
            "Affected parent, many bilateral cysts, large kidneys, early hypertension.",
            "Liver cysts, aneurysm, mitral valve prolapse; progressive CKD."
          ]
        },
        {
          heading: "Action",
          points: [
            "Simple: reassure. Complex: contrast imaging and Bosniak class.",
            "ADPKD: BP control, risk staging, family screening, nephrology."
          ]
        }
      ],
      mustDraw: [
        "Two-column comparison with at least six rows"
      ],
      markSplit: [
        {
          part: "Comparison rows",
          marks: 3
        },
        {
          part: "Investigation",
          marks: 1
        },
        {
          part: "Management difference",
          marks: 1
        }
      ],
      keywords: [
        "Bosniak",
        "ADPKD",
        "simple cyst"
      ]
    }
  ],
  references: [
    "KDIGO 2025 Clinical Practice Guideline for the Evaluation, Management, and Treatment of Autosomal Dominant Polycystic Kidney Disease, Kidney International 2025",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Brenner and Rector's The Kidney, 11th edition, 2020",
    "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD",
    "Bosniak Classification of Cystic Renal Masses, Version 2019, Radiology 2019"
  ]
});

topics.push({
  id: "renal-urology-ckd-unknown-aetiology",
  title: "CKD of Unknown Aetiology (Agricultural Nephropathy) in India",
  oneLiner: "**CKD of unknown aetiology (CKDu)** is a **chronic tubulointerstitial kidney disease** of rural farming communities in which reduced eGFR or mild proteinuria persists for more than 3 months **without diabetes, hypertension, glomerular, obstructive or other known cause**; it is silent, has bland urine and small kidneys, clusters in hotspots such as **Uddanam in Andhra Pradesh**, and is managed by **screening with creatinine, removing heat and toxin exposure, and standard CKD care**.",
  frequency: "less-common",
  keywords: [
    "CKDu",
    "Uddanam nephropathy",
    "agricultural nephropathy",
    "Mesoamerican nephropathy",
    "chronic interstitial nephritis in agricultural communities",
    "CINAC",
    "heat stress nephropathy",
    "tubulointerstitial nephritis",
    "Srikakulam",
    "Sri Lanka nephropathy",
    "STOP CKDu",
    "agrochemicals",
    "aristolochic acid",
    "groundwater",
    "NSAID nephropathy",
    "occupational kidney disease",
    "PMNDP"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**CKDu** is CKD in which the usual causes have been looked for and excluded - it is a **diagnosis of exclusion**, and an untested cause is not an unknown cause. [Standard teaching]",
        "Similar epidemics affect sugarcane workers in **Central America (Mesoamerican nephropathy)** and rice farmers in the **North Central Province of Sri Lanka**. [Standard teaching]",
        "In India the best-studied hotspot is **Uddanam, coastal Srikakulam district, Andhra Pradesh**; clusters are also reported from Odisha, Goa, Telangana, Tamil Nadu, Chhattisgarh and Maharashtra. [Standard teaching]",
        "One Uddanam survey of 2,210 adults found **CKD in 18.3%, with about 13% meeting a CKDu definition**, but relied on a single test. [Tatapudi et al. survey]",
        "The larger study across **67 villages**, which repeated abnormal tests, found age-adjusted CKD in **21.3% of men and 16.2% of women**. [STOP CKDu study]",
        "So **women are also affected** in Uddanam, unlike the strong male excess in Central America. [Standard teaching]",
        "Typical patients are **30-60-year-old** farm or manual workers from poor rural families, often with several affected neighbours or relatives. [Standard teaching]"
      ]
    },
    {
      heading: "Risk factors - what is proven and what is only suspected",
      points: [
        "No single cause is proven; the accepted view is a **multifactorial disease** with repeated tubular injury in susceptible people. [Standard teaching]",
        "**Heat stress and dehydration** from heavy outdoor work has the strongest evidence in Central America; its share in coastal Uddanam is less certain. [Standard teaching]",
        "**Agrochemicals** (glyphosate, paraquat, organophosphates) are plausible, but studies give inconsistent exposure evidence. [Standard teaching]",
        "**Water contaminants** such as silica, fluoride, cadmium, lead and arsenic, and water hardness, are suspected but vary between hotspots. [Standard teaching]",
        "**Nephrotoxic drugs**: over-the-counter **NSAIDs** for work pain, and herbal remedies containing **aristolochic acid** or heavy metals. [Standard teaching]",
        "**Infections** (leptospirosis, hantavirus) may add episodes of acute injury. [Standard teaching]",
        "**Host factors**: family history and genetic susceptibility, low birth weight, undernutrition, tobacco and alcohol. [Standard teaching]",
        "In an exam answer write **'associated with', not 'caused by'**, and give the strength of evidence. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism - how repeated injury becomes CKD",
      points: [
        "Heavy work in heat causes **sweat loss, volume depletion and raised core temperature**, and low renal blood flow injures the oxygen-hungry proximal tubule. [Standard teaching]",
        "High osmolality releases **vasopressin** and activates the tubular **polyol-fructokinase pathway**, forming uric acid and oxidants; sugary drinks may worsen this. [Standard teaching]",
        "**Subclinical rhabdomyolysis** and concentrated acidic urine with **urate crystals** add tubular injury. [Standard teaching]",
        "Toxins and metals are concentrated in proximal tubular cells just when urine flow is lowest, so heat and toxins may act together. [Standard teaching]",
        "Repeated small AKI episodes with incomplete repair lead to **interstitial fibrosis and tubular atrophy**. [Standard teaching]",
        "Because the glomeruli are largely spared, **proteinuria is low, haematuria is absent and BP stays normal until late**. [Standard teaching]",
        "Tubular damage also explains **hypokalaemia, hyperuricaemia, nocturia and salt wasting**. [Standard teaching]"
      ]
    },
    {
      heading: "Case definition and classification",
      points: [
        "**Suspected CKDu**: eGFR below **60 mL/min/1.73 m2**, or albuminuria above **30 mg/g**, or proteinuria above **150 mg/g**, not explained by hypertension, diabetes or AKI. [Indian CKDu consensus, Chennai 2017]",
        "**Proteinuria above 2 g/g excludes** CKDu and points to glomerular disease. [Indian CKDu consensus, Chennai 2017]",
        "**Probable CKDu**: suspected criteria plus **hypokalaemia or hyperuricaemia**, with autoimmune, glomerular, congenital and obstructive disease excluded. [Indian CKDu consensus, Chennai 2017]",
        "**Confirmed CKDu**: findings **persist at 12 weeks and biopsy is consistent**; clinical confirmation is allowed where biopsy is not possible. [Indian CKDu consensus, Chennai 2017]",
        "Definitions still differ between studies, so prevalence figures from different areas cannot be compared directly. [Standard teaching]",
        "After diagnosis, stage every patient by **KDIGO G and A category** as for any CKD, for example 'CKD G3b A1, probable CKDu'. [Standard teaching]",
        "**Mild hypertension that starts after the eGFR has fallen** is a result of CKD and does not by itself exclude CKDu. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "Early disease is **silent**; most cases are found by a creatinine test at a camp or before surgery. [Standard teaching]",
        "Early symptoms are vague: **nocturia, fatigue, cramps, backache, burning urine** or loss of appetite. [Standard teaching]",
        "Take an **occupational history**: crop, hours in the sun, rest, shade, water drunk per shift, spraying and protective equipment. [Standard teaching]",
        "Ask about **episodes of dark urine, fever, vomiting or collapse** in the hot season - possible past AKI. [Standard teaching]",
        "Ask about **NSAID injections and tablets, herbal or Ayurvedic medicines**, tobacco and alcohol. [Standard teaching]",
        "Record **village, drinking water source and family or neighbours with kidney disease or dialysis**. [Standard teaching]",
        "Exclude other causes by asking about diabetes, long-standing hypertension, stones, urinary obstruction, childhood UTI, rash and joint pain. [Standard teaching]",
        "**Late features** are pruritus, vomiting, breathlessness and swelling, when eGFR is usually under 15. [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "The examination is often **normal** in early disease - a normal BP and no oedema fit CKDu.",
        "**Pallor** and scratch marks indicate advanced disease.",
        "Measure **postural BP**, weight and hydration, because salt wasting and dehydration are common.",
        "**Oedema or frothy urine** suggests heavy proteinuria and another diagnosis.",
        "**Diabetic or hypertensive retinopathy** on fundoscopy points away from CKDu.",
        "Look for a **palpable bladder, enlarged prostate or ballotable kidneys** (obstruction, polycystic disease).",
        "Check for **arsenic skin changes** (keratoses, pigmentation), a lead line on the gums, and **mottled teeth** from fluoride where water is contaminated."
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Diabetic kidney disease**: diabetes for years, retinopathy, albuminuria and normal or large kidneys. [Standard teaching]",
        "**Hypertensive nephrosclerosis**: high BP came years before the creatinine rise, with LVH and retinopathy. [Standard teaching]",
        "**Chronic glomerulonephritis**: haematuria, red cell casts, proteinuria over 1-2 g/day and early hypertension. [Standard teaching]",
        "**Analgesic or aristolochic acid nephropathy**: also bland urine and small kidneys; the exposure history separates it. Aristolochic acid brings a high risk of **urothelial cancer**. [Standard teaching]",
        "**Obstructive and reflux nephropathy**: hydronephrosis, scars, stones or childhood UTI. [Standard teaching]",
        "**Lead nephropathy**: gout, hypertension and occupational exposure. [Standard teaching]",
        "**Inherited tubulointerstitial disease**: strong family history with early gout; **ADPKD** is excluded by ultrasound. [Standard teaching]",
        "**Myeloma** in patients over 50 with anaemia out of proportion or bone pain; **Sjogren syndrome** with dry eyes and hypokalaemia. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**First line**: serum creatinine with **CKD-EPI eGFR**, urine ACR, urine microscopy, BP and glucose or HbA1c. **Dipstick alone misses CKDu** because protein is low. [Standard teaching]",
        "**Repeat after 3 months** and avoid testing straight after a hot working shift, because a temporary creatinine rise is common. [Standard teaching]",
        "**Electrolytes**: low or normal potassium early, raised uric acid, low magnesium in some; late hyperkalaemia and acidosis. [Standard teaching]",
        "**Ultrasound KUB**: normal early; later **bilateral small, smooth, echogenic kidneys** without obstruction. [Standard teaching]",
        "**Exclusion tests by clue**: ANA, HBsAg, HCV, HIV, complement, serum protein electrophoresis with free light chains. [Standard teaching]",
        "**Biopsy**: interstitial fibrosis, tubular atrophy and mild inflammation, with glomerulosclerosis but **negative immunofluorescence**. [Standard teaching]",
        "Biopsy is useful in **early unexplained disease with normal-sized kidneys**; avoid it when kidneys are small and scarred. [Standard teaching]",
        "**Water and heavy metal testing** is a public health investigation; a single blood or urine level seldom changes one patient's care. [Standard teaching]"
      ]
    },
    {
      heading: "Screening in the community",
      points: [
        "Screen adults in known hotspots, usually from **18-20 years**, and all outdoor workers with an affected family member or an episode of heat-related AKI. [Standard teaching]",
        "Use **creatinine-based eGFR plus urine ACR, BP and glucose**; this is wider than the usual diabetes and hypertension screen. [Standard teaching]",
        "Repeat abnormal results at **3 months** to separate AKI from CKD. [Standard teaching]",
        "Offer **yearly retesting** to exposed workers with normal results, preferably before and after the hot season. [Standard teaching]",
        "**Link screening to care**: a named doctor, free medicines, transport and dialysis access. A camp without follow-up causes fear and no benefit. [Standard teaching]",
        "Map cases by village and occupation and report a cluster to the **district health authority**. [Standard teaching]",
        "Give results privately, because kidney disease affects marriage and employment in high-prevalence villages. [Standard teaching]"
      ]
    },
    {
      heading: "Management in the OPD",
      points: [
        "There is **no specific cure**; treatment is exposure removal plus standard CKD care, which can slow loss of function. [Standard teaching]",
        "**Heat protection**: water about **250 mL every 15-20 minutes** of hot work, shade, rest breaks, early-morning work and gradual acclimatisation over 1-2 weeks. [Standard teaching]",
        "Use **ORS or salted buttermilk** in long sweating work; avoid alcohol and sugary drinks. **Fluid and salt advice must be changed** once there is oedema, heart failure or low urine output. [Standard teaching]",
        "**Stop NSAIDs and unregulated herbal remedies**; give paracetamol 500 mg-1 g up to 3 g/day. [Standard teaching]",
        "**BP under 130/80 mmHg** (systolic under 120 if tolerated by standardised measurement). [Standard teaching]",
        "**ACE inhibitor or ARB** if there is hypertension with albuminuria, for example telmisartan 40-80 mg daily; the benefit is less certain in normotensive patients without albuminuria. [Standard teaching]",
        "**SGLT2 inhibitor** (dapagliflozin 10 mg daily) is standard for eligible CKD, but trial data specific to CKDu are lacking; pause it during vomiting, fasting or severe heat exposure. [Standard teaching]",
        "Correct **potassium and acidosis**; treat gout, but do not give allopurinol for symptom-free hyperuricaemia only to protect the kidney. [Standard teaching]",
        "Give a **statin by CKD age rules**, hepatitis B and pneumococcal vaccination, and tobacco cessation. [Standard teaching]"
      ]
    },
    {
      heading: "Inpatient and emergency care",
      points: [
        "**Acute-on-chronic kidney injury** after heat work, gastroenteritis, leptospirosis or a course of NSAIDs is the commonest reason for admission. [Standard teaching]",
        "Admit for oliguria, creatinine **1.5 times baseline or more**, potassium **6.0 mmol/L or more**, vomiting, confusion or breathlessness. [Standard teaching]",
        "Give **isotonic crystalloid guided by examination**, and stop NSAID, ACE inhibitor or ARB, diuretic, metformin and SGLT2 inhibitor during the acute illness. [Standard teaching]",
        "In **heat stroke** cool at once, then check creatine kinase, potassium, calcium, liver tests and coagulation. [Standard teaching]",
        "Treat fever with AKI as **leptospirosis, malaria or scrub typhus** until tested; see the Tropical AKI topic. [Standard teaching]",
        "**Urgent dialysis** for refractory hyperkalaemia, acidosis, pulmonary oedema, pericarditis or encephalopathy. [Standard teaching]",
        "After recovery recheck eGFR and ACR at **3 months**, because each AKI episode speeds CKD. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups and complications",
      points: [
        "**Women farm workers** are easily missed; ask about heat work, contraception and pregnancy plans, and refer before conception. [Standard teaching]",
        "**Children and adolescents** should not do heavy heat-exposed labour; tubular injury may start early in affected areas. [Standard teaching]",
        "**Older workers** with low muscle mass may have a falsely reassuring creatinine; **cystatin C** helps. [Standard teaching]",
        "**Migrant and daily-wage workers** lose follow-up; give a portable record with eGFR results and drug list. [Standard teaching]",
        "**Coexisting diabetes** does not prove diabetic kidney disease: no retinopathy and no albuminuria should raise the question of CKDu. [Standard teaching]",
        "**Complications** are those of CKD: anaemia, mineral bone disease, acidosis, cardiovascular disease and kidney failure. [Standard teaching]",
        "**Social harm** is large: loss of earnings, debt, migration and depression. Screen the family as well as the patient. [Standard teaching]"
      ]
    },
    {
      heading: "Prognosis, referral and follow-up",
      points: [
        "Progression varies widely; some patients reach kidney failure in a few years while others stay stable after exposure stops. [Standard teaching]",
        "Refer when **eGFR is under 30, or falls by more than 5 mL/min/1.73 m2 in a year**, when ACR is over 300 mg/g, or when the cause is uncertain. [Standard teaching]",
        "Follow **G1-G2 yearly, G3 every 6 months, G4 every 3 months** with creatinine, potassium, bicarbonate, Hb, ACR and BP. [Standard teaching]",
        "From G4 protect the **non-dominant arm veins** and discuss transplant, haemodialysis, peritoneal dialysis and conservative care. [Standard teaching]",
        "**Peritoneal dialysis** suits remote villages if clean storage and training are possible. [Standard teaching]",
        "**Transplant** is a good option; related donors from the same hotspot need especially careful kidney assessment. [Standard teaching]"
      ]
    },
    {
      heading: "Prevention and programme links",
      points: [
        "Primary prevention is **water, rest, shade** at the workplace, with employer responsibility and not only individual advice. [Standard teaching]",
        "Provide **tested safe drinking water** in hotspots; this is reasonable even though no single contaminant is proven. [Standard teaching]",
        "**Safe pesticide use**: gloves, mask, long clothes, no spraying against the wind, wash after spraying, and never reuse containers. [Standard teaching]",
        "**Control NSAID sale and herbal nephrotoxins**, and teach pharmacists and local practitioners. [Standard teaching]",
        "The **Pradhan Mantri National Dialysis Programme** gives free dialysis to eligible poor patients at district hospitals; PM-JAY and state schemes give financial cover. [Standard teaching]",
        "CKD is now included in **NP-NCD** work, so link hotspot patients with the **Ayushman Arogya Mandir** for BP, tests and drug refills. [Standard teaching]",
        "Andhra Pradesh has invested in **piped safe water, dialysis units and a kidney research centre and hospital at Palasa** for Uddanam. [Standard teaching]"
      ]
    },
    {
      heading: "Latest evidence updates",
      points: [
        "**STOP CKDu** moved the evidence forward by random village sampling and **repeat testing**, confirming a very high burden in Uddanam. [STOP CKDu study]",
        "Interim screening results reported in **September 2025** from four mandals counted **550 people with CKD, 399 of them classed as CKDu**. [STOP CKDu interim report 2025]",
        "A **2025 review of 60 studies** showed that diagnostic criteria still vary widely, so a common definition is needed. [BMC Nephrology review 2025]",
        "The **DEGREE protocol** offers a standard survey method so that countries can compare eGFR in working-age adults. [Standard teaching]",
        "**KDIGO 2024** principles of cause, G and A staging, SGLT2 inhibitor use and risk prediction apply, but there is **no separate KDIGO treatment guideline for CKDu**. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic stem**: 42-year-old farmer from Srikakulam, creatinine 2.6 mg/dL, normal BP and glucose, trace protein, small kidneys.",
        "**Define it with numbers**: over 3 months, eGFR under 60, low proteinuria and exclusion of known causes.",
        "**Contrast three hotspots**: Central America - sugarcane and heat; Sri Lanka - rice farming and water; Uddanam - coconut, cashew and paddy area with both sexes affected.",
        "**Common mistakes**: screening by dipstick alone, calling it 'pesticide nephropathy' as if proven, calling every raised creatinine CKDu, and advising high fluids to an oedematous patient.",
        "**Community medicine link**: describe a response by levels - patient, family, workplace, village and health system.",
        "**One-line viva answer**: 'It is a tubulointerstitial disease, so protein is little and pressure is normal until late.'"
      ]
    }
  ],
  tables: [
    {
      heading: "Indian case definition of CKDu in three steps",
      columns: [
        "Level",
        "Criteria",
        "Exclude"
      ],
      rows: [
        [
          "Suspected",
          "eGFR under 60, or albuminuria over 30 mg/g, or proteinuria over 150 mg/g",
          "Diabetes, hypertension, AKI as the explanation; proteinuria over 2 g/g"
        ],
        [
          "Probable",
          "Suspected plus hypokalaemia or hyperuricaemia",
          "Autoimmune, glomerular, congenital and obstructive disease"
        ],
        [
          "Confirmed",
          "Persistent at 12 weeks plus consistent biopsy, or clinical confirmation if biopsy is not possible",
          "As above"
        ]
      ]
    },
    {
      heading: "CKDu against its common mimics",
      columns: [
        "Feature",
        "CKDu",
        "Diabetic kidney disease",
        "Chronic glomerulonephritis",
        "Hypertensive disease"
      ],
      rows: [
        [
          "BP",
          "Normal until late",
          "Usually high",
          "High early",
          "High for years before"
        ],
        [
          "Proteinuria",
          "Absent or low, under 1 g/day",
          "Moderate to heavy",
          "Often over 1 g/day",
          "Low to moderate"
        ],
        [
          "Urine sediment",
          "Bland",
          "Bland",
          "Red cells and casts",
          "Bland"
        ],
        [
          "Fundus",
          "Normal",
          "Diabetic retinopathy",
          "Normal or hypertensive",
          "Hypertensive retinopathy"
        ],
        [
          "Kidney size",
          "Small later",
          "Normal or large",
          "Small later",
          "Small later"
        ],
        [
          "Potassium",
          "Low or normal early",
          "High early in some",
          "Normal until late",
          "Normal or drug-related"
        ]
      ]
    },
    {
      heading: "Suspected risk factors and strength of evidence",
      columns: [
        "Factor",
        "Evidence",
        "Practical action"
      ],
      rows: [
        [
          "Heat stress and dehydration",
          "Strong in Central America, uncertain in Uddanam",
          "Water, rest, shade"
        ],
        [
          "NSAIDs and herbal toxins",
          "Known nephrotoxins; share in CKDu unclear",
          "Stop and educate"
        ],
        [
          "Agrochemicals",
          "Plausible, inconsistent",
          "Protective equipment, safe disposal"
        ],
        [
          "Heavy metals, silica, fluoride",
          "Suspected, varies by site",
          "Test and supply safe water"
        ],
        [
          "Genetic susceptibility, low birth weight",
          "Limited evidence",
          "Screen relatives; maternal nutrition"
        ],
        [
          "Leptospirosis and other infection",
          "Possible extra injury",
          "Early treatment, boots, rodent control"
        ]
      ]
    },
    {
      heading: "Drug treatment in CKDu",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Telmisartan",
          "40-80 mg oral once daily",
          "Long term if hypertension with albuminuria; labs at 2-4 weeks",
          "Hyperkalaemia, AKI when dehydrated; not in pregnancy"
        ],
        [
          "Amlodipine",
          "5-10 mg oral once daily",
          "Long term to BP target",
          "Ankle swelling"
        ],
        [
          "Dapagliflozin",
          "10 mg oral once daily",
          "Long term if eGFR 20 or more and CKD indication",
          "Volume loss, genital infection, ketoacidosis; pause when ill"
        ],
        [
          "Sodium bicarbonate",
          "500 mg-1 g oral two or three times daily",
          "Titrate when bicarbonate is under 18 mmol/L",
          "Sodium load, bloating"
        ],
        [
          "Potassium chloride",
          "Oral, dose by level, only for proven hypokalaemia",
          "Recheck within days",
          "Hyperkalaemia as eGFR falls"
        ],
        [
          "Paracetamol",
          "500 mg-1 g oral, maximum 3 g/day",
          "Short course for pain",
          "Liver injury in overdose"
        ]
      ]
    },
    {
      heading: "Screening results and action in a hotspot",
      columns: [
        "Result",
        "Meaning",
        "Action"
      ],
      rows: [
        [
          "eGFR 60 or more, ACR under 30 mg/g",
          "No CKD at present",
          "Heat and drug advice; retest yearly"
        ],
        [
          "eGFR under 60 or ACR 30 mg/g or more, first time",
          "AKI or CKD",
          "Look for cause; repeat at 3 months"
        ],
        [
          "Abnormal at 3 months, protein under 2 g/g, no cause",
          "Suspected or probable CKDu",
          "Electrolytes, uric acid, ultrasound, nephrology opinion"
        ],
        [
          "Protein over 2 g/g, haematuria or casts",
          "Glomerular disease",
          "Refer for biopsy"
        ],
        [
          "eGFR under 30",
          "Advanced CKD",
          "Refer; kidney replacement planning"
        ]
      ]
    }
  ],
  redFlags: [
    "Oliguria, dark urine or collapse after work in heat - AKI, rhabdomyolysis or heat stroke",
    "Potassium 6.0 mmol/L or more, or any ECG change",
    "Creatinine 1.5 times or more above the previous value",
    "Vomiting, hiccups, confusion, pericardial rub or breathlessness - uraemia or overload",
    "Fever with jaundice or low urine output - leptospirosis, malaria or sepsis",
    "Visible haematuria, casts, oedema or proteinuria over 2 g/g - not CKDu, needs urgent work-up",
    "eGFR under 15, or under 30 without a nephrology plan"
  ],
  pearls: [
    "**Tubules first, so protein last**: a normal dipstick does not exclude CKDu.",
    "**Normal BP + bland urine + small kidneys + farmer** = think CKDu.",
    "**Three months and three exclusions**: diabetes, hypertension and glomerular disease.",
    "**Over 2 g/g protein is not CKDu.**",
    "**Low potassium and high uric acid** support a tubular disease.",
    "**Water, rest, shade** is the preventive prescription.",
    "Say **associated**, not caused: no single toxin is proven.",
    "In Uddanam, **women are affected too**."
  ],
  mcqs: [
    {
      id: "renal-urology-ckd-unknown-aetiology-q1",
      stem: "A 41-year-old paddy farmer from Srikakulam has creatinine 2.4 mg/dL on two tests 3 months apart. BP is 122/78 mmHg, HbA1c 5.4%, urine shows trace protein and no cells, and both kidneys are small. What is the most likely diagnosis?",
      options: [
        "IgA nephropathy",
        "Diabetic kidney disease",
        "CKD of unknown aetiology",
        "Renal artery stenosis"
      ],
      answer: 2,
      explanation: "Persistent low eGFR with normal BP and glucose, bland urine, little protein and small kidneys in a farmer from Uddanam fits CKDu. IgA nephropathy causes haematuria, diabetic disease needs diabetes and albuminuria, and renal artery stenosis usually causes hypertension and asymmetrical kidneys.",
      difficulty: "easy"
    },
    {
      id: "renal-urology-ckd-unknown-aetiology-q2",
      stem: "Why is urine dipstick alone a poor screening test for CKDu?",
      options: [
        "Early disease is tubulointerstitial with little albuminuria",
        "Agrochemicals give false-negative dipstick reactions",
        "Heat exposure destroys urinary albumin",
        "The disease affects only the renal pelvis"
      ],
      answer: 0,
      explanation: "CKDu damages tubules and interstitium while sparing glomeruli early, so albuminuria can be absent although eGFR is low; creatinine must be measured. The claims about agrochemical interference and heat destroying albumin are not established, and the renal pelvis is not the main site.",
      difficulty: "easy"
    },
    {
      id: "renal-urology-ckd-unknown-aetiology-q3",
      stem: "Which finding makes CKDu unlikely under the Indian consensus definition?",
      options: [
        "Hyperuricaemia",
        "Protein excretion of 3.5 g/g with red cell casts",
        "Hypokalaemia",
        "eGFR of 48 persisting for 12 weeks"
      ],
      answer: 1,
      explanation: "Proteinuria above 2 g/g excludes CKDu, and red cell casts indicate glomerulonephritis. Hypokalaemia and hyperuricaemia support tubular disease and form part of the probable category, while an eGFR below 60 that persists is the core abnormality.",
      difficulty: "moderate"
    },
    {
      id: "renal-urology-ckd-unknown-aetiology-q4",
      stem: "What does a kidney biopsy in CKDu typically show?",
      options: [
        "Subepithelial deposits with spikes",
        "Nodular glomerulosclerosis",
        "Crescents with linear IgG",
        "Interstitial fibrosis and tubular atrophy with negative immunofluorescence"
      ],
      answer: 3,
      explanation: "The lesion is chronic tubulointerstitial disease without immune deposits. Subepithelial spikes indicate membranous nephropathy, nodular sclerosis indicates diabetic disease, and crescents with linear IgG indicate anti-GBM disease.",
      difficulty: "moderate"
    },
    {
      id: "renal-urology-ckd-unknown-aetiology-q5",
      stem: "A medical officer finds 15 farm workers in one village with eGFR below 60 on a single test taken after harvest work. What is the best next step?",
      options: [
        "Label all as CKDu and start an ARB",
        "Repeat eGFR and ACR at 3 months while assessing causes and reducing exposures",
        "Close all village wells immediately",
        "Arrange kidney biopsy for all workers"
      ],
      answer: 1,
      explanation: "One low eGFR after hard work in heat may be reversible AKI, so chronicity must be proved and known causes excluded while heat, NSAID and other exposures are reduced. Labelling and drugs are premature, wells need testing before action, and mass biopsy is unsafe.",
      difficulty: "moderate"
    }
  ],
  theory: [
    {
      id: "renal-urology-ckd-unknown-aetiology-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "Discuss CKD of unknown aetiology in India under epidemiology, risk factors, diagnosis, management and prevention.",
      openingLines: [
        "CKD of unknown aetiology is a chronic tubulointerstitial disease persisting over 3 months in which diabetes, hypertension, glomerular, obstructive and other known causes are excluded.",
        "It mainly affects rural farming communities; Uddanam in Andhra Pradesh is the best-known Indian hotspot."
      ],
      answer: [
        {
          heading: "Epidemiology",
          points: [
            "Uddanam: age-adjusted CKD about **21% in men and 16% in women**.",
            "Other clusters: Odisha, Goa, Telangana, Tamil Nadu, Chhattisgarh; also Sri Lanka and Central America."
          ]
        },
        {
          heading: "Risk factors",
          points: [
            "Heat stress and dehydration, NSAIDs, herbal toxins, agrochemicals, heavy metals, infection, susceptibility.",
            "No single cause is proven."
          ]
        },
        {
          heading: "Mechanism and features",
          points: [
            "Repeated tubular injury, interstitial fibrosis.",
            "Silent, normal BP, bland urine, low potassium, high uric acid, small kidneys."
          ]
        },
        {
          heading: "Diagnosis",
          points: [
            "Suspected, probable and confirmed tiers; protein over 2 g/g excludes.",
            "Repeat at 3 months; ultrasound; tests for known causes; biopsy in early disease."
          ]
        },
        {
          heading: "Management",
          points: [
            "Remove heat, NSAID and toxin exposure; BP control; ACE inhibitor or ARB if albuminuria; SGLT2 inhibitor if eligible; treat complications."
          ]
        },
        {
          heading: "Prevention and programme",
          points: [
            "Water, rest, shade; safe water; pesticide safety; hotspot screening with creatinine and ACR.",
            "PMNDP, NP-NCD, Ayushman Arogya Mandir."
          ]
        },
        {
          heading: "Referral",
          points: [
            "eGFR under 30, rapid fall, heavy proteinuria or unclear diagnosis."
          ]
        }
      ],
      mustDraw: [
        "Flow diagram: heat, toxins and drugs to repeated tubular injury to interstitial fibrosis to CKD",
        "Table of the three-step case definition"
      ],
      markSplit: [
        {
          part: "Definition and epidemiology",
          marks: 2
        },
        {
          part: "Risk factors and mechanism",
          marks: 2
        },
        {
          part: "Diagnosis",
          marks: 2
        },
        {
          part: "Management",
          marks: 2
        },
        {
          part: "Prevention and referral",
          marks: 2
        }
      ],
      keywords: [
        "Uddanam",
        "tubulointerstitial",
        "heat stress",
        "screening",
        "PMNDP"
      ]
    },
    {
      id: "renal-urology-ckd-unknown-aetiology-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Write a short note on community screening for chronic kidney disease in a CKDu hotspot.",
      openingLines: [
        "Hotspot screening finds silent tubulointerstitial CKD before kidney failure in people without diabetes or hypertension.",
        "It must use blood creatinine, because dipstick misses low-protein disease."
      ],
      answer: [
        {
          heading: "Whom and how",
          points: [
            "Adults in affected villages and heat-exposed workers.",
            "eGFR, ACR, BP, glucose and an exposure questionnaire."
          ]
        },
        {
          heading: "Confirm",
          points: [
            "Repeat at **3 months**; exclude known causes; ultrasound and electrolytes."
          ]
        },
        {
          heading: "Act",
          points: [
            "Exposure advice, CKD care, referral if eGFR under 30, yearly recall.",
            "Case mapping, safe water, workplace protection and dialysis access."
          ]
        }
      ],
      mustDraw: [
        "Screening flow chart from first test to 3-month confirmation"
      ],
      markSplit: [
        {
          part: "Target group and tests",
          marks: 2
        },
        {
          part: "Confirmation",
          marks: 1.5
        },
        {
          part: "Action and linkage",
          marks: 1.5
        }
      ],
      keywords: [
        "eGFR",
        "ACR",
        "hotspot",
        "3 months"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Chronic Kidney Disease of Unknown Etiology: Case Definition for India - A Perspective, Indian Journal of Nephrology (Chennai consensus meeting, 2017)",
    "KDIGO 2024 Clinical Practice Guideline for the Evaluation and Management of CKD",
    "Tatapudi RR et al., High prevalence of CKD of unknown etiology in Uddanam, India, Kidney International Reports 2019",
    "Pradhan Mantri National Dialysis Programme, Ministry of Health and Family Welfare"
  ]
});

export default topics;
