import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"obstetrics-molar-pregnancy": {
    checked: "2026-12",
    updated: [
      "RCOG Green-top 38 (2020): complete mole followed for 6 months, counted from evacuation or from normal hCG by the 56-day rule; partial mole until two normal values 4 weeks apart",
      "EOTTD-ESGO-GCIG-ISSTD (2025): first global consensus guideline; confirm an empty uterus by scan or hysteroscopy",
      "FIGO (2025): hCG follow-up varies by type of mole and speed of fall",
      "BMJ Medicine (2025): 99.8% of women with complete mole had no GTN once hCG was normal",
    ],
    master: {
      heading: "Molar pregnancy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Abnormal conception with excess paternal genes, swollen villi and overgrown trophoblast"],
        ["Types", "Complete: 46,XX, no fetus, p57 negative. Partial: 69,XXY, abnormal fetus, p57 positive"],
        ["Risk factors", "Age under 16 or over 40-45, previous mole (1%, then 15-20% after two), NLRP7 mutation"],
        ["Symptoms", "Bleeding, grape-like vesicles, severe vomiting, palpitations; often none in early scans"],
        ["Signs", "Uterus large and doughy, no fetal heart, theca lutein cysts, BP high before 20 weeks"],
        ["Tests", "Serum hCG often over 100,000; snowstorm scan; CBC, group, cross-match, TSH, chest X-ray; histology"],
        ["Treatment", "Suction evacuation with blood ready; no induction; anti-D if Rh negative"],
        ["Follow-up", "hCG every 1-2 weeks until normal; complete 6 months (56-day rule); partial two normals 4 weeks apart"],
        ["Contraception", "Pills, injectables, implants at once; IUCD only when hCG is normal"],
        ["GTN criteria", "Plateau of 4 values over 3 weeks, rise of 3 values over 2 weeks, or choriocarcinoma"],
        ["GTN treatment", "Score 0-6: methotrexate with folinic acid; 7 or more: EMA-CO"],
        ["Next pregnancy", "After follow-up, or 12 months after chemotherapy; early scan at 6-8 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From suspicion to evacuation",
        steps: [
          { label: "Early bleeding, severe vomiting or large uterus", detail: "Check pulse, BP, pallor, tremor" },
          { label: "Serum hCG and transvaginal scan", detail: "Snowstorm with no fetus; hCG often over 100,000 IU/L", tone: "decision" },
          { label: "Refer the same day", detail: "Needs theatre, blood and a senior operator; no abortion pills", tone: "warn" },
          { label: "Pre-operative tests", detail: "CBC, group and cross-match, creatinine, liver tests, TSH, free T4, chest X-ray" },
          { label: "Suction evacuation under ultrasound", detail: "Oxytocin only after suction starts; confirm empty uterus" },
          { label: "Histology, anti-D if Rh negative, contraception", detail: "Start the hCG chart before discharge", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "hCG follow-up after evacuation",
        root: "Serum hCG every 1-2 weeks",
        arms: [
          { label: "Falls to normal", tone: "good", steps: ["Complete, normal by 56 days: 6 months from evacuation", "Complete, later: 6 months from normal value", "Partial: two normals 4 weeks apart"] },
          { label: "Plateau: 4 values over 3 weeks", tone: "warn", steps: ["Diagnose GTN", "Chest X-ray, Doppler scan", "Score and refer the same week"] },
          { label: "Rise: 3 values over 2 weeks", tone: "warn", steps: ["Scan for a new pregnancy first", "If none, treat as GTN"] },
        ],
      },
      {
        kind: "compare",
        heading: "Complete versus partial mole",
        columns: ["Feature", "Complete", "Partial"],
        rows: [
          ["Karyotype", "46,XX, all paternal", "69,XXX or 69,XXY"],
          ["Fetus", "Absent", "Present, abnormal"],
          ["p57", "Negative", "Positive"],
          ["Uterus", "Large for dates", "Small for dates"],
          ["GTN risk", "15-20%", "0.5-5%"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Hydatidiform mole** is an abnormal conception with excess paternal genes and overgrown trophoblast.",
            "**GTD** is the whole group; **GTN** is the malignant part.",
            "GTN includes **invasive mole, choriocarcinoma, PSTT and ETT**.",
            "Frequency is about **1 per 1000 pregnancies**, and higher in some Asian reports.",
            "GTN follows **15-20% of complete** and **0.5-5% of partial** moles.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Age under 16 or over 40-45** is the strongest risk factor.",
            "Repeat risk is **1% after one mole** and 15-20% after two.",
            "Familial recurrent mole comes from **NLRP7 or KHDC3L** mutations.",
            "Complete mole: an **empty egg** with one doubled sperm or two sperm.",
            "Partial mole: a **normal egg with two sperm**, so it is triploid.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Bleeding** at 6-16 weeks, dark brown, sometimes with grape-like vesicles.",
            "**Severe vomiting**, palpitations and tremor all come from high hCG.",
            "The uterus is **large, soft and doughy** with no fetal heart.",
            "**Pre-eclampsia before 20 weeks** means a mole until proved otherwise.",
            "**Partial mole** usually looks like a missed miscarriage.",
            "Many moles are now found on an **early scan** with no symptoms.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Serum hCG over 100,000 IU/L** with no live fetus strongly suggests complete mole.",
            "Scan shows a **snowstorm** in complete mole and a cystic placenta with fetus in partial mole.",
            "Send **CBC, group, cross-match, TSH, liver and kidney tests** before evacuation.",
            "**Histology with p57** confirms the type.",
            "A falsely negative urine test at very high hCG is the **hook effect**.",
            "Use the **same laboratory** for every follow-up value.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Suction evacuation** under ultrasound guidance is the treatment of choice.",
            "Keep **cross-matched blood** ready and use a senior operator.",
            "**Do not induce** with prostaglandin or oxytocin before evacuation.",
            "Start **oxytocin after suction begins** if bleeding is heavy.",
            "Give **anti-D** to Rh-negative women within 72 hours.",
            "**Hysterectomy** suits some women over 40, but hCG follow-up continues.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Check **hCG every 1-2 weeks** until normal.",
            "Complete mole, normal by 56 days: **6 months from evacuation**.",
            "Complete mole, normal later: **6 months from the normal value**.",
            "Partial mole: stop after **two normal values 4 weeks apart**.",
            "Start **pills or injectables at once**; no IUCD until hCG is normal.",
            "If hCG rises, **exclude a new pregnancy** first.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**GTN** means a plateau over 3 weeks, a rise over 2 weeks, or choriocarcinoma on tissue.",
            "**FIGO score 0-6** needs one drug: methotrexate with folinic acid.",
            "**Score 7 or more** needs EMA-CO in a specialist unit.",
            "Give **2-3 extra courses** after hCG becomes normal.",
            "Cure is **nearly 100%** in low-risk and about 90% in high-risk disease.",
            "Avoid pregnancy for **12 months** after chemotherapy.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Early dangers are **haemorrhage, perforation, infection and thyroid storm**.",
            "**Breathlessness after evacuation** suggests embolism, fluid overload or thyroid storm.",
            "**Haemoptysis or seizures** after any pregnancy: test hCG for choriocarcinoma.",
            "**Never biopsy** a blue-purple vaginal nodule.",
            "Sudden pelvic pain may be **torsion of a theca lutein cyst**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "The **2025 EOTTD-ESGO-GCIG-ISSTD paper** is the first global consensus guideline.",
            "It advises **confirming an empty uterus** by scan or hysteroscopy.",
            "After hCG normalises, **99.8%** of women with complete mole stay free of GTN.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in mole and GTN",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Anti-D", "300 microgram IM", "Once within 72 hours", "Rh-negative, non-sensitised only"],
            ["Propranolol", "20-40 mg oral 6-8 hourly", "Until thyrotoxicosis settles", "Avoid in asthma, heart failure"],
            ["Methotrexate", "50 mg IM days 1, 3, 5, 7", "Every 2 weeks, plus 2-3 courses after normal hCG", "Mouth ulcers, low counts, liver injury"],
            ["Folinic acid", "15 mg oral days 2, 4, 6, 8", "With each course", "Not replaceable by folic acid"],
            ["Actinomycin D", "1.25 mg/m2 IV", "Every 2 weeks", "Vomiting, hair loss, vein leakage injury"],
          ],
        },
        {
          heading: "FIGO/WHO score items that score 4",
          columns: ["Factor", "Scores 0", "Scores 4"],
          rows: [
            ["Months since pregnancy", "Under 4", "Over 12"],
            ["hCG (IU/L)", "Under 1000", "100,000 or more"],
            ["Site of spread", "Lung", "Liver or brain"],
            ["Number of metastases", "0", "Over 8"],
            ["Failed drugs", "None", "Two or more"],
          ],
        },
        {
          heading: "What else gives a large uterus or early bleeding",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Twins", "Large uterus, high hCG", "Two fetuses on scan"],
            ["Missed miscarriage", "Small uterus, symptoms fade", "No heartbeat on scan"],
            ["Ectopic", "One-sided pain, fainting", "Empty uterus, adnexal mass"],
            ["Fibroid", "Irregular firm uterus", "Solid mass on scan"],
          ],
        },
      ],
      remember: [
        "**Complete mole: complete father, no fetus, p57 negative.**",
        "Four M's: **Mechanical suction, Measure hCG, Method of contraception, Methotrexate if it plateaus**.",
        "**56-day rule** decides when the 6 months start.",
        "**No IUCD until hCG is normal.**",
        "GTN after a mole is diagnosed by **numbers, not tissue**.",
        "**Six gets a single drug, seven gets EMA-CO.**",
        "Lung spread alone can still be **low risk**.",
      ],
    },
  },
