import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "obstetrics-obstetric-ultrasound",
  title: "Ultrasound in Pregnancy for the Family Physician",
  oneLiner:
    "**Obstetric ultrasound** is the real-time, non-ionising imaging of the pregnancy used to confirm an **intrauterine, viable pregnancy**, fix **gestational age by crown-rump length (CRL) in the first trimester**, count fetuses and assign **chorionicity**, screen for **structural anomalies at 18-22 weeks**, locate the **placenta**, and assess **growth, liquor and Doppler** in the third trimester - every scan of a pregnant woman in India being governed by the **PCPNDT Act 1994** (registration, **Form F**, no disclosure of fetal sex).",
  frequency: "common",
  keywords: [
    "obstetric USG",
    "dating scan",
    "crown-rump length CRL",
    "NT scan 11-14 weeks",
    "anomaly scan TIFFA level II",
    "growth scan EFW Hadlock",
    "amniotic fluid index AFI",
    "single deepest pocket SDP",
    "umbilical artery Doppler",
    "cervical length TVS",
    "low-lying placenta",
    "chorionicity lambda sign T sign",
    "soft markers",
    "PCPNDT Act Form F",
    "sex selection",
    "ALARA thermal index",
    "POCUS obstetrics",
    "ISUOG",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Diagnostic obstetric ultrasound** uses sound waves of 2-10 MHz (transabdominal 3-5 MHz, transvaginal 5-10 MHz) to image the fetus, placenta, liquor and cervix without ionising radiation. [ISUOG 2022]",
        "WHO recommends **one ultrasound scan before 24 weeks** for every pregnant woman to estimate gestational age, detect anomalies and multiple pregnancy and improve the experience of care. [WHO ANC 2016]",
        "In India, ultrasound is offered free to pregnant women in the second and third trimester at **PMSMA clinics on the 9th of every month**, often through empanelled private radiologists, and is recorded on the **MCP card**. [MoHFW PMSMA]",
        "India's **sex ratio at birth** was **929 girls per 1000 boys** in NFHS-5 (2019-21), a figure shaped by decades of ultrasound-enabled sex selection, which is why the **PCPNDT Act** treats every obstetric scan as a regulated act. [NFHS-5 2021]",
        "**Accurate dating** by first-trimester scan reduces the rate of **induction for post-term pregnancy** and improves the timing of all later screening and interventions. [Cochrane 2015]",
        "Routine third-trimester ultrasound in **low-risk** pregnancy does not improve perinatal outcome and is not recommended; growth is screened clinically by **symphysis-fundal height**. [NICE NG201 2021]",
        "Major structural anomalies occur in about **2-3%** of births; detection on a mid-trimester scan varies widely with operator, equipment and the organ system - near-complete for **anencephaly**, much lower for many cardiac defects. [ISUOG 2022]",
      ],
    },
    {
      heading: "Indications by trimester",
      points: [
        "**First trimester (up to 13+6 weeks)**: confirm intrauterine pregnancy and viability, **date by CRL**, count fetuses and assign **chorionicity**, and evaluate bleeding or pain to exclude **ectopic or molar pregnancy** (see the Ectopic pregnancy topic). [ISUOG 2023]",
        "**11+0 to 13+6 weeks (CRL 45-84 mm)**: **nuchal translucency (NT)** with serum PAPP-A and free beta-hCG for the **combined test**, plus early anatomy (anencephaly, major abdominal wall defects, megacystis). [ISUOG 2023]",
        "**18-22 weeks**: the **mid-trimester anomaly scan** (TIFFA / level II), placental site, liquor and, where available, **transvaginal cervical length**; in India it is best done at **18-20 weeks** so that any decision under the MTP Act is not delayed. [ISUOG 2022]",
        "**Third trimester, indication-based**: suspected **FGR or macrosomia** (SFH discrepancy of more than 3 cm or a flattening curve), hypertension, diabetes, twins, reduced fetal movements, APH, low-lying placenta follow-up and **presentation** at 36 weeks. [RCOG GTG 31 2024]",
        "**Emergency indications**: vaginal bleeding, abdominal pain, trauma, absent fetal heart on Doppler, suspected **abruption** (ultrasound misses most abruptions - a normal scan does not exclude it). [RCOG GTG 63 2011]",
        "**Procedures under ultrasound guidance**: amniocentesis, CVS, ECV, cerclage planning and placental localisation before caesarean in previous-scar pregnancy. [ACOG PB 175 2016]",
      ],
    },
    {
      heading: "Physics and safety - the why behind ALARA",
      points: [
        "Ultrasound can heat tissue (**thermal index, TI**) and cause cavitation (**mechanical index, MI**); bone in the second and third trimester absorbs energy, so **TIb** is the relevant index after 10 weeks and **TIs** before. [ISUOG safety statement 2021]",
        "Use the **ALARA** principle (as low as reasonably achievable): keep **TI at or below 0.7** for routine scanning; if TI exceeds 1.0, limit exposure time. [ISUOG/WFUMB 2021]",
        "**Pulsed and colour Doppler** deliver the highest energy; avoid them in the **first trimester** unless clinically indicated, and then keep TI at or below 1.0 and the time short (for example ductus venosus or tricuspid flow in an NT scan by a trained operator). [ISUOG 2021]",
        "**B-mode and M-mode** carry negligible risk; documenting the embryonic heart rate with **M-mode rather than pulsed Doppler** is the safe default in early pregnancy. [ISUOG 2023]",
        "No harmful effect of diagnostic ultrasound on the human fetus has been shown, but **non-medical keepsake or entertainment scans** are discouraged (and in India also breach the PCPNDT Act). [ISUOG 2021]",
        "**Transvaginal scanning is safe** at any gestation, including with **placenta praevia** and ruptured membranes, and gives better resolution of the early sac, cervix and placental edge. [RCOG GTG 27a 2018]",
      ],
    },
    {
      heading: "First trimester: viability, location and dating",
      points: [
        "On TVS the **gestational sac** is seen at about **5 weeks**, the **yolk sac** at about 5.5 weeks and an **embryo with cardiac activity** by about **6-6.5 weeks**; transabdominal views lag by about a week. [Williams 26e]",
        "The **discriminatory hCG zone** for TVS is commonly taken as **1500-3500 IU/L**; an empty uterus above this level raises suspicion of **ectopic pregnancy** but is not diagnostic on its own. [ACOG PB 193 2018]",
        "**Miscarriage is diagnosed** when **CRL is 7 mm or more with no heartbeat** or the **mean sac diameter is 25 mm or more with no embryo**; below these, repeat the scan in **7-14 days** rather than act. [NICE NG126 2023]",
        "**Dating by CRL** is the most accurate method (plus or minus 5-7 days) between **7+0 and 13+6 weeks**; once CRL exceeds 84 mm, date by **head circumference**. [ACOG CO 700 2017]",
        "**Redate (replace LMP dates with ultrasound)** when the scan differs from LMP by **more than 5 days before 9+0 weeks**, **more than 7 days at 9+0 to 13+6 weeks**, more than 7 days at 14-15+6, more than 10 days at 16-21+6, more than 14 days at 22-27+6 and more than 21 days from 28 weeks. [ACOG CO 700 2017]",
        "Once set by the earliest accurate scan, the **EDD is never changed** by a later scan; a later small fetus is a **growth problem, not a dating error**. [ACOG CO 700 2017]",
        "**Chorionicity** is best assigned at **11-14 weeks**: a **lambda (twin-peak) sign** means **dichorionic**, a thin **T-sign** means **monochorionic** (see the Malpresentation and twins topic). [ISUOG twins 2016]",
      ],
    },
    {
      heading: "11-14 week scan and aneuploidy screening",
      points: [
        "**Nuchal translucency** is the subcutaneous fluid behind the fetal neck measured in a mid-sagittal view at **CRL 45-84 mm**; an NT of **3.5 mm or more** (above the 99th centile) warrants **genetic counselling, offer of invasive testing and fetal echocardiography**, whatever the combined risk. [ISUOG 2023]",
        "The **first-trimester combined test** (maternal age + NT + PAPP-A + free beta-hCG) detects about **85-90% of trisomy 21** at a 5% false-positive rate; a high-risk result (commonly **1 in 150 or higher** at term) is offered **cfDNA or invasive testing**. [FMF / NHS FASP 2023]",
        "**Absent or hypoplastic nasal bone**, **reversed a-wave in the ductus venosus** and **tricuspid regurgitation** raise the risk further when measured by an accredited operator. [ISUOG 2023]",
        "The 11-14 week scan also flags **acrania/anencephaly, exomphalos, gastroschisis, megacystis, body-stalk anomaly** and many major cardiac defects. [ISUOG 2023]",
        "**Uterine artery Doppler** at 11-14 weeks, combined with MAP and PlGF, is part of **FMF pre-eclampsia screening** to target aspirin (see the Hypertensive disorders topic). [FIGO 2019]",
        "A full account of serum screening and cfDNA belongs to the **Preconception and prenatal screening** topic; the family physician's job is to time the scan correctly and counsel on what it can and cannot detect. [ACOG PB 226 2020]",
      ],
    },
    {
      heading: "Mid-trimester anomaly scan (18-22 weeks)",
      points: [
        "The **ISUOG minimum anatomical survey** covers head (cavum septi pellucidi, lateral ventricles, cerebellum, cisterna magna), face (lips), spine, **heart (four-chamber view and both outflow tracts)**, stomach, kidneys, bladder, abdominal wall cord insertion, limbs and the umbilical cord vessels. [ISUOG 2022]",
        "**Biometry** recorded: **BPD, HC, AC and FL**; plus **placental position**, **amniotic fluid** and fetal heart rate and rhythm. [ISUOG 2022]",
        "The updated 2022 ISUOG guideline makes the **outflow tracts (and three-vessel trachea view where possible)** part of the standard cardiac screen, because the four-chamber view alone misses transposition and conotruncal defects. [ISUOG 2022]",
        "**Lateral ventricular atrial width of 10 mm or more** is **ventriculomegaly** (mild 10-12, moderate 12.1-15, severe more than 15 mm); refer for a detailed neurosonogram, infection screen and karyotype. [SMFM 2018]",
        "Detection is best for **NTDs, abdominal wall defects and major renal anomalies** and poorest for **cardiac, facial-cleft and limb** defects; counsel that a normal scan does not guarantee a normal baby. [ISUOG 2022]",
        "**Anomalies found must be referred** to a fetal medicine unit the same week; termination for a **substantial fetal abnormality beyond 24 weeks** needs the **state Medical Board** under the MTP (Amendment) Act 2021. [MTP Act 2021]",
        "Women with risk factors (pregestational diabetes, previous anomalous baby, teratogen exposure, NT 3.5 mm or more, monochorionic twins) need a **targeted scan and fetal echocardiography at 18-22 weeks**. [AIUM 2023]",
      ],
    },
    {
      heading: "Soft markers - how to counsel",
      points: [
        "**Soft markers** are normal variants that slightly change aneuploidy risk; their meaning depends on whether **aneuploidy screening was done and was low-risk**. [SMFM CS 57 2021]",
        "**Isolated echogenic intracardiac focus** and **isolated choroid plexus cyst** in a woman with low-risk screening are **normal variants** - no further testing, no follow-up scan. [SMFM CS 57 2021]",
        "**Thickened nuchal fold (6 mm or more)** and **absent or hypoplastic nasal bone** carry the highest likelihood ratios; offer **cfDNA or diagnostic testing**. [SMFM CS 57 2021]",
        "**Echogenic bowel** warrants screening for **CMV and toxoplasma**, **cystic fibrosis carrier status** where relevant, and growth follow-up because of FGR risk. [SMFM CS 57 2021]",
        "**Urinary tract dilatation** (renal pelvis APD **4 mm or more at 16-27 weeks**, 7 mm or more from 28 weeks) needs a third-trimester scan and a **postnatal renal ultrasound after 48 hours**. [UTD consensus 2014]",
        "**Single umbilical artery** in isolation warrants a check of fetal anatomy and heart and a **third-trimester growth scan**. [SMFM CS 57 2021]",
      ],
    },
    {
      heading: "Third trimester: growth, liquor and Doppler",
      points: [
        "**Estimated fetal weight (EFW)** by the **Hadlock formula** (HC, AC, FL) has an error of about **10-15%**; the **abdominal circumference** is the single most sensitive measure of growth restriction. [ISUOG 2019]",
        "**SGA** is EFW or AC **below the 10th centile**; **FGR** is defined by the **Delphi consensus** (AC/EFW below the 3rd centile, or below the 10th with abnormal Doppler, or crossing centiles) - see the High-risk pregnancy and FGR topic. [ISUOG FGR 2020]",
        "Plot serial measurements on one **standard chart** (WHO fetal growth 2017, INTERGROWTH-21st or Hadlock) at intervals of **at least 2 weeks**, since shorter intervals exaggerate measurement error. [ISUOG 2019]",
        "**Liquor**: the **single deepest pocket (SDP) under 2 cm** defines **oligohydramnios** and SDP **8 cm or more** (or AFI 24-25 cm or more) defines **polyhydramnios**; normal AFI is about **5-24 cm**. [ACOG CO 828 2021]",
        "Use **SDP rather than AFI** to diagnose oligohydramnios - AFI labels more women abnormal and leads to more induction and caesarean without better outcomes. [Cochrane 2008; SMFM 2018]",
        "**Umbilical artery (UA) Doppler** is the only Doppler shown to cut perinatal death - and only in **high-risk pregnancies such as FGR**; it has **no role as a screening test in low-risk women**. [Cochrane 2017]",
        "UA progression from raised PI to **absent then reversed end-diastolic flow**, a low **MCA PI** with **CPR under the 5th centile**, and an abnormal **ductus venosus a-wave** mark worsening hypoxia and guide timing of delivery. [ISUOG Doppler 2021]",
        "**MCA peak systolic velocity above 1.5 MoM** indicates **moderate-to-severe fetal anaemia** in red-cell alloimmunisation (see the Rh-negative pregnancy topic). [SMFM 2015]",
      ],
    },
    {
      heading: "Placenta and cervix",
      points: [
        "At the anomaly scan, a placental edge **less than 20 mm from the internal os** is called **low-lying**; covering the os is **placenta praevia**; repeat by **TVS at 32 weeks** and, if still low, at 36 weeks to plan delivery. [RCOG GTG 27a 2018]",
        "Most low-lying placentas 'migrate' as the lower segment forms; an edge **20 mm or more from the os in the third trimester** allows a **trial of vaginal birth**. [RCOG GTG 27a 2018]",
        "A **low anterior placenta over a previous caesarean scar** must be assessed for **placenta accreta spectrum**: loss of the clear zone, **placental lacunae**, bladder-wall interruption, myometrial thinning under 1 mm and **uterovesical hypervascularity** on colour Doppler. [FIGO PAS 2019]",
        "**Vasa praevia** (fetal vessels over the os) is suspected with a **velamentous cord, succenturiate lobe or low placenta** and confirmed by TVS colour Doppler; plan caesarean at 34-36 weeks. [RCOG GTG 27b 2018]",
        "**Transvaginal cervical length 25 mm or less at 16-24 weeks** defines a **short cervix**; in a singleton without prior preterm birth, give **vaginal progesterone 200 mg nightly until 36 weeks** (see the Preterm labour topic). [FIGO 2021]",
        "Women with a **previous spontaneous preterm birth or mid-trimester loss** have **serial TVS cervical length from 16 to 24 weeks**; cerclage is offered if it shortens to under 25 mm before 24 weeks. [NICE NG25 2022]",
      ],
    },
    {
      heading: "PCPNDT Act - what every scanning doctor must do",
      points: [
        "The **Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994**, amended in **2003**, bans **sex determination and sex selection** before or after conception and regulates every ultrasound of a pregnant woman. [PCPNDT Act 2003]",
        "Every clinic, hospital, mobile unit or practitioner owning an ultrasound machine must be **registered with the Appropriate Authority** (Section 18); the certificate is displayed and renewed every **5 years**. [PCPNDT Rules 1996]",
        "A **board in English and the local language** stating **\"Disclosure of the sex of the fetus is prohibited under law\"** must be displayed prominently at the reception and in the scan room. [PCPNDT Rules 1996]",
        "**Form F** is completed for **every pregnant woman scanned**, with the indication, signed by the doctor and the woman's declaration that she does not want to know the sex; monthly reports go to the Appropriate Authority by the **5th of each month**. [PCPNDT Rules 1996]",
        "All records, images and forms are **preserved for 2 years** (or till the case is disposed if a complaint is pending); an incomplete Form F is itself treated as an offence (Section 4(3) proviso). [PCPNDT Act 2003]",
        "**Penalty for the doctor**: imprisonment up to **3 years and fine up to Rs 10,000** for a first offence, up to **5 years and Rs 50,000** for a repeat; registration **suspended by the State Medical Council** on framing of charges and **removed for 5 years** on first conviction and **permanently** on a repeat (Section 23). [PCPNDT Act 2003]",
        "The **pregnant woman is presumed to have been compelled** by her husband or relatives unless proved otherwise (Section 24); the person who seeks sex selection faces up to **3 years and Rs 50,000** for a first offence. [PCPNDT Act 2003]",
        "An **MBBS doctor** may perform obstetric ultrasound only after the prescribed **six-month training** (or the competency-based examination) under the **PNDT (Six Months Training) Rules, 2014**, and machines may be sold only to registered bodies. [PNDT Rules 2014]",
      ],
    },
    {
      heading: "Point-of-care ultrasound (POCUS) for the family physician",
      points: [
        "A **focused obstetric POCUS** answers five bedside questions: **number of fetuses, fetal heart activity, presentation, placental site and liquor (SDP)**, plus approximate gestation from **BPD/FL**. [AIUM 2023]",
        "POCUS in labour wards and rural FRUs quickly identifies **breech, transverse lie, twins, IUFD and praevia** before referral or augmentation; it does not replace a formal anomaly or growth scan. [WHO 2016]",
        "Even a limited scan of a pregnant woman is covered by the PCPNDT Act - the machine must be **registered** and **Form F filled**, including in casualty and labour room. [PCPNDT Rules 1996]",
        "In a **haemodynamically unstable early pregnancy**, free fluid in **Morison's pouch** on a FAST view with an empty uterus means **ruptured ectopic - shift to OT**, do not wait for formal imaging. [RCOG GTG 21 2016]",
        "Document every limited scan with images and state clearly what was **not** examined, so that the woman is not falsely reassured about anatomy or growth. [ACOG PB 175 2016]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Obesity (BMI 35 or more)**: image quality falls; plan the anomaly scan at **20-22 weeks**, use TVS for early dating and the cervix, and document limited views with a repeat scan. [ACOG PB 175 2016]",
        "**Pregestational diabetes**: early dating, **targeted anomaly scan with fetal echo** (cardiac and NTD risk), then growth and liquor scans every **4 weeks from 28 weeks** (see the GDM topic). [NICE NG3 2020]",
        "**Monochorionic twins**: scan **every 2 weeks from 16 weeks** for **TTTS** (SDP 2 cm or less in one sac and 8 cm or more in the other) and selective FGR; dichorionic twins every 4 weeks from 20 weeks. [ISUOG twins 2016]",
        "**Previous caesarean**: record placental site at 20 weeks and, if low anterior, look for **accreta spectrum** at a tertiary centre (see the Previous caesarean topic). [FIGO PAS 2019]",
        "**Reduced fetal movements after 28 weeks**: a scan for growth, liquor and UA Doppler within 24 hours if risk factors or SFH lag (see the Fetal well-being topic). [RCOG GTG 57 2011]",
        "**Resource-limited setting**: a single scan at **18-22 weeks** still gives dating, number, placental site and major anomalies; a late booker scanned only after 24 weeks should be dated by **HC/FL with wide error (plus or minus 2-3 weeks)**. [WHO ANC 2016]",
      ],
    },
    {
      heading: "Pitfalls and complications of scanning",
      points: [
        "**Pseudo-sac** of ectopic pregnancy lies centrally in the cavity without a **double decidual sign** and without a yolk sac - do not call it an intrauterine pregnancy. [RCOG GTG 21 2016]",
        "**Redating late in pregnancy** from a small scan conceals **FGR**; never change an EDD set by an early scan. [ACOG CO 700 2017]",
        "**False reassurance**: a normal scan does not exclude **abruption, cardiac defects or later-onset FGR**, and the woman must be told so. [ISUOG 2022]",
        "**Over-diagnosis**: soft-marker reporting in low-risk women causes anxiety, unnecessary invasive tests and procedure-related loss. [SMFM CS 57 2021]",
        "**Legal risk**: missing paperwork (Form F, registration, signage) can lead to **sealing of the machine** and prosecution even when no sex was disclosed. [PCPNDT Act 2003]",
        "**EFW error** of 10-15% means a suspected macrosomic fetus may well weigh under 4 kg; induction or caesarean for suspected macrosomia alone is not justified. [ACOG PB 216 2020]",
      ],
    },
    {
      heading: "Referral, follow-up and counselling",
      points: [
        "**Refer to fetal medicine within a week** for any structural anomaly, NT 3.5 mm or more, high-risk screening, ventriculomegaly, hydrops or monochorionic twin complication. [ISUOG 2022]",
        "**Same-day referral** for absent fetal heart in a viable pregnancy, UA **absent or reversed end-diastolic flow**, anhydramnios, suspected accreta with bleeding, or vasa praevia. [ISUOG FGR 2020]",
        "Before the scan, **counsel** what it can show (dating, number, anomalies, placenta) and its limits, and that **fetal sex will not be disclosed** by law. [PCPNDT Act 2003]",
        "Give a **written report** with gestational age, EDD, biometry centiles, liquor, placenta, anatomy seen and any recommended follow-up date. [ISUOG 2022]",
        "Link every finding to the **MCP card and RCH portal** so that PMSMA and higher-level clinics see the same EDD and risk status. [MoHFW PMSMA]",
      ],
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**ISUOG Practice Guidelines (updated): performance of the routine mid-trimester scan, 2022** - outflow tracts made standard, emphasis on transvaginal cervical length where resources allow. [ISUOG 2022]",
        "**ISUOG Practice Guidelines (updated): performance of the 11-14-week ultrasound scan, 2023** - a structured early anatomy checklist added to NT measurement. [ISUOG 2023]",
        "**ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction, 2020** - Delphi definition of FGR and Doppler-based timing. [ISUOG FGR 2020]",
        "**SMFM Consult Series 57 (2021)** - isolated EIF and choroid plexus cyst in low-risk women are normal variants requiring no action. [SMFM 2021]",
        "**ACOG Committee Opinion 700 (2017, reaffirmed)** remains the dating standard: first-trimester CRL fixes the EDD, and a pregnancy without a scan before 22 weeks is labelled **suboptimally dated**. [ACOG CO 700 2017]",
        "**RCOG Green-top Guideline 31 (2024), SGA and growth-restricted fetus** - updated risk-based pathway with uterine artery Doppler in high-risk women and serial ultrasound growth surveillance when SFH cannot be relied on. [RCOG GTG 31 2024]",
        "**FIGO 2021 good practice recommendation** - universal transvaginal cervical length screening at 19-23+6 weeks with vaginal progesterone for a short cervix. [FIGO 2021]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic viva**: 'Best parameter for dating?' - **CRL in the first trimester**; after 14 weeks HC/BPD; after 20 weeks every parameter has wider error. [ACOG CO 700 2017]",
        "**Classic viva**: 'Earliest USG sign of pregnancy?' - **gestational sac at about 5 weeks on TVS** (double decidual sac sign). [Williams 26e]",
        "**Classic viva**: 'Form F?' - mandatory record for every scan of a pregnant woman under PCPNDT, kept 2 years. [PCPNDT Rules 1996]",
        "**Common mistake**: using UA Doppler or routine third-trimester scans in **low-risk** women. [Cochrane 2017]",
        "**Common mistake**: confusing **lambda sign (dichorionic)** with **T-sign (monochorionic)**. [ISUOG twins 2016]",
        "Write the **scan schedule as a table** (11-14, 18-22, 28-32/36 weeks with purpose) in any long answer - it earns the structure marks. [Exam technique]",
      ],
    },
  ],
  tables: [
    {
      heading: "The scans of pregnancy and what each answers",
      columns: ["Scan and timing", "Purpose", "Key measurements", "Action thresholds"],
      rows: [
        ["Early / viability (6-10 weeks, TVS)", "Location, viability, number, dating", "MSD, CRL, cardiac activity", "CRL 7 mm or more with no heartbeat, or MSD 25 mm or more with no embryo, is miscarriage"],
        ["NT / dating (11+0 to 13+6 weeks)", "Dating, chorionicity, aneuploidy and early anatomy", "CRL 45-84 mm, NT, nasal bone", "NT 3.5 mm or more: counsel, offer invasive test and fetal echo"],
        ["Anomaly / TIFFA (18-22 weeks)", "Structural survey, placenta, liquor, cervix", "BPD, HC, AC, FL; atrial width; cervical length", "Atrium 10 mm or more; placenta under 20 mm from os; cervix 25 mm or less"],
        ["Growth (28-36 weeks, indicated)", "FGR, macrosomia, liquor", "EFW, AC centile, SDP/AFI", "AC/EFW under 10th centile; SDP under 2 cm or 8 cm or more"],
        ["Doppler (indicated, FGR or high risk)", "Placental function and fetal adaptation", "UA PI, MCA PI, CPR, DV", "AEDF or REDF: admit; DV a-wave reversed: deliver"],
        ["Placental follow-up (32 and 36 weeks, TVS)", "Resolution of low-lying placenta, PAS", "Distance of edge from os", "20 mm or more: trial of labour possible; under 20 mm: plan CS"],
      ],
    },
    {
      heading: "Redating rules: when ultrasound overrides LMP",
      columns: ["Gestation at scan", "Method", "Redate if difference exceeds", "Accuracy of scan"],
      rows: [
        ["Up to 8+6 weeks", "CRL", "More than 5 days", "Plus or minus 5 days"],
        ["9+0 to 13+6 weeks", "CRL", "More than 7 days", "Plus or minus 7 days"],
        ["14+0 to 15+6 weeks", "BPD, HC, AC, FL", "More than 7 days", "Plus or minus 7 days"],
        ["16+0 to 21+6 weeks", "BPD, HC, AC, FL", "More than 10 days", "Plus or minus 7-10 days"],
        ["22+0 to 27+6 weeks", "BPD, HC, AC, FL", "More than 14 days", "Plus or minus 10-14 days"],
        ["28+0 weeks onwards", "BPD, HC, AC, FL", "More than 21 days", "Plus or minus 21-30 days; treat as suboptimally dated"],
      ],
    },
    {
      heading: "Liquor, placenta and cervix cut-offs",
      columns: ["Parameter", "Normal", "Abnormal", "Meaning and action"],
      rows: [
        ["Single deepest pocket (SDP)", "2-8 cm", "Under 2 cm oligohydramnios; 8 cm or more polyhydramnios", "Oligo: check membranes, growth, Doppler; poly: OGTT, anatomy, infection screen"],
        ["Amniotic fluid index (AFI)", "5-24 cm", "5 cm or less; 24-25 cm or more", "Prefer SDP for oligohydramnios to avoid needless intervention"],
        ["Placental edge to internal os (TVS)", "20 mm or more", "Under 20 mm low-lying; covering os praevia", "Repeat at 32 and 36 weeks; no digital vaginal examination"],
        ["Cervical length (TVS, 16-24 weeks)", "Over 25 mm", "25 mm or less", "Vaginal progesterone 200 mg nightly; cerclage if prior preterm birth"],
        ["Lateral ventricle atrium", "Under 10 mm", "10-15 mm mild-moderate; over 15 mm severe", "Neurosonogram, karyotype, TORCH; fetal medicine referral"],
        ["Renal pelvis APD", "Under 4 mm (16-27 weeks)", "4 mm or more; 7 mm or more from 28 weeks", "Third-trimester scan and postnatal renal USG"],
      ],
    },
    {
      heading: "Soft markers in the mid-trimester scan",
      columns: ["Marker", "Association", "Action if screening low-risk", "Action if no prior screening"],
      rows: [
        ["Echogenic intracardiac focus (isolated)", "Minimal T21 association", "Normal variant; no follow-up", "Offer aneuploidy screening (cfDNA or quad)"],
        ["Choroid plexus cyst (isolated)", "Trisomy 18 if other anomalies", "Normal variant; no follow-up", "Offer screening; check hands and heart carefully"],
        ["Nuchal fold 6 mm or more", "Trisomy 21 (high likelihood ratio)", "Counsel; offer cfDNA or amniocentesis", "Offer cfDNA or amniocentesis"],
        ["Absent or hypoplastic nasal bone", "Trisomy 21", "Counsel; offer cfDNA or amniocentesis", "Offer cfDNA or amniocentesis"],
        ["Echogenic bowel", "CF, CMV, T21, FGR, bleeding", "CMV/toxo serology, CF testing, growth scan", "Same plus aneuploidy screening"],
        ["Single umbilical artery", "Renal and cardiac anomalies, FGR", "Detailed anatomy, growth scan at 32 weeks", "Same plus aneuploidy screening"],
      ],
    },
    {
      heading: "PCPNDT compliance checklist for a scanning clinic",
      columns: ["Requirement", "Provision", "What it means in practice", "Consequence of breach"],
      rows: [
        ["Registration", "Section 18; Rules 3-8", "Register each machine and site; renew every 5 years; display certificate", "Sealing and seizure of machine; prosecution"],
        ["Signage", "Rule 17", "Board on non-disclosure of fetal sex in English and local language", "Offence under the Act"],
        ["Form F", "Section 4(3); Rule 9", "Filled and signed for every pregnant woman scanned, with indication and declaration", "Incomplete form deemed contravention"],
        ["Records", "Section 29; Rule 9", "Keep forms, images, registers for 2 years; monthly report by 5th", "Seizure of records; prosecution"],
        ["No sex disclosure", "Sections 5 and 6", "No words, signs, colours or gestures that reveal sex", "3 years and Rs 10,000; 5 years and Rs 50,000; SMC deregistration"],
        ["Qualified operator", "Rule 3; PNDT Training Rules 2014", "Radiologist, sonologist, or MBBS with six-month training", "Unqualified operation is an offence"],
      ],
    },
  ],
  redFlags: [
    "Empty uterus with free fluid in Morison's pouch or pouch of Douglas in a woman with a positive pregnancy test and hypotension: ruptured ectopic, shift to OT.",
    "Umbilical artery absent or reversed end-diastolic flow, or reversed ductus venosus a-wave: admit to a tertiary unit the same day.",
    "Anhydramnios or SDP under 2 cm with growth restriction or reduced fetal movements: admit for fetal assessment.",
    "Low anterior placenta over a previous caesarean scar with lacunae or loss of the clear zone: suspected placenta accreta spectrum, refer to a tertiary centre with blood bank and surgical team.",
    "Vasa praevia or placenta praevia with any bleeding: admit; no digital vaginal examination.",
    "Major structural anomaly, NT 3.5 mm or more, or hydrops: fetal medicine referral within a week, earlier near the 24-week MTP limit.",
    "Monochorionic twins with SDP 2 cm or less in one sac and 8 cm or more in the other: suspected TTTS, same-week fetal medicine referral.",
  ],
  pearls: [
    "**CRL is king** for dating - and the EDD set by the earliest accurate scan is never changed later.",
    "**Lambda = two chorions; T = one chorion** - assign chorionicity at 11-14 weeks.",
    "**7 and 25**: CRL 7 mm with no heartbeat or MSD 25 mm with no embryo confirms miscarriage.",
    "**SDP under 2, over 8** - oligohydramnios and polyhydramnios; prefer SDP to AFI.",
    "**20 mm from the os** separates low-lying from normal; recheck at 32 weeks by TVS.",
    "**UA Doppler only in high risk** - it saves babies in FGR and does nothing in low-risk women.",
    "**Isolated EIF and CPC** with low-risk screening are normal variants - do not order more tests.",
    "**PCPNDT 3 Rs**: Register, Record (Form F, 2 years), Refuse to reveal sex.",
    "**ALARA**: TI at or below 0.7; avoid pulsed Doppler in the first trimester unless indicated.",
  ],
  theory: [
    {
      id: "obstetrics-obstetric-ultrasound-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Describe the role of ultrasound in each trimester of pregnancy. Add a note on the legal obligations of a doctor performing obstetric ultrasound in India.",
      openingLines: [
        "Obstetric ultrasound is the non-ionising, real-time imaging of the pregnancy used to confirm viability and location, date the pregnancy, detect anomalies and monitor growth, placenta and liquor.",
        "In India every scan of a pregnant woman is regulated by the PCPNDT Act 1994 (amended 2003), which mandates registration, Form F and non-disclosure of fetal sex.",
      ],
      answer: [
        {
          heading: "First trimester",
          points: [
            "Intrauterine location and viability: sac at 5 weeks, yolk sac 5.5, heartbeat 6-6.5 weeks on TVS; exclude ectopic and mole.",
            "Dating by CRL (plus or minus 5-7 days); redate if more than 5 days (under 9 weeks) or more than 7 days (9-13+6) from LMP.",
            "Number and chorionicity (lambda vs T sign); miscarriage criteria CRL 7 mm no FH, MSD 25 mm no embryo.",
            "11-14 week scan: NT (3.5 mm or more abnormal), nasal bone, combined test, early anatomy, uterine artery Doppler for pre-eclampsia screening.",
          ],
        },
        {
          heading: "Second trimester",
          points: [
            "Anomaly scan at 18-22 weeks (preferably 18-20 in India): ISUOG survey of head, face, spine, heart with outflow tracts, abdomen, kidneys, limbs, cord.",
            "Biometry BPD, HC, AC, FL; placental site (low-lying if under 20 mm from os); liquor; cervical length 25 mm or less short.",
            "Soft markers interpreted against prior screening; anomalies referred to fetal medicine before the MTP 24-week limit.",
          ],
        },
        {
          heading: "Third trimester (indicated, not routine)",
          points: [
            "Growth: EFW by Hadlock, AC centile; SGA under 10th centile; FGR by Delphi criteria; macrosomia.",
            "Liquor by SDP (under 2 cm oligo, 8 cm or more poly); Doppler UA, MCA, CPR, DV in FGR; MCA PSV in alloimmunisation.",
            "Placental follow-up at 32 and 36 weeks; presentation; PAS assessment in previous scar.",
          ],
        },
        {
          heading: "Safety",
          points: [
            "ALARA; TI at or below 0.7; limit pulsed Doppler in the first trimester; no keepsake scans.",
          ],
        },
        {
          heading: "Legal obligations under PCPNDT",
          points: [
            "Registration of machine and site (Section 18), renewed every 5 years; signage on non-disclosure in English and local language.",
            "Form F for every pregnant woman; records 2 years; monthly report by the 5th; MBBS operators need six-month training (2014 Rules).",
            "Penalties: 3 years and Rs 10,000 (first), 5 years and Rs 50,000 (repeat); suspension and removal from the medical register; woman presumed compelled.",
          ],
        },
      ],
      mustDraw: [
        "Table of scans by trimester with timing, purpose and cut-offs",
        "Diagram of lambda versus T sign for chorionicity",
      ],
      markSplit: [
        { part: "First trimester", marks: 3 },
        { part: "Second trimester", marks: 2 },
        { part: "Third trimester and safety", marks: 2 },
        { part: "PCPNDT obligations", marks: 3 },
      ],
      keywords: ["CRL", "NT", "anomaly scan", "Form F", "PCPNDT", "Doppler", "SDP", "ALARA"],
    },
    {
      id: "obstetrics-obstetric-ultrasound-t2",
      paper: "III",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the PCPNDT Act and its implications for a family physician using ultrasound.",
      openingLines: [
        "The Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act 1994, amended in 2003, prohibits sex selection and regulates all prenatal diagnostic techniques including ultrasound.",
        "It was enacted to arrest the falling child sex ratio; NFHS-5 recorded a sex ratio at birth of 929.",
      ],
      answer: [
        {
          heading: "Key provisions",
          points: [
            "Prohibits sex determination and selection before or after conception; prohibits advertisement of sex selection.",
            "Invasive prenatal diagnosis only for listed indications (age over 35, two or more abortions, teratogen exposure, family history of genetic disease) with written consent (Form G).",
            "Central and State Supervisory Boards; Appropriate Authorities at state and district level enforce the Act.",
          ],
        },
        {
          heading: "Duties of the scanning doctor",
          points: [
            "Register every machine and site; display the certificate and the non-disclosure board.",
            "Fill Form F for every pregnant woman with indication and signatures; keep records 2 years; send monthly report.",
            "Never communicate fetal sex by word, sign or gesture; MBBS doctors need six-month training under the 2014 Rules.",
          ],
        },
        {
          heading: "Penalties",
          points: [
            "Doctor: 3 years and Rs 10,000 first offence; 5 years and Rs 50,000 subsequent; SMC suspension, removal for 5 years, then permanent.",
            "Seeker of sex selection penalised; the pregnant woman is presumed compelled unless proved otherwise.",
          ],
        },
      ],
      mustDraw: ["Compliance checklist table: registration, signage, Form F, records, non-disclosure"],
      markSplit: [
        { part: "Background and aims", marks: 1 },
        { part: "Provisions", marks: 1.5 },
        { part: "Doctor's duties", marks: 1.5 },
        { part: "Penalties", marks: 1 },
      ],
      keywords: ["PCPNDT", "Form F", "Appropriate Authority", "sex ratio at birth", "Section 23"],
    },
  ],
  mcqs: [
    {
      id: "obstetrics-obstetric-ultrasound-q1",
      stem: "A woman with regular cycles has a scan at 12 weeks by LMP. The CRL corresponds to 10 weeks 5 days. What should be done with her estimated date of delivery?",
      options: [
        "Keep the LMP-based EDD because the difference is under 14 days",
        "Redate the pregnancy using the CRL because the difference exceeds 7 days",
        "Repeat the scan at 20 weeks and redate then",
        "Average the LMP and CRL dates",
      ],
      answer: 1,
      explanation:
        "Between 9+0 and 13+6 weeks the pregnancy is redated by CRL when it differs from LMP by more than 7 days; here the gap is 9 days, so the CRL date replaces LMP. The 14-day threshold applies only at 22-27+6 weeks, averaging is not recommended, and a later scan is less accurate than the first-trimester CRL.",
      difficulty: "moderate",
    },
    {
      id: "obstetrics-obstetric-ultrasound-q2",
      stem: "At the 18-20 week anomaly scan of a low-risk woman whose first-trimester combined screening was low-risk, an isolated echogenic intracardiac focus is seen. The best next step is:",
      options: [
        "Amniocentesis for karyotype",
        "Fetal echocardiography at 24 weeks",
        "Reassure; treat as a normal variant with no further testing",
        "Cell-free DNA testing",
      ],
      answer: 2,
      explanation:
        "SMFM (2021) classes an isolated echogenic intracardiac focus in a woman with low-risk aneuploidy screening as a normal variant needing no further testing or follow-up. Amniocentesis carries procedure risk without benefit, cfDNA is reserved for those without prior screening or with high-yield markers, and the focus is not a structural cardiac defect needing echo.",
      difficulty: "moderate",
    },
    {
      id: "obstetrics-obstetric-ultrasound-q3",
      stem: "Under the PCPNDT Act, for how long must Form F and images of an obstetric ultrasound be preserved when no complaint is pending?",
      options: ["6 months", "1 year", "5 years", "2 years"],
      answer: 3,
      explanation:
        "The Act and Rules require all records including Form F, images and registers to be preserved for 2 years, or until disposal of any proceedings. Five years is the validity period of the registration certificate, not record retention, and six months or one year fall short of the legal requirement.",
      difficulty: "easy",
    },
    {
      id: "obstetrics-obstetric-ultrasound-q4",
      stem: "A transvaginal scan at 20 weeks shows the placental edge 12 mm from the internal os. What is the recommended plan?",
      options: [
        "Repeat transvaginal scan at 32 weeks",
        "Elective caesarean at 37 weeks",
        "No follow-up is needed as the placenta will migrate",
        "MRI at 24 weeks to exclude accreta",
      ],
      answer: 0,
      explanation:
        "An edge under 20 mm from the os at the anomaly scan is a low-lying placenta; RCOG advises a repeat transvaginal scan at 32 weeks (and at 36 weeks if still low) because most resolve as the lower segment forms. Planning a caesarean now is premature, ignoring it risks missing a persistent praevia, and MRI is only for suspected accreta after ultrasound, typically with a previous scar.",
      difficulty: "moderate",
    },
    {
      id: "obstetrics-obstetric-ultrasound-q5",
      stem: "Which ultrasound finding is used as the diagnostic criterion for oligohydramnios in current practice because it avoids needless intervention?",
      options: [
        "Amniotic fluid index under 8 cm",
        "Single deepest pocket under 2 cm",
        "Subjective reduction in liquor",
        "Amniotic fluid index under 10 cm",
      ],
      answer: 1,
      explanation:
        "A single deepest pocket under 2 cm defines oligohydramnios; trials show AFI-based diagnosis labels more women abnormal and increases induction and caesarean without better neonatal outcomes. AFI cut-offs of 8 or 10 cm are not diagnostic thresholds (AFI 5 cm or less is the conventional AFI limit), and subjective assessment is not reproducible.",
      difficulty: "easy",
    },
  ],
  references: [
    "ISUOG Practice Guidelines (updated): performance of the routine mid-trimester fetal ultrasound scan. Ultrasound Obstet Gynecol, 2022",
    "ISUOG Practice Guidelines (updated): performance of 11-14-week ultrasound scan. Ultrasound Obstet Gynecol, 2023",
    "ISUOG Practice Guidelines: diagnosis and management of small-for-gestational-age fetus and fetal growth restriction, 2020",
    "ACOG Committee Opinion No. 700: Methods for Estimating the Due Date, 2017 (reaffirmed); ACOG Practice Bulletin No. 175: Ultrasound in Pregnancy, 2016",
    "SMFM Consult Series No. 57: Evaluation and management of isolated soft ultrasound markers for aneuploidy in the second trimester, 2021",
    "The Pre-Conception and Pre-Natal Diagnostic Techniques (Prohibition of Sex Selection) Act, 1994 (amended 2003), PCPNDT Rules 1996 and PNDT (Six Months Training) Rules 2014, MoHFW, Government of India",
    "WHO recommendations on antenatal care for a positive pregnancy experience, 2016; NICE NG201 Antenatal care, 2021",
    "Williams Obstetrics, 26th edition, 2022",
  ],
});

export default topics;
