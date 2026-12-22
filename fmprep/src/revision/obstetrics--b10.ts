import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-obstetric-ultrasound": {
    checked: "2026-10",
    updated: [
      "ISUOG mid-trimester scan guideline (updated) 2022: outflow tracts part of the standard cardiac screen",
      "ISUOG 11-14-week scan guideline (updated) 2023: structured early anatomy checklist with NT",
      "ISUOG FGR guideline 2020 and RCOG Green-top 31 (2024): Delphi FGR definition and risk-based growth surveillance",
      "SMFM Consult Series 57 (2021): isolated EIF and choroid plexus cyst in low-risk women are normal variants",
      "FIGO 2021: universal transvaginal cervical length screening with vaginal progesterone for a short cervix",
      "NICE NG126 (updated 2023): miscarriage criteria CRL 7 mm without heartbeat, MSD 25 mm without embryo",
    ],
    master: {
      heading: "Ultrasound in pregnancy - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Non-ionising real-time imaging for viability, dating, number, anomalies, placenta, growth, liquor; regulated by PCPNDT Act"],
        ["Burden and programme", "WHO: one scan before 24 weeks; PMSMA free scans on the 9th; NFHS-5 sex ratio at birth 929"],
        ["Safety", "ALARA; TI 0.7 or less; avoid pulsed Doppler in first trimester; TVS safe even in praevia"],
        ["First trimester", "Sac 5 weeks, yolk sac 5.5, heartbeat 6-6.5 weeks on TVS; miscarriage CRL 7 mm no FH, MSD 25 mm no embryo"],
        ["Dating", "CRL 7-13+6 weeks; redate if more than 5 days (under 9 weeks) or 7 days (9-13+6); EDD never changed later"],
        ["11-14 weeks", "NT at CRL 45-84 mm; 3.5 mm or more abnormal; combined test detects 85-90% T21; chorionicity lambda vs T"],
        ["Anomaly scan", "18-22 weeks (18-20 in India); ISUOG survey with four-chamber and outflow tracts; biometry; placenta; cervix"],
        ["Soft markers", "Isolated EIF and CPC normal if low-risk; nuchal fold 6 mm, absent nasal bone: offer cfDNA or invasive test"],
        ["Growth and liquor", "EFW Hadlock, error 10-15%; SGA under 10th centile; SDP under 2 cm oligo, 8 cm or more poly"],
        ["Doppler", "UA only in high risk; AEDF/REDF admit; MCA PI, CPR, DV; MCA PSV over 1.5 MoM fetal anaemia"],
        ["Placenta and cervix", "Low-lying under 20 mm from os, recheck 32 and 36 weeks; PAS signs over scar; cervix 25 mm or less short"],
        ["PCPNDT", "Registration, signage, Form F for every woman, records 2 years, monthly report, no sex disclosure, MBBS six-month training"],
        ["Penalties", "3 years and Rs 10,000 first; 5 years and Rs 50,000 repeat; SMC removal 5 years then permanent; woman presumed compelled"],
        ["Latest", "ISUOG 2022 and 2023, ISUOG FGR 2020, RCOG GTG 31 2024, SMFM 2021, FIGO 2021, NICE NG126 2023"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "First-trimester scan: location, viability and dating",
        steps: [
          { label: "Positive UPT with pain or bleeding, or booking scan", detail: "TVS preferred before 10 weeks" },
          { label: "Intrauterine sac seen?", tone: "decision", detail: "Look for yolk sac or embryo to confirm IUP; beware pseudo-sac" },
          { label: "No IUP, hCG above 1500-3500 IU/L or free fluid", tone: "warn", detail: "Suspect ectopic; unstable with free fluid: OT now" },
          { label: "IUP: embryo with heartbeat?", tone: "decision", detail: "CRL 7 mm or more without FH, or MSD 25 mm without embryo: miscarriage" },
          { label: "Below thresholds: repeat in 7-14 days", detail: "Do not intervene on a single uncertain scan" },
          { label: "Viable: date by CRL and assign chorionicity", tone: "good", detail: "Redate if over 5 days (under 9 weeks) or 7 days (9-13+6); book NT at 11-13+6" },
        ],
      },
      {
        kind: "ladder",
        heading: "Scan schedule through pregnancy",
        steps: [
          { label: "6-10 weeks: viability and location", detail: "If pain, bleeding or uncertain dates" },
          { label: "11+0 to 13+6 weeks: dating and NT", detail: "CRL 45-84 mm; NT 3.5 mm or more abnormal; chorionicity" },
          { label: "18-22 weeks: anomaly scan", detail: "Anatomy, biometry, placenta, liquor, cervical length 25 mm or less short" },
          { label: "32 weeks: indicated follow-up", tone: "decision", detail: "Low-lying placenta TVS, growth in high risk, SUA, UTD" },
          { label: "Third trimester growth and Doppler if high risk", tone: "warn", detail: "FGR, PIH, diabetes, twins, reduced movements; UA AEDF admit" },
          { label: "36 weeks: presentation and placental position", tone: "good", detail: "Plan ECV for breech; plan mode of birth" },
        ],
      },
      {
        kind: "compare",
        heading: "Dichorionic versus monochorionic twins on ultrasound",
        columns: ["Feature", "Dichorionic", "Monochorionic"],
        rows: [
          ["Best time", "11-14 weeks", "11-14 weeks"],
          ["Membrane junction", "Lambda (twin-peak) sign", "T-sign"],
          ["Placentas", "Two, or fused", "One shared"],
          ["Dividing membrane", "Thick, four layers", "Thin, two layers"],
          ["Scan frequency", "Every 4 weeks from 20 weeks", "Every 2 weeks from 16 weeks"],
          ["Specific risk", "Growth discordance", "TTTS, selective FGR, TAPS"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Obstetric ultrasound** confirms viability and location, dates pregnancy, counts fetuses, screens anomalies, and checks placenta, growth and liquor.",
            "**WHO 2016**: one scan before 24 weeks for every woman.",
            "**PMSMA** offers free scans on the 9th of every month in India.",
            "**Safety**: follow ALARA, keep thermal index 0.7 or less, avoid pulsed Doppler in the first trimester.",
            "Routine **third-trimester scans** in low-risk women do not improve outcome.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Early scan** at 6-10 weeks for location, viability and number.",
            "**NT scan** at 11+0 to 13+6 weeks, CRL 45-84 mm.",
            "**Anomaly scan** at 18-22 weeks, ideally 18-20 weeks in India.",
            "**Growth and Doppler scans** in the third trimester only when indicated.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Sac** at 5 weeks, yolk sac 5.5 weeks, heartbeat by 6-6.5 weeks on TVS.",
            "**Miscarriage**: CRL 7 mm or more without heartbeat, or MSD 25 mm or more without embryo.",
            "**Dating**: CRL is most accurate; redate if over 5 days before 9 weeks or over 7 days at 9-13+6 weeks.",
            "Never change an **EDD** fixed by an early scan; a small later fetus means growth restriction.",
            "**NT** 3.5 mm or more needs counselling, invasive test offer and fetal echo.",
            "**Chorionicity**: lambda sign dichorionic, T-sign monochorionic.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Anomaly survey** includes brain, face, spine, four-chamber heart, outflow tracts, stomach, kidneys, bladder, limbs and cord.",
            "**Ventriculomegaly** is an atrial width of 10 mm or more.",
            "**Isolated EIF** or choroid plexus cyst with low-risk screening is a normal variant.",
            "**Nuchal fold** 6 mm or more or absent nasal bone needs cfDNA or invasive testing.",
            "**Echogenic bowel** needs CMV, toxoplasma, cystic fibrosis testing and growth follow-up.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Low-lying placenta** under 20 mm from os: repeat TVS at 32 and 36 weeks.",
            "**Short cervix** 25 mm or less: vaginal progesterone 200 mg nightly until 36 weeks.",
            "**Oligohydramnios** by SDP under 2 cm: check membranes, growth and Doppler.",
            "**Polyhydramnios** SDP 8 cm or more: OGTT, detailed anatomy and infection screen.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**EFW** by Hadlock has 10-15% error; SGA is below the 10th centile.",
            "**UA Doppler** is useful only in high-risk pregnancy such as FGR.",
            "**AEDF or REDF** in the umbilical artery means admission to a tertiary unit.",
            "**MCA PSV** over 1.5 MoM suggests moderate to severe fetal anaemia.",
            "**Placenta accreta** signs over a scar: lacunae, lost clear zone, bladder line interruption, hypervascularity.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Monochorionic twins**: scan every 2 weeks from 16 weeks for TTTS.",
            "**Pregestational diabetes**: targeted anomaly scan with fetal echo, then growth scans every 4 weeks.",
            "**Obesity**: plan anomaly scan at 20-22 weeks; document limited views.",
            "**Late booker**: date by HC and FL with wide error; label suboptimally dated.",
            "**POCUS** answers number, heartbeat, presentation, placenta and liquor; it is still under PCPNDT.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **structural anomaly** or NT 3.5 mm or more to fetal medicine within a week.",
            "**Beyond 24 weeks**, termination for substantial anomaly needs the state Medical Board.",
            "Same-day referral for **reversed flow**, anhydramnios, vasa praevia or bleeding praevia.",
            "Record EDD and findings on the **MCP card** and RCH portal.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**PCPNDT Act**: register machine, display board, fill Form F, keep records 2 years.",
            "**Penalty**: 3 years and Rs 10,000 first offence; 5 years and Rs 50,000 repeat.",
            "**Medical Council** suspends on charges, removes 5 years on conviction, permanently on repeat.",
            "**MBBS doctors** need six-month training under the 2014 Rules to scan.",
            "**ISUOG 2022 and 2023** updated mid-trimester and 11-14 week scan standards.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and agents linked to ultrasound findings",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vaginal micronised progesterone (short cervix)", "200 mg vaginally at night", "From diagnosis (16-24 weeks) until 36 weeks", "Vaginal discharge, irritation; not effective in twins"],
            ["Low-dose aspirin (high pre-eclampsia risk on screening)", "150 mg orally at night", "From 12-16 weeks until 36 weeks", "Stop at 36 weeks; avoid in active bleeding or allergy"],
            ["Betamethasone (planned early delivery for FGR or praevia)", "12 mg IM, two doses 24 hours apart", "One course, 24-34 weeks", "Transient hyperglycaemia; fall in fetal heart rate variability"],
            ["Magnesium sulphate for neuroprotection (delivery under 32 weeks)", "4 g IV over 20-30 minutes, then 1 g/hour", "Until birth or 24 hours", "Check reflexes, respiration, urine output; antidote calcium gluconate"],
            ["Anti-D immunoglobulin (Rh-negative, procedure or bleed)", "250-300 micrograms IM", "Within 72 hours of the sensitising event", "Only if unsensitised Rh-negative; not after alloimmunisation"],
          ],
        },
        {
          heading: "Key ultrasound cut-offs",
          columns: ["Parameter", "Cut-off", "Meaning"],
          rows: [
            ["CRL without heartbeat", "7 mm or more", "Miscarriage confirmed"],
            ["MSD without embryo", "25 mm or more", "Miscarriage confirmed"],
            ["Nuchal translucency", "3.5 mm or more", "Offer invasive testing and fetal echo"],
            ["Lateral ventricle atrium", "10 mm or more", "Ventriculomegaly"],
            ["Placental edge from os", "Under 20 mm", "Low-lying placenta"],
            ["Cervical length", "25 mm or less", "Short cervix"],
            ["Single deepest pocket", "Under 2 cm or 8 cm or more", "Oligohydramnios or polyhydramnios"],
            ["MCA PSV", "Over 1.5 MoM", "Fetal anaemia"],
          ],
        },
        {
          heading: "Soft markers: what to do",
          columns: ["Marker", "Low-risk screening done", "No prior screening"],
          rows: [
            ["Isolated EIF", "Normal variant", "Offer screening"],
            ["Isolated choroid plexus cyst", "Normal variant", "Offer screening; check hands and heart"],
            ["Nuchal fold 6 mm or more", "Offer cfDNA or amniocentesis", "Offer cfDNA or amniocentesis"],
            ["Absent nasal bone", "Offer cfDNA or amniocentesis", "Offer cfDNA or amniocentesis"],
            ["Echogenic bowel", "CMV, toxo, CF tests and growth scan", "Same plus screening"],
            ["Single umbilical artery", "Detailed anatomy, growth scan", "Same plus screening"],
          ],
        },
      ],
      remember: [
        "**CRL is king** for dating; the earliest accurate scan fixes the EDD for good.",
        "**7 and 25**: CRL 7 mm no heartbeat, MSD 25 mm no embryo.",
        "**Lambda two, T one** for chorionicity.",
        "**SDP under 2, over 8** for oligo and poly.",
        "**20 mm from the os** separates low-lying placenta from normal.",
        "**UA Doppler only in high risk**.",
        "**PCPNDT 3 Rs**: Register, Record, Refuse to reveal sex.",
      ],
    },
  },
  "obstetrics-previous-caesarean": {
    checked: "2026-10",
    updated: [
      "ACOG Practice Bulletin 205 (2019): TOLAC for one or two low transverse scars; no misoprostol at term; mechanical ripening acceptable",
      "NICE NG192 Caesarean birth (2021, updated 2024): balanced counselling and support for informed choice of VBAC or repeat caesarean",
      "MFMU VBAC calculator (Grobman 2021): race and ethnicity removed from prediction",
      "RCOG Green-top 45 (2015, under revision): 72-75% success and 0.5% rupture remain the quoted figures",
      "WHO abortion care 2022 and FIGO 2023: misoprostol regimens usable for termination or IUFD with a previous scar",
      "NFHS-5 (2019-21): India caesarean rate 21.5%, 47% in private facilities",
    ],
    master: {
      heading: "Pregnancy after previous caesarean - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "TOLAC is planned labour after CS; VBAC its success; ERCS the planned repeat caesarean"],
        ["Burden", "NFHS-5 CS 21.5% (public 14%, private 47%); Robson group 5 largest contributor"],
        ["Success", "72-75% overall; 85-90% with previous vaginal birth; about 40% if all adverse factors"],
        ["Rupture risk", "0.5% after one LSCS in spontaneous labour; 2-3 fold with induction; classical 2-9%; two LSCS about 1.4%"],
        ["Contraindications", "Previous rupture, classical or T/J incision, praevia, other indication for CS; three or more CS usually ERCS"],
        ["History", "Indication, incision type from notes, complications, previous vaginal birth, inter-delivery interval"],
        ["Antenatal", "Early dating, placental site at anomaly scan, PAS screen if low anterior, decision documented by 36 weeks"],
        ["Counselling", "VBAC benefits vs rupture 0.5%; ERCS maternal death 13 vs 4 per 100,000; accreta 11-40-61% with praevia"],
        ["Place", "FRU or CEmONC with 24x7 OT, blood bank, anaesthetist, continuous CTG, neonatal resuscitation"],
        ["Intrapartum", "IV access, cross-match, continuous CTG, partograph, oxytocin only after senior review, epidural allowed"],
        ["Induction", "Sweep, Foley catheter, amniotomy, low-dose oxytocin; no misoprostol at term; PGE2 only with caution"],
        ["Rupture", "Abnormal CTG first; pain between contractions, bleeding, haematuria, loss of station, shock; category 1 CS"],
        ["ERCS", "At 39+0 weeks or later; steroids if earlier; cefazolin 2 g IV prophylaxis"],
        ["Follow-up", "Spacing 18-24 months, PPIUCD or tubectomy at CS, accurate operation note"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From booking to mode of birth after one caesarean",
        steps: [
          { label: "Booking: obtain previous operation note", detail: "Indication, incision, complications, prior vaginal birth, interval" },
          { label: "Any contraindication to TOLAC?", tone: "decision", detail: "Rupture, classical or T/J scar, praevia, other CS indication" },
          { label: "Yes: plan ERCS", tone: "warn", detail: "Classical scar 36-37 weeks; otherwise 39+0 weeks" },
          { label: "No: counsel VBAC vs ERCS", detail: "Success 72-75%, rupture 0.5%; MFMU calculator; written leaflet" },
          { label: "Anomaly scan: placenta over scar?", tone: "decision", detail: "Low anterior: specialist scan for accreta spectrum" },
          { label: "Decision documented by 36 weeks", detail: "Plan for labour before ERCS date; birth plan to FRU with 102/108" },
          { label: "TOLAC at FRU or ERCS at 39 weeks", tone: "good", detail: "Continuous CTG, cross-match, senior team informed" },
        ],
      },
      {
        kind: "ladder",
        heading: "Induction ladder with a uterine scar",
        steps: [
          { label: "Membrane sweep from 39-40 weeks", tone: "good", detail: "Safe; may avoid formal induction" },
          { label: "Foley catheter balloon for unripe cervix", detail: "30-80 mL; preferred mechanical method" },
          { label: "Amniotomy once cervix favourable", detail: "Then reassess contractions" },
          { label: "Low-dose oxytocin after senior review", tone: "decision", detail: "1-2 mU/min, increase every 30 minutes; avoid tachysystole" },
          { label: "Dinoprostone only after consultant counselling", tone: "warn", detail: "Higher rupture than mechanical methods" },
          { label: "Misoprostol at term: contraindicated", tone: "warn", detail: "High rupture rate; ERCS if induction unsuitable" },
        ],
      },
      {
        kind: "compare",
        heading: "Scar dehiscence versus uterine rupture",
        columns: ["Feature", "Dehiscence", "Rupture"],
        rows: [
          ["Layers involved", "Myometrium, serosa intact", "Full thickness including serosa"],
          ["Symptoms", "Usually silent", "Severe pain, bleeding, shock"],
          ["CTG", "Usually normal", "Prolonged deceleration or bradycardia"],
          ["Presenting part", "Station unchanged", "Loss of station, fetal parts palpable"],
          ["Diagnosis", "Found at repeat caesarean", "Clinical emergency, laparotomy"],
          ["Outcome", "Benign", "Hysterectomy, HIE, perinatal death possible"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**TOLAC** is planned labour after a previous caesarean; **VBAC** is its successful vaginal birth.",
            "**ERCS** is the planned repeat caesarean at or after 39+0 weeks.",
            "**NFHS-5**: India caesarean rate 21.5%, nearly half of private-sector births.",
            "**Success** 72-75% overall, 85-90% after a previous vaginal birth.",
            "**Rupture** about 0.5% (1 in 200) after one lower-segment scar in spontaneous labour.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Higher success**: prior vaginal birth, non-recurring indication, spontaneous labour, BMI under 30.",
            "**Lower success**: previous dystocia, induction, obesity, EFW 4 kg or more, beyond 40 weeks.",
            "**Higher rupture**: classical scar, induction, inter-delivery interval under 18 months, two or more scars.",
            "**MFMU calculator** (2021) predicts success without race or ethnicity.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Suitable**: one or two low transverse scars, singleton cephalic, no other indication.",
            "**Contraindicated**: previous rupture, classical or T/J incision, placenta praevia.",
            "**Three or more caesareans**: usually ERCS.",
            "**Not contraindications**: twins, obesity, suspected macrosomia, breech for ECV.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take the **indication**, incision type and complications from the operation note.",
            "**Skin scar** does not reveal the uterine incision type.",
            "Check **placental site** at the anomaly scan; low anterior needs accreta assessment.",
            "Confirm **presentation** and plan at 36 weeks.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Counsel** at booking and document the decision by 36 weeks.",
            "**VBAC benefits**: no surgery, quick recovery, fewer praevia and accreta later.",
            "**TOLAC risks**: rupture 0.5%, emergency caesarean 25-30%, HIE about 8 per 10,000.",
            "**ERCS risks**: maternal death 13 vs 4 per 100,000, neonatal breathing problems, rising accreta risk.",
            "**Accreta with praevia**: 11%, 40%, 61% after one, two, three previous caesareans.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Deliver at an **FRU** with 24x7 theatre, blood bank, anaesthetist and neonatal care.",
            "In labour: **IV line**, cross-match, continuous CTG, partograph, senior informed.",
            "**Oxytocin** only after senior review; epidural is allowed.",
            "**Induction**: sweep, Foley balloon, amniotomy, low-dose oxytocin; no misoprostol at term.",
            "**Rupture**: abnormal CTG first, then pain, bleeding, haematuria, loss of station, shock.",
            "Rupture needs **category 1 laparotomy**, repair or hysterectomy, and neonatal team.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**ECV** for breech is allowed after one low transverse caesarean.",
            "**Twins** with cephalic first twin can have TOLAC.",
            "**Early pregnancy**: scan to exclude caesarean scar ectopic.",
            "**Second-trimester termination** with a scar can use misoprostol regimens with care.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Women labouring with a scar at a **PHC** are referred to an FRU with a skilled attendant.",
            "**Spacing** of at least 18-24 months before the next pregnancy.",
            "Offer **PPIUCD** or tubectomy at caesarean under the family planning programme.",
            "Every discharge summary states **indication, incision and complications**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACOG PB 205 (2019)**: TOLAC for one or two low transverse scars.",
            "**NICE NG192 (updated 2024)**: support informed choice of VBAC or repeat caesarean.",
            "**MFMU calculator 2021** removed race and ethnicity.",
            "**WHO Robson** audit and Labour Care Guide help prevent the first caesarean.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around TOLAC and repeat caesarean",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxytocin", "1-2 mU/min IV, increase by 1-2 mU/min every 30 minutes", "Until 3-4 contractions in 10 minutes", "Tachysystole, rupture; senior decision with a scar"],
            ["Dinoprostone gel", "0.5 mg intracervical", "Repeat 6-hourly if needed", "Higher rupture risk; consultant counselling only"],
            ["Misoprostol", "Not used for term induction with a scar", "Second trimester only, reduced-dose regimens", "High rupture rate at term"],
            ["Cefazolin", "2 g IV (3 g if over 120 kg)", "Single dose within 60 minutes of incision", "Allergy: clindamycin plus gentamicin"],
            ["Carbetocin", "100 micrograms IV slowly", "Single dose after birth at caesarean", "Hypotension, flushing"],
            ["Tranexamic acid", "1 g IV over 10 minutes", "Within 3 hours of birth; repeat once after 30 minutes", "Avoid in active thromboembolism"],
            ["Betamethasone", "12 mg IM, two doses 24 hours apart", "If ERCS planned before 39 weeks", "Neonatal hypoglycaemia"],
          ],
        },
        {
          heading: "Planned VBAC versus planned ERCS",
          columns: ["Outcome", "Planned VBAC", "Planned ERCS"],
          rows: [
            ["Vaginal birth", "72-75%", "None"],
            ["Uterine rupture", "About 0.5%", "About 0.02%"],
            ["Maternal death", "About 4 per 100,000", "About 13 per 100,000"],
            ["Perinatal death", "About 4 per 10,000", "About 1 per 10,000"],
            ["Neonatal respiratory problems", "2-3%", "3-4%"],
            ["Future praevia and accreta", "Lower", "Rises with each caesarean"],
          ],
        },
        {
          heading: "Selection for TOLAC",
          columns: ["Group", "Examples", "Plan"],
          rows: [
            ["Favourable", "One LSCS for breech or fetal distress, prior vaginal birth", "Offer TOLAC"],
            ["Needs senior counselling", "Two LSCS, twins, induction, BMI over 30, big baby", "TOLAC or ERCS by choice"],
            ["Contraindicated", "Previous rupture, classical or T/J scar, praevia", "ERCS"],
            ["Usually ERCS", "Three or more caesareans", "ERCS unless consultant plan"],
          ],
        },
      ],
      remember: [
        "**72-75 and 1 in 200**: VBAC success and rupture risk.",
        "**CTG first**: abnormal fetal heart is the earliest rupture sign.",
        "**Skin scar lies**: always read the operation note.",
        "**No miso at term** with a scar; Foley plus oxytocin instead.",
        "**ERCS at 39+0** to cut neonatal breathing problems.",
        "**Accreta 11-40-61** with praevia after one, two, three caesareans.",
        "**Decide by 36, deliver at an FRU**.",
      ],
    },
  },
};

export default revision;
