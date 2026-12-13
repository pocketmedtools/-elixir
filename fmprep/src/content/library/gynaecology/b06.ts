import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "gynaecology-gynae-examination",
  title: "Gynaecological History and Examination",
  oneLiner:
    "The **gynaecological history and examination** is a structured, consent-based assessment - menstrual, obstetric, contraceptive, sexual and screening history, then general, abdominal and **pelvic examination (inspection, speculum, bimanual, with rectal or rectovaginal examination when indicated)** - performed only when the history justifies it, with **privacy, a chaperone offered and recorded**, and the findings documented so that they change management.",
  frequency: "core",
  keywords: [
    "pelvic examination",
    "PV examination",
    "per vaginum",
    "per speculum",
    "PS examination",
    "bimanual examination",
    "Cusco's speculum",
    "Sims' speculum",
    "Graves speculum",
    "chaperone",
    "informed consent",
    "rectovaginal examination",
    "cervical motion tenderness",
    "Hegar's sign",
    "Chadwick's sign",
    "Pap smear",
    "VIA",
    "high vaginal swab",
    "virgo intacta",
    "trauma-informed care",
  ],
  sections: [
    {
      heading: "Definition, purpose and burden",
      points: [
        "The **gynaecological assessment** has three linked parts: a **focused history**, a **general and abdominal examination**, and a **pelvic examination** of the vulva, vagina, cervix, uterus, adnexa and pelvic floor. [Berek and Novak 16e]",
        "The **pelvic examination** itself has four steps in fixed order: **external inspection**, **speculum examination**, **bimanual palpation** and, when indicated, **rectovaginal examination**. [Berek and Novak 16e]",
        "Its purpose is **diagnostic** (discharge, bleeding, pain, mass, prolapse), **procedural** (Pap or HPV sampling, VIA, IUCD insertion, swabs) and **medico-legal** (sexual assault, injury). [Macleod's Clinical Examination 15e]",
        "**History gives most of the diagnosis**: in gynaecology, as in medicine, the history narrows the differential so that the examination confirms rather than searches. [Harrison 22e]",
        "**India - unmet screening need**: NFHS-5 found only **1.9% of women aged 30-49** had ever had a cervical examination for cancer, and **0.9%** a breast examination. [NFHS-5 2021]",
        "**Cervical cancer** remains the **second commonest cancer in Indian women**, with about **1.27 lakh new cases and 80,000 deaths** in 2022 - most of them detectable by a speculum and VIA. [GLOBOCAN 2022]",
        "**Reproductive tract infection** symptoms are the commonest gynaecological complaint in Indian primary care, and syndromic management needs a **speculum examination** to separate vaginitis from cervicitis. [NACO STI/RTI Technical Guidelines 2024]",
        "In the **Ayushman Arogya Mandir** network, women **30-65 years** are offered **VIA every 5 years** under NP-NCD, which makes speculum skill a core primary-care competency. [MoHFW NP-NCD Operational Guidelines 2023]",
      ],
    },
    {
      heading: "Indications, consent and the chaperone",
      points: [
        "**Examine when the history points to it**: routine pelvic examination of an **asymptomatic, non-pregnant woman** has no proven benefit beyond cervical screening (USPSTF: insufficient evidence). [USPSTF 2017; ACOG CO 754 2018]",
        "**Indications**: abnormal bleeding, discharge, pelvic pain, dyspareunia, mass, prolapse or incontinence, cervical screening, IUCD insertion or check, suspected injury or assault, and infertility work-up. [ACOG CO 754 2018]",
        "**Valid consent** must be **informed and specific**: explain why the examination is needed, what it involves, that it may be uncomfortable, and that she can **ask to stop at any time**. [GMC Intimate examinations and chaperones 2024]",
        "**Offer a chaperone for every intimate examination**, whatever the sex of the doctor; record the offer, whether accepted, and the **chaperone's name and role**. [GMC 2024; RCOG]",
        "A **chaperone** should be a trained health worker (nurse, ANM), **not a relative** of the patient, and should be able to see the examination, not stand behind a curtain. [GMC 2024]",
        "If the woman declines a chaperone and the doctor is uncomfortable, the doctor may **defer a non-urgent examination** or arrange one, but must not delay an emergency. [GMC 2024]",
        "**Privacy**: a closed room, curtain, **cover sheet over the lower body**, undress in private, and no interruptions; she should never be left exposed. [RCOG; Macleod's 15e]",
        "**Examination under anaesthesia** needs **separate written consent**, and students may examine an anaesthetised patient only with her **prior explicit consent**. [GMC 2024]",
        "**Mental capacity**: for women with intellectual disability, involve the woman herself as far as possible and follow best-interest principles under the **Rights of Persons with Disabilities Act 2016** and **Mental Healthcare Act 2017**. [RPwD Act 2016]",
      ],
    },
    {
      heading: "Applied anatomy - why the findings mean what they mean",
      points: [
        "The **vagina** runs upward and backward at about **45 degrees** to the horizontal, so the speculum is introduced **directed posteriorly** toward the sacrum, not straight up. [Gray's Anatomy 42e]",
        "The cervix projects into the vault and creates four **fornices**; the **posterior fornix** is deepest and lies against the **pouch of Douglas**, which is why pelvic fluid, nodules and pus are felt there. [Gray's Anatomy 42e]",
        "The normal uterus is **anteverted** (cervix-vagina angle about 90 degrees) and **anteflexed** (body-cervix angle) in about **80%** of women; a **retroverted** uterus is normal in about 20% unless it is fixed. [Berek and Novak 16e]",
        "A **fixed retroverted uterus** suggests **adhesions** from endometriosis, PID or malignancy, because a normally mobile uterus can be lifted forward on bimanual. [Berek and Novak 16e]",
        "The **uterosacral ligaments** pass from the cervix to the sacrum; **nodularity and tenderness** there on rectovaginal examination is the classic sign of deep endometriosis. [ESHRE Endometriosis 2022]",
        "The **parametrium** lateral to the cervix contains the uterine artery and the ureter; parametrial thickening felt on **rectovaginal** examination upstages cervical cancer to **FIGO IIB**. [FIGO 2018 cervix staging]",
        "**Cervical motion tenderness** occurs because moving the cervix stretches inflamed peritoneum and adnexa - seen in **PID, ectopic pregnancy** and pelvic peritonitis. [CDC STI Guidelines 2021]",
        "The **transformation zone** (squamocolumnar junction) is everted onto the ectocervix in adolescence, pregnancy and on the pill, and recedes into the canal after menopause - this decides where VIA and cytology look. [WHO 2021]",
        "After menopause, loss of oestrogen thins the epithelium, raises **vaginal pH above 4.5** and narrows the introitus - hence smaller speculum, more lubricant and more bleeding on contact. [NAMS GSM 2020]",
      ],
    },
    {
      heading: "History - the structure examiners expect",
      points: [
        "**Particulars**: name, age, parity, marital status, occupation, socioeconomic status, religion (relevant to consent norms) and **date of last menstrual period (LMP)**. [Dutta's Gynecology]",
        "**Presenting complaints** in chronological order with duration; then **history of presenting illness** using the symptom-specific questions below. [Macleod's 15e]",
        "**Menstrual history (FIGO terms)**: age at **menarche**, cycle **frequency (24-38 days normal)**, regularity, **duration (8 days or less)**, volume, intermenstrual or **postcoital bleeding**, dysmenorrhoea, and **LMP**. [FIGO 2018]",
        "**Obstetric history**: write **G P L A** (gravida, para, living, abortions), mode and year of each delivery, complications, last childbirth and breastfeeding. [Dutta's Obstetrics]",
        "**Contraceptive history**: current and past methods, problems, sterilisation, and **missed pills** or unprotected sex if pregnancy is possible. [WHO FP Handbook 2022]",
        "**Sexual history (5 Ps)**: Partners, Practices, Protection from STI, Past STI and Pregnancy intention; ask about **dyspareunia** and **postcoital bleeding** directly. [CDC STI Guidelines 2021]",
        "**Screening history**: date and result of last **Pap, HPV or VIA**, HPV vaccination, and any colposcopy or treatment. [WHO 2021]",
        "**Past, drug, family and personal history**: diabetes, TB (genital TB in infertility), thyroid disease, anticoagulants, tamoxifen; **family history** of breast, ovarian, endometrial and colon cancer (Lynch, BRCA). [NCCN 2024]",
        "**Safety screen**: ask privately, when she is alone, about **intimate partner violence** - see the IPV and sexual assault topic. [WHO 2013 IPV clinical guidelines]",
      ],
    },
    {
      heading: "Symptom-specific questions that discriminate",
      points: [
        "**Bleeding**: pattern (regular heavy vs irregular), clots and flooding, **postcoital** (cervix) vs **postmenopausal** (endometrium), and symptoms of anaemia - see the AUB topic. [NICE NG88]",
        "**Discharge**: colour, odour, itch, quantity, relation to cycle; **fishy odour** suggests bacterial vaginosis, **curdy with itch** candidiasis, **frothy green** trichomoniasis, and **mucopurulent** cervicitis. [NACO 2024]",
        "**Pain**: site, cyclicity (**dysmenorrhoea, dyspareunia, dyschezia** together suggest endometriosis), sudden onset (torsion, ruptured ectopic), fever (PID). [ESHRE 2022]",
        "**Mass or swelling**: duration, rate of growth, pressure symptoms on bladder and bowel, **weight loss, early satiety and bloating** (ovarian cancer). [NICE CG122]",
        "**Prolapse**: something coming down, worse on standing or straining, need to **digitate** to void or defaecate - see the pelvic organ prolapse topic. [Berek and Novak 16e]",
        "**Urinary**: stress leakage on coughing vs **urge** with frequency; continuous dribbling after childbirth or surgery suggests a **fistula**. [NICE NG123]",
        "**Always exclude pregnancy** in any woman of reproductive age with bleeding or pain - the commonest missed diagnosis is **ectopic pregnancy**. [RCOG GTG 21]",
        "**Atypical presentations**: ovarian cancer as dyspepsia and bloating; genital TB as infertility with normal cycles; endometrial cancer as watery discharge in an elderly woman. [NICE CG122]",
      ],
    },
    {
      heading: "General and abdominal examination",
      points: [
        "**General**: pulse, BP, temperature, **pallor**, BMI, thyroid, lymph nodes (left supraclavicular - Virchow's - for pelvic malignancy), oedema and **breast examination** where indicated. [Macleod's 15e]",
        "**Endocrine clues**: **hirsutism** (Ferriman-Gallwey score), acne and **acanthosis nigricans** point to PCOS; galactorrhoea to hyperprolactinaemia. [International PCOS Guideline 2023]",
        "**Abdomen**: ask her to empty the **bladder first**; inspect for distension, scars and striae; palpate for mass, tenderness, guarding, ascites and **inguinal nodes**. [Macleod's 15e]",
        "A **pelvic mass arising from the pelvis**: you **cannot get below it**; the lower border is not reachable above the symphysis, distinguishing it from an upper abdominal mass. [Hamilton Bailey's Demonstrations]",
        "**Uterine size landmarks**: **12 weeks** just palpable above the symphysis, **16 weeks** midway to umbilicus, **20 weeks** at the umbilicus. [Dutta's Obstetrics]",
        "A **fibroid uterus** is firm, irregular and midline; an **ovarian cyst** is often lateral, smooth and may be mobile side to side; **ascites** gives shifting dullness. [Berek and Novak 16e]",
        "**Percussion** over a large mass is **dull centrally with resonant flanks** in an ovarian cyst, the reverse of ascites. [Hamilton Bailey's Demonstrations]",
      ],
    },
    {
      heading: "Inspection of the vulva and perineum",
      points: [
        "**Position**: dorsal (supine with hips and knees flexed, heels together, knees apart) for most examinations; **left lateral (Sims')** for prolapse and fistula. [Berek and Novak 16e]",
        "**Light**: a good angle-poise lamp or head torch; tell her before you touch, and **touch the inner thigh first** with the back of the gloved hand. [Macleod's 15e]",
        "**Inspect** hair distribution, labia, clitoris, urethral meatus, introitus, **Bartholin's glands** (4 and 8 o'clock), perineum and anus for ulcers, warts, discharge, lichen sclerosus, scars and tears. [Berek and Novak 16e]",
        "**Ask her to cough or bear down** to show **prolapse** and **stress urinary incontinence** (leak with cough). [NICE NG123]",
        "**White, thin, crinkled skin** with fusion of labia suggests **lichen sclerosus**; any **non-healing ulcer or raised lesion** on the vulva needs biopsy for VIN or cancer. [BAD Lichen sclerosus 2018]",
        "**Genital ulcers**: painful multiple (herpes), painless indurated (syphilis), painful ragged (chancroid) - treat syndromically per NACO. [NACO 2024]",
        "**Female genital mutilation**: record type (WHO types 1-4) - uncommon in India but seen in some communities. [WHO FGM 2016]",
      ],
    },
    {
      heading: "Speculum examination - technique and findings",
      points: [
        "**Cusco's (bivalve) speculum** is self-retaining and shows the **cervix and vault** - used for screening, swabs and IUCD; **Sims' (single-bladed) speculum** retracts one wall at a time and needs an assistant. [Dutta's Gynecology]",
        "**Choose the size**: medium for most; small for nulliparous or postmenopausal women; warm the metal speculum with water, and use a **small amount of water-based lubricant** on the outer blades. [ACOG; Macleod's 15e]",
        "**Water-based lubricant** in small amounts does **not** affect liquid-based cytology or HPV tests; avoid it on the tip if taking a conventional Pap smear. [ACOG Practice Advisory 2017]",
        "**Insert** with blades closed, **oblique then rotated** to horizontal, directed **posteriorly (downward and backward)**, separating the labia with the other hand and **avoiding pressure on the urethra**. [Berek and Novak 16e]",
        "**Open** the blades slowly until the cervix sits between them; if it is not seen, withdraw slightly and redirect - the cervix of a **retroverted uterus** lies anterior. [Macleod's 15e]",
        "**Note**: cervix (nulliparous round os, parous slit-like os), **ectropion**, Nabothian follicles, polyp, **growth or ulcer**, contact bleeding, discharge from the os, and IUCD threads. [Berek and Novak 16e]",
        "**Take samples** before bimanual: **cervical cytology or HPV**, **endocervical NAAT** for chlamydia and gonorrhoea, **high vaginal swab** from the posterior fornix, and vaginal pH. [CDC STI 2021]",
        "**Withdraw** by unlocking and partly closing the blades as you come out, inspecting the **vaginal walls**; never close the blades on the cervix (pinching). [Macleod's 15e]",
        "**Sims' speculum** in left lateral is the instrument of choice to see the **anterior wall (cystocele, vesicovaginal fistula)** and posterior wall (rectocele) separately. [Berek and Novak 16e]",
      ],
    },
    {
      heading: "Bimanual and rectovaginal examination",
      points: [
        "**Bimanual**: lubricated index and middle fingers of the dominant hand in the vagina, the other hand on the abdomen **above the symphysis**, pushing the pelvic organs toward the internal fingers. [Berek and Novak 16e]",
        "**Cervix**: consistency (firm like the nose; soft like the lips in pregnancy), os open or closed, and **cervical motion tenderness** on moving it side to side. [Dutta's Gynecology]",
        "**Uterus**: **size in weeks**, shape, consistency, **position (AV/RV)**, **mobility** and tenderness; a bulky, soft, tender uterus suggests **adenomyosis**, a firm irregular one **fibroids**. [Berek and Novak 16e]",
        "**Adnexa**: palpate each lateral fornix; normal ovaries are **barely palpable** - a **palpable ovary in a postmenopausal woman** needs ultrasound. [Berek and Novak 16e]",
        "**Uterine vs adnexal mass**: if moving the cervix **moves the mass**, it is uterine; a **groove** between mass and uterus indicates an adnexal origin. [Hamilton Bailey's Demonstrations]",
        "**Pouch of Douglas**: fullness (fluid, blood, pus) or **nodularity** (endometriosis, metastatic deposits). [ESHRE 2022]",
        "**Pelvic floor**: ask her to squeeze; grade the contraction on the **Modified Oxford Scale 0-5** before prescribing pelvic floor training. [NICE NG123]",
        "**Rectovaginal examination** (index in vagina, middle finger in rectum) assesses the **rectovaginal septum, uterosacrals and parametria** - needed in cervical cancer staging and suspected endometriosis. [FIGO 2018]",
        "**Signs of early pregnancy**: **Hegar's** (softened isthmus, 6-10 weeks), **Goodell's** (soft cervix), **Chadwick's/Jacquemier's** (bluish vagina, 8 weeks) and **Osiander's** (pulsation in lateral fornix). [Dutta's Obstetrics]",
      ],
    },
    {
      heading: "Bedside tests at the couch",
      points: [
        "**Urine pregnancy test** (hCG detection about **25 IU/L**) before any examination for bleeding or pain in a woman of reproductive age. [RCOG GTG 21]",
        "**Vaginal pH** with narrow-range paper on lateral wall secretion: **4.5 or less** normal or candida; **above 4.5** bacterial vaginosis, trichomoniasis or atrophy. [CDC STI 2021]",
        "**Whiff test**: a drop of **10% KOH** releases a **fishy amine odour** in bacterial vaginosis. [CDC STI 2021]",
        "**Wet mount (saline)**: **clue cells** (BV, more than 20% of epithelial cells), motile **trichomonads**; **KOH mount**: budding yeast and pseudohyphae. [CDC STI 2021]",
        "**Amsel's criteria**: BV if **3 of 4** - thin homogeneous discharge, pH above 4.5, positive whiff test, clue cells. [CDC STI 2021]",
        "**VIA**: apply **3-5% acetic acid**, wait **1 minute**, look for a **dense acetowhite lesion** touching the squamocolumnar junction; **VILI** uses Lugol's iodine (mustard-yellow non-staining area is positive). [WHO 2021; MoHFW]",
        "**Cervical sampling**: Ayre's spatula plus endocervical brush (or broom) for cytology; **HPV DNA** from clinician- or **self-collected** vaginal samples. [WHO 2021]",
        "**Endometrial sampling** (Pipelle) can be done in OPD after speculum when indicated by age 45 or over with AUB or postmenopausal bleeding - see AUB and postmenopausal bleeding topics. [NICE NG88]",
      ],
    },
    {
      heading: "Interpreting findings - common patterns",
      points: [
        "**Discharge + pH above 4.5 + clue cells**: bacterial vaginosis; **mucopurulent discharge from the os + friable cervix**: cervicitis (chlamydia or gonorrhoea). [CDC STI 2021]",
        "**Lower abdominal pain + cervical motion tenderness + adnexal tenderness**: PID - minimum criteria are enough to start treatment; **UPT first** to exclude ectopic. [CDC STI 2021]",
        "**Amenorrhoea + bleeding + adnexal tenderness + positive UPT**: ectopic pregnancy until proved otherwise - **no vigorous bimanual**. [RCOG GTG 21]",
        "**Hard, irregular, friable cervix bleeding on touch**: cervical cancer - biopsy and refer; **do not** rely on a Pap smear from a visible lesion. [WHO 2021]",
        "**Enlarged, firm, irregular uterus**: fibroids; **globular, symmetrically enlarged, tender uterus**: adenomyosis. [Berek and Novak 16e]",
        "**Fixed RV uterus + nodular uterosacrals + tender pouch of Douglas**: deep endometriosis. [ESHRE 2022]",
        "**Bilateral, solid, fixed adnexal mass with ascites in a postmenopausal woman**: ovarian cancer - CA-125 and ultrasound for **RMI**, urgent referral. [NICE CG122]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Virgo intacta / never sexually active**: no speculum or digital vaginal examination as routine; use **transabdominal ultrasound**, an external inspection, or a **rectoabdominal** examination with consent. [Dutta's Gynecology]",
        "**Prepubertal child**: never a speculum in the clinic; examine in **frog-leg or knee-chest position** with a parent present; **vaginoscopy or EUA** for bleeding or a foreign body - see the paediatric vulvovaginitis topic. [NASPAG; RCOG]",
        "**Adolescents**: take part of the history **alone**; confidentiality has limits - sexual activity under 18 triggers **mandatory reporting under POCSO** in India. [POCSO Act 2012, s.19]",
        "**Pregnancy**: **no digital vaginal examination with antepartum haemorrhage** until ultrasound excludes **placenta praevia**; a gentle speculum examination is safe. [RCOG GTG 63]",
        "**Postmenopausal and frail women**: small speculum, plenty of lubricant, short course of **vaginal oestrogen** before a pessary fitting or repeat examination if atrophy makes it painful. [NAMS GSM 2020]",
        "**Disability and obesity**: use the left lateral position or stirrups, a longer speculum and extra help; a **condom or glove finger over the speculum** retracts redundant lateral vaginal walls. [Macleod's 15e]",
        "**Survivors of sexual violence and trauma**: a **trauma-informed** approach - give control, explain every step, allow stopping, and offer a female examiner if available. [WHO 2013; MoHFW 2014]",
        "**Transgender men and non-binary people with a cervix** still need cervical screening; use the patient's terms for anatomy and a smaller speculum. [WHO 2021]",
      ],
    },
    {
      heading: "Emergency and inpatient examination",
      points: [
        "**Haemodynamic instability with pain or bleeding**: resuscitate first (two wide-bore cannulae, crossmatch), **UPT**, and a gentle speculum to look for **products in the os** - the pelvic examination must not delay surgery. [RCOG GTG 21]",
        "**Cervical shock**: products of conception stuck in the os cause **vasovagal bradycardia and hypotension**; removing them with **sponge-holding forceps** at speculum examination reverses it. [RCOG GTG 17]",
        "**Retained tampon, condom or foreign body**: remove under speculum vision; offer **STI testing and EC** if a condom is retained. [FSRH EC 2023]",
        "**Genital tract trauma** (coital injury, assault, fall): look for vaginal vault tears, which can bleed heavily and may need **EUA** and repair. [Berek and Novak 16e]",
        "**Examination under anaesthesia** is indicated when pain, age, distress or anatomy prevent an adequate examination, for children, for **cervical cancer staging** and for complex trauma. [FIGO 2018]",
        "**Sexual assault**: medical treatment comes first; **medico-legal examination** needs the survivor's informed consent and must not be refused because police are not involved. [MoHFW 2014; BNSS 2023 s.184]",
      ],
    },
    {
      heading: "Complications, pitfalls and documentation",
      points: [
        "**Pain and vasovagal syncope**: keep her lying down; most discomfort comes from the wrong speculum size, angle or pressure on the urethra. [Macleod's 15e]",
        "**Contact bleeding** from an ectropion or cancer, minor **lacerations** and, rarely, introduced infection - explain spotting afterward. [Berek and Novak 16e]",
        "**False reassurance**: a normal bimanual does **not exclude** a small ovarian tumour, endometrial cancer or ectopic; ultrasound and endometrial sampling answer what fingers cannot. [NICE CG122]",
        "**Psychological harm** and complaints arise from poor communication, lack of privacy or an absent chaperone - most are preventable. [GMC 2024]",
        "**Document**: indication, **consent obtained**, chaperone offered and **name if present**, position, speculum used, findings for each organ, samples taken, and what was explained. [GMC 2024]",
        "Use **diagrams** for lesions (clock-face position on the cervix) and record uterine size in **weeks** and position (for example AV, 8 weeks, mobile, non-tender). [Dutta's Gynecology]",
      ],
    },
    {
      heading: "Referral, follow-up and prevention link",
      points: [
        "**Refer urgently** a visible cervical growth, a suspicious vulval lesion, a postmenopausal palpable ovary or adnexal mass with ascites, or suspected ectopic. [NICE NG12]",
        "**VIA positive**: **screen-and-treat** with thermal ablation or cryotherapy at the same visit if eligible, or refer for colposcopy if the lesion is large or suspicious of cancer. [WHO 2021]",
        "**Follow-up**: confirm she received **results of cytology, HPV or swabs**; a lost result is a common error and a medico-legal risk. [GMC 2024]",
        "**Opportunistic screening**: every speculum examination of a woman **30-65** who is unscreened is a chance for VIA or HPV under NP-NCD. [MoHFW NP-NCD 2023]",
        "**Counsel**: HPV vaccination for girls 9-14 (single dose now acceptable per WHO), safer sex, and to return for **postcoital or postmenopausal bleeding**. [WHO HPV position paper 2022]",
        "**Teach self-awareness**: vulval self-examination for women with **lichen sclerosus**, and pelvic floor exercises for those with weak Oxford grades. [BAD 2018; NICE NG123]",
      ],
    },
    {
      heading: "Latest guideline updates (2021-2026)",
      points: [
        "**GMC Intimate examinations and chaperones (effective January 2024)**: offer a chaperone **regardless of the sex of doctor and patient**, record the chaperone's identity, and seek consent for examinations under anaesthesia specifically. [GMC 2024]",
        "**Supreme Court of India (State of Jharkhand v Shailendra Kumar Rai, October 2022)** reaffirmed that the **two-finger test** is unscientific and a violation of dignity; doctors performing it are guilty of misconduct. [SC India 2022]",
        "**BNS and BNSS 2023** (in force **1 July 2024**) replaced the IPC and CrPC: medical examination of a rape survivor is now under **BNSS section 184** (formerly CrPC 164A), and free treatment by all hospitals under **BNSS section 397** (formerly CrPC 357C). [BNSS 2023]",
        "**WHO cervical screening (2021)**: **HPV DNA** is the preferred primary test from **age 30** (25 in women living with HIV) every **5-10 years**, and **self-collected samples** are acceptable - reducing the need for speculum examination for screening. [WHO 2021]",
        "**Self-collection of HPV samples** in health-care settings was approved by the US FDA in **2024**, and self-sampling is being evaluated in Indian programmes as a way to reach women who decline a speculum. [FDA 2024; WHO 2021]",
        "**NACO STI/RTI guidance (2024)** retains **syndromic management with colour-coded kits**, with a speculum examination wherever available to separate vaginitis from cervicitis. [NACO 2024]",
        "**Routine screening pelvic examination** in asymptomatic women remains **not recommended** for ovarian cancer screening; examine for symptoms or as part of cervical screening. [USPSTF 2017; ACOG CO 754]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic viva: **How will you do a per speculum examination?** - consent, chaperone, position, light, speculum choice, insertion angle, what you see, samples, withdrawal, documentation.",
        "**Cusco vs Sims**: Cusco is bivalve and self-retaining for cervix; Sims is single-bladed, needs an assistant and is used in left lateral for walls and fistula.",
        "**Common mistake**: doing bimanual before speculum - lubricant and blood from the bimanual spoil the cytology and swabs. **Speculum first**.",
        "**Common mistake**: a digital examination in **antepartum haemorrhage** before placenta praevia is excluded.",
        "**Uterine size in weeks** and the landmarks (12 at symphysis, 20 at umbilicus) are asked every year in the practical.",
        "**Name the pregnancy signs**: Hegar's, Goodell's, Chadwick's, Osiander's - and give the week at which each appears.",
        "**Medico-legal line**: the two-finger test is banned; consent, chaperone and documentation are your protection.",
      ],
    },
  ],
  tables: [
    {
      heading: "Agents and drugs used at the examination couch",
      columns: ["Drug / agent", "Dose and route", "Duration / titration", "Key adverse effects / contraindications"],
      rows: [
        ["Acetic acid 3-5% (VIA)", "Applied to the cervix with a cotton swab", "Read after 1 minute; repeat application if acetowhite fades", "Transient stinging; false positives with inflammation and immature metaplasia"],
        ["Lugol's iodine 5% (VILI)", "Applied to the cervix after VIA", "Read immediately; mustard-yellow non-staining area is positive", "Avoid in iodine allergy; stains clothing; less specific after menopause"],
        ["Potassium hydroxide 10% (whiff test, KOH mount)", "One drop on discharge on a slide", "Smell immediately; read KOH mount after 5-10 minutes", "Caustic - keep off skin and eyes"],
        ["Lidocaine 2% gel or 10% spray", "Topical to introitus or cervix", "Wait 2-3 minutes before instrumentation", "Rare allergy; avoid large volumes before cytology"],
        ["Water-based lubricant gel", "Thin film on outer blades and gloved fingers", "Use for every examination", "Avoid on the tip before a conventional Pap smear"],
        ["Conjugated equine oestrogen vaginal cream 0.625 mg/g", "0.5-1 g PV at night", "Daily for 2 weeks, then twice weekly; before pessary or repeat examination", "Local irritation, spotting; investigate any postmenopausal bleeding first"],
        ["Estriol vaginal cream 1 mg/g", "0.5 g PV at night", "Daily for 2 weeks, then twice weekly", "Breast tenderness, local burning; caution after breast cancer - discuss with oncologist"],
        ["Paracetamol 1 g or ibuprofen 400 mg", "Oral, 30-60 minutes before a painful procedure (IUCD, biopsy)", "Single dose", "Ibuprofen: avoid in peptic ulcer, CKD, asthma with NSAID sensitivity"],
      ],
    },
    {
      heading: "Positions and specula - which, when and why",
      columns: ["Position or instrument", "How", "Best for", "Limitation"],
      rows: [
        ["Dorsal (supine, knees flexed and apart)", "Heels together, knees fall apart, buttocks at couch edge", "Routine inspection, Cusco speculum, bimanual", "Poor view of vaginal walls in prolapse"],
        ["Lithotomy", "Legs in stirrups", "Procedures, colposcopy, EUA, obese women", "Exposure; needs a proper table"],
        ["Left lateral (Sims')", "Left side, right knee drawn up more than left", "Sims speculum: cystocele, rectocele, enterocele, VVF", "Needs an assistant to hold the speculum"],
        ["Cusco bivalve speculum", "Oblique insertion, rotate, open, lock", "Cervix, vault, cytology, swabs, IUCD", "Hides anterior and posterior walls"],
        ["Sims single-bladed speculum", "Retracts posterior (or anterior) wall", "Prolapse grading, fistula, vault inspection", "Not self-retaining"],
        ["Graves speculum", "Bivalve with wider, longer blades", "Multiparous or obese women with lax walls", "Uncomfortable in nulliparous women"],
        ["Frog-leg or knee-chest (child)", "Child supine with soles together, or prone knee-chest", "External inspection of prepubertal girls", "No speculum; EUA if internal view needed"],
      ],
    },
    {
      heading: "Bimanual findings and their meaning",
      columns: ["Finding", "Most likely cause", "Discriminating feature", "Next step"],
      rows: [
        ["Cervical motion tenderness", "PID, ectopic pregnancy", "UPT positive in ectopic; fever and discharge in PID", "UPT, then ultrasound or PID treatment"],
        ["Bulky, soft, symmetrical, tender uterus", "Adenomyosis", "Painful heavy periods in a parous woman", "TVS or MRI"],
        ["Enlarged, firm, irregular uterus", "Fibroids", "Mass moves with the cervix", "TVS; see fibroid topic"],
        ["Soft globular uterus with soft isthmus", "Intrauterine pregnancy", "Hegar's sign, positive UPT", "Ultrasound for dating and viability"],
        ["Adnexal mass separate from uterus (groove felt)", "Ovarian cyst, tubo-ovarian mass, ectopic", "Cervix moves independently of the mass", "TVS, CA-125 if postmenopausal (RMI)"],
        ["Fixed retroverted uterus with nodular uterosacrals", "Deep endometriosis", "Dysmenorrhoea, dyspareunia, dyschezia", "TVS by expert or MRI; refer"],
        ["Hard, fixed pelvic mass with parametrial thickening", "Advanced cervical or ovarian cancer", "Rectovaginal examination shows parametria", "Biopsy, imaging, urgent oncology referral"],
        ["Palpable ovary after menopause", "Ovarian neoplasm until proved otherwise", "Normal postmenopausal ovary is impalpable", "TVS and CA-125"],
      ],
    },
    {
      heading: "Bedside tests and cut-offs",
      columns: ["Test", "How", "Normal", "Abnormal and meaning"],
      rows: [
        ["Vaginal pH", "Narrow-range paper on lateral wall secretion", "3.8-4.5", "Above 4.5: BV, trichomoniasis, atrophy"],
        ["Whiff test", "10% KOH to discharge", "No odour", "Fishy amine odour: BV"],
        ["Saline wet mount", "Discharge in saline, x400", "Lactobacilli, few leucocytes", "Clue cells over 20%: BV; motile trichomonads"],
        ["KOH mount", "Discharge in 10% KOH", "No fungal elements", "Budding yeast, pseudohyphae: candidiasis"],
        ["VIA", "3-5% acetic acid, read at 1 minute", "No acetowhite change", "Dense acetowhite at SCJ: positive, treat or refer"],
        ["Urine pregnancy test", "Strip or cassette on urine", "Negative", "Positive (about 25 IU/L hCG): pregnancy, consider ectopic"],
        ["Cough stress test", "Full bladder, cough in lithotomy or standing", "No leak", "Leak with cough: stress urinary incontinence"],
      ],
    },
    {
      heading: "History headings - what to write",
      columns: ["Heading", "Key points", "Why it matters", "Common omission"],
      rows: [
        ["Menstrual", "Menarche, cycle 24-38 days, duration, volume, IMB, PCB, LMP", "Classifies AUB with PALM-COEIN", "Postcoital bleeding not asked"],
        ["Obstetric", "G P L A, modes of delivery, complications", "Prolapse, fistula, Asherman, Sheehan", "Miscarriages and MTPs not recorded"],
        ["Contraceptive", "Current method, problems, sterilisation", "Pregnancy risk, iatrogenic bleeding", "Missed pills or late DMPA"],
        ["Sexual", "5 Ps, dyspareunia, partner symptoms", "STI risk, PID, IPV clue", "Not asked at all"],
        ["Screening", "Last VIA, Pap or HPV, vaccine", "Opportunistic screening", "Never screened women not offered VIA"],
        ["Family", "Breast, ovary, endometrium, colon cancer", "BRCA and Lynch referral", "Paternal side ignored"],
      ],
    },
  ],
  redFlags: [
    "Positive pregnancy test with pain, bleeding, shoulder-tip pain or haemodynamic instability - suspected ectopic pregnancy, admit now.",
    "Visible cervical growth, friable or ulcerated cervix that bleeds on touch - biopsy and urgent oncology referral.",
    "Antepartum haemorrhage - no digital vaginal examination until placenta praevia is excluded; refer to a facility with blood and theatre.",
    "Pelvic or abdominal mass with ascites, weight loss or a palpable ovary after menopause - urgent gynae-oncology referral.",
    "Products of conception in the os with bradycardia and hypotension (cervical shock) - remove at speculum and resuscitate.",
    "Genital injury in a child or suspected sexual assault - treat, document, report under POCSO or BNSS, and refer to a designated centre.",
    "Fever, rigors, peritonism with cervical motion tenderness - severe PID or tubo-ovarian abscess needing admission.",
    "Heavy vaginal bleeding from trauma or a vault tear - examination under anaesthesia and repair.",
  ],
  pearls: [
    "**Speculum before bimanual** - so that cytology and swabs are not spoiled by lubricant and blood.",
    "**Consent, Chaperone, Comfort, Communication, Confidentiality, Clear documentation** - the six Cs of an intimate examination.",
    "A pelvic mass you **cannot get below** arises from the pelvis; one that **moves with the cervix** is uterine.",
    "**12 weeks at the symphysis, 20 at the umbilicus, 36 at the xiphisternum** - the uterine size landmarks.",
    "**A palpable ovary after menopause** is abnormal until ultrasound proves otherwise.",
    "The **two-finger test** is banned in India (Supreme Court 2013 and 2022) - never perform or record it.",
    "**Never examine digitally in APH** until placenta praevia is ruled out.",
    "**Cervical shock** = products in the os causing vasovagal collapse; remove them with sponge forceps.",
    "**Sims speculum in left lateral** for the walls and fistula; **Cusco in dorsal** for the cervix.",
  ],
  mcqs: [
    {
      id: "gynaecology-gynae-examination-q1",
      stem:
        "A 24-year-old woman presents with lower abdominal pain and fever for 3 days. On bimanual examination, moving the cervix side to side causes marked pain. Which statement about this finding is most accurate?",
      options: [
        "It is specific to acute appendicitis and excludes a pelvic cause",
        "It reflects stretching of inflamed pelvic peritoneum and adnexa, as in PID or ectopic pregnancy",
        "It is a normal finding in the luteal phase of the cycle",
        "It indicates cervical cancer and requires immediate biopsy",
      ],
      answer: 1,
      explanation:
        "Cervical motion tenderness occurs because moving the cervix stretches inflamed peritoneum, tubes and ovaries; with lower abdominal pain it is a minimum criterion for PID, and ectopic pregnancy must be excluded with a UPT. Appendicitis can occasionally cause right-sided pelvic tenderness but the sign does not point to it specifically. It is not a normal luteal-phase finding, and cervical cancer causes contact bleeding and a hard friable cervix rather than tenderness on movement.",
      difficulty: "easy",
    },
    {
      id: "gynaecology-gynae-examination-q2",
      stem:
        "On abdominal examination of a woman with heavy periods, the fundus of an enlarged, firm, irregular uterus reaches the level of the umbilicus. What uterine size should be recorded?",
      options: [
        "12 weeks",
        "16 weeks",
        "28 weeks",
        "20 weeks",
      ],
      answer: 3,
      explanation:
        "The uterus is recorded in weeks of pregnancy size: 20 weeks reaches the umbilicus. At 12 weeks it is just palpable above the symphysis pubis, and 16 weeks lies midway between the symphysis and the umbilicus. A 28-week size lies well above the umbilicus, about a third of the way to the xiphisternum, so it overestimates this finding.",
      difficulty: "easy",
    },
    {
      id: "gynaecology-gynae-examination-q3",
      stem:
        "A 17-year-old girl who has never been sexually active presents with heavy, irregular periods and a haemoglobin of 9 g/dL. She is haemodynamically stable. What is the most appropriate assessment of the pelvis?",
      options: [
        "Transabdominal ultrasound, with external inspection only",
        "Cusco speculum examination with a small speculum",
        "Bimanual vaginal examination with one finger",
        "Examination under anaesthesia as the first step",
      ],
      answer: 0,
      explanation:
        "In a girl who has never been sexually active, routine speculum and digital vaginal examinations are avoided; a transabdominal ultrasound with external inspection answers the structural question, and a rectoabdominal examination can be done with consent if needed. A small Cusco speculum or a one-finger bimanual is unnecessary and distressing here. Examination under anaesthesia is reserved for when non-invasive assessment fails or there is trauma or a suspected foreign body, not as a first step in a stable adolescent with likely anovulatory bleeding.",
      difficulty: "moderate",
    },
    {
      id: "gynaecology-gynae-examination-q4",
      stem:
        "A medical officer in a district hospital is asked by police to examine a survivor of rape and to comment on the laxity of the vaginal introitus. What is the correct position under current Indian law and guidelines?",
      options: [
        "The two-finger test is mandatory to document habituation to intercourse",
        "The examination may be done only by a female doctor, so the survivor should be sent elsewhere",
        "The two-finger test is banned; examine with informed consent and document injuries and samples only",
        "A medico-legal examination cannot be done without a police requisition",
      ],
      answer: 2,
      explanation:
        "The Supreme Court (2013, reaffirmed in 2022) held the two-finger test unscientific and a violation of dignity, and the MoHFW 2014 protocol excludes any comment on vaginal laxity or past sexual habits. Examination is done with the survivor's informed consent under BNSS section 184. Any registered medical practitioner may examine (with a female attendant), so sending her away delays care, and treatment and examination must not wait for a police requisition.",
      difficulty: "moderate",
    },
    {
      id: "gynaecology-gynae-examination-q5",
      stem:
        "A 60-year-old woman complains of something coming down per vaginum. You wish to assess the anterior and posterior vaginal walls separately and look for a vesicovaginal fistula. Which instrument and position are best?",
      options: [
        "Cusco bivalve speculum in the dorsal position",
        "Proctoscope in the knee-chest position",
        "Graves speculum in the lithotomy position",
        "Sims single-bladed speculum in the left lateral position",
      ],
      answer: 3,
      explanation:
        "The Sims speculum, used in the left lateral position, retracts one wall at a time so a cystocele, rectocele, enterocele or a vesicovaginal fistula can be seen. The Cusco bivalve and the Graves speculum both hold the anterior and posterior walls apart with their blades, hiding exactly the walls you need to assess. A proctoscope examines the anal canal, not the vagina.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "gynaecology-gynae-examination-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question:
        "Describe the steps of history taking and pelvic examination in a woman presenting to the OPD with abnormal vaginal discharge. Add a note on consent, the chaperone and documentation.",
      openingLines: [
        "The gynaecological assessment is a structured, consent-based evaluation: a focused history, general and abdominal examination, and pelvic examination by inspection, speculum and bimanual palpation.",
        "In vaginal discharge, the speculum examination separates vaginitis from cervicitis, and bedside pH, whiff and wet-mount tests make a diagnosis at the first visit.",
      ],
      answer: [
        {
          heading: "History",
          points: [
            "Particulars, LMP, discharge: colour, odour, itch, quantity, relation to cycle, partner symptoms.",
            "Menstrual (FIGO), obstetric (GPLA), contraceptive (IUCD), sexual history (5 Ps), last VIA or Pap.",
            "Associated: lower abdominal pain, fever, dyspareunia, postcoital bleeding, urinary symptoms, diabetes, antibiotics, pregnancy.",
          ],
        },
        {
          heading: "Consent, chaperone, preparation",
          points: [
            "Explain purpose and steps; verbal consent; right to stop.",
            "Offer a chaperone regardless of sex of doctor; record name.",
            "Empty bladder, privacy, cover sheet, dorsal position, good light.",
          ],
        },
        {
          heading: "General and abdominal examination",
          points: [
            "Vitals, pallor, nodes, temperature.",
            "Abdomen: tenderness, guarding, mass, inguinal nodes.",
          ],
        },
        {
          heading: "Inspection and speculum",
          points: [
            "Vulva: erythema, excoriation, ulcers, warts, Bartholin's glands.",
            "Cusco speculum: character of discharge, vaginal walls, cervix (strawberry cervix, mucopus from os, friability, growth), IUCD threads.",
            "Samples before bimanual: pH, HVS, endocervical NAAT, VIA or HPV if due.",
          ],
        },
        {
          heading: "Bedside tests",
          points: [
            "pH above 4.5, positive whiff, clue cells: BV (Amsel 3 of 4).",
            "Trichomonads on wet mount; yeast and pseudohyphae on KOH mount.",
          ],
        },
        {
          heading: "Bimanual",
          points: [
            "Cervical motion tenderness, uterine size and tenderness, adnexal tenderness or mass: PID if present.",
            "Rectovaginal if pouch of Douglas pathology suspected.",
          ],
        },
        {
          heading: "Documentation and action",
          points: [
            "Record indication, consent, chaperone, findings organ by organ, samples, advice.",
            "Treat syndromically per NACO; partner treatment; refer friable growth or severe PID.",
          ],
        },
      ],
      mustDraw: [
        "Flow chart: history, consent and chaperone, inspection, speculum with samples, bedside tests, bimanual, documentation",
        "Table of bedside tests (pH, whiff, wet mount, KOH) with findings in BV, candida and trichomonas",
      ],
      markSplit: [
        { part: "History", marks: 3 },
        { part: "Consent, chaperone, preparation", marks: 1 },
        { part: "Examination steps and findings", marks: 4 },
        { part: "Bedside tests and documentation", marks: 2 },
      ],
      keywords: [
        "speculum first",
        "chaperone",
        "consent",
        "Amsel criteria",
        "cervical motion tenderness",
        "syndromic management",
      ],
    },
    {
      id: "gynaecology-gynae-examination-t2",
      paper: "III",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the speculum examination: types of speculum, technique and findings.",
      openingLines: [
        "Speculum examination is the visual inspection of the vagina and cervix with an instrument that separates the vaginal walls, done before the bimanual examination.",
        "The Cusco bivalve speculum is self-retaining and shows the cervix; the Sims single-bladed speculum, used in left lateral, shows the vaginal walls.",
      ],
      answer: [
        {
          heading: "Types",
          points: [
            "Cusco (bivalve, self-retaining): cervix, cytology, IUCD.",
            "Sims (single-bladed, double-ended): prolapse, VVF, needs assistant.",
            "Graves: wider blades for multiparous or obese women.",
          ],
        },
        {
          heading: "Technique",
          points: [
            "Consent, chaperone, empty bladder, dorsal position, light.",
            "Warm, lubricate outer blades; insert obliquely, rotate, direct posteriorly, open, lock.",
            "Withdraw with blades partly open; inspect walls.",
          ],
        },
        {
          heading: "Findings and samples",
          points: [
            "Cervix: os shape, ectropion, polyp, growth, contact bleeding, discharge.",
            "Samples: pH, HVS, endocervical NAAT, Pap or HPV, VIA.",
          ],
        },
        {
          heading: "Precautions",
          points: [
            "In APH, a gentle speculum is allowed; the digital examination waits until praevia is excluded.",
            "No speculum in children or virgo intacta as routine.",
          ],
        },
      ],
      mustDraw: ["Labelled sketch of Cusco and Sims specula", "Cervix clock-face diagram for recording lesions"],
      markSplit: [
        { part: "Types", marks: 1 },
        { part: "Technique", marks: 2 },
        { part: "Findings, samples and precautions", marks: 2 },
      ],
      keywords: ["Cusco", "Sims", "Graves", "transformation zone", "VIA", "speculum before bimanual"],
    },
  ],
  references: [
    "Berek and Novak's Gynecology, 16th edition, 2019",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Macleod's Clinical Examination, 15th edition, 2023",
    "General Medical Council. Intimate examinations and chaperones, 2024",
    "WHO guideline for screening and treatment of cervical pre-cancer lesions for cervical cancer prevention, 2nd edition, 2021",
    "MoHFW. Guidelines and Protocols: Medico-legal care for survivors/victims of sexual violence, 2014",
    "NACO. National Technical Guidelines on Sexually Transmitted Infections and Reproductive Tract Infections, 2024",
    "International Institute for Population Sciences. National Family Health Survey (NFHS-5), 2019-21",
  ],
});

export default topics;