"obstetrics-labour-pain-relief": {
    checked: "2026-12",
    updated: [
      "NICE NG235 (2023): sterile water injections, remifentanil PCA and programmed epidural boluses included; water birth added November 2025",
      "BMJ (2024): epidural linked with 35% less severe maternal illness in Scotland (observational)",
      "UK HSE (2025): risk assessment of each room where gas and air is used",
      "Cochrane (2018): epidural does not clearly raise caesarean section or long-term backache",
    ],
    master: {
      heading: "Pain relief in labour in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Principle", "Her request is enough; no minimum dilatation"],
        ["Pain pathways", "First stage T10-L1 visceral; second stage adds S2-S4 somatic"],
        ["First check", "Constant pain is abnormal: abruption, rupture, infection"],
        ["Non-drug", "Companion, upright positions, breathing, massage, warm packs, water, sterile water injections"],
        ["Entonox", "50:50; start 30 seconds before the peak; avoid in pneumothorax, B12 deficiency"],
        ["Opioids", "Pethidine 50-100 mg IM or tramadol 50-100 mg; avoid pethidine if birth is due in 1-4 hours"],
        ["Epidural", "Bupivacaine 0.0625-0.1% with fentanyl 2 microgram/mL; best relief"],
        ["Contraindications", "Refusal, clotting problem, local infection, shock, raised intracranial pressure"],
        ["Monitoring", "BP every 5 minutes for 15 minutes; fetal heart 30 minutes; hourly level and legs"],
        ["Complications", "Low BP, headache, fever, high spinal, local anaesthetic toxicity"],
        ["Myths", "No more caesareans, no lasting backache, no autism"],
        ["Newborn", "Ventilate first; naloxone 0.1 mg/kg IM only later"],
        ["Local", "Lignocaine 1%, 10 mL perineal; maximum 4.5 mg/kg"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Woman in labour asks for pain relief",
        steps: [
          { label: "Is this simple labour pain?", detail: "Constant pain, bleeding, fever or scar pain: treat the cause", tone: "decision" },
          { label: "Record baseline", detail: "Pain score, BP, pulse, SpO2, dilatation, fetal heart" },
          { label: "Start non-drug care for everyone", detail: "Companion, upright position, massage, warmth, empty bladder", tone: "good" },
          { label: "Ask what she wants and estimate time to birth", detail: "Pethidine is unsafe if birth is due in 1-4 hours", tone: "decision" },
          { label: "Give Entonox, opioid or epidural", detail: "Only what the unit can monitor" },
          { label: "Reassess after 30 minutes", detail: "Pain, sedation, BP, fetal heart; step up or refer" },
        ],
      },
      {
        kind: "ladder",
        heading: "Labour analgesia ladder",
        steps: [
          { label: "Support, movement, breathing, warmth", detail: "Every labour room", tone: "good" },
          { label: "Water, massage, sterile water injections", detail: "Back pain, low-risk women" },
          { label: "Entonox 50:50", detail: "Self-inhaled, ventilated room" },
          { label: "Pethidine or tramadol 50-100 mg IM", detail: "Newborn bag and mask ready", tone: "warn" },
          { label: "Epidural or CSE", detail: "Anaesthetist, BP every 5 minutes for 15 minutes, fetal monitoring" },
        ],
      },
      {
        kind: "branch",
        heading: "Collapse or distress after an epidural dose",
        root: "Call the anaesthetist and check ABC",
        arms: [
          { label: "Low BP, patient alert", steps: ["Left lateral", "IV fluid bolus", "Phenylephrine 50-100 microgram"] },
          { label: "Weak hands, cannot breathe", tone: "warn", steps: ["High spinal", "Ventilate, tilt uterus", "Vasopressor"] },
          { label: "Tinnitus, twitching, seizure", tone: "warn", steps: ["Local anaesthetic toxicity", "Stop drug, airway", "20% lipid 1.5 mL/kg IV"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Her request is enough reason** to give pain relief in labour.",
            "WHO options are **relaxation, massage, opioids and epidural**, by her preference.",
            "In India, private units give **over 60%** of labour analgesia.",
            "**Cost, poor infrastructure and myths** are the main barriers.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**First stage** pain is visceral and reaches **T10-L1**.",
            "**Second stage** adds somatic pain through the pudendal nerve, **S2-S4**.",
            "Severe pain raises **catecholamines** and lowers uterine blood flow.",
            "**Fear and loneliness** make pain worse, so support works.",
            "**Constant pain** between contractions suggests abruption or rupture.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Continuous support** increases vaginal birth and reduces drug use.",
            "Encourage **walking, sitting, squatting, kneeling or left lateral**.",
            "**All-fours** eases back pain of an occipito-posterior baby.",
            "Teach the companion **massage, sacral pressure and slow breathing**.",
            "**Warm packs** ease pain and protect the perineum.",
            "**Sterile water injections** over the sacrum relieve back pain for up to 2 hours.",
          ],
        },
        {
          title: "Entonox and opioids",
          points: [
            "**Entonox** is 50% nitrous oxide and 50% oxygen, held by the woman herself.",
            "Start **30 seconds before the peak** of the contraction.",
            "Avoid it in **pneumothorax, bowel obstruction and B12 deficiency**.",
            "**Pethidine 50-100 mg IM** gives modest relief and much vomiting.",
            "Avoid pethidine when birth is expected in **1-4 hours**.",
            "**Remifentanil PCA** needs one-to-one care and an anaesthetist.",
          ],
        },
        {
          title: "Epidural analgesia",
          points: [
            "Epidural gives the **best pain relief** of all methods.",
            "Use **bupivacaine 0.0625-0.1% with fentanyl 2 microgram/mL**.",
            "Avoid it with **refusal, clotting problems, local infection, shock** or raised intracranial pressure.",
            "Platelets of **70,000-75,000** or more are usually acceptable.",
            "Wait **12 hours** after preventive and **24 hours** after treatment-dose LMWH.",
            "It can be **topped up** for caesarean section or forceps.",
          ],
        },
        {
          title: "Monitoring",
          points: [
            "Check **BP every 5 minutes for 15 minutes** after each clinician dose.",
            "Monitor the **fetal heart for 30 minutes** after each dose.",
            "Check **sensory level and leg strength** every hour.",
            "Encourage urine every **2-3 hours**; use a catheter if she cannot pass it.",
            "Keep the epidural **running in the second stage**.",
          ],
        },
        {
          title: "Myths and facts",
          points: [
            "**Caesarean section is not increased**: RR 1.07, not significant.",
            "**Long-term backache is not increased**: RR 1.00.",
            "**Assisted birth** was higher in old trials but not after 2005.",
            "The **second stage is longer**, usually by under an hour.",
            "There is **no proven link with autism**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Low BP**: side-lying, fluids and phenylephrine 50-100 microgram.",
            "**Headache on sitting up** means dural puncture; a blood patch cures it.",
            "**Weak hands and poor breathing** mean a high spinal: ventilate.",
            "**Tinnitus or seizure** means drug toxicity: give 20% lipid 1.5 mL/kg.",
            "**Leg weakness with back pain** later needs urgent MRI.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Newborn not breathing after opioids**: ventilate first, naloxone later.",
            "Never give naloxone if the mother is **opioid dependent**.",
            "Encourage epidural in **mitral stenosis, pre-eclampsia and high BMI**.",
            "**Previous caesarean** is not a contraindication to epidural.",
            "Avoid **NSAIDs in labour**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for labour pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Entonox", "Self-inhaled 50:50", "Minutes", "Nausea; avoid in pneumothorax, B12 deficiency"],
            ["Pethidine", "50-100 mg IM", "2-4 hours", "Vomiting, newborn depression"],
            ["Tramadol", "50-100 mg IM", "4-6 hours", "Vomiting, seizures"],
            ["Fentanyl", "50-100 microgram IV", "30-60 minutes", "Slow breathing"],
            ["Bupivacaine + fentanyl", "0.0625-0.1% + 2 microgram/mL epidural", "Until birth", "Low BP, headache"],
            ["Lignocaine 1%", "10 mL perineal", "About 1 hour", "Maximum 4.5 mg/kg plain"],
          ],
        },
        {
          heading: "Epidural facts",
          columns: ["Question", "Answer", "Figure"],
          rows: [
            ["More caesareans?", "No", "RR 1.07 (0.96-1.18)"],
            ["Lasting backache?", "No", "RR 1.00 (0.89-1.12)"],
            ["More assisted births?", "In older trials", "RR 1.44 (1.29-1.60)"],
            ["Severe maternal illness?", "Lower in a cohort", "RR 0.65"],
          ],
        },
        {
          heading: "Pain that needs a diagnosis first",
          columns: ["Cause", "Clue", "Action"],
          rows: [
            ["Abruption", "Hard tender uterus", "Resuscitate, deliver"],
            ["Rupture", "Scar, fetal bradycardia", "Laparotomy"],
            ["Infection", "Fever, foul liquor", "Antibiotics, deliver"],
            ["Full bladder", "Suprapubic swelling", "Catheter"],
          ],
        },
      ],
      remember: [
        "**T10-L1 first, S2-S4 second.**",
        "**SLIP** for low BP: Side-lying, Liquids, Inform anaesthetist, Phenylephrine.",
        "Entonox: **early, self-held, and stop when pain eases**.",
        "**Ventilate before naloxone.**",
        "Epidural: **no more caesareans, no more backache**.",
        "**A companion is the cheapest analgesic.**",
        "Lignocaine 1% is **10 mg per mL**.",
      ],
    },
  },
};

export default revision;
