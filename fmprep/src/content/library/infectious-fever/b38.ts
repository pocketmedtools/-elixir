import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// <infectious-fever-art-toxicity-interactions>
topics.push({
  id: "infectious-fever-art-toxicity-interactions",
  title: "Antiretroviral Side Effects and Drug Interactions",
  oneLiner: "**Antiretroviral (ART) toxicity and interactions** are the unwanted effects and drug-drug effects of lifelong HIV treatment; on India's **TLD** tablet the family doctor watches **kidney and bone (tenofovir)**, **weight, glucose and sleep (dolutegravir)**, gives an **extra dolutegravir 50 mg with rifampicin**, spaces **antacids, iron and calcium**, and **limits metformin**.",
  frequency: "common",
  keywords: [
    "ART side effects",
    "TLD",
    "dolutegravir weight gain",
    "dolutegravir rifampicin",
    "tenofovir nephrotoxicity",
    "Fanconi syndrome",
    "TAF versus TDF",
    "metformin dolutegravir",
    "OCT2",
    "statin with protease inhibitor",
    "ritonavir CYP3A4",
    "efavirenz contraceptive implant",
    "DMPA HIV",
    "zidovudine anaemia",
    "abacavir hypersensitivity",
    "HLA-B*5701",
    "nevirapine rash",
    "polyvalent cations",
    "ergotism ritonavir",
    "Cushing fluticasone ritonavir"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**ART toxicity** is any harm caused by an antiretroviral at usual dose; a **drug interaction** is a change in the level or effect of one drug caused by another. [Standard teaching]",
        "Scope: this topic is about **harms and interactions**. For regimens see the HIV topic; for yearly checks see the Long-Term Primary Care topic. [Standard teaching]",
        "India's usual adult tablet is **TLD: tenofovir disoproxil fumarate (TDF) 300 mg + lamivudine 300 mg + dolutegravir (DTG) 50 mg once daily**, so most toxicity questions are about TDF and DTG. [Standard teaching]",
        "**WHO confirmed in January 2026 that dolutegravir-based regimens stay the preferred option** for initial and later treatment, so these effects will be seen for years. [WHO 2026]",
        "**Weight**: in the ADVANCE trial at 192 weeks mean gain was **8.9 kg with TAF/FTC + DTG, 5.9 kg with TDF/FTC + DTG and 3.2 kg with TDF/FTC/efavirenz**. [ADVANCE 192-week]",
        "Gain varies by place: on the same TLD tablet it was about **0.6 kg in Uganda and 2.9 kg in South Africa** in one cohort. [Uganda-South Africa TLD cohort]",
        "**Indian signal on glucose**: in a retrospective Mumbai hospital study of 250 adults, hyperglycaemia was commoner on TLD than on the efavirenz tablet, and **13.6%** of the TLD group needed antidiabetic drugs. [Nigerian Health J 2025]",
        "Most people take TLD with few problems. **Stopping ART without advice is more dangerous than nearly every side effect**. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Tenofovir kidney harm**: age above 50, low body weight, baseline eGFR below 60, diabetes, hypertension, NSAIDs, aminoglycosides, amphotericin, and a **boosted protease inhibitor (PI)**, which raises tenofovir levels. [Standard teaching]",
        "**Bone loss**: TDF, late HIV, low vitamin D, steroids, DMPA, menopause, smoking, low weight. [Standard teaching]",
        "**DTG weight gain**: women, **low starting CD4** (partly return to health), and use with **TAF**. [ADVANCE 192-week]",
        "**Hyperglycaemia**: older age, obesity, family history, prediabetes, steroids, past zidovudine or stavudine. South Asians develop diabetes at lower BMI. [Standard teaching]",
        "**Zidovudine anaemia**: low baseline haemoglobin, advanced HIV, and other marrow-toxic drugs (cotrimoxazole, ganciclovir, linezolid). [Standard teaching]",
        "**Nevirapine liver injury and rash**: women with CD4 above 250 and men with CD4 above 400 at the start; hence never used for PEP. [Standard teaching]",
        "**Abacavir hypersensitivity**: the **HLA-B*5701** allele. [Standard teaching]",
        "**Interactions**: TB treatment, epilepsy drugs, diabetes, heart disease, antacids, iron in pregnancy, migraine tablets, inhaled steroids, and unlabelled herbal products. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology: why each drug does what it does",
      points: [
        "**TDF tubulopathy**: tenofovir enters the proximal tubule cell by OAT1 and leaves by MRP transporters. Build-up injures **mitochondria**, so phosphate, glucose, amino acids and bicarbonate leak (**Fanconi syndrome**). [Standard teaching]",
        "**TDF bone loss**: phosphate wasting and higher bone turnover. Density drops mostly in the **first 1-2 years**, then steadies. [Standard teaching]",
        "**TAF** (tenofovir alafenamide) gives high drug inside lymphocytes and low plasma tenofovir, so it is **kinder to kidney and bone**, but lipids and weight rise more than with TDF. [Standard teaching]",
        "**DTG and creatinine**: DTG blocks **OCT2** in the tubule, so less creatinine is secreted. Serum creatinine rises slightly in the first 4 weeks and then stays flat; **true GFR does not fall**. [Standard teaching]",
        "**DTG and metformin**: the same OCT2 (and MATE1) block raises metformin. **Metformin AUC rose 79%** with DTG 50 mg daily and **145%** with DTG twice daily. [Liverpool HIV Interactions]",
        "**DTG and metals**: DTG works by holding two magnesium ions in the integrase enzyme. In the gut it also binds **calcium, iron, magnesium, aluminium and zinc**, and is not absorbed. [Standard teaching]",
        "**Rifampicin** switches on **UGT1A1 and CYP3A4** through the pregnane X receptor, so DTG is cleared faster. Induction takes about **2 weeks** to fade after the last dose. [Standard teaching]",
        "**Ritonavir and cobicistat** block **CYP3A4**, so drugs cleared by it (simvastatin, ergotamine, fluticasone, midazolam) rise to toxic levels. [Standard teaching]",
        "**Efavirenz and nevirapine** induce CYP3A4 and lower hormone levels. **Zidovudine and stavudine** poison mitochondrial DNA polymerase-gamma: anaemia, myopathy, fat loss, lactic acidosis. [Standard teaching]"
      ]
    },
    {
      heading: "Classification: sort the harm by time and by grade",
      points: [
        "**First days to weeks**: nausea, headache, insomnia (DTG), vivid dreams and dizziness (efavirenz), rash (nevirapine, efavirenz), **abacavir hypersensitivity (first 6 weeks)**, IRIS. [Standard teaching]",
        "**Weeks to months**: anaemia (zidovudine), hepatitis (nevirapine), high glucose (DTG), jaundice without illness (atazanavir). [Standard teaching]",
        "**Months to years**: tenofovir kidney and bone disease, weight gain, dyslipidaemia, fat loss, neuropathy. [Standard teaching]",
        "**Grade 1-2 (mild to moderate)**: continue ART, treat the symptom, review. **Grade 3 (severe)**: ART centre decides on a single-drug switch. **Grade 4 (life-threatening)**: stop all ART and admit. [Standard teaching]",
        "**Interaction type A - ART is lowered** (rifampicin, carbamazepine, antacids): danger is **virological failure and resistance**. [Standard teaching]",
        "**Interaction type B - the other drug is raised** (metformin by DTG; statins, ergots, steroids by ritonavir): danger is **toxicity**. [Standard teaching]",
        "**Interaction type C - added toxicity** (TDF with NSAIDs or amikacin; zidovudine with cotrimoxazole or linezolid). [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history in the OPD",
      points: [
        "Ask for **every** other product by name: antacid, iron, calcium, multivitamin, painkiller, inhaler, injection, contraceptive, herbal powder, gym supplement. [Standard teaching]",
        "**Sleep and mood**: DTG can cause insomnia, and less often anxiety, low mood or suicidal thoughts. Ask directly. [Standard teaching]",
        "**Kidney**: often silent. Late clues are thirst, passing much urine, muscle weakness and **bone pain** (low phosphate). [Standard teaching]",
        "**Glucose**: thirst, urination, sudden **weight loss** in the first months of DTG. Ketoacidosis has been reported, though it is rare. [Standard teaching]",
        "**Weight**: ask what the change means to the patient. Some welcome it after illness; others stop tablets because of it. [Standard teaching]",
        "**Breathless and tired on zidovudine**: think anaemia before chest disease. [Standard teaching]",
        "**Fever, rash, vomiting, cough that worsen after each dose** of abacavir: hypersensitivity until proved otherwise. [Standard teaching]",
        "**Atypical**: cold painful fingers or toes after a migraine tablet in a patient on ritonavir means **ergotism**, a limb emergency. [Standard teaching]",
        "Always ask, kindly, how many tablets were missed because of the side effect. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Weight, BMI, waist and BP** at every visit. Asian cut-offs: overweight from BMI 23, obesity from 25. [Standard teaching]",
        "**Pallor** (zidovudine); **scleral yellow tinge in a well person** (atazanavir, unconjugated bilirubin). [Standard teaching]",
        "**Face and limb fat loss with visible veins** (old stavudine or zidovudine); **fat gain in the abdomen or upper back** (older PI, weight gain). [Standard teaching]",
        "**Moon face, striae, thin skin, proximal weakness**: iatrogenic **Cushing syndrome** from steroid plus ritonavir. [Standard teaching]",
        "**Rash**: look for **mouth, eye or genital erosions, skin pain, blisters** (Stevens-Johnson syndrome) and facial swelling with nodes (DRESS). [Standard teaching]",
        "**Bone tenderness, waddling gait**, pain on hip rotation: osteomalacia, stress fracture, avascular necrosis. [Standard teaching]",
        "**Ankle jerks, vibration and monofilament**: neuropathy from old stavudine, isoniazid, linezolid, diabetes or HIV. [Standard teaching]",
        "**Absent pulses with cold, blue toes** on a PI: ergotism. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Creatinine up on TLD**: harmless **DTG effect** (small, early, stable, clean urine) versus **TDF tubulopathy** (progressive, glycosuria with normal blood glucose, proteinuria, low phosphate) versus volume loss, NSAIDs, cotrimoxazole or HIV nephropathy. [Standard teaching]",
        "**Trimethoprim in cotrimoxazole also blocks creatinine secretion** and raises potassium. A patient on TLD plus cotrimoxazole has two harmless reasons for a small rise. [Standard teaching]",
        "**Weight gain**: return to health, DTG or TAF, diet, low activity, hypothyroidism, steroid interaction, pregnancy, oedema. [Standard teaching]",
        "**Rash in the first 2 months**: ART, **cotrimoxazole**, TB drugs, IRIS, secondary syphilis, scabies. [Standard teaching]",
        "**Jaundice**: atazanavir (normal ALT, unconjugated) versus TB drug hepatitis, viral hepatitis, HBV flare after stopping TDF-lamivudine, haemolysis. [Standard teaching]",
        "**Insomnia**: DTG, depression, alcohol, thyrotoxicosis, night sweats of TB. [Standard teaching]",
        "**Vomiting and deep breathing**: lactic acidosis (zidovudine, stavudine), ketoacidosis, sepsis, metformin with kidney failure. [Standard teaching]",
        "**Rising viral load**: missed doses first, then an **interaction** (rifampicin, carbamazepine, antacid, iron), then resistance. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and cut-offs",
      points: [
        "**Before TLD**: creatinine with **creatinine clearance (Cockcroft-Gault)**, urine dipstick, HBsAg, glucose, haemoglobin, ALT. **Do not delay ART** while waiting unless kidney disease is likely. [Standard teaching]",
        "**Creatinine clearance below 50 mL/min**: avoid TDF in most patients; the ART centre chooses the alternative. [Standard teaching]",
        "**If creatinine rises on TLD**: repeat in 1-2 weeks, test urine for **protein and glucose**, and check serum phosphate, potassium and bicarbonate. [Standard teaching]",
        "**Points to TDF injury**: eGFR down more than 25% and below 60, proteinuria, **glycosuria with normal blood glucose**, phosphate low, bicarbonate low. [Standard teaching]",
        "**Cystatin C** is not affected by DTG and settles doubt where available. [Standard teaching]",
        "**Glucose**: baseline, about **3 months** after starting DTG in people at risk, then yearly. Prefer fasting glucose, as **HbA1c reads low** with zidovudine or haemolysis. [Standard teaching]",
        "**Haemoglobin on zidovudine**: baseline, then around weeks 4, 8 and 12. Avoid zidovudine when haemoglobin is **below 8 g/dL**. [Standard teaching]",
        "**ALT on nevirapine**: baseline, 2, 4 and 12 weeks. **HLA-B*5701** before abacavir where available; if not available, counsel in writing. [Standard teaching]",
        "**Viral load** 3 months or so after any interaction is found and fixed. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD: side effect by side effect",
      points: [
        "**Nausea**: take TLD with food; it usually settles in 2-4 weeks. [Standard teaching]",
        "**Insomnia on DTG**: move the tablet to the **morning**, cut evening tea and screens. If it persists or mood falls, contact the ART centre. [Standard teaching]",
        "**Weight gain**: do **not** stop DTG for weight alone. Check waist, glucose, lipids and BP; give a diet and 150 minutes a week activity plan; prefer TDF over TAF if kidneys allow. [Standard teaching]",
        "**New high glucose**: confirm, test **urine ketones** if weight is falling, start diabetes care. If severe or ketotic, give insulin and ask the ART centre about a switch. [Standard teaching]",
        "**Proven TDF kidney injury**: ART centre replaces **only TDF** (abacavir, TAF or zidovudine). If HBsAg positive, a hepatitis B drug (**TAF or entecavir**) must continue. [Standard teaching]",
        "**Bone**: calcium-rich food, vitamin D if low, stop tobacco, FRAX; space calcium tablets from DTG. [Standard teaching]",
        "**Zidovudine anaemia (Hb below 8 g/dL or a fall over 25%)**: switch zidovudine; transfuse only if symptomatic or very low. [Standard teaching]",
        "**Mild rash without danger signs** on nevirapine lead-in: do not raise the dose; review in 48 hours. **Any mucosal lesion or fever: stop and admit**. [Standard teaching]",
        "**Atazanavir jaundice**: reassure if ALT is normal; change only if the patient is distressed. [Standard teaching]"
      ]
    },
    {
      heading: "Interactions: the prescribing rules",
      points: [
        "**Rifampicin with TLD**: give one **extra DTG 50 mg about 12 hours after the TLD tablet** (DTG 50 mg twice daily). WHO advises this dose change. [WHO TB Knowledge Sharing Platform]",
        "**Continue the extra dose for 2 weeks after the last rifampicin dose**. This was also the schedule used in the RADIANT-TB trial. [RADIANT-TB, Lancet HIV 2023]",
        "**Once-daily DTG with rifampicin** looked adequate in RADIANT-TB, but the trial was **not powered to compare arms**, so twice daily remains the written standard. [RADIANT-TB, Lancet HIV 2023]",
        "**Rifampicin with boosted PIs**: do not combine; use **rifabutin**. WHO 2026 notes this limit for darunavir/ritonavir too. [WHO 2026]",
        "**Antacids, iron, calcium, zinc, sucralfate**: take DTG **2 hours before or 6 hours after**. **Calcium or iron may be taken with DTG if both are taken with food**. [Tivicay US label 2026]",
        "**Metformin**: the US label limits the total to **1,000 mg a day** when starting with DTG. South Africa now allows up to 2,000 mg with DTG once daily. In India, stay at 1,000 mg unless a specialist agrees. [Liverpool HIV Interactions]",
        "**Metformin when DTG is twice daily** (TB treatment): the rise is bigger, so keep to a low dose, check eGFR, and use insulin if control fails. [Standard teaching]",
        "**Carbamazepine**: DTG 50 mg twice daily. **Phenytoin and phenobarbitone**: avoid with DTG; prefer **levetiracetam**. [Standard teaching]",
        "**Statins**: safe with DTG. **With boosted PIs, simvastatin and lovastatin are contraindicated**; start atorvastatin or rosuvastatin low; pitavastatin is simplest. [Standard teaching]",
        "**Ergotamine, oral midazolam, sildenafil for lung pressure, and fluticasone, budesonide or triamcinolone** should not go with ritonavir. Use **beclomethasone** if an inhaled steroid is needed. [Standard teaching]"
      ]
    },
    {
      heading: "Management in IPD and emergency",
      points: [
        "**Admit** for mucosal rash, jaundice with raised ALT, acute kidney injury, ketoacidosis, lactic acidosis, ergotism or severe anaemia. [Standard teaching]",
        "**Abacavir hypersensitivity**: stop abacavir, give fluids and support, and **never give it again**. Re-challenge can kill within hours. Write it on the record. [Standard teaching]",
        "**Stevens-Johnson syndrome, DRESS or liver failure**: stop **all** suspected drugs including cotrimoxazole and nevirapine; restart one by one with the ART centre. [Standard teaching]",
        "**Lactic acidosis**: lactate **above 5 mmol/L with pH below 7.35**. Stop zidovudine or stavudine, give fluids, treat sepsis, restart with a safer backbone. [Standard teaching]",
        "**Fanconi with severe weakness**: check potassium and phosphate, give ECG monitoring, replace both, and stop TDF. [Standard teaching]",
        "**Ergotism**: stop the ergot and the PI, warm the limb, heparin and vasodilator infusion under a vascular team. [Standard teaching]",
        "**On admission**, never let ART lapse by accident. If the patient cannot swallow, ask before crushing tablets; do not mix with antacid or tube feeds rich in calcium. [Standard teaching]",
        "**If ART must stop in a hepatitis B carrier**, watch ALT weekly at first: a flare can cause liver failure. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations: women, contraception and pregnancy",
      points: [
        "**DTG has no important interaction with hormonal contraception**; all methods can be used. [Standard teaching]",
        "**Efavirenz lowers implant hormones**: pregnancy rates with the two-rod levonorgestrel implant were about **7-15%** in studies summarised by FHI 360. [FHI 360 ART tool]",
        "**Rifampicin**: combined pills, progestin-only pills and implants become unreliable. Prefer **DMPA (Antara) at the usual 12-13 weeks, copper IUD or LNG-IUS**, plus condoms. [Standard teaching]",
        "**Boosted PIs** may change pill levels; DMPA and IUDs are not affected in a way that matters. [Standard teaching]",
        "**Emergency contraception with efavirenz or rifampicin**: **copper IUD is best**; if refused, a **double dose of levonorgestrel (3 mg)** is usual advice. [Standard teaching]",
        "**Pregnancy**: DTG is preferred and safe. Iron-folic acid and calcium tablets are the everyday trap: **take TLD with a meal, or 2 hours before / 6 hours after**. [Standard teaching]",
        "**WHO issued the 6th edition of the Medical Eligibility Criteria in November 2025**, with updated advice on HIV drugs and contraceptives; use its tables for categories. [WHO MEC 2025]",
        "**DMPA plus TDF** both lower bone density a little. This is a reason to advise calcium and activity, not to refuse the method. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations: age, organ disease and co-morbidity",
      points: [
        "**CKD**: DTG needs no dose change in most; **lamivudine is reduced** at low clearance, so the fixed TLD tablet may not fit. TAF can usually be used down to about 30 mL/min. [Standard teaching]",
        "**Older adults**: more drugs, more falls. Do a full drug review every visit; avoid long NSAID courses with TDF. [Standard teaching]",
        "**Diabetes**: SGLT2 inhibitors and GLP-1 agonists do not interact with DTG. SGLT2 inhibitors cause glycosuria, so **dipstick glucose no longer signals Fanconi**. [Standard teaching]",
        "**Heart disease**: for people with HIV aged 40-75 with 10-year risk of 5% or more, US guidance advises at least a moderate statin: **pitavastatin 4 mg, atorvastatin 20 mg or rosuvastatin 10 mg daily**. [DHHS statin guidance 2024]",
        "**Direct oral anticoagulants** (rivaroxaban, apixaban) rise with ritonavir and fall with rifampicin or efavirenz; DTG has no such effect. [Standard teaching]",
        "**Epilepsy**: avoid enzyme-inducing drugs; levetiracetam is the easy choice. [Standard teaching]",
        "**Arrhythmia**: dofetilide is contraindicated with DTG. [Tivicay US label 2026]",
        "**Hepatitis B carriers**: tenofovir plus lamivudine treats both viruses. Any switch must keep a full hepatitis B drug. [Standard teaching]",
        "**Children**: dose by weight band; check that an extra dose of DTG is given with rifampicin; syrup iron and zinc for diarrhoea also need spacing. [Standard teaching]"
      ]
    },
    {
      heading: "Complications, prognosis, referral and follow-up",
      points: [
        "**Early TDF injury recovers** over weeks to months after a switch; late or repeated injury leaves CKD. [Standard teaching]",
        "**DTG-related high glucose** often improves after a switch, but some have true type 2 diabetes that was unmasked. [Standard teaching]",
        "**A missed interaction** can cause failure and resistance to the lamivudine backbone; DTG itself resists longest. [Standard teaching]",
        "**Call the ART centre the same day** for suspected abacavir reaction, severe rash, jaundice, clearance below 50 on TDF, or any plan to stop or switch ART. [Standard teaching]",
        "**After starting TLD**: review at 2 weeks (tolerance), 1 month, 3 months, then 6-monthly when stable. [Standard teaching]",
        "**TDF monitoring**: creatinine and urine at baseline, about 6 months, then yearly; 3-6 monthly with diabetes, hypertension, age above 50 or a boosted PI. [Standard teaching]",
        "**Teach three rules**: never stop on your own; show this card to every doctor and chemist; space acidity, iron and calcium tablets. [Standard teaching]",
        "**Check every new drug** on the Liverpool HIV interaction checker before writing it. [Standard teaching]",
        "**Report** serious reactions to the **Pharmacovigilance Programme of India (PvPI)**. [Standard teaching]",
        "**Privacy**: write 'long-term antiviral' on referral slips only with the patient's consent and as the law allows (HIV and AIDS Act 2017). [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**WHO, January 2026**: DTG regimens stay preferred; **darunavir/ritonavir is now the preferred PI**, ahead of atazanavir/ritonavir and lopinavir/ritonavir. [WHO 2026]",
        "**WHO, January 2026**: **tenofovir (TDF or TAF) can be reused** in later regimens even after a failing regimen that contained it, so fewer people need zidovudine. [WHO 2026]",
        "**WHO, January 2026**: **3HP** (weekly isoniazid-rifapentine for 3 months) is the preferred TB preventive treatment for adults and adolescents with HIV.  [WHO 2026]",
        "**DHHS, February 2024**: statin advice for primary prevention from age 40 after the REPRIEVE trial (**36% fewer major cardiovascular events** with pitavastatin). [DHHS statin guidance 2024]",
        "**WHO Medical Eligibility Criteria, 6th edition, November 2025** replaces the 2015 edition for contraceptive choice with ART. [WHO MEC 2025]",
        "**South Africa** has raised the metformin ceiling with once-daily DTG to 2,000 mg a day; India has not been shown to follow this. [Liverpool HIV Interactions]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Commonest question**: 'A man on TLD is started on ATT. What change do you make and for how long?' Extra DTG 50 mg at 12 hours, until 2 weeks after rifampicin ends. [Standard teaching]",
        "**Second**: 'Creatinine is 1.2 after 4 weeks of TLD, was 1.0. What do you do?' Check urine and phosphate, repeat, continue. [Standard teaching]",
        "**Third**: 'Which contraceptive with rifampicin?' DMPA or IUD, plus condoms. [Standard teaching]",
        "**Common mistake**: stopping the whole ART for a mild side effect. [Standard teaching]",
        "**Common mistake**: replacing tenofovir in a hepatitis B carrier with abacavir alone. [Standard teaching]",
        "**Common mistake**: giving a migraine tablet with ergotamine or a triamcinolone joint injection to a patient on ritonavir. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Antiretroviral drugs: dose and main toxicity",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Tenofovir disoproxil (TDF)",
          "300 mg oral once daily",
          "Lifelong; avoid if clearance under 50 mL/min",
          "Tubulopathy, falling eGFR, bone loss; hepatitis B flare on stopping"
        ],
        [
          "Tenofovir alafenamide (TAF)",
          "25 mg oral once daily (10 mg with boosted PI)",
          "Lifelong; usable to about 30 mL/min",
          "More weight and lipid gain; not usually given with rifampicin"
        ],
        [
          "Lamivudine",
          "300 mg oral once daily or 150 mg twice daily",
          "Lifelong; reduce in CKD",
          "Very well tolerated; hepatitis B flare on stopping"
        ],
        [
          "Dolutegravir",
          "50 mg oral once daily; 50 mg twice daily with rifampicin or carbamazepine",
          "Lifelong; twice daily until 2 weeks after rifampicin",
          "Insomnia, weight gain, high glucose, small creatinine rise; dofetilide contraindicated"
        ],
        [
          "Abacavir",
          "600 mg oral once daily",
          "Lifelong",
          "Hypersensitivity (HLA-B*5701); avoid in high cardiac risk; never re-challenge"
        ],
        [
          "Zidovudine",
          "300 mg oral twice daily",
          "Check Hb in the first 3 months",
          "Anaemia, neutropenia, myopathy, fat loss, lactic acidosis; avoid if Hb under 8"
        ],
        [
          "Efavirenz",
          "400-600 mg oral at bedtime",
          "Alternative drug",
          "Vivid dreams, dizziness, depression, rash, gynaecomastia; lowers implant hormones"
        ],
        [
          "Nevirapine",
          "200 mg once daily for 14 days, then twice daily",
          "Lead-in reduces rash",
          "Rash, SJS, fatal hepatitis; not for PEP"
        ],
        [
          "Atazanavir/ritonavir",
          "300/100 mg oral once daily with food",
          "Second line",
          "Harmless jaundice, kidney stones; avoid with PPI and rifampicin"
        ],
        [
          "Darunavir/ritonavir",
          "800/100 mg once daily or 600/100 mg twice daily with food",
          "Second or third line",
          "Rash (sulfa part), hepatitis, lipids; many CYP3A4 interactions"
        ]
      ]
    },
    {
      heading: "Interaction table for the OPD",
      columns: [
        "Other drug",
        "With dolutegravir (TLD)",
        "With a boosted protease inhibitor"
      ],
      rows: [
        [
          "Rifampicin",
          "Extra DTG 50 mg at 12 hours, until 2 weeks after",
          "Do not combine; use rifabutin"
        ],
        [
          "Metformin",
          "Limit to 1,000 mg a day; check eGFR",
          "No important effect"
        ],
        [
          "Antacid, iron, calcium, zinc",
          "DTG 2 h before or 6 h after; calcium or iron together with food is fine",
          "Antacids matter mainly for atazanavir"
        ],
        [
          "Simvastatin, lovastatin",
          "Safe",
          "Contraindicated (rhabdomyolysis)"
        ],
        [
          "Atorvastatin, rosuvastatin",
          "Usual dose",
          "Start low, limit dose, watch muscle pain"
        ],
        [
          "Carbamazepine",
          "DTG 50 mg twice daily",
          "Avoid"
        ],
        [
          "Phenytoin, phenobarbitone",
          "Avoid; use levetiracetam",
          "Avoid"
        ],
        [
          "Fluticasone, budesonide, triamcinolone",
          "Safe",
          "Cushing and adrenal suppression; use beclomethasone"
        ],
        [
          "Ergotamine",
          "Safe from interaction",
          "Contraindicated (limb ischaemia)"
        ],
        [
          "Omeprazole",
          "Safe",
          "Avoid with atazanavir"
        ]
      ]
    },
    {
      heading: "Raised creatinine on TLD: which cause",
      columns: [
        "Feature",
        "Dolutegravir effect",
        "Tenofovir tubulopathy",
        "Volume loss or NSAID injury"
      ],
      rows: [
        [
          "Timing",
          "First 4 weeks",
          "Months to years",
          "Any time, with illness or painkiller"
        ],
        [
          "Course",
          "Small, then flat",
          "Progressive",
          "Rapid, recovers with fluids"
        ],
        [
          "Urine protein",
          "None",
          "Present (tubular)",
          "None or mild"
        ],
        [
          "Urine glucose, normal blood glucose",
          "Absent",
          "Present",
          "Absent"
        ],
        [
          "Phosphate",
          "Normal",
          "Low",
          "Normal or high"
        ],
        [
          "Action",
          "Continue TLD",
          "ART centre switches TDF",
          "Stop NSAID, rehydrate, recheck"
        ]
      ]
    },
    {
      heading: "Contraception with ART and TB drugs",
      columns: [
        "Method",
        "Dolutegravir",
        "Efavirenz",
        "Rifampicin"
      ],
      rows: [
        [
          "Combined or progestin-only pill",
          "Fine",
          "May be weaker; add condoms",
          "Not reliable"
        ],
        [
          "Implant",
          "Fine",
          "Higher failure",
          "Not reliable"
        ],
        [
          "DMPA injection",
          "Fine",
          "Fine",
          "Fine at usual interval"
        ],
        [
          "Copper IUD or LNG-IUS",
          "Fine",
          "Fine",
          "Fine"
        ],
        [
          "Levonorgestrel emergency pill",
          "1.5 mg",
          "3 mg; copper IUD better",
          "3 mg; copper IUD better"
        ]
      ]
    },
    {
      heading: "Monitoring calendar and action cut-offs",
      columns: [
        "Test",
        "When",
        "Act if"
      ],
      rows: [
        [
          "Creatinine clearance, urine dipstick",
          "Baseline, 6 months, yearly; 3-6 monthly if high risk",
          "Clearance under 50, or glycosuria with normal glucose"
        ],
        [
          "Fasting glucose",
          "Baseline, 3 months if at risk, yearly",
          "126 mg/dL or more, repeat to confirm"
        ],
        [
          "Weight, BMI, waist",
          "Every visit",
          "Rapid gain, or any unexplained loss"
        ],
        [
          "Haemoglobin (zidovudine)",
          "Baseline, weeks 4, 8, 12",
          "Under 8 g/dL or fall over 25%"
        ],
        [
          "ALT (nevirapine)",
          "Baseline, weeks 2, 4, 12",
          "Over 5 times normal, or any rise with rash or fever"
        ],
        [
          "Lipids",
          "Baseline, yearly; after PI start",
          "By cardiovascular risk"
        ],
        [
          "Viral load",
          "6 and 12 months, yearly; after a corrected interaction",
          "Above 1,000 copies/mL"
        ]
      ]
    }
  ],
  redFlags: [
    "Rash with fever, blisters, or mouth, eye or genital erosions",
    "Fever, rash, vomiting or breathlessness in the first 6 weeks of abacavir, worse after each dose",
    "Jaundice with raised ALT, or vomiting with liver pain",
    "Vomiting with deep breathing: lactic acidosis or ketoacidosis",
    "Rapid creatinine rise, severe muscle weakness, or potassium or phosphate very low",
    "Cold, blue, painful limb on ritonavir after an ergot tablet",
    "Suicidal thoughts after starting dolutegravir or efavirenz",
    "Severe breathlessness with marked pallor on zidovudine"
  ],
  pearls: [
    "**TLD plus rifampicin = add DTG 50 mg at 12 hours, and for 2 weeks after rifampicin ends.**",
    "**'2 before, 6 after'**: dolutegravir and metals. Food lets calcium and iron go together with it.",
    "**Metformin with DTG: 1 gram is the limit** in most guidance.",
    "**DTG raises creatinine, not kidney damage**; TDF gives glycosuria with normal blood glucose.",
    "**TAF: kinder to kidney and bone, heavier on the scale.**",
    "**Never re-challenge abacavir.**",
    "**Never stop tenofovir-lamivudine in a hepatitis B carrier without cover.**",
    "**Ritonavir hates 'SEFTy'**: Simvastatin, Ergot, Fluticasone, Triamcinolone.",
    "**Rifampicin breaks pills and implants, not DMPA or IUDs.**",
    "**Zidovudine thins the blood count**: check Hb at 4, 8 and 12 weeks."
  ],
  theory: [
    {
      id: "infectious-fever-art-toxicity-interactions-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "A 45-year-old man with type 2 diabetes on metformin 1 g twice daily is on tenofovir-lamivudine-dolutegravir (TLD). He is now diagnosed with drug-sensitive pulmonary tuberculosis. (a) List the side effects of each drug in TLD. (b) Describe the drug interactions you expect and the changes you will make. (c) Outline monitoring and counselling.",
      openingLines: [
        "TLD is well tolerated, but tenofovir can harm kidney and bone, and dolutegravir can cause insomnia, weight gain and high glucose.",
        "Rifampicin lowers dolutegravir by inducing UGT1A1 and CYP3A4; dolutegravir raises metformin by blocking renal OCT2."
      ],
      answer: [
        {
          heading: "Side effects of TLD (2.5 marks)",
          points: [
            "Tenofovir disoproxil: proximal tubulopathy (Fanconi), fall in eGFR, bone loss, hepatitis B flare on stopping.",
            "Lamivudine: very few; reduce dose in CKD; hepatitis B flare on stopping.",
            "Dolutegravir: insomnia, headache, mood change, weight gain, hyperglycaemia, small harmless creatinine rise."
          ]
        },
        {
          heading: "Rifampicin and dolutegravir (2 marks)",
          points: [
            "Rifampicin induces UGT1A1 and CYP3A4, so dolutegravir falls, with risk of failure and resistance.",
            "Continue TLD; add dolutegravir 50 mg about 12 hours later.",
            "Continue the extra tablet for 2 weeks after the last rifampicin dose."
          ]
        },
        {
          heading: "Metformin and dolutegravir (1.5 marks)",
          points: [
            "OCT2 and MATE1 block raises metformin: AUC up 79% with once-daily and 145% with twice-daily dolutegravir.",
            "He takes 2 g a day: cut to 1 g a day or less, check eGFR, watch for vomiting and acidosis.",
            "Add insulin if control is lost; TB itself and rifampicin (lower sulfonylurea levels) worsen glucose."
          ]
        },
        {
          heading: "Other care at the same visit (1 mark)",
          points: [
            "Pyridoxine with isoniazid; cotrimoxazole prophylaxis; space antacid, iron and calcium 2 hours after or 6 hours before the dolutegravir tablet.",
            "Avoid NSAIDs with tenofovir."
          ]
        },
        {
          heading: "Monitoring (1.5 marks)",
          points: [
            "Creatinine clearance, urine protein and glucose, potassium: baseline, 1 month, then 3-monthly on ATT.",
            "Fasting glucose fortnightly at first; ALT if symptoms; viral load at the end of ATT or earlier if doses are missed."
          ]
        },
        {
          heading: "Counselling and referral (1.5 marks)",
          points: [
            "Give a written timetable: TLD at 8 am with breakfast, dolutegravir at 8 pm.",
            "Do not stop any tablet alone. Return for jaundice, rash, vomiting or low mood.",
            "Link the ART centre and the NTEP centre; household TB screening."
          ]
        }
      ],
      mustDraw: [
        "Timetable of TLD, extra dolutegravir, rifampicin and metformin across the day",
        "Table: raised creatinine from dolutegravir versus tenofovir"
      ],
      markSplit: [
        {
          part: "Side effects of TLD",
          marks: 2.5
        },
        {
          part: "Rifampicin-dolutegravir",
          marks: 2
        },
        {
          part: "Metformin",
          marks: 1.5
        },
        {
          part: "Other care",
          marks: 1
        },
        {
          part: "Monitoring",
          marks: 1.5
        },
        {
          part: "Counselling",
          marks: 1.5
        }
      ],
      keywords: [
        "TLD",
        "dolutegravir 50 mg twice daily",
        "2 weeks after rifampicin",
        "OCT2",
        "metformin 1000 mg",
        "Fanconi",
        "UGT1A1"
      ]
    },
    {
      id: "infectious-fever-art-toxicity-interactions-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on tenofovir nephrotoxicity.",
      openingLines: [
        "Tenofovir disoproxil can injure the proximal tubule by mitochondrial toxicity, causing a Fanconi picture and falling GFR.",
        "It is uncommon, often silent, and usually reversible if found early."
      ],
      answer: [
        {
          heading: "Risk factors (1 mark)",
          points: [
            "Age above 50, low weight, eGFR below 60, diabetes, hypertension, NSAIDs, aminoglycosides, boosted protease inhibitor."
          ]
        },
        {
          heading: "Mechanism and features (1 mark)",
          points: [
            "Entry by OAT1, build-up in the cell, mitochondrial damage; loss of phosphate, glucose, amino acids and bicarbonate.",
            "Silent, or weakness, polyuria and bone pain."
          ]
        },
        {
          heading: "Diagnosis (1 mark)",
          points: [
            "Glycosuria with normal blood glucose, tubular proteinuria, low phosphate, low bicarbonate, falling eGFR.",
            "Separate from the dolutegravir effect: small, early, stable, clean urine."
          ]
        },
        {
          heading: "Management (1.5 marks)",
          points: [
            "Stop NSAIDs, correct volume, potassium and phosphate; ART centre replaces only tenofovir disoproxil.",
            "If HBsAg positive, keep tenofovir alafenamide or entecavir."
          ]
        },
        {
          heading: "Prevention (0.5 mark)",
          points: [
            "Baseline clearance; avoid below 50 mL/min; creatinine and urine at 6 months, then yearly."
          ]
        }
      ],
      mustDraw: [
        "Proximal tubule cell showing entry by OAT1 and the substances lost"
      ],
      markSplit: [
        {
          part: "Risk factors",
          marks: 1
        },
        {
          part: "Mechanism and features",
          marks: 1
        },
        {
          part: "Diagnosis",
          marks: 1
        },
        {
          part: "Management",
          marks: 1.5
        },
        {
          part: "Prevention",
          marks: 0.5
        }
      ],
      keywords: [
        "Fanconi syndrome",
        "OAT1",
        "glycosuria",
        "hypophosphataemia",
        "creatinine clearance 50",
        "TAF",
        "hepatitis B"
      ]
    }
  ],
  mcqs: [
    {
      id: "infectious-fever-art-toxicity-interactions-q1",
      stem: "A 32-year-old woman stable on TLD starts rifampicin-based treatment for pulmonary TB. Which change to her ART is correct?",
      options: [
        "Stop dolutegravir and give efavirenz 600 mg until TB treatment ends",
        "Add dolutegravir 50 mg 12 hours after the TLD tablet, until 2 weeks after rifampicin ends",
        "Double the whole TLD tablet to one tablet twice daily",
        "Change to atazanavir/ritonavir for the period of TB treatment"
      ],
      answer: 1,
      explanation: "Rifampicin induces UGT1A1 and CYP3A4 and lowers dolutegravir, so 50 mg twice daily is advised, continued for 2 weeks while induction fades. Doubling TLD would also double tenofovir. Protease inhibitors cannot be given with rifampicin, and a switch to efavirenz is not needed.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-art-toxicity-interactions-q2",
      stem: "A man starts TLD. After 4 weeks his creatinine has risen from 0.9 to 1.05 mg/dL. Urine shows no protein or glucose and phosphate is normal. What is the best explanation?",
      options: [
        "Early tenofovir proximal tubulopathy",
        "HIV-associated nephropathy",
        "Dolutegravir blocking tubular creatinine secretion",
        "Lamivudine-induced interstitial nephritis"
      ],
      answer: 2,
      explanation: "Dolutegravir blocks OCT2, giving a small early rise in creatinine that then stays flat without a true fall in GFR. Tenofovir tubulopathy usually comes later with glycosuria, proteinuria and low phosphate. HIV nephropathy causes heavy proteinuria, and lamivudine rarely harms the kidney.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-art-toxicity-interactions-q3",
      stem: "A woman on atazanavir/ritonavir takes a combination tablet for migraine and next day has cold, painful, blue toes. Which component is responsible?",
      options: [
        "Paracetamol",
        "Caffeine",
        "Prochlorperazine",
        "Ergotamine"
      ],
      answer: 3,
      explanation: "Ritonavir blocks CYP3A4 and raises ergotamine to toxic levels, causing severe vasospasm (ergotism). The combination is contraindicated. Paracetamol, caffeine and prochlorperazine do not cause limb ischaemia with ritonavir.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-art-toxicity-interactions-q4",
      stem: "A woman with HIV on TLD is taking rifampicin for TB and wants reliable contraception. Which method is most suitable?",
      options: [
        "Depot medroxyprogesterone acetate injection",
        "Combined oral contraceptive pill",
        "Etonogestrel implant",
        "Progestin-only pill"
      ],
      answer: 0,
      explanation: "DMPA levels are high enough that rifampicin does not make it unreliable, and it is given at the usual interval; IUDs are also suitable. Rifampicin induces CYP3A4 and lowers hormone levels from combined pills, progestin-only pills and implants. Condoms should be added for infection protection.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-art-toxicity-interactions-q5",
      stem: "A man with HIV and chronic hepatitis B on TLD develops proven tenofovir disoproxil tubulopathy with creatinine clearance of 42 mL/min. Which plan is safest?",
      options: [
        "Replace tenofovir with abacavir and give no other hepatitis B drug",
        "Stop all antiretroviral drugs until creatinine is normal",
        "Replace tenofovir disoproxil with tenofovir alafenamide, or add entecavir to a new backbone",
        "Continue TLD and repeat creatinine after one year"
      ],
      answer: 2,
      explanation: "Tenofovir disoproxil must be replaced, but hepatitis B still needs a potent drug: tenofovir alafenamide or entecavir. Abacavir has no useful hepatitis B activity and lamivudine alone leads to resistance. Stopping everything risks a hepatitis flare and HIV rebound, and continuing worsens the kidney.",
      difficulty: "hard"
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "WHO updated recommendations on HIV clinical management: recommendations for a public health approach (released January 2026)",
    "NACO National Guidelines for HIV Care and Treatment, 2021",
    "WHO Medical Eligibility Criteria for Contraceptive Use, 6th edition, 2025",
    "DHHS Guidelines for the Use of Antiretroviral Agents in Adults and Adolescents with HIV: statin recommendations, 2024",
    "University of Liverpool HIV Drug Interactions checker (hiv-druginteractions.org)",
    "Dolutegravir (Tivicay) US prescribing information, 2026"
  ]
});
// </infectious-fever-art-toxicity-interactions>
// <infectious-fever-hiv-iris-advanced-disease>
topics.push({
  id: "infectious-fever-hiv-iris-advanced-disease",
  title: "Advanced HIV Disease and IRIS",
  oneLiner: "**Advanced HIV disease (AHD)** is a **CD4 count below 200 cells/mm3 or WHO stage 3 or 4** (and most children under 5 with HIV); it needs a **same-day package** of TB tests with **urine LF-LAM, serum CrAg, cotrimoxazole, TB prevention and rapid ART**, while watching for **IRIS**, an inflammatory worsening in the first weeks to months after ART.",
  frequency: "common",
  keywords: [
    "advanced HIV disease",
    "AHD package",
    "CD4 below 200",
    "TB-LAM",
    "LF-LAM",
    "CrAg",
    "cryptococcal antigen",
    "cotrimoxazole prophylaxis",
    "IRIS",
    "immune reconstitution inflammatory syndrome",
    "paradoxical TB-IRIS",
    "unmasking IRIS",
    "PredART",
    "REALITY trial",
    "timing of ART",
    "TB meningitis ART delay",
    "COAT trial",
    "rapid ART",
    "pre-emptive fluconazole",
    "late presenter"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**AHD in adults, adolescents and children aged 5 or more**: **CD4 below 200 cells/mm3 or WHO clinical stage 3 or 4**. [WHO 2025]",
        "**Children under 5 years** with HIV are treated as AHD because they worsen fast; a child who has been on ART for over a year and is well is the usual exception. [Standard teaching]",
        "**IRIS** (immune reconstitution inflammatory syndrome) is a new or worse inflammatory illness after ART starts, due to **recovering immunity**, and not explained by drug failure, drug toxicity or a new infection. [Standard teaching]",
        "AHD is **not only late diagnosis**. At 17 Mumbai ART centres in 2020-21, **4,334 of 38,042 people (about 11%)** had AHD, and only about **one in five was new to ART**. [Mumbai ART centre study]",
        "In a Delhi centre, CD4 was below 200 in **27% of people starting ART and 6% of those already in care**. [MAMC Delhi 2023]",
        "**TB, cryptococcal disease, severe bacterial infection and Pneumocystis pneumonia** cause most deaths, mainly in the **first 3 months**. [Standard teaching]",
        "**Paradoxical TB-IRIS** affects about **18%** of adults with HIV-TB who start ART; about **2%** die because of it. [TB-IRIS meta-analysis]",
        "This topic covers the package, ART timing and IRIS. For treatment doses of each infection see the Opportunistic infections in HIV topic. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Why people reach AHD**: never tested, tested but not linked, stopped ART, or **failing ART**. [Standard teaching]",
        "**Ask what broke down**: travel for work, stigma, alcohol, depression, side effects, cost of travel, pregnancy, jail. [Standard teaching]",
        "**Host risks for IRIS**: **CD4 below 50**, high viral load before ART, and a **fast fall in viral load** after ART. [Standard teaching]",
        "**Pathogen risks for IRIS**: widespread TB, high cryptococcal load, and **short time between OI treatment and ART**. [Standard teaching]",
        "Low starting CD4 raised TB-IRIS (risk ratio about **1.5**) and death (about **2.4**) in pooled TB-HIV trials. [TB-HIV meta-analysis 2021]",
        "**Common IRIS triggers in India**: TB, cryptococcus, CMV, herpes zoster, hepatitis B and C, leprosy, and healed skin or eye infections. [Standard teaching]",
        "**Dolutegravir** lowers virus fast, but trials have not shown a clear rise in serious IRIS, so it is not a reason to choose another drug. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "**CD4 loss** weakens macrophages: granulomas become loose, bacilli and fungi multiply, and **inflammation is poor**. So illness is silent, smear-negative and widespread. [Standard teaching]",
        "**Few signs, many organisms** is the core idea of AHD. It explains why **antigen tests in urine and blood** work best at low CD4. [Standard teaching]",
        "**ART first moves memory T cells** out of lymph nodes into blood (weeks 1-8); new naive cells come later (months). [Standard teaching]",
        "These returned cells meet a large load of antigen and release **interferon-gamma, TNF and IL-6**. The result is fever, swollen nodes and pus. [Standard teaching]",
        "**Innate cells also over-react**: monocytes and neutrophils release inflammasome cytokines, so IRIS can occur even when CD4 has barely risen. [Standard teaching]",
        "**Paradoxical IRIS**: the germs may be dead or dying; the antigen drives the illness. That is why cultures are often negative and **steroids help**. [Standard teaching]",
        "**Unmasking IRIS**: live, undiagnosed infection becomes visible. It needs **antimicrobials first**. [Standard teaching]",
        "**In a closed space** (brain, pericardium, airway, eye) even mild swelling is dangerous. This is why ART is delayed in **meningitis**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification",
      points: [
        "**WHO stage 3** examples: weight loss over 10%, oral candida, pulmonary TB, severe bacterial infection, chronic diarrhoea or fever over 1 month. [Standard teaching]",
        "**WHO stage 4** examples: extrapulmonary TB, Pneumocystis pneumonia, cryptococcal meningitis, toxoplasmosis, oesophageal candida, Kaposi sarcoma, HIV wasting. [Standard teaching]",
        "**Seriously ill adult (danger signs)**: respiratory rate 30 or more, heart rate 120 or more, temperature 39 C or more, or **unable to walk unaided**. Any one needs same-day hospital care. [Standard teaching]",
        "**CD4 bands**: under 200 (Pneumocystis, TB-LAM and CrAg testing), under 100 (cryptococcus, toxoplasma), under 50 (CMV, MAC, **highest IRIS risk**). [Standard teaching]",
        "**IRIS type 1, paradoxical**: a known, treated infection gets worse after ART. [Standard teaching]",
        "**IRIS type 2, unmasking**: a hidden infection appears, often with strong inflammation, after ART. [Standard teaching]",
        "**By severity**: mild (nodes, low fever), moderate (abscess, effusion, admission), **life-threatening** (airway, brain, tamponade, respiratory failure). [Standard teaching]",
        "**Other forms**: autoimmune (Graves disease 1-2 years after ART) and tumour (Kaposi sarcoma flare). [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "**Four-symptom TB screen**: cough, fever, weight loss, night sweats of any length. [Standard teaching]",
        "**Headache of any severity**, blurred vision, vomiting, confusion or change in behaviour: think cryptococcus, TB, toxoplasma. [Standard teaching]",
        "**Breathlessness on effort with dry cough** over weeks: Pneumocystis pneumonia. [Standard teaching]",
        "**Pain on swallowing, chronic diarrhoea, floaters or loss of vision**, skin lumps, leg weakness. [Standard teaching]",
        "**ART history in detail**: ever taken, when stopped, last viral load. People often hide this from fear of blame, so ask gently. [Standard teaching]",
        "**For IRIS ask four dates**: OI treatment start, first improvement, ART start, and first day of worsening. [Standard teaching]",
        "**Typical TB-IRIS story**: TB symptoms improve on ATT, ART starts, and within **1-4 weeks** fever returns, nodes enlarge or breathlessness grows. [Standard teaching]",
        "**Atypical**: abdominal pain (nodes, abscess), new seizures (tuberculoma), sudden eye blur (CMV uveitis), jaundice (hepatitis B flare). [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Count danger signs first**: respiratory rate, pulse, temperature, SpO2, and ask the patient to walk. [Standard teaching]",
        "**SpO2 after walking** 1-2 minutes: a fall suggests Pneumocystis pneumonia even with a near-normal chest. [Standard teaching]",
        "**Mouth**: candida, hairy leukoplakia, purple palate patches (Kaposi). [Standard teaching]",
        "**Skin**: umbilicated papules (cryptococcus, histoplasma, talaromyces), zoster scar, seborrhoeic dermatitis, prurigo. [Standard teaching]",
        "**Nodes**: size in cm, tenderness, fluctuation. Measure and record so that IRIS can be judged later. [Standard teaching]",
        "**Nervous system**: level of alertness, neck stiffness (**often absent in cryptococcal meningitis**), sixth nerve palsy, papilloedema, focal weakness. [Standard teaching]",
        "**Fundus** when CD4 is below 100 or there is any eye symptom. [Standard teaching]",
        "**In suspected IRIS** look for tense pericardial effusion, airway nodes with stridor, psoas abscess and a tender liver. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis: is it really IRIS?",
      points: [
        "**IRIS is a diagnosis of exclusion**. Before using the label, answer five questions. [Standard teaching]",
        "**1. Is the patient taking the tablets?** Missed ATT or ART gives the same picture without inflammation. [Standard teaching]",
        "**2. Is it drug-resistant TB?** Check the rifampicin result; repeat molecular test and send culture with drug sensitivity. [Standard teaching]",
        "**3. Is there a second infection or lymphoma?** Two infections together are common below CD4 100. [Standard teaching]",
        "**4. Is it drug toxicity?** Rash, hepatitis, cotrimoxazole fever, abacavir hypersensitivity. [Standard teaching]",
        "**5. Is the drug level low?** Rifampicin with azoles or dolutegravir, vomiting, diarrhoea. [Standard teaching]",
        "**Supports IRIS**: started within 3 months of ART, earlier improvement on OI treatment, falling viral load, sterile or culture-negative pus, prominent inflammation. [Standard teaching]",
        "**Against IRIS**: viral load not falling, no ART taken, positive culture after proper treatment, gradual decline without inflammation. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations: the same-day AHD screen",
      points: [
        "**CD4 count is the preferred way to find AHD**; use clinical stage only when CD4 is not available. Ask for it in **new, returning and failing** patients. [WHO 2025]",
        "**TB in adults with symptoms, serious illness or AHD**: do a **rapid molecular test on a respiratory sample and urine LF-LAM together**, as the first step (strong recommendation). [WHO 2025]",
        "**LF-LAM**: bedside urine strip, result in **25 minutes**, needs no sputum. It misses many cases (overall sensitivity about 40%, better at CD4 below 100), so a **negative test does not exclude TB**. [Standard teaching]",
        "**A positive LF-LAM in AHD: start ATT the same day**, and still send samples for rifampicin resistance. [Standard teaching]",
        "**Serum CrAg (finger-prick or serum strip)** before starting or restarting ART when **CD4 is below 200**. [WHO 2025]",
        "**CrAg positive**: do a **lumbar puncture**, even without headache, with opening pressure and CSF CrAg. See the Systemic fungal infections topic. [Standard teaching]",
        "**Chest X-ray, ultrasound abdomen** (nodes, splenic micro-abscess, effusion), CBC, creatinine, ALT, glucose, HBsAg, anti-HCV, syphilis test. [Standard teaching]",
        "**Viral load**: baseline is not needed to start ART in a new patient, but is **essential in a person already on ART**. [Standard teaching]",
        "**In suspected IRIS**: viral load (expect at least a 1 log10 fall), repeat cultures and resistance test, imaging, CSF if headache, aspirate of pus. [Standard teaching]",
        "**CRP is high in IRIS and in infection**, so it cannot separate them. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD: the AHD package",
      points: [
        "**Step 1, triage**: danger signs go to hospital the same day. Do not send a drowsy or breathless patient home with a date for ART. [Standard teaching]",
        "**Step 2, screen**: CD4, molecular TB test plus LF-LAM, CrAg, chest X-ray. [Standard teaching]",
        "**Step 3, prevent - cotrimoxazole 960 mg (one double-strength tablet) once daily** when CD4 is **below 350 or WHO stage 3-4**, and in people with TB. [NTEP]",
        "**Step 4, prevent TB**: once active TB is excluded, give **3HP** (weekly isoniazid 900 mg + rifapentine 900 mg for 12 weeks); WHO now prefers it for adults and adolescents with HIV. [WHO 2026]",
        "**Step 5, CrAg positive with clear CSF and no symptoms**: **fluconazole 800 mg daily for 2 weeks, 400 mg daily for 8 weeks, then 200 mg daily** until immune recovery. [Standard teaching]",
        "**If CrAg testing is not available**: fluconazole primary prophylaxis (100 mg daily) may be considered below CD4 200. CrAg testing is the better choice. [WHO 2025]",
        "**Step 6, rapid ART**: same day to 7 days with **TLD**, unless there are signs of meningitis. [Standard teaching]",
        "**Step 7, closer support**: phone call in the first week, home visit or tracing for a missed visit, a named treatment supporter. [Standard teaching]",
        "**Enhanced prophylaxis trial (REALITY)**: at CD4 below 100, adding fluconazole, 5 days of azithromycin, one albendazole dose and isoniazid cut deaths at 24 weeks from **12.2% to 8.9%**. [REALITY, NEJM 2017]"
      ]
    },
    {
      heading: "When to start ART",
      points: [
        "**No active infection found**: start **the same day or within 7 days**. [Standard teaching]",
        "**TB symptoms but no meningitis signs**: ART may start while TB tests are under way, with review **within 7 days**. [WHO TB Knowledge Sharing Platform]",
        "**TB (not meningitis)**: start ATT first, then ART **as soon as possible and within 2 weeks**, whatever the CD4. [WHO TB Knowledge Sharing Platform]",
        "**Evidence**: in people with CD4 below 50, early ART lowered deaths by about **29%**, though TB-IRIS more than doubled. [Annals meta-analysis 2015]",
        "**TB meningitis**: delay ART **at least 4 weeks and start within 8 weeks** of ATT, with steroids for the meningitis. [WHO TB Knowledge Sharing Platform]",
        "**Cryptococcal meningitis**: delay ART **4-6 weeks** after antifungals start. In the COAT trial, ART at 1-2 weeks gave more deaths than at about 5 weeks. [COAT, NEJM 2014]",
        "**CrAg positive, CSF negative**: start fluconazole at once. Southern African guidance allows ART immediately; some centres wait about 2 weeks. Follow the ART centre. [Standard teaching]",
        "**Pneumocystis, toxoplasma, bacterial infection, oesophageal candida**: ART within **2 weeks**, once the patient tolerates treatment. [Standard teaching]",
        "**CMV retinitis**: start ganciclovir first; ART within about 2 weeks to lower the risk of eye IRIS. [Standard teaching]",
        "**A person returning after stopping ART** with AHD: re-start TLD on the same rules, and check viral load after 3 months. [Standard teaching]"
      ]
    },
    {
      heading: "Management of IRIS",
      points: [
        "**Rule 1: continue ART. Rule 2: continue OI treatment. Rule 3: exclude resistance and new infection. Rule 4: calm the inflammation.** [Standard teaching]",
        "**Mild**: explain, rest, paracetamol or a short **NSAID** (avoid with TDF if kidneys are weak, dehydration or dengue season doubt). [Standard teaching]",
        "**Drain** large nodes or abscesses by aspiration through normal skin; repeat as needed. This gives relief without steroids. [Standard teaching]",
        "**Moderate or severe TB-IRIS**: **prednisolone 1.5 mg/kg daily for 2 weeks, then 0.75 mg/kg daily for 2 weeks**, then taper by response. [Standard teaching]",
        "**Do not give steroids** for Kaposi sarcoma IRIS (it can spread fast) or before drug-resistant TB and new infection are looked for. [Standard teaching]",
        "**Prevention in very high risk**: in PredART (CD4 100 or less, ART started within 30 days of ATT) **prednisone 40 mg daily for 2 weeks then 20 mg daily for 2 weeks** cut TB-IRIS from **46.7% to 32.5%**. [PredART, NEJM 2018]",
        "**PredART does not apply** to rifampicin resistance, Kaposi sarcoma, or people not improving on ATT. [Standard teaching]",
        "**Cryptococcal IRIS**: repeat lumbar puncture, **drain CSF daily while pressure is 25 cm H2O or more**, check culture; dexamethasone only for major swelling not controlled by this. [Standard teaching]",
        "**Stopping ART** is a last resort, for life-threatening brain or airway IRIS not responding to steroids. [Standard teaching]",
        "**On steroids**: check glucose and BP, keep cotrimoxazole going, give ivermectin if Strongyloides is likely. [Standard teaching]"
      ]
    },
    {
      heading: "Management in IPD and emergency",
      points: [
        "**Admit** any person with a danger sign, new focal sign, severe headache, SpO2 below 94%, or severe dehydration. [Standard teaching]",
        "**First hour**: oxygen, glucose, IV access, cultures, **LF-LAM and CrAg at the bedside**, chest X-ray. [Standard teaching]",
        "**Treat what kills first**: IV antibiotics for sepsis; high-dose cotrimoxazole with prednisolone if hypoxic Pneumocystis pneumonia is likely. [Standard teaching]",
        "**Start ATT without delay** if LF-LAM is positive, or if the patient is seriously ill, TB is likely and tests are negative or delayed. [Standard teaching]",
        "**Fluids with care**: anaemia, low albumin and TB pericarditis make overload easy. Reassess after each 250-500 mL. [Standard teaching]",
        "**Lumbar puncture** for any headache or altered behaviour; do CT first if there is a focal sign, seizure or reduced consciousness. [Standard teaching]",
        "**Airway IRIS, tamponade, raised brain pressure**: dexamethasone or IV methylprednisolone, drainage, and ICU. [Standard teaching]",
        "**Before discharge**: plan with the family, review all medicines, fix a visit within 1-2 weeks, and phone or visit at home. WHO now advises this **discharge package** because readmission is common. [WHO 2025]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: CD4 and viral load the same day; start TLD at once unless meningitis is suspected. Cotrimoxazole prophylaxis continues; give folic acid as routine. Avoid long fluconazole in the first trimester if a safe choice exists. [Standard teaching]",
        "**Children under 5**: test for TB, give cotrimoxazole from 4-6 weeks of age, start ART fast, treat severe malnutrition first for a few days. [Standard teaching]",
        "**BCG-IRIS** in infants: swollen armpit node or abscess weeks after ART; usually watch or aspirate. [Standard teaching]",
        "**CKD**: calculate clearance before TDF; reduce cotrimoxazole and fluconazole dose. [Standard teaching]",
        "**Hepatitis B**: an ALT flare after TLD can be IRIS. Continue TLD unless the liver is failing. [Standard teaching]",
        "**Sulfa allergy**: mild rash can be desensitised; otherwise **dapsone 100 mg daily** after G6PD testing. [Standard teaching]",
        "**Older people**: weight loss and dementia are blamed on age; HIV testing is missed. [Standard teaching]",
        "**Where tests are few**: use clinical stage, danger signs and symptom screen; send blood for CrAg to the hub and do not wait to start cotrimoxazole. [Standard teaching]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Most deaths occur in the first 3 months**, many at home after discharge. [Standard teaching]",
        "**Those who survive the first year** on ART with viral suppression do well, although CD4 may stay low for years. [Standard teaching]",
        "**Most IRIS settles** in weeks to a few months; nodal and abscess forms may discharge for longer. [Standard teaching]",
        "**All-cause mortality** in paradoxical TB-IRIS was about **7%**, higher with brain disease. [TB-IRIS meta-analysis]",
        "**Lasting harm**: blindness (cryptococcal or CMV), hydrocephalus, stroke, scarred sinuses, bronchiectasis, lost trust in treatment. [Standard teaching]",
        "**Failing to warn the patient** about IRIS is a common reason to stop ART in month 1. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up and counselling",
      points: [
        "**Refer** all AHD to the ART centre with a phone call; severe IRIS or relapse goes to the Centre of Excellence. [Standard teaching]",
        "**Visit plan**: week 1 (phone), week 2, week 4, then monthly to 6 months. Weigh and screen for TB at each visit. [Standard teaching]",
        "**CD4** at 6 months, then 6-monthly until safely up; **viral load** at 6 and 12 months, then yearly. [Standard teaching]",
        "**Stop cotrimoxazole** when CD4 is **above 350 on two tests 6 months apart**, rising, with no stage 3 or 4 illness. [NTEP]",
        "**Stop fluconazole** (after CrAg-positive disease) after at least 1 year, with CD4 above 100-200 and suppressed virus, on ART centre advice. [Standard teaching]",
        "**Words for the patient**: 'In the first 2-3 months you may get fever or swelling as your defence wakes up. It does not mean the tablets are harming you. Do not stop. Come the same day.' [Standard teaching]",
        "**Household**: test partner and children for HIV; screen the home for TB. [Standard teaching]",
        "**Avoid live vaccines** below CD4 200. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**WHO guidelines on the management of advanced HIV disease, 2025** bring older advice into one book and add new points on CD4 testing, discharge care and Kaposi sarcoma. [WHO 2025]",
        "**CD4 testing** is now named as the preferred method to identify AHD. [WHO 2025]",
        "**Molecular TB test plus LF-LAM together** is the first test strategy in adults and adolescents with HIV who have symptoms, serious illness or AHD. [WHO 2025]",
        "**Discharge package**: goal setting before discharge, medicine review, transition plan, phone follow-up, home visits. [WHO 2025]",
        "**Kaposi sarcoma**: **paclitaxel or pegylated liposomal doxorubicin** is suggested, the first drug update since 2014. [WHO 2025]",
        "**WHO, January 2026**: dolutegravir remains preferred and 3HP becomes the preferred TB prevention in adults and adolescents with HIV. [WHO 2026]"
      ]
    }
  ],
  tables: [
    {
      heading: "The AHD package at a glance",
      columns: [
        "Part",
        "Who",
        "What to do"
      ],
      rows: [
        [
          "CD4 count",
          "New, returning after a gap, or failing ART",
          "Same day if possible; stage clinically if not available"
        ],
        [
          "TB tests",
          "Symptoms, seriously ill, or AHD",
          "Molecular test on sputum plus urine LF-LAM together"
        ],
        [
          "Serum CrAg",
          "CD4 below 200, before starting or restarting ART",
          "Positive: lumbar puncture, then treat or pre-empt"
        ],
        [
          "Cotrimoxazole",
          "CD4 below 350, or stage 3-4, or TB",
          "960 mg once daily"
        ],
        [
          "TB prevention",
          "Active TB excluded",
          "3HP weekly for 12 weeks"
        ],
        [
          "Rapid ART",
          "All without meningitis signs",
          "TLD same day to 7 days"
        ],
        [
          "Support",
          "All",
          "Phone in week 1, tracing, treatment supporter"
        ]
      ]
    },
    {
      heading: "Drugs used in AHD and IRIS",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Cotrimoxazole prophylaxis",
          "960 mg oral once daily",
          "Until CD4 above 350 twice, 6 months apart",
          "Rash, SJS, high potassium, cytopenia; reduce in CKD"
        ],
        [
          "Dapsone (sulfa allergy)",
          "100 mg oral once daily",
          "As for cotrimoxazole",
          "Haemolysis in G6PD deficiency, methaemoglobinaemia"
        ],
        [
          "Fluconazole, CrAg positive and CSF negative",
          "800 mg oral daily, then 400 mg, then 200 mg",
          "2 weeks, 8 weeks, then maintenance",
          "Hepatitis, QT prolongation; avoid in first trimester if possible"
        ],
        [
          "3HP",
          "Isoniazid 900 mg + rifapentine 900 mg oral weekly, with food",
          "12 doses",
          "Flu-like reaction, hepatitis; not with protease inhibitors; add pyridoxine"
        ],
        [
          "TLD",
          "One tablet oral once daily",
          "Lifelong; extra dolutegravir with rifampicin",
          "Kidney, sleep, weight; see toxicity topic"
        ],
        [
          "Prednisolone for TB-IRIS",
          "1.5 mg/kg oral daily, then 0.75 mg/kg",
          "2 weeks each, then taper",
          "High glucose, infection; not in Kaposi sarcoma"
        ],
        [
          "Prednisone for prevention (PredART)",
          "40 mg oral daily, then 20 mg",
          "2 weeks each from ART start",
          "Only CD4 100 or less, responding to ATT, no rifampicin resistance"
        ]
      ]
    },
    {
      heading: "When to start ART after an opportunistic infection",
      columns: [
        "Situation",
        "Start ART",
        "Reason"
      ],
      rows: [
        [
          "No active infection",
          "Same day to 7 days",
          "Fewer deaths and less loss to follow-up"
        ],
        [
          "TB outside the brain",
          "Within 2 weeks of ATT",
          "Fewer deaths, most at CD4 below 50"
        ],
        [
          "TB meningitis",
          "4 to 8 weeks after ATT",
          "Severe adverse events with immediate ART"
        ],
        [
          "Cryptococcal meningitis",
          "4 to 6 weeks after antifungals",
          "More deaths with ART at 1-2 weeks"
        ],
        [
          "Pneumocystis, toxoplasma, bacterial infection",
          "Within 2 weeks",
          "Lower progression and death"
        ],
        [
          "CMV retinitis",
          "Within about 2 weeks of ganciclovir",
          "Balance of eye IRIS and new infections"
        ]
      ]
    },
    {
      heading: "Worse after starting ART: which cause",
      columns: [
        "Feature",
        "Paradoxical IRIS",
        "Unmasking IRIS",
        "Treatment failure or resistance",
        "Drug toxicity"
      ],
      rows: [
        [
          "Known infection before ART",
          "Yes, was improving",
          "No",
          "Yes, never improved or relapsed",
          "Any"
        ],
        [
          "Usual timing after ART",
          "1-4 weeks, up to 3 months",
          "First 3 months",
          "Any time",
          "Days to 8 weeks"
        ],
        [
          "Viral load",
          "Falling",
          "Falling",
          "Not falling if ART missed",
          "Falling"
        ],
        [
          "Culture",
          "Often negative",
          "Positive",
          "Positive",
          "Negative"
        ],
        [
          "Key action",
          "Continue all, steroids if severe",
          "Treat the infection",
          "Resistance test, change regimen",
          "Stop the guilty drug"
        ]
      ]
    },
    {
      heading: "Tests and cut-offs",
      columns: [
        "Test",
        "Cut-off or result",
        "Meaning"
      ],
      rows: [
        [
          "CD4",
          "Below 200 cells/mm3",
          "Advanced HIV disease"
        ],
        [
          "Urine LF-LAM",
          "Any clear line of grade 1 or more on the card",
          "Treat as TB; send resistance test"
        ],
        [
          "Serum CrAg",
          "Positive",
          "Lumbar puncture even if well"
        ],
        [
          "CSF opening pressure",
          "25 cm H2O or more",
          "Drain; repeat daily until normal"
        ],
        [
          "Viral load on ART in IRIS",
          "Fall of 1 log10 or more",
          "Supports IRIS"
        ],
        [
          "Danger signs",
          "RR 30, pulse 120, 39 C, cannot walk",
          "Hospital the same day"
        ]
      ]
    }
  ],
  redFlags: [
    "Respiratory rate 30 or more, pulse 120 or more, fever 39 C or more, or unable to walk unaided",
    "Headache with vomiting, blurred vision, confusion or a positive CrAg",
    "New seizure, focal weakness or drowsiness after starting ART",
    "SpO2 below 94%, or a fall in SpO2 on walking",
    "Stridor or trouble swallowing from swelling neck or chest nodes",
    "Raised neck veins, low BP and quiet heart sounds (tamponade)",
    "Sudden loss of vision or floaters",
    "Jaundice or bleeding within weeks of starting ART and TB drugs"
  ],
  pearls: [
    "**AHD = CD4 below 200 or stage 3-4.** Most children under 5 count too.",
    "**Package 'CLAP-ART'**: CrAg, LAM, Antibiotic (cotrimoxazole), Preventive TB therapy, ART.",
    "**Four in five people with AHD in the Mumbai study had already been on ART**: always check adherence and viral load.",
    "**TB: ART within 2 weeks. Brain infection: wait 4 weeks or more.**",
    "**Negative LF-LAM never excludes TB.** Positive means treat today.",
    "**CrAg can turn positive before headache starts**: test before ART.",
    "**IRIS rule: continue ART, continue OI drugs, exclude resistance, then steroids.**",
    "**No steroids in Kaposi sarcoma.**",
    "**PredART numbers**: 40 then 20 mg, 2 weeks each, 47% down to 33%."
  ],
  theory: [
    {
      id: "infectious-fever-hiv-iris-advanced-disease-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "A 34-year-old man is newly found to have HIV. His CD4 count is 62 cells/mm3. He has weight loss, fever and cough for 4 weeks and no headache. (a) Define advanced HIV disease. (b) Describe the package of care you will give him. (c) When will you start ART, and how will you recognise and manage IRIS?",
      openingLines: [
        "Advanced HIV disease is CD4 below 200 cells/mm3 or WHO stage 3 or 4 in people aged 5 or more; most children under 5 with HIV are included.",
        "He is at high risk of death in the next 3 months from TB, cryptococcal disease, bacterial infection and Pneumocystis pneumonia."
      ],
      answer: [
        {
          heading: "Triage (1 mark)",
          points: [
            "Danger signs: respiratory rate 30 or more, pulse 120 or more, 39 C or more, cannot walk unaided. SpO2 at rest and on walking.",
            "Ask for headache, visual change, breathlessness, swallowing pain."
          ]
        },
        {
          heading: "Screening tests (2 marks)",
          points: [
            "Molecular TB test on sputum with rifampicin result, plus urine LF-LAM together; chest X-ray.",
            "Serum CrAg; lumbar puncture if positive.",
            "CBC, creatinine, ALT, glucose, HBsAg, anti-HCV, syphilis test."
          ]
        },
        {
          heading: "Preventive treatment (1.5 marks)",
          points: [
            "Cotrimoxazole 960 mg daily.",
            "3HP for 12 weeks if TB is excluded.",
            "Fluconazole 800, 400, 200 mg schedule if CrAg positive with normal CSF."
          ]
        },
        {
          heading: "Timing of ART (1.5 marks)",
          points: [
            "No active infection: same day to 7 days. TB: ATT first, ART within 2 weeks.",
            "TB meningitis: 4 to 8 weeks. Cryptococcal meningitis: 4 to 6 weeks.",
            "TLD, with extra dolutegravir 50 mg if on rifampicin."
          ]
        },
        {
          heading: "Recognising IRIS (1.5 marks)",
          points: [
            "New or worse inflammation within 3 months of ART with falling viral load.",
            "Paradoxical: known infection worsens. Unmasking: hidden infection appears.",
            "Exclude poor adherence, drug-resistant TB, a new infection and drug toxicity."
          ]
        },
        {
          heading: "Managing IRIS (1.5 marks)",
          points: [
            "Continue ART and ATT. Aspirate pus. NSAID if mild.",
            "Prednisolone 1.5 mg/kg for 2 weeks, then 0.75 mg/kg for 2 weeks if severe.",
            "Prevention: prednisone 40 mg then 20 mg, 2 weeks each, if CD4 is 100 or less with TB improving on ATT."
          ]
        },
        {
          heading: "Follow-up (1 mark)",
          points: [
            "Phone in week 1, visits at weeks 2 and 4, then monthly. Warn about IRIS. CD4 at 6 months, viral load at 6 and 12 months. Test the family."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: CD4 below 200, danger signs, TB tests plus LF-LAM, CrAg, prevention, ART timing",
        "Table: time to start ART after each infection"
      ],
      markSplit: [
        {
          part: "Definition and triage",
          marks: 1
        },
        {
          part: "Screening",
          marks: 2
        },
        {
          part: "Prevention",
          marks: 1.5
        },
        {
          part: "ART timing",
          marks: 1.5
        },
        {
          part: "Recognising IRIS",
          marks: 1.5
        },
        {
          part: "Managing IRIS",
          marks: 1.5
        },
        {
          part: "Follow-up",
          marks: 1
        }
      ],
      keywords: [
        "CD4 below 200",
        "LF-LAM",
        "CrAg",
        "cotrimoxazole 960 mg",
        "3HP",
        "rapid ART",
        "paradoxical",
        "unmasking",
        "prednisolone"
      ]
    },
    {
      id: "infectious-fever-hiv-iris-advanced-disease-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Differentiate paradoxical from unmasking IRIS, and outline the management of paradoxical TB-IRIS.",
      openingLines: [
        "IRIS is an inflammatory illness caused by immune recovery after ART and not explained by failure, toxicity or new infection.",
        "Paradoxical IRIS is a known infection getting worse; unmasking IRIS is a hidden infection showing itself."
      ],
      answer: [
        {
          heading: "Difference (2 marks)",
          points: [
            "Before ART: paradoxical has a diagnosed, improving infection; unmasking has none known.",
            "Cause: mainly dead antigen versus live organisms. Culture: often negative versus positive.",
            "Treatment: continue drugs and add anti-inflammatory versus start antimicrobials."
          ]
        },
        {
          heading: "Risk factors (0.5 mark)",
          points: [
            "CD4 below 50, widespread TB, short gap between ATT and ART, fast viral fall."
          ]
        },
        {
          heading: "Exclude first (1 mark)",
          points: [
            "Poor adherence, rifampicin resistance, second infection or lymphoma, drug reaction."
          ]
        },
        {
          heading: "Management (1.5 marks)",
          points: [
            "Continue ATT and ART. Aspirate nodes or abscess. NSAID if mild.",
            "Prednisolone 1.5 mg/kg daily for 2 weeks, then 0.75 mg/kg for 2 weeks. Admit for airway, brain or pericardial disease."
          ]
        }
      ],
      mustDraw: [
        "Two-column table of paradoxical versus unmasking IRIS"
      ],
      markSplit: [
        {
          part: "Difference",
          marks: 2
        },
        {
          part: "Risk factors",
          marks: 0.5
        },
        {
          part: "Exclusions",
          marks: 1
        },
        {
          part: "Management",
          marks: 1.5
        }
      ],
      keywords: [
        "paradoxical",
        "unmasking",
        "CD4 below 50",
        "viral load fall",
        "prednisolone 1.5 mg/kg",
        "continue ART"
      ]
    }
  ],
  mcqs: [
    {
      id: "infectious-fever-hiv-iris-advanced-disease-q1",
      stem: "A man with HIV and CD4 40 cells/mm3 has cryptococcal meningitis and starts antifungal treatment today. When should ART be started?",
      options: [
        "Today, with the first antifungal dose",
        "Within 2 weeks",
        "4 to 6 weeks after antifungal treatment starts",
        "Only after 6 months of fluconazole"
      ],
      answer: 2,
      explanation: "In cryptococcal meningitis early ART raised deaths in the COAT trial, so ART is delayed 4 to 6 weeks. Starting today or within 2 weeks suits most other infections such as non-meningeal TB or Pneumocystis pneumonia. Waiting 6 months exposes him to new infections and death.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-hiv-iris-advanced-disease-q2",
      stem: "A woman with HIV-TB improved on ATT. Three weeks after starting TLD she has fever and painful, enlarging neck nodes. Viral load has fallen by 3 log10 and there is no rifampicin resistance. What is the best next step?",
      options: [
        "Stop ART and restart after TB treatment ends",
        "Change to a drug-resistant TB regimen",
        "Stop both ATT and ART until fever settles",
        "Continue ATT and ART, aspirate the nodes, and give prednisolone if symptoms are severe"
      ],
      answer: 3,
      explanation: "This is paradoxical TB-IRIS: earlier improvement, recent ART, falling viral load and no resistance. ATT and ART continue, with aspiration and prednisolone for significant symptoms. Stopping ART raises the risk of death and resistance, and there is no evidence for a drug-resistant regimen.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-hiv-iris-advanced-disease-q3",
      stem: "A seriously ill inpatient with HIV and CD4 30 cells/mm3 cannot produce sputum. Urine LF-LAM is positive. What should be done?",
      options: [
        "Start TB treatment today and send other samples for rifampicin resistance",
        "Wait for culture before starting TB treatment",
        "Repeat LF-LAM after 2 weeks",
        "Give TB preventive treatment with 3HP"
      ],
      answer: 0,
      explanation: "In a seriously ill person with advanced HIV a positive LF-LAM is enough to start TB treatment at once; it lowers deaths. LF-LAM gives no resistance result, so other samples must still be tested. Waiting risks death, and preventive treatment is wrong when active TB is likely.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-hiv-iris-advanced-disease-q4",
      stem: "An asymptomatic woman with CD4 85 cells/mm3 has a positive serum CrAg. CSF is normal and CSF CrAg is negative. What is the correct treatment?",
      options: [
        "No treatment until headache develops",
        "Fluconazole 800 mg daily for 2 weeks, then 400 mg daily for 8 weeks, then 200 mg daily",
        "Liposomal amphotericin with flucytosine for 6 weeks",
        "Fluconazole 150 mg as a single dose"
      ],
      answer: 1,
      explanation: "CrAg in blood without meningitis needs pre-emptive fluconazole in a step-down schedule to prevent meningitis. Watching and waiting risks fatal meningitis. Amphotericin-based treatment is for meningitis, and a single 150 mg dose is for vaginal candida.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-hiv-iris-advanced-disease-q5",
      stem: "In which patient would prophylactic prednisone (PredART schedule) be most appropriate when ART is started?",
      options: [
        "A man with CD4 60 cells/mm3 and Kaposi sarcoma, on ATT for 2 weeks",
        "A woman with CD4 450 cells/mm3 on ATT for 1 week",
        "A man with CD4 45 cells/mm3, improving after 2 weeks of ATT for drug-sensitive TB",
        "A woman with CD4 70 cells/mm3 and rifampicin-resistant TB"
      ],
      answer: 2,
      explanation: "PredART enrolled people with CD4 of 100 or less who started ART within 30 days of TB treatment and were at high risk of TB-IRIS. Steroids can worsen Kaposi sarcoma, are not supported in rifampicin-resistant TB, and are not needed at a CD4 of 450 where the risk of IRIS is low.",
      difficulty: "hard"
    }
  ],
  references: [
    "WHO guidelines on the management of advanced HIV disease, 2025 (ISBN 978-92-4-011816-4)",
    "WHO updated recommendations on HIV clinical management: recommendations for a public health approach (released January 2026)",
    "NACO National Guidelines for HIV Care and Treatment, 2021",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Meintjes G et al. Prednisone for the prevention of paradoxical tuberculosis-associated IRIS (PredART). N Engl J Med 2018",
    "Hakim J et al. Enhanced prophylaxis plus antiretroviral therapy for advanced HIV infection in Africa (REALITY). N Engl J Med 2017",
    "Boulware DR et al. Timing of antiretroviral therapy after diagnosis of cryptococcal meningitis (COAT). N Engl J Med 2014",
    "WHO guidelines for diagnosing, preventing and managing cryptococcal disease among adults, adolescents and children living with HIV, 2022"
  ]
});
// </infectious-fever-hiv-iris-advanced-disease>
export default topics;
