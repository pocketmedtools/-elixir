import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-obstetric-emergencies-referral": {
    checked: "2026-10",
    updated: [
      "WHO/FIGO/ICM consolidated PPH guideline 2025: 300 mL with abnormal vitals or 500 mL, E-MOTIVE bundle, shock index",
      "E-MOTIVE trial 2023: calibrated drape plus bundle cut severe PPH outcomes by about 60%",
      "AHA CPR and ECC Guidelines 2025: manual left uterine displacement and resuscitative hysterotomy by 5 minutes",
      "SMFM Consult Series #67 (2023): maternal sepsis - antibiotics within 1 hour, norepinephrine first-line",
      "WHO Trends in Maternal Mortality 2025: about 260,000 maternal deaths in 2023",
      "RCOG GTG 42 (2012), GTG 50 (2014) and ACOG PB 178 (2017, reaffirmed) remain current for shoulder dystocia and cord prolapse",
    ],
    master: {
      heading: "Obstetric emergencies at primary level - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Sudden life-threatening events in pregnancy, labour or puerperium needing action within minutes; recognise, first response, stabilise, refer"],
        ["Burden", "India MMR 97 (SRS 2018-20), 93 (2019-21); haemorrhage about 38% of deaths; three delays model"],
        ["Shock - why late", "Hypervolaemia hides 1-1.5 L; use shock index (0.9 / 1.4 / 1.7) and Rule of 30"],
        ["Shock - causes", "Haemorrhagic (commonest), septic, neurogenic (inversion), cardiogenic, obstructive (PE, AFE), anaphylactic"],
        ["Shock - first response", "Help, ABC, O2, left uterine displacement, two 16-18G lines, 1 L crystalloid in 15-20 min, oxytocin, TXA 1 g, antibiotics in 1 h"],
        ["Cord prolapse", "0.1-0.6%; overt, presentation, occult; after ROM with bradycardia; half follow intervention"],
        ["Cord prolapse - action", "Elevate presenting part, knee-chest or exaggerated Sims, bladder 500-750 mL, terbutaline 0.25 mg SC, category 1 CS within 30 min"],
        ["Shoulder dystocia", "0.58-0.70%; turtle sign; macrosomia, diabetes, obesity, previous dystocia; half under 4 kg"],
        ["Shoulder dystocia - action", "HELPERR: McRoberts, suprapubic pressure, Rubin II/Woods, posterior arm, all-fours; no fundal pressure"],
        ["Uterine inversion", "Shock out of proportion, absent fundus, vaginal mass; replace immediately with placenta on; tocolysis, O'Sullivan"],
        ["Maternal arrest", "CPR 30:2 with manual LUD; hysterotomy started at 4 min, baby out by 5 min if over 20 weeks"],
        ["Referral", "Pre-referral drugs, call ahead (SBAR), referral slip, partograph, escort, 102/108 free under JSSK"],
        ["Levels", "BEmONC 7 signal functions; CEmONC adds caesarean and blood transfusion"],
        ["Programmes", "JSSK 2011, LaQshya 2017, MDSR 2017, SUMAN 2019, Dakshata, EmOC and LSAS, midwifery units"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Cord prolapse: recognition to delivery",
        steps: [
          { label: "Bradycardia or variable decelerations after ROM", detail: "Do a vaginal examination at once" },
          { label: "Cord felt or seen below presenting part", tone: "warn", detail: "Call for help, stop oxytocin, note the time" },
          { label: "Relieve compression", detail: "Fingers push presenting part up; knee-chest or exaggerated Sims" },
          { label: "Fill bladder and consider tocolysis", detail: "500-750 mL saline via Foley; terbutaline 0.25 mg SC" },
          { label: "Fully dilated with head low?", tone: "decision", detail: "Yes: vacuum or forceps by an experienced attendant" },
          { label: "Not fully dilated: category 1 caesarean", tone: "warn", detail: "Within 30 min; transfer in exaggerated Sims if no theatre" },
          { label: "Empty bladder, deliver, resuscitate baby", tone: "good", detail: "Paediatrician present; cord gases" },
        ],
      },
      {
        kind: "ladder",
        heading: "Shoulder dystocia: HELPERR escalation",
        caption: "Move to the next step if the current one fails in about 30-60 seconds; never fundal pressure.",
        steps: [
          { label: "Help: call team, note head delivery time", detail: "Stop maternal pushing" },
          { label: "Evaluate episiotomy", detail: "Only to make room for the hand" },
          { label: "Legs: McRoberts", detail: "Hyperflex thighs onto abdomen; routine axial traction only" },
          { label: "Pressure: suprapubic (Rubin I)", detail: "From fetal back side; 30 s steady, then rocking" },
          { label: "Enter: Rubin II, Woods screw, reverse Woods", detail: "Rotate shoulders into the oblique diameter" },
          { label: "Remove posterior arm", tone: "good", detail: "Highest success of internal manoeuvres" },
          { label: "Roll to all fours (Gaskin)", detail: "Useful with few helpers" },
          { label: "Last resort: cleidotomy, symphysiotomy, Zavanelli", tone: "warn", detail: "Senior obstetrician only" },
        ],
      },
      {
        kind: "branch",
        heading: "Shock in a pregnant or recently delivered woman: find the cause",
        root: "Shock index 0.9 or more, SBP under 90 or pulse over 110",
        arms: [
          { label: "Haemorrhagic", tone: "warn", steps: ["Visible or concealed bleeding", "Soft uterus, abruption, rupture or ectopic", "Oxytocin, TXA 1 g IV, blood, refer"] },
          { label: "Septic", tone: "decision", steps: ["Fever or hypothermia, foul discharge", "Warm peripheries early, RR 25 or more", "Ampicillin + gentamicin + metronidazole in 1 h"] },
          { label: "Neurogenic", tone: "decision", steps: ["Shock out of proportion, bradycardia", "Absent fundus, vaginal mass", "Replace uterus immediately"] },
          { label: "Obstructive or cardiac", tone: "neutral", steps: ["AFE: hypoxia, collapse, DIC in labour", "PE: postpartum, calf signs", "PPCM: orthopnoea, raised JVP"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Obstetric emergencies** threaten mother or fetus within minutes; the primary job is recognise, first response, stabilise and refer.",
            "India's **MMR** was 97 (SRS 2018-20) and 93 (SRS 2019-21); target is under 70.",
            "**Haemorrhage** causes about 38% of Indian maternal deaths, then sepsis and hypertension.",
            "**Cord prolapse** occurs in 0.1-0.6% of births; **shoulder dystocia** in 0.58-0.70%.",
            "The **three delays** are deciding to seek care, reaching care and receiving care.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Cord prolapse**: breech, transverse lie, polyhydramnios, prematurity, second twin, ARM with high head.",
            "Up to half of cord prolapses follow **obstetric intervention**.",
            "**Shoulder dystocia**: macrosomia, diabetes, obesity, previous dystocia, prolonged second stage, instrumental birth.",
            "Half of shoulder dystocias occur in babies **under 4 kg**, so most are unpredictable.",
            "**Inversion** follows cord traction on a relaxed uterus with a fundal placenta.",
            "**Rupture** follows scars, obstructed labour and unsupervised oxytocin.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Hypervolaemia** hides 1-1.5 L of blood loss before BP falls.",
            "**Aortocaval compression** after 20 weeks cuts cardiac output by up to 30% when supine.",
            "Cord prolapse kills by **compression** and by **vasospasm** from cold and handling.",
            "In shoulder dystocia the **anterior shoulder impacts** behind the symphysis pubis.",
            "**McRoberts** rotates the symphysis upwards; **suprapubic pressure** adducts the shoulder.",
            "Inversion causes **vagal shock** out of proportion to blood loss.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Shock classes: **I under 15%, II 15-30%, III 30-40%, IV over 40%** blood loss.",
            "**Rule of 30**: SBP down 30, pulse up 30, RR over 30, Hb down 30%, urine under 30 mL/h.",
            "Cord: **overt prolapse, cord presentation, occult prolapse**.",
            "Inversion: **four degrees** by how far the fundus descends.",
            "**BEmONC** has 7 signal functions; **CEmONC** adds caesarean and blood transfusion.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Cord prolapse: **fetal bradycardia right after membranes rupture**.",
            "Shoulder dystocia: **turtle sign** and failure of restitution.",
            "Inversion: **absent fundus**, vaginal mass, shock with bradycardia.",
            "Rupture: **abnormal fetal heart** is the commonest sign, then pain and loss of station.",
            "AFE: sudden hypoxia, hypotension and **DIC** in labour or within 30 minutes of birth.",
            "Calculate the **shock index** at the bedside in every unwell mother.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Draw **Hb, group and cross-match** before fluids, but never delay treatment.",
            "**Bedside clotting test**: no clot in 7 minutes means coagulopathy.",
            "Shock index **0.9** abnormal, **1.4** urgent, **1.7** high risk of death.",
            "Keep **urine output** at least 30 mL per hour.",
            "**Lactate** 2 or more is abnormal; 4 or more means septic shock.",
            "**AFE** is a clinical diagnosis; no test confirms it.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Shout for help, **ABC**, oxygen, left uterine displacement, two 16-18G lines.",
            "**Crystalloid 1 L over 15-20 minutes**, then reassess; smaller boluses in pre-eclampsia.",
            "Bleeding: **oxytocin 10 IU** and **tranexamic acid 1 g IV** within 3 hours.",
            "Sepsis: **ampicillin, gentamicin and metronidazole** within one hour.",
            "Cord: **lift the presenting part**, knee-chest or Sims, **bladder 500-750 mL**.",
            "Shoulder: **McRoberts then suprapubic pressure**; never fundal pressure.",
            "Inversion: **replace at once** with the placenta still attached.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Cord prolapse needs **category 1 caesarean within 30 minutes** unless delivery is imminent.",
            "Shoulder dystocia: **posterior arm** delivery has the highest internal success rate.",
            "Failed inversion replacement: **tocolysis**, then O'Sullivan hydrostatic method or laparotomy.",
            "Cardiac arrest over 20 weeks: **hysterotomy by 5 minutes** if no ROSC.",
            "Rupture and AFE need **laparotomy or massive transfusion** at a CEmONC centre.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Stabilise, do not delay**; first-response steps then transfer.",
            "Call ahead using **SBAR** so blood and theatre are ready.",
            "Send **referral slip, partograph, MCP card**, a trained escort and a blood donor.",
            "Free **102 ambulance under JSSK**; transfer cord prolapse in exaggerated Sims.",
            "Notify maternal deaths within **24 hours** for MDSR review.",
            "Check the baby for **Erb palsy**; refer if not recovering by 3-6 weeks.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO/FIGO/ICM 2025**: PPH at 300 mL with abnormal vitals; E-MOTIVE bundle.",
            "**AHA 2025**: manual left uterine displacement and early resuscitative hysterotomy.",
            "**SMFM 2023**: maternal sepsis antibiotics within one hour; norepinephrine first.",
            "Cord prolapse and shoulder dystocia still follow **RCOG 2014 and 2012**.",
          ],
        },
      ],
      tables: [
        {
          heading: "First-response drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxytocin", "10 IU IM; then 20-40 IU in 1 L at 60 drops/min", "4-6 h after bleeding stops", "Hypotension with fast IV bolus; stop in inversion"],
            ["Tranexamic acid", "1 g IV over 10 min", "Within 3 h; repeat once after 30 min", "Useless after 3 h"],
            ["Ringer lactate", "1 L IV over 15-20 min", "Reassess after each litre", "Pulmonary oedema in pre-eclampsia, heart disease"],
            ["Terbutaline", "0.25 mg SC", "Single dose, repeat once", "Tachycardia, hypokalaemia; avoid in heart disease"],
            ["Ampicillin + gentamicin + metronidazole", "2 g IV 6-hourly; 5 mg/kg IV daily; 500 mg IV 8-hourly", "Until 48 h afebrile", "Allergy; gentamicin kidney and ear toxicity"],
            ["Calcium gluconate 10%", "10 mL IV over 10 min", "Once, for magnesium toxicity", "Bradycardia if pushed fast"],
          ],
        },
        {
          heading: "Collapse in pregnancy: telling causes apart",
          columns: ["Cause", "Clue", "First action"],
          rows: [
            ["Haemorrhage", "Shock index 0.9 or more, visible or concealed loss", "Fluids, oxytocin, TXA, refer"],
            ["Eclampsia", "Seizure with high BP", "Magnesium sulphate"],
            ["Uterine inversion", "Absent fundus, vaginal mass, bradycardia", "Immediate replacement"],
            ["AFE", "Hypoxia and DIC in labour", "CPR, transfusion, deliver"],
            ["Septic shock", "Fever, foul discharge, warm skin", "Antibiotics within 1 h"],
            ["Pulmonary embolism", "Postpartum, calf swelling, no DIC", "Oxygen, heparin"],
          ],
        },
        {
          heading: "Haemorrhagic shock classes",
          columns: ["Class", "Blood loss", "Pulse", "Systolic BP"],
          rows: [
            ["I", "Under 15% (up to 1,000 mL)", "Under 100", "Normal"],
            ["II", "15-30% (1,000-1,500 mL)", "100-120", "Normal or slightly low"],
            ["III", "30-40% (1,500-2,000 mL)", "120-140", "70-80 mmHg"],
            ["IV", "Over 40% (over 2,000 mL)", "Over 140", "Under 70 mmHg"],
          ],
        },
      ],
      remember: [
        "**Rule of 30**: SBP, pulse, RR, Hb and urine - all by 30.",
        "Cord prolapse: **lift the head, not the cord**; fill then empty the bladder.",
        "In an ambulance use **exaggerated Sims**, not knee-chest.",
        "**HELPERR**: Help, Episiotomy, Legs, Pressure, Enter, Remove arm, Roll.",
        "Shoulder dystocia: **no fundal pressure, no lateral traction**.",
        "**Shock out of proportion** after delivery means uterine inversion.",
        "Arrest over 20 weeks: **hysterotomy starts at 4, baby out by 5**.",
        "**BEmONC 7, CEmONC 9** signal functions.",
      ],
    },
  },
};

export default revision;
