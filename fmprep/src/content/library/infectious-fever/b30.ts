import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "infectious-fever-hiv-prep-testing",
  title: "HIV Testing, Counselling and PrEP",
  frequency: "common",
  oneLiner:
    "**HIV testing services** combine **pre-test information, a validated testing algorithm and post-test counselling with linkage** under the **WHO 5 Cs (consent, confidentiality, counselling, correct results, connection)**; in India every diagnosis above 18 months needs **three reactive rapid tests of different principles (NACO three-test strategy)**, and HIV-negative people at substantial risk are offered **pre-exposure prophylaxis (PrEP)** - **daily or event-driven (2-1-1) oral tenofovir-based PrEP**, or the long-acting **cabotegravir every 2 months** and **lenacapavir every 6 months** injections.",
  keywords: [
    "HIV testing services",
    "HTS",
    "ICTC",
    "integrated counselling and testing centre",
    "PITC",
    "provider-initiated testing",
    "three-test strategy",
    "HIV self-testing",
    "HIVST",
    "window period",
    "fourth-generation Ag/Ab assay",
    "pre-exposure prophylaxis",
    "PrEP",
    "TDF/FTC",
    "event-driven PrEP 2-1-1",
    "cabotegravir CAB-LA",
    "lenacapavir",
    "dapivirine ring",
    "U=U",
    "HIV/AIDS Act 2017",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**HIV testing services (HTS)** is the full package of pre-test information, testing with a validated algorithm, post-test counselling, and **linkage** to prevention (if negative) or treatment (if positive). [WHO 2019]",
        "**Pre-exposure prophylaxis (PrEP)** is the use of antiretroviral drugs by an **HIV-negative** person **before** a possible exposure, to prevent acquisition; it differs from PEP (after exposure, 28 days) and from ART (treatment of infection). [WHO 2022]",
        "Globally about **40 million people live with HIV** and about **1.3 million are newly infected each year**; the UNAIDS **95-95-95** targets (diagnosed, on ART, virally suppressed) for 2025 are being missed mainly at the **first 95 - knowing one's status**. [UNAIDS 2025]",
        "**India HIV Estimates 2023 (NACO)**: about **25.4 lakh people living with HIV**, adult prevalence about **0.20%**, about **68,000 new infections** and about **36,000 AIDS-related deaths** a year. [NACO 2024]",
        "Highest adult prevalence is in the **north-east - Mizoram, Nagaland, Manipur** (over 1%); the largest numbers of PLHIV are in **Maharashtra, Andhra Pradesh, Karnataka and Telangana**. [NACO 2024]",
        "The epidemic is concentrated in **key populations**: HSS 2017 prevalence was about **6.3% in PWID**, **3.1% in transgender/hijra**, **2.7% in MSM** and **1.6% in female sex workers**, against 0.2% in the general population. [NACO HSS 2017]",
        "Testing in India is delivered through about **30,000+ ICTCs** (stand-alone, facility-integrated at PHC/CHC, and PPP), community-based screening by **targeted intervention (TI)** NGOs, and **Sampoorna Suraksha Kendras** under **NACP Phase V (2021-2026)**. [NACO 2021]",
      ],
    },
    {
      heading: "Who should be tested and who needs PrEP - risk factors",
      points: [
        "**Provider-initiated testing (PITC)** must be offered to every patient with **TB, an STI, hepatitis B or C, an opportunistic infection, unexplained weight loss, fever or diarrhoea**, and to every **pregnant woman** (opt-out). [NACO 2016]",
        "**Indicator conditions** that should prompt a test in OPD: **herpes zoster in a young adult**, oral candidiasis or hairy leukoplakia, seborrhoeic dermatitis, generalised lymphadenopathy, recurrent pneumonia, unexplained cytopenia, and **any STI**. [Harrison 22e]",
        "**Key populations** for regular testing (at least **every 6 months**, every 3 months if ongoing risk): FSW, MSM, transgender people, PWID, and partners of PLHIV. [NACO 2016]",
        "**Bridge populations** - migrant labourers, long-distance truckers and their spouses - carry infection from high-risk networks to the general population; migrants are a priority group in NACP V. [NACO 2021]",
        "**PrEP indications** (substantial risk): HIV-positive partner **not virally suppressed** or of unknown viral load, condomless sex with partners of unknown status, a **recent bacterial STI**, transactional sex, **repeated PEP use**, and sharing injecting equipment. [WHO 2022]",
        "WHO no longer requires a numerical threshold: PrEP should be offered to anyone at substantial risk and to **anyone who asks for it**, because requesting PrEP itself signals risk. [WHO 2022]",
        "**Serodiscordant couples**: the HIV-positive partner on ART with viral load **under 200 copies/mL** does not transmit sexually (**U=U**); PrEP bridges the first **6 months of ART** until suppression is documented. [WHO 2023]",
      ],
    },
    {
      heading: "Pathophysiology - why the window period and why PrEP works",
      points: [
        "After mucosal exposure HIV infects **CD4+ T cells and dendritic cells** in the submucosa, reaches regional lymph nodes in **2-3 days**, and disseminates systemically within about **a week** - this narrow early window is what PEP and PrEP block. [Harrison 22e]",
        "The **eclipse period** (about **10 days**) is when no marker is detectable; then **HIV RNA** appears (NAT positive from about **day 10**), **p24 antigen** at about **day 14-18**, **IgM** about day 20 and **IgG** at about **day 25-35**. [Harrison 22e]",
        "**Fiebig stages I-VI** describe the sequence: RNA only (I), p24 positive (II), IgM-detecting ELISA positive (III), indeterminate Western blot (IV), positive Western blot without p31 (V), full Western blot with p31 (VI). [Fiebig 2003]",
        "**Acute HIV** has the **highest viral load (often over 1 million copies/mL)** and therefore the highest infectiousness - a negative antibody test at this stage is the commonest dangerous miss. [Harrison 22e]",
        "**Tenofovir** (a nucleotide analogue) and **emtricitabine/lamivudine** are phosphorylated intracellularly to triphosphates that **terminate viral DNA chains** at reverse transcription, so infection is aborted before integration. [Harrison 22e]",
        "Tenofovir diphosphate concentrates faster in **rectal tissue** (protective in about **2 hours** after a double dose) than in **cervicovaginal tissue** (about **7 days** of daily dosing) - which is why event-driven PrEP is approved only for anal sex. [WHO 2022]",
        "**Cabotegravir** is an **integrase strand-transfer inhibitor (INSTI)** given as a nanosuspension depot; **lenacapavir** is a first-in-class **capsid inhibitor** that blocks nuclear entry and assembly, with a half-life long enough for **6-monthly** dosing. [FDA 2025]",
        "Starting PrEP during **undiagnosed acute HIV** gives two- or one-drug pressure on a high viral load and selects **M184V/I** (FTC/3TC) and **K65R** (TDF) or **INSTI mutations** (cabotegravir) - the reason for testing before every start and refill. [CDC 2021]",
      ],
    },
    {
      heading: "Classification - tests, strategies and PrEP products",
      points: [
        "**Assay generations**: 1st - viral lysate IgG; 2nd - recombinant/peptide antigens; 3rd - **antigen sandwich detecting IgM and IgG** (window about 3-4 weeks); **4th - combined p24 antigen plus antibody** (window about **2-3 weeks**, up to 45 days). [Harrison 22e]",
        "**NAT (HIV RNA or DNA PCR)** detects infection earliest (about **10-33 days**) and is used for infants under 18 months and for suspected acute HIV - not for routine adult diagnosis. [CDC 2023]",
        "**NACO testing strategies**: **Strategy I** - one test, used **only for blood safety** (screening donated blood) and surveillance, never to tell a person they are positive; **Strategy III (three-test)** - for **diagnosis in everyone above 18 months**. [NACO 2016]",
        "**Three-test strategy**: assay **A1** has the **highest sensitivity**; **A2 and A3** have **high specificity** and must use **different antigens or test principles**; all three reactive is reported **positive**. [NACO 2016]",
        "WHO in **2019** recommended that **all countries** move to a **three-test algorithm** (earlier only for prevalence under 5%), because two-test algorithms gave too many false positives as positivity among those tested fell. [WHO 2019]",
        "**Western blot and line immunoassays are no longer recommended** in diagnostic algorithms - they are slow, costly and miss early infection; CDC uses 4th-gen Ag/Ab then an **HIV-1/HIV-2 differentiation assay**, then NAT if discordant. [WHO 2019]",
        "**PrEP products**: oral **TDF/FTC or TDF/3TC** (daily for all; event-driven for MSM), oral **TAF/FTC** (not for receptive vaginal sex), **dapivirine vaginal ring** (monthly, women), injectable **CAB-LA every 2 months**, and injectable **lenacapavir every 6 months**. [WHO 2025]",
        "**Testing approaches**: client-initiated (VCT at ICTC), provider-initiated (PITC), **community-based screening**, **HIV self-testing**, **index/assisted partner testing** and **social network testing**. [WHO 2019]",
      ],
    },
    {
      heading: "Clinical features - history that guides testing and PrEP",
      points: [
        "Take a **non-judgemental sexual history (5 Ps)**: partners (number, gender, HIV status), practices (anal, vaginal, oral), protection (condoms), past STIs, and pregnancy intention. [CDC 2021]",
        "Ask about **injecting drug use**, needle sharing, tattoos with unsterile equipment, blood transfusion before 1990s screening, and occupational exposure. [Harrison 22e]",
        "**Acute retroviral syndrome** 2-4 weeks after exposure in **40-90%**: fever, sore throat, **maculopapular rash**, lymphadenopathy, myalgia, mouth ulcers, aseptic meningitis - mimics glandular fever and dengue. [Harrison 22e]",
        "Any **flu-like illness in the 4 weeks before a PrEP start** or while on PrEP must be treated as possible acute HIV: defer PrEP (or continue if already on it) and send **NAT or a 4th-gen assay**. [CDC 2021]",
        "Ask about **exposure in the last 72 hours** before starting PrEP: if present, give **PEP for 28 days first** and move straight on to PrEP after a negative test (see the Occupational exposure and HIV PEP topic). [WHO 2024]",
        "Screen for **kidney disease, hypertension and diabetes** (tenofovir disoproxil), **hepatitis B** (flare on stopping tenofovir), **osteoporosis**, pregnancy and breastfeeding. [WHO 2022]",
        "Assess **readiness and preference**: daily pills vs event-driven vs injections, ability to attend 3-monthly (oral) or 2-monthly (CAB-LA) visits, stigma at home, and intimate partner violence. [WHO 2022]",
      ],
    },
    {
      heading: "Examination findings that matter",
      points: [
        "Look for **signs of established HIV** before calling a person 'PrEP-eligible': oral thrush, **oral hairy leukoplakia**, generalised lymphadenopathy, herpes zoster scars, seborrhoeic dermatitis, pruritic papular eruption. [Harrison 22e]",
        "**Acute HIV signs**: fever, pharyngitis without exudate, generalised lymphadenopathy, **morbilliform truncal rash**, oral or genital ulcers, hepatosplenomegaly. [Harrison 22e]",
        "Examine the **genitalia and anus** for ulcers, discharge and warts - an active STI raises HIV transmission risk **2-5 fold** and is itself a PrEP indication. [WHO 2022]",
        "Look for **injection marks, abscesses and thrombosed veins** in PWID, and offer opioid substitution therapy and needle-syringe programmes alongside PrEP. [NACO 2021]",
        "Record **blood pressure, weight and BMI**: hypertension and diabetes increase tenofovir disoproxil nephrotoxicity; TAF and dolutegravir regimens are linked to weight gain. [WHO 2022]",
        "For CAB-LA, examine the **gluteal site** (adequate muscle mass for 3 mL ventrogluteal or dorsogluteal injection); lenacapavir is given **subcutaneously in the abdomen**. [FDA 2025]",
      ],
    },
    {
      heading: "Differential diagnosis - when the test result misleads",
      points: [
        "**False-negative antibody test**: the **window period**, very early acute infection, **seroconversion delayed by PrEP or early ART**, severe hypogammaglobulinaemia, and HIV-2 or group O with poorly matched kits. [WHO 2019]",
        "**False-positive screening test**: autoimmune disease, multiparity, recent vaccination, **HIV vaccine trial participants**, haemodialysis - which is why one reactive test is **never** a diagnosis. [Harrison 22e]",
        "**Clerical and procedural errors** (mislabelled samples, wrong order of A1-A3, expired kits, weak quality assurance) are the **commonest cause of misdiagnosis**, so WHO advises **retesting every new positive before ART**. [WHO 2019]",
        "**Acute HIV vs infectious mononucleosis**: mouth and genital ulcers, diarrhoea and rash favour HIV; EBV has exudative tonsillitis and atypical lymphocytes with a positive heterophile test - test for both. [Harrison 22e]",
        "**Acute HIV vs dengue and secondary syphilis**: thrombocytopenia with haemoconcentration points to dengue; palmoplantar rash and condylomata lata with reactive RPR point to syphilis - all three can coexist in a high-risk patient. [Harrison 22e]",
        "**HIV-1 vs HIV-2 vs dual**: India has pockets of HIV-2 (west and south); the kit must detect both, and HIV-2 needs a different ART (no NNRTIs) - see the HIV special situations topic. [NACO 2021]",
        "**Indeterminate result** (discordant A1-A3) is not a diagnosis: **retest after 14-28 days** with a fresh sample and refer the sample to the **State Reference Laboratory** for NAT if it persists. [NACO 2016]",
      ],
    },
    {
      heading: "Investigations - testing algorithm and PrEP work-up",
      points: [
        "**First-line in OPD/PHC**: whole-blood **rapid diagnostic test (RDT)** for HIV-1/2 at the F-ICTC; if **A1 non-reactive, report negative** (retest after the window if exposure is recent). [NACO 2016]",
        "**A1 reactive**: refer the same day to the stand-alone ICTC for **A2 and A3** on the same sample; **A1+A2+A3 reactive = HIV positive**; A1 reactive but A2 and A3 non-reactive = negative; any other combination = **indeterminate**. [NACO 2016]",
        "**HIV self-test** (oral fluid or blood-based): a reactive self-test is only a **screening** result and must be confirmed with the full national algorithm; a non-reactive result is reliable only outside the window. [WHO 2019]",
        "**Infants under 18 months**: maternal IgG crosses the placenta, so diagnosis needs **HIV-1 DNA PCR on dried blood spot** from **6 weeks**, with antibody testing at 6, 12 and 18 months under the NACO EID programme. [NACO 2021]",
        "**Before oral PrEP**: HIV test on the day (RDT or 4th-gen), **serum creatinine/eGFR**, **HBsAg**, anti-HCV, syphilis serology (RPR/VDRL with TPHA), pregnancy test; **do not delay** the start for creatinine or HBsAg results in people without known kidney disease. [WHO 2022]",
        "**eGFR cut-offs**: TDF-based PrEP needs **creatinine clearance 60 mL/min or more**; TAF/FTC is allowed down to **30 mL/min**; recheck creatinine at **3 months** in those over 50 years or with kidney risk, otherwise every **6-12 months** (WHO allows less frequent testing under 30 years with no comorbidity). [WHO 2022]",
        "**Before long-acting PrEP**: WHO 2025 permits **HIV rapid tests** (rather than mandatory NAT) for CAB-LA and lenacapavir initiation and follow-up, to reduce cost and delay. [WHO 2025]",
        "**On PrEP**: HIV test **at 1 month then every 3 months** (oral), **at each injection** (CAB-LA, every 2 months), **every 6 months** with lenacapavir; STI screening every 3-6 months. [WHO 2022]",
      ],
    },
    {
      heading: "Counselling and management in OPD - testing",
      points: [
        "**WHO 5 Cs** apply to every test: **Consent, Confidentiality, Counselling, Correct results, Connection** to prevention or care. [WHO 2019]",
        "**Pre-test information** can be brief and given individually or in a group: benefits of testing, meaning of results, window period, the right to refuse, and confidentiality - lengthy pre-test counselling is no longer required. [WHO 2019]",
        "**Written informed consent** is mandatory under the **HIV and AIDS (Prevention and Control) Act 2017**; exceptions are a court order, screening of donated blood, organs or semen, and anonymised epidemiological testing. [HIV/AIDS Act 2017]",
        "**Post-test counselling - negative**: explain the window period, risk reduction, **condoms and lubricants**, offer **PrEP** if at ongoing risk, and retest at 3 months after any recent exposure. [WHO 2019]",
        "**Post-test counselling - positive**: give the result in private, allow time for reaction, assess suicide risk and violence, explain that HIV is a **treatable chronic disease**, and link to the **ART centre the same day**. [NACO 2021]",
        "**Rapid ART initiation**: offer ART **within 7 days of diagnosis, same day if the person is ready** and there is no suspicion of TB or cryptococcal meningitis (**Test and Treat** in India since 2017). [WHO 2021]",
        "**Assisted partner notification and index testing** (provider or contract referral with consent) doubles the yield of new diagnoses and is recommended routinely; screen for **intimate partner violence** before notifying. [WHO 2016]",
        "**Confidentiality**: the result is shared only with the person or with their written consent; a doctor **may inform a partner** at significant risk only after counselling the patient who refuses to disclose. [HIV/AIDS Act 2017]",
      ],
    },
    {
      heading: "Management in OPD - prescribing PrEP",
      points: [
        "**Daily oral PrEP**: **TDF 300 mg + FTC 200 mg** (or **TDF 300 mg + 3TC 300 mg**) **one tablet once daily** while at risk; WHO now advises a **double dose (2 tablets) on the first day** for everyone. [WHO 2022]",
        "**Time to protection**: about **2 hours** after the double loading dose for anal sex; for vaginal exposure and PWID WHO says **7 days** of daily dosing (CDC uses 21 days for receptive vaginal sex - a difference worth noting). [WHO 2022]",
        "**Event-driven PrEP (2-1-1)** - only for **cisgender men and transgender women not on gender-affirming hormones who have anal sex**: **2 tablets 2-24 hours before sex, 1 tablet 24 hours after the first dose, 1 tablet 48 hours after**; continue daily until 2 days after the last sex. [WHO 2019]",
        "**Stopping daily PrEP**: continue for **2 days (anal) to 7 days (others)** after the last possible exposure; check HBsAg before stopping as tenofovir withdrawal can cause a **hepatitis B flare**. [WHO 2022]",
        "**Cabotegravir LA (CAB-LA)**: **600 mg (3 mL) IM gluteal**, 2 injections **4 weeks apart**, then **every 8 weeks**; optional oral lead-in 30 mg daily for 4 weeks; window for each dose is **plus or minus 7 days**. [WHO 2022]",
        "**Lenacapavir**: **927 mg subcutaneously** (two 1.5 mL injections) **plus 600 mg orally on day 1 and day 2**, then **927 mg SC every 6 months (26 weeks)**; injection-site nodules are common and usually painless. [FDA 2025]",
        "**Dapivirine vaginal ring** (25 mg), replaced **monthly**, for women who cannot or will not use oral PrEP; it gives about **30% protection** overall, higher with good adherence. [WHO 2021]",
        "Combine every PrEP prescription with **condoms, STI screening and treatment, harm reduction** for PWID and **adherence support** (pill boxes, phone reminders, peer navigators). [WHO 2022]",
      ],
    },
    {
      heading: "Management of problems on PrEP - when to escalate",
      points: [
        "**Reactive HIV test on PrEP**: **do not stop and do not ignore** - continue the regimen pending confirmation, send NAT/viral load and **genotypic resistance testing**, and refer to the ART centre to start full ART. [WHO 2022]",
        "**Breakthrough on CAB-LA** may show low-level or fluctuating viraemia with **delayed antibody response (LEAVS)**; never start or continue CAB-LA without a recent negative test, and use an **INSTI-sparing or boosted-PI** regimen until genotype is known. [CDC 2021]",
        "**eGFR falls below 60 mL/min on TDF**: recheck in 1-2 weeks; if confirmed, switch to **TAF/FTC** (men, anal exposure), CAB-LA or lenacapavir. [WHO 2022]",
        "**Start-up syndrome** (nausea, abdominal pain, headache) in the first month in about **10%**; reassure, take with food, it settles in **2-4 weeks**. [WHO 2022]",
        "**Missed CAB-LA dose** more than 7 days late: a **re-initiation** (2 injections 1 month apart) is needed after a negative HIV test; oral bridging is used for planned gaps. [FDA 2021]",
        "**Recurrent STIs on PrEP** reflect condomless sex rather than PrEP failure - treat, notify partners, and consider **doxycycline PEP 200 mg within 72 hours** for MSM and transgender women with a recent STI (CDC 2024; not in Indian guidance). [CDC 2024]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy and breastfeeding**: oral TDF-based PrEP is **safe** and recommended when risk continues, as HIV acquired in pregnancy carries a very high mother-to-child transmission risk; CAB-LA and lenacapavir may be offered with limited data. [WHO 2022]",
        "**Antenatal testing**: every pregnant woman is tested at first visit (opt-out) using the **dual HIV-syphilis rapid test**, and retested in the **third trimester** if at ongoing risk. [WHO 2019]",
        "**Adolescents**: PrEP is allowed for adolescents **weighing 35 kg or more**; under the HIV/AIDS Act, consent for testing a person under 18 is given by the **guardian**, while counselling must respect the adolescent's privacy. [WHO 2022]",
        "**Hepatitis B**: TDF/FTC also treats HBV, so HBsAg-positive people on PrEP need **ALT monitoring** and must **not stop abruptly**; event-driven PrEP is **not advised** in HBV infection. [WHO 2022]",
        "**CKD**: TDF contraindicated below **CrCl 60 mL/min**; TAF/FTC down to 30 mL/min (not for vaginal exposure); CAB-LA and lenacapavir need no renal adjustment. [FDA 2025]",
        "**Transgender women on feminising hormones**: daily PrEP is advised (not 2-1-1), as estradiol may lower rectal tenofovir levels; there is no meaningful interaction lowering hormone levels. [WHO 2022]",
        "**Rifampicin** sharply lowers cabotegravir and lenacapavir levels - **contraindicated together**; oral TDF/FTC can be used with rifampicin-based TB treatment. [FDA 2025]",
        "**Resource-limited setting**: RDT-based three-test algorithm at the PHC, self-test kits through ASHAs and NGOs, and generic TDF/3TC tablets make testing and oral PrEP feasible without a laboratory. [WHO 2019]",
      ],
    },
    {
      heading: "Complications, efficacy and prognosis",
      points: [
        "**Oral PrEP efficacy** is adherence-driven: **iPrEx** (MSM) 44% overall but over **90%** with detectable drug; **Partners PrEP** (serodiscordant couples) **75%**; **PROUD** and **IPERGAY** (on-demand) **86%**; Bangkok PWID study **49%**. [Harrison 22e]",
        "**FEM-PrEP and VOICE** in African women showed **no benefit** because fewer than 30% had detectable drug - the lesson is that PrEP works only when taken. [Harrison 22e]",
        "**CAB-LA**: **HPTN 083** (MSM/TGW) about **66% fewer infections** than oral TDF/FTC; **HPTN 084** (women) about **88% fewer** - superiority driven by no daily adherence. [WHO 2022]",
        "**Lenacapavir**: **PURPOSE 1** (young women, South Africa and Uganda) **zero infections** (100% efficacy); **PURPOSE 2** (MSM, transgender and gender-diverse people) **96% reduction** vs background incidence. [NEJM 2024]",
        "**Renal effect of TDF**: a small, mostly **reversible fall in eGFR**; Fanconi syndrome is rare; **bone mineral density falls about 1%**, recovering after stopping. [WHO 2022]",
        "**Drug resistance**: rare overall (under 0.1% of PrEP users), almost always in people who **started PrEP during unrecognised acute HIV**. [CDC 2021]",
        "**Risk compensation** (fewer condoms, more STIs) has been observed, but STI rates rise mainly through more frequent screening; it is not a reason to withhold PrEP. [WHO 2022]",
        "**Late diagnosis** (CD4 under 200 at presentation in a large share of Indian patients) is the main driver of HIV deaths - earlier testing is the most effective life-saving intervention. [NACO 2021]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer to the stand-alone ICTC the same day** any person with a reactive A1 at a PHC or F-ICTC; refer **every confirmed positive to the ART centre** with a linkage slip and follow up loss to linkage within 7 days. [NACO 2016]",
        "**Retest** HIV-negative people with recent exposure at **4-6 weeks and 3 months**; key populations every **3-6 months**; others with ongoing risk at least annually. [WHO 2019]",
        "**Oral PrEP visits**: at **1 month** (HIV test, side effects, adherence), then **every 3 months** with HIV test, refill and STI review; creatinine every **6-12 months**. [WHO 2022]",
        "**CAB-LA visits every 2 months** with an HIV test before each injection; **lenacapavir visits every 6 months**; same-day dispensing reduces drop-out. [WHO 2025]",
        "**Differentiated PrEP delivery**: community and pharmacy-based refills, **telehealth**, multi-month dispensing, and peer-led clinics in TIs improve continuation. [WHO 2022]",
        "**Stopping PrEP**: document the reason, test for HIV at stopping, counsel on restarting, and remember the **'PrEP tail'** of CAB-LA (detectable for **12 months or more**) - offer oral PrEP to cover it. [WHO 2022]",
        "Refer to an **ART centre / Centre of Excellence** for: indeterminate results persisting after retest, reactive test on PrEP, suspected acute HIV, HIV-2, and infants with reactive DNA PCR. [NACO 2021]",
      ],
    },
    {
      heading: "Prevention, counselling and the national programme",
      points: [
        "**Combination prevention**: condoms and lubricants, PrEP, PEP, **treatment as prevention (U=U)**, STI treatment, harm reduction (needle-syringe programmes, OST), PPTCT and voluntary medical male circumcision where relevant. [WHO 2022]",
        "**U=U**: HPTN 052 showed early ART cut transmission by **96%**; **PARTNER 1 and 2** and Opposites Attract recorded **zero linked transmissions** with viral load under 200 copies/mL. [Harrison 22e]",
        "**NACP Phase V (2021-2026)** aims at **95-95-95** and **elimination of vertical transmission of HIV and syphilis**; services include ICTC, ART centres, **targeted interventions**, Suraksha (STI) clinics, OST centres and the **Sampoorna Suraksha** strategy. [NACO 2021]",
        "The national **AIDS helpline 1097** gives free, confidential counselling and testing-centre information. [NACO 2021]",
        "The **HIV/AIDS Act 2017** prohibits **denial of treatment, employment, education or housing** because of HIV status, forbids mandatory testing as a condition for treatment or employment, and creates an **Ombudsman** in each state. [HIV/AIDS Act 2017]",
        "**Mandatory pre-operative HIV testing is not justified** - health workers protect themselves through **standard precautions** for every patient, and refusal to operate on a PLHIV is discrimination under the Act. [HIV/AIDS Act 2017]",
        "**Blood safety**: every unit of donated blood is screened (NAT or ELISA), but a reactive donor is referred to ICTC for counselling and diagnostic testing, not told the blood-bank result as a diagnosis. [NACO 2021]",
      ],
    },
    {
      heading: "Latest guideline updates (2019-2026)",
      points: [
        "**WHO Consolidated Guidelines on HIV Testing Services 2019**: three-test algorithm for all countries, Western blot removed, HIV self-testing and social network testing recommended, dual HIV-syphilis test in ANC. [WHO 2019]",
        "**WHO 2022 PrEP guidance**: CAB-LA recommended as an additional PrEP option; differentiated and simplified PrEP delivery; double loading dose and **7-day** protection rule for daily oral PrEP. [WHO 2022]",
        "**WHO July 2025**: **twice-yearly injectable lenacapavir** recommended as an additional PrEP choice, and **HIV rapid tests** endorsed for starting and monitoring long-acting PrEP. [WHO 2025]",
        "**US FDA June 2025** approved lenacapavir for PrEP (**Yeztugo**); **CDC 2025** added it to US PrEP recommendations; Gilead licensed generic lenacapavir to manufacturers including Indian companies for low- and middle-income countries. [FDA 2025]",
        "**CDC PrEP Clinical Practice Guideline 2021**: inform all sexually active adults about PrEP, TAF/FTC for anal and penile exposure, CAB-LA every 2 months, HIV RNA testing before and during long-acting PrEP (WHO 2025 relaxes the RNA requirement). [CDC 2021]",
        "**WHO 2023** policy brief: people with viral load under **200 copies/mL** have **zero risk** of sexual transmission, and under 1000 copies/mL almost zero - the scientific basis of U=U messaging. [WHO 2023]",
        "**WHO 2024 PEP guidelines**: TLD preferred PEP, with a planned **PEP-to-PrEP transition** for people with ongoing risk. [WHO 2024]",
        "**India**: NACO testing remains under the **National HIV Counselling and Testing Services Guidelines 2016**; public-sector PrEP is limited to demonstration projects and key-population pilots - check current NACO circulars before quoting roll-out status. [NACO 2021]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic viva: **'How is HIV diagnosed in India?'** - three rapid tests of different principles, all reactive, for anyone over 18 months; DNA PCR under 18 months. [NACO 2016]",
        "Classic viva: **'What is the window period, and which test shortens it?'** - 4th-gen Ag/Ab (about 18-45 days); NAT is earliest (10-33 days). [CDC 2023]",
        "Common mistake: telling a person they have HIV after **one reactive rapid test** or a **blood-bank screening** result. [NACO 2016]",
        "Common mistake: starting PrEP in someone with **flu-like illness after a recent exposure** - this risks resistance; exclude acute HIV first. [CDC 2021]",
        "Common mistake: offering **2-1-1 PrEP to women** - it is approved only for anal sex in cisgender men and transgender women not on hormones. [WHO 2022]",
        "Distinguish **PrEP vs PEP vs ART** in a table: who, when, drugs, duration, monitoring - a favourite short note. [WHO 2022]",
        "Quote the **5 Cs**, the **HIV/AIDS Act 2017** consent rule and the **1097 helpline** to earn the public health marks. [HIV/AIDS Act 2017]",
      ],
    },
  ],
  tables: [
    {
      heading: "PrEP regimens: drugs, doses and cautions",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        [
          "TDF 300 mg + FTC 200 mg (or TDF 300 + 3TC 300) - daily",
          "1 tablet orally once daily; 2 tablets on day 1",
          "While at risk; continue 2 days (anal) to 7 days (others) after last exposure",
          "Start-up nausea; eGFR fall (avoid if CrCl under 60); BMD loss about 1%; HBV flare on stopping",
        ],
        [
          "TDF/FTC event-driven (2-1-1)",
          "2 tablets 2-24 h before sex, then 1 at 24 h and 1 at 48 h",
          "Per episode; daily until 2 days after last sex if repeated",
          "Only cisgender men and transgender women not on hormones, anal sex; not in HBV infection",
        ],
        [
          "TAF 25 mg + FTC 200 mg",
          "1 tablet orally once daily",
          "While at risk",
          "Not approved for receptive vaginal sex; weight gain, lipids; CrCl 30 or more",
        ],
        [
          "Cabotegravir LA (CAB-LA)",
          "600 mg (3 mL) IM gluteal",
          "2 doses 4 weeks apart, then every 8 weeks; optional oral 30 mg lead-in 4 weeks",
          "Injection-site pain; long PK tail with INSTI resistance risk; contraindicated with rifampicin",
        ],
        [
          "Lenacapavir",
          "927 mg SC (2 x 1.5 mL) + 600 mg oral day 1 and day 2",
          "927 mg SC every 6 months (26 weeks)",
          "Injection-site nodules; strong CYP3A inducers (rifampicin) contraindicated",
        ],
        [
          "Dapivirine vaginal ring",
          "25 mg ring inserted vaginally",
          "Replace every month",
          "Women only; lower efficacy (about 30%); local irritation",
        ],
      ],
    },
    {
      heading: "HIV tests and their window periods",
      columns: ["Test", "What it detects", "Detectable from (approx.)", "Use"],
      rows: [
        ["NAT (HIV RNA / DNA PCR)", "Viral nucleic acid", "10-33 days", "Infants under 18 months, suspected acute HIV, indeterminate results"],
        ["4th-generation Ag/Ab (lab)", "p24 antigen plus IgM/IgG", "18-45 days", "Preferred screening where available"],
        ["3rd-generation antibody / most RDTs", "IgM and IgG", "23-90 days", "Rapid testing at ICTC, self-tests"],
        ["Western blot / line immunoassay", "Antibodies to individual viral proteins", "Late (weeks to months)", "No longer recommended for diagnosis"],
        ["Viral load (quantitative RNA)", "Copies/mL of plasma", "From about day 10", "ART monitoring, not for adult diagnosis"],
      ],
    },
    {
      heading: "NACO three-test strategy - reading the result",
      columns: ["A1 (high sensitivity)", "A2 (high specificity)", "A3 (high specificity)", "Report and action"],
      rows: [
        ["Non-reactive", "Not done", "Not done", "HIV negative; retest after window if recent exposure; offer PrEP if at risk"],
        ["Reactive", "Reactive", "Reactive", "HIV positive; post-test counselling, link to ART centre same day"],
        ["Reactive", "Non-reactive", "Non-reactive", "HIV negative (low risk); retest if high risk"],
        ["Reactive", "Reactive", "Non-reactive", "Indeterminate; retest in 14-28 days, send to SRL for NAT"],
        ["Reactive", "Non-reactive", "Reactive", "Indeterminate; retest in 14-28 days, send to SRL for NAT"],
      ],
    },
    {
      heading: "PrEP vs PEP vs ART",
      columns: ["Feature", "PrEP", "PEP", "ART"],
      rows: [
        ["Who", "HIV-negative at ongoing substantial risk", "HIV-negative after a single exposure", "Person living with HIV"],
        ["When to start", "Before exposure, after a negative test", "Within 72 hours, ideally 2 hours", "As soon as diagnosed (within 7 days)"],
        ["Drugs", "TDF/FTC or TDF/3TC; CAB-LA; lenacapavir", "TLD (TDF + 3TC + DTG)", "TLD first line"],
        ["Number of drugs", "Two (oral) or one (injectable)", "Three", "Three"],
        ["Duration", "As long as risk lasts", "28 days", "Lifelong"],
        ["Monitoring", "HIV test every 3 months (oral)", "HIV test at baseline and 3 months", "Viral load at 6 months, then yearly"],
      ],
    },
    {
      heading: "Testing approaches and where they fit",
      columns: ["Approach", "Setting", "Strength", "Limitation"],
      rows: [
        ["Client-initiated (VCT)", "Stand-alone ICTC", "Full counselling, confirmatory testing", "Only reaches those who come"],
        ["Provider-initiated (PITC)", "TB, STI, ANC, OPD with indicator conditions", "High yield, opt-out", "Needs trained staff, risk of coercion"],
        ["Community-based screening", "TI NGOs, outreach camps", "Reaches key populations", "Reactive result needs referral for confirmation"],
        ["HIV self-testing", "Home, pharmacy, distributed by peers", "Privacy, reaches men and partners", "Screening only; must confirm reactive"],
        ["Index / assisted partner testing", "Partners and children of new positives", "Highest positivity", "Risk of violence; needs consent"],
      ],
    },
  ],
  redFlags: [
    "Flu-like illness, rash or mouth ulcers within 4 weeks of an exposure or while on PrEP - suspect acute HIV; send NAT, do not start PrEP.",
    "Reactive HIV test in a person on PrEP - continue regimen, send viral load and genotype, refer to ART centre the same day.",
    "Exposure within the last 72 hours in someone asking for PrEP - give 28-day PEP now, then transition to PrEP.",
    "New HIV diagnosis with headache, fever, cough or CD4 under 200 - screen for TB and cryptococcal meningitis before rapid ART; admit if unwell.",
    "Suicidal ideation or intimate partner violence after a positive result - same-day mental health and protection support.",
    "eGFR below 60 mL/min or proteinuria on TDF-based PrEP - stop TDF and change product.",
    "HBsAg-positive person stopping tenofovir PrEP - risk of hepatitis flare; refer for HBV care before stopping.",
    "Infant of an HIV-positive mother with reactive DNA PCR - refer for immediate ART at the ART centre.",
  ],
  pearls: [
    "**5 Cs** of HIV testing: Consent, Confidentiality, Counselling, Correct results, Connection.",
    "**One reactive test is never a diagnosis** - India needs three reactive tests of different principles (A1 most sensitive, A2 and A3 most specific).",
    "**Strategy I is for blood, Strategy III is for people.**",
    "**Window period**: NAT 10-33 days, 4th-gen 18-45 days, antibody 23-90 days - retest at 3 months to be sure.",
    "**2-1-1**: two pills 2-24 h before, one at 24 h, one at 48 h - only for anal sex.",
    "**Lenacapavir = twice a year; CAB-LA = every 2 months; oral = every day.**",
    "**Test before every start and every injection** - PrEP in undiagnosed acute HIV breeds M184V, K65R and INSTI resistance.",
    "**U=U**: viral load under 200 copies/mL means zero sexual transmission.",
    "**PEP-to-PrEP**: a person needing repeated PEP is a person who needs PrEP.",
    "The **HIV/AIDS Act 2017**: informed consent, confidentiality, no discrimination, an Ombudsman in every state.",
  ],
  mcqs: [
    {
      id: "infectious-fever-hiv-prep-testing-q1",
      stem:
        "A 26-year-old man attends an F-ICTC at a PHC. The first rapid HIV test (A1) is reactive. What is the correct next step under NACO guidelines?",
      options: [
        "Tell him he is HIV positive and refer him to the ART centre",
        "Send a Western blot to confirm the diagnosis",
        "Refer him the same day to a stand-alone ICTC for A2 and A3 tests of different principles",
        "Repeat the same A1 kit and report positive if reactive again",
      ],
      answer: 2,
      explanation:
        "A reactive A1 is only a screening result; the NACO three-test strategy requires two further assays (A2 and A3) with different antigens or principles, done at a stand-alone ICTC, and only three reactive results make the diagnosis. Telling him he is positive after one test causes misdiagnosis; Western blot is no longer recommended; repeating the same kit does not add specificity.",
      difficulty: "easy",
    },
    {
      id: "infectious-fever-hiv-prep-testing-q2",
      stem:
        "A woman whose husband has HIV with an unknown viral load asks for PrEP. She has vaginal exposure only. Which PrEP regimen is appropriate?",
      options: [
        "Event-driven TDF/FTC: 2 tablets before sex, 1 at 24 h and 1 at 48 h",
        "Daily TDF/FTC or TDF/3TC, starting with a double dose, protective after about 7 days",
        "TAF/FTC once daily as the preferred option",
        "A single dose of nevirapine before each sexual exposure",
      ],
      answer: 1,
      explanation:
        "For vaginal exposure, daily tenofovir disoproxil-based PrEP is used; WHO advises a double dose on day 1 and counts protection from about 7 days because tenofovir accumulates slowly in cervicovaginal tissue. The 2-1-1 event-driven schedule is approved only for anal sex; TAF/FTC is not approved for receptive vaginal sex; nevirapine is never used for prevention in HIV-negative adults because of hepatotoxicity.",
      difficulty: "moderate",
    },
    {
      id: "infectious-fever-hiv-prep-testing-q3",
      stem:
        "Which of the following has the shortest window period for detecting HIV infection after exposure?",
      options: [
        "Third-generation antibody rapid test",
        "Fourth-generation antigen-antibody assay",
        "Western blot",
        "HIV-1 RNA nucleic acid test",
      ],
      answer: 3,
      explanation:
        "Viral RNA appears in plasma about 10 days after infection, so NAT detects infection at 10-33 days, earlier than the p24 antigen detected by fourth-generation assays (18-45 days) and well before antibody detected by third-generation tests (23-90 days). The Western blot turns positive last and is no longer used for diagnosis.",
      difficulty: "easy",
    },
    {
      id: "infectious-fever-hiv-prep-testing-q4",
      stem:
        "A 30-year-old MSM on daily TDF/FTC PrEP for 8 months has a reactive rapid HIV test at his 3-monthly visit. What is the best immediate action?",
      options: [
        "Continue his regimen pending confirmation, send viral load and resistance genotype, and refer to the ART centre the same day",
        "Stop PrEP at once and retest after 3 months",
        "Switch him to cabotegravir injections",
        "Reassure him that it is a false positive caused by tenofovir",
      ],
      answer: 0,
      explanation:
        "A reactive test on PrEP must be confirmed and acted on quickly: stopping leaves a high viral load untreated, while PrEP alone is inadequate therapy and selects M184V or K65R. Viral load and genotype guide a full ART regimen started at the ART centre. Switching to cabotegravir would add INSTI resistance, and tenofovir does not cause false-positive HIV tests.",
      difficulty: "moderate",
    },
    {
      id: "infectious-fever-hiv-prep-testing-q5",
      stem:
        "Regarding lenacapavir for HIV PrEP, which statement is correct?",
      options: [
        "It is an integrase inhibitor injected intramuscularly every 2 months",
        "It is safe to combine with rifampicin-based TB treatment",
        "It is a capsid inhibitor given subcutaneously every 6 months after an oral loading phase",
        "It showed no benefit in young African women in the PURPOSE 1 trial",
      ],
      answer: 2,
      explanation:
        "Lenacapavir is a first-in-class capsid inhibitor given as 927 mg subcutaneously every 26 weeks after oral 600 mg on days 1 and 2; PURPOSE 1 recorded zero infections in young women and WHO recommended it in 2025. The every-2-month intramuscular integrase inhibitor describes cabotegravir, and rifampicin is contraindicated because CYP3A induction lowers lenacapavir levels.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "infectious-fever-hiv-prep-testing-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Describe the HIV testing strategy in India, including pre- and post-test counselling. Add a note on the window period and on pre-exposure prophylaxis (PrEP).",
      openingLines: [
        "HIV testing services combine pre-test information, a validated testing algorithm and post-test counselling with linkage to prevention or care, guided by the WHO 5 Cs: consent, confidentiality, counselling, correct results and connection.",
        "In India every person above 18 months is diagnosed by the NACO three-test strategy - three reactive rapid tests of different principles - and HIV-negative people at substantial risk are offered PrEP.",
      ],
      answer: [
        {
          heading: "Introduction and burden",
          points: [
            "India HIV Estimates 2023: about 25.4 lakh PLHIV, adult prevalence 0.20%, about 68,000 new infections a year; concentrated in key populations.",
            "UNAIDS 95-95-95: the first 95 (knowing status) is the weakest link; NACP Phase V (2021-2026).",
          ],
        },
        {
          heading: "Approaches and settings",
          points: [
            "Client-initiated (ICTC), provider-initiated (TB, STI, ANC opt-out, indicator conditions), community-based screening, HIV self-testing, index and partner testing.",
            "Stand-alone ICTC, facility-integrated ICTC at PHC/CHC, PPP ICTC, Sampoorna Suraksha Kendras.",
          ],
        },
        {
          heading: "Testing strategy",
          points: [
            "Strategy I: single test for blood safety and surveillance only.",
            "Strategy III (diagnosis, over 18 months): A1 most sensitive; A2 and A3 most specific, different antigens/principles; all reactive = positive; discordant = indeterminate, retest at 14-28 days and refer to SRL.",
            "Under 18 months: HIV-1 DNA PCR on DBS from 6 weeks (EID).",
            "Western blot not used; retest new positives before ART (WHO 2019).",
          ],
        },
        {
          heading: "Counselling",
          points: [
            "Pre-test information: benefits, meaning of results, window period, right to refuse; written informed consent (HIV/AIDS Act 2017).",
            "Post-test negative: window period, condoms, PrEP if at risk, retest at 3 months.",
            "Post-test positive: private disclosure, emotional support, suicide and violence screen, same-day linkage to ART centre, partner notification with consent.",
          ],
        },
        {
          heading: "Window period",
          points: [
            "Eclipse about 10 days; NAT 10-33 days; 4th-gen Ag/Ab 18-45 days; antibody tests 23-90 days.",
            "Acute HIV has the highest viral load; a negative antibody test then is falsely reassuring.",
          ],
        },
        {
          heading: "Pre-exposure prophylaxis",
          points: [
            "Indications: serodiscordant partner not suppressed, recent STI, condomless sex with unknown-status partners, sex work, PWID sharing equipment, repeated PEP.",
            "Daily TDF/FTC or TDF/3TC (double dose day 1; 7 days to protection for vaginal exposure); 2-1-1 for anal sex only.",
            "CAB-LA 600 mg IM every 2 months; lenacapavir 927 mg SC every 6 months (WHO 2025).",
            "Baseline HIV test, creatinine, HBsAg, STI screen; HIV test every 3 months.",
          ],
        },
        {
          heading: "Conclusion",
          points: [
            "Testing is the gateway to both prevention and treatment; combined with PrEP and U=U it is the route to ending AIDS as a public health threat by 2030.",
          ],
        },
      ],
      mustDraw: [
        "Flow chart: NACO three-test algorithm (A1, A2, A3 with results and actions)",
        "Graph or timeline: eclipse period and appearance of RNA, p24 and antibody",
      ],
      markSplit: [
        { part: "Introduction, burden and approaches", marks: 2 },
        { part: "Testing strategy with flow chart", marks: 3 },
        { part: "Counselling and linkage", marks: 2 },
        { part: "Window period", marks: 1 },
        { part: "PrEP", marks: 2 },
      ],
      keywords: ["5 Cs", "three-test strategy", "A1 A2 A3", "ICTC", "PITC", "window period", "HIV/AIDS Act 2017", "PrEP"],
    },
    {
      id: "infectious-fever-hiv-prep-testing-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Differentiate between pre-exposure prophylaxis (PrEP) and post-exposure prophylaxis (PEP) for HIV.",
      openingLines: [
        "PrEP is antiretroviral drug use by an HIV-negative person before possible exposure, continued as long as risk lasts; PEP is a 28-day course of three antiretrovirals started within 72 hours after a single exposure.",
        "Both require a negative HIV test and exclusion of acute HIV, and a person needing repeated PEP should move to PrEP.",
      ],
      answer: [
        {
          heading: "Comparison",
          points: [
            "Timing: PrEP before exposure; PEP within 72 hours (ideally 2 hours) after exposure.",
            "Indication: PrEP for ongoing substantial risk; PEP for an occupational or non-occupational single exposure.",
            "Drugs: PrEP two drugs orally (TDF/FTC or TDF/3TC) or one long-acting injectable (CAB-LA, lenacapavir); PEP three drugs (TLD).",
            "Duration: PrEP as long as at risk; PEP exactly 28 days.",
            "Monitoring: PrEP HIV test every 3 months and creatinine every 6-12 months; PEP HIV test at baseline and 3 months.",
          ],
        },
        {
          heading: "Common ground",
          points: [
            "Both need baseline HIV testing, HBsAg, creatinine and pregnancy test; neither protects against other STIs, so condoms continue.",
            "PEP-to-PrEP transition without a gap for people with continuing risk (WHO 2024).",
          ],
        },
      ],
      mustDraw: ["Table: PrEP vs PEP (who, when, drugs, duration, monitoring)"],
      markSplit: [
        { part: "Definitions", marks: 1 },
        { part: "Comparison table", marks: 3 },
        { part: "Transition and common ground", marks: 1 },
      ],
      keywords: ["PrEP", "PEP", "72 hours", "28 days", "TLD", "TDF/FTC", "PEP-to-PrEP"],
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - chapters on HIV disease and HIV prevention",
    "WHO, Consolidated guidelines on HIV testing services, 2019",
    "WHO, Guidelines on long-acting injectable cabotegravir for HIV prevention, and Differentiated and simplified PrEP for HIV prevention, 2022",
    "WHO, Guidelines on lenacapavir for HIV prevention and testing strategies for long-acting injectable PrEP, July 2025",
    "CDC/US Public Health Service, Preexposure prophylaxis for the prevention of HIV infection in the United States - 2021 update: clinical practice guideline",
    "NACO, National HIV Counselling and Testing Services Guidelines, 2016, and National Guidelines for HIV Care and Treatment, 2021 (MoHFW, Government of India)",
    "NACO, India HIV Estimates 2023: Technical Report, 2024",
    "The HIV and AIDS (Prevention and Control) Act, 2017, Government of India",
  ],
});

export default topics;
