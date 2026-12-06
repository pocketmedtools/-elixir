import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-acute-abdomen-pregnancy": {
    checked: "2026-10",
    updated: [
      "ACOG Committee Opinion 775 (2019, reaffirmed): indicated surgery is never withheld in any trimester.",
      "ACOG Committee Opinion 723 (2017, reaffirmed) and ACR Manual on Contrast Media 2024: ultrasound, then non-contrast MRI, CT when needed, avoid gadolinium.",
      "SAGES 2017: laparoscopy and cholecystectomy safe in any trimester, no prophylactic tocolysis.",
      "WSES Jerusalem 2020: laparoscopic appendicectomy preferred; antibiotic-only treatment not advised in pregnancy.",
      "WHO ACS 2022: antenatal steroids at 24-34 weeks when birth is likely within 7 days.",
      "FDA 2020: avoid NSAIDs from 20 weeks (oligohydramnios, fetal renal injury).",
    ],
    master: {
      heading: "Master revision table - acute abdominal pain in pregnancy",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pain of recent onset in a pregnant or recently delivered woman from **obstetric, gynaecological or non-obstetric** causes; non-obstetric surgery in **0.2-1%** of pregnancies; **appendicitis commonest** (1 in 800-1500), then **cholecystitis**."],
        ["Causes - first trimester", "**Ectopic**, miscarriage, corpus luteum rupture, **adnexal torsion** (IVF), septic abortion, incarcerated retroverted uterus; appendicitis, UTI."],
        ["Causes - second trimester", "**Red degeneration of fibroid** (12-22 weeks), torsion, preterm labour; **appendicitis peaks**, cholecystitis, pyelonephritis, stones."],
        ["Causes - third trimester and postpartum", "**Abruption**, labour, **uterine rupture** (scar), **HELLP/hepatic haematoma**, AFLP, chorioamnionitis; pancreatitis, obstruction; postpartum endometritis, abscess, **ovarian vein thrombosis**, Ogilvie syndrome."],
        ["Why it is missed", "Appendix and bowel displaced upward; **lax wall blunts guarding**; **WBC up to 16,000 normal**; nausea, raised ESR and ALP normal; blood volume masks shock until **30-35% loss**."],
        ["Key history", "Gestation, onset and character, bleeding, leaking, fever, urinary symptoms, **headache/visual blurring**, previous caesarean or surgery, fibroid, IVF, fetal movements, trauma or violence."],
        ["Key examination", "Left lateral tilt; pulse, BP, **shock index over 0.9**; **Alder sign** (fixed = extrauterine); **woody hard uterus** = abruption; Murphy sign; renal angle; fetal heart; no PV until praevia excluded."],
        ["Investigations", "UPT, CBC with left shift, group and cross-match, CRP, LFT, **lipase**, creatinine, glucose, urine routine and culture, coagulation/20-min WBCT; CTG if viable; Kleihauer if Rh negative."],
        ["Imaging", "**Ultrasound first**, **MRI without gadolinium second** (appendicitis sensitivity 91-96%), **CT if needed** (10-50 mGy); **under 50 mGy** not linked to anomalies or loss; iodinated contrast allowed."],
        ["OPD / first contact", "Recognise, resuscitate, refer: two large-bore cannulae, crystalloid, **paracetamol 1 g 6-hourly**, titrated morphine, ondansetron; **no NSAIDs after 20 weeks**; 108 ambulance with written referral."],
        ["IPD principles", "**Never deny indicated surgery**; elective after delivery, semi-urgent in second trimester; fetal heart before and after; **steroids 24-34 weeks**, MgSO4 under 32 weeks; anti-D if Rh negative; LMWH after surgery."],
        ["Specific treatment", "**Appendicitis**: early laparoscopic appendicectomy + ceftriaxone/metronidazole; **cholecystitis**: early laparoscopic cholecystectomy any trimester; **torsion**: detorsion; **red degeneration**: conservative; **abruption/rupture**: resuscitate and deliver."],
        ["Prognosis", "Fetal loss **2-3% simple, 20-35% perforated appendicitis**; negative appendicectomy about 4%; surgery and anaesthesia not teratogenic."],
        ["Exam one-liners", "**Never deny surgery**; **Alder sign**; **50 mGy**; **ultrasound then MRI**; epigastric pain after 20 weeks is **HELLP until proved otherwise**; laparoscopy CO2 **10-15 mmHg**, no prophylactic tocolysis."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pregnant woman with acute abdominal pain - work-up",
        steps: [
          { label: "Resuscitate in left lateral tilt", detail: "Two 16-18G cannulae, crystalloid, cross-match, oxygen if SpO2 under 95%", tone: "warn" },
          { label: "Shocked or peritonitic?", detail: "Shock index over 0.9, hard uterus, rigid abdomen", tone: "decision" },
          { label: "Yes: emergency team, theatre", detail: "Ruptured ectopic, abruption, uterine rupture, perforation", tone: "warn" },
          { label: "Confirm gestation, BP, fetal heart", detail: "BP 140/90 with epigastric pain = HELLP work-up" },
          { label: "Bloods and urine", detail: "CBC, CRP, LFT, lipase, creatinine, glucose, urine culture, coagulation" },
          { label: "Ultrasound first", detail: "Viability, placenta, adnexa, fibroid, gallbladder, kidneys, appendix" },
          { label: "Inconclusive: MRI without gadolinium", detail: "CT if MRI unavailable; under 50 mGy is safe", tone: "decision" },
          { label: "Treat the cause, with obstetric cover", detail: "Steroids 24-34 weeks; MgSO4 under 32 weeks; no NSAIDs after 20 weeks", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Causes of acute abdomen by trimester",
        root: "Acute abdominal pain in pregnancy",
        arms: [
          { label: "First trimester", tone: "warn", steps: ["Ectopic pregnancy", "Miscarriage", "Corpus luteum rupture", "Adnexal torsion", "Appendicitis"] },
          { label: "Second trimester", tone: "neutral", steps: ["Red degeneration of fibroid", "Appendicitis (peak)", "Cholecystitis", "Pyelonephritis", "Preterm labour"] },
          { label: "Third trimester", tone: "warn", steps: ["Placental abruption", "Uterine rupture", "HELLP / hepatic haematoma", "AFLP", "Labour"] },
          { label: "Postpartum", tone: "neutral", steps: ["Endometritis / abscess", "Ovarian vein thrombosis", "Rectus sheath haematoma", "Ogilvie syndrome"] },
        ],
      },
      {
        kind: "compare",
        heading: "Telling the common causes apart",
        columns: ["Feature", "Appendicitis", "Abruption", "Red degeneration", "HELLP"],
        rows: [
          ["Timing", "Any, peak second trimester", "Third trimester", "12-22 weeks", "After 20 weeks"],
          ["Pain", "Right-sided, fixed on turning", "Constant, whole uterus", "Localised over fibroid", "Epigastric / right upper quadrant"],
          ["Bleeding", "None", "Revealed or concealed", "None", "None"],
          ["Uterus", "Soft", "Woody hard, tender", "Soft except fibroid", "Soft"],
          ["Fetus", "Usually well", "Distress or death", "Well", "May be growth restricted"],
          ["Key test", "Ultrasound then MRI", "Clinical, low fibrinogen", "Ultrasound", "Platelets, AST, LDH, BP"],
          ["Treatment", "Appendicectomy", "Resuscitate, deliver", "Analgesia", "MgSO4, BP control, deliver"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Acute abdomen in pregnancy** is recent abdominal pain from obstetric, gynaecological or non-obstetric causes.",
            "Non-obstetric surgery is needed in **0.2-1%** of pregnancies.",
            "**Appendicitis** is the commonest non-obstetric surgical emergency, about 1 in 800-1500.",
            "**Cholecystitis** is second; obstruction is mostly from adhesions after caesarean.",
            "Delay kills the fetus: fetal loss rises from **2-3% to 20-35%** after perforation.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**First trimester**: ectopic, miscarriage, corpus luteum rupture, adnexal torsion.",
            "**Second trimester**: red degeneration of fibroid, appendicitis peak, cholecystitis, pyelonephritis.",
            "**Third trimester**: abruption, labour, uterine rupture, HELLP, acute fatty liver.",
            "**Postpartum**: endometritis, abscess, ovarian vein thrombosis, Ogilvie syndrome.",
            "Risk factors: previous **caesarean**, fibroids, IVF, gallstones, hypertension.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The uterus **displaces the appendix** upward, though right lower quadrant pain remains commonest.",
            "A lax abdominal wall **blunts guarding** and rigidity.",
            "**WBC up to 16,000** is normal; look for left shift and rising CRP.",
            "Expanded blood volume hides shock until **30-35% loss**.",
            "Fetal distress is often the **first sign** of maternal compromise.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Sudden severe pain with collapse suggests **rupture or torsion**.",
            "Painful bleeding with a hard uterus suggests **abruption**.",
            "Pain with a **caesarean scar** is uterine rupture until proved otherwise.",
            "Epigastric pain with headache after 20 weeks suggests **HELLP**.",
            "Fever, rigors and loin pain suggest **pyelonephritis**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Examine in **left lateral tilt** after 20 weeks.",
            "**Shock index over 0.9** means concealed haemorrhage until proved otherwise.",
            "**Alder sign**: tenderness fixed on turning left means an extrauterine cause.",
            "A **woody hard uterus** with fetal distress means abruption.",
            "No vaginal examination until **placenta praevia** is excluded by ultrasound.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Pregnancy test, CBC, cross-match, CRP, LFT, **lipase**, creatinine, glucose, urine culture.",
            "**Ultrasound first**; appendix over 6 mm and non-compressible means appendicitis.",
            "**MRI without gadolinium** second; CT if MRI unavailable.",
            "Fetal dose **under 50 mGy** is not linked to anomalies or loss.",
            "CTG in any viable pregnancy; Kleihauer test if Rh negative.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Recognise, resuscitate, refer** to a unit with obstetrics, surgery and blood.",
            "Two large-bore cannulae, crystalloid, oxygen, cross-match before transfer.",
            "**Paracetamol 1 g 6-hourly** and titrated morphine for pain.",
            "**No NSAIDs after 20 weeks**; ondansetron or metoclopramide for vomiting.",
            "Anti-D for Rh-negative women with abruption, trauma or surgery.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Never deny indicated surgery** in any trimester.",
            "Fetal heart before and after surgery; **steroids at 24-34 weeks**.",
            "**Laparoscopy** in any trimester: left tilt, open entry, CO2 10-15 mmHg.",
            "**No prophylactic tocolysis**; give LMWH after surgery.",
            "Appendicitis and cholecystitis: **operate early**, not antibiotics alone.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the same day for shock, bleeding, hard uterus, abnormal fetal heart or scar pain.",
            "Monitor contractions and fetal heart for **24-48 hours** after surgery.",
            "Resume routine antenatal care and **PMSMA** visits after discharge.",
            "Teach **danger signs** and the 108/102 ambulance number.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACOG CO 775** (reaffirmed): never withhold indicated surgery.",
            "**ACR 2024**: iodinated contrast allowed, gadolinium avoided in pregnancy.",
            "**WSES 2020**: laparoscopic appendicectomy preferred; no antibiotic-only approach in pregnancy.",
            "**WHO 2022**: antenatal steroids limited to 24-34 weeks.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in acute abdominal pain in pregnancy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g oral/IV 6-hourly, max 4 g/day", "As needed", "Liver toxicity in overdose"],
            ["Morphine", "2-5 mg IV titrated", "Short course", "Respiratory depression; naloxone ready"],
            ["Ondansetron", "4 mg IV/oral 8-hourly", "While vomiting", "Constipation, QT prolongation"],
            ["Ceftriaxone", "1-2 g IV once daily", "Until afebrile 48 h, then oral", "Allergy"],
            ["Metronidazole", "500 mg IV 8-hourly", "4-7 days after source control", "Metallic taste"],
            ["Dexamethasone", "6 mg IM 12-hourly x 4", "Once, 24-34 weeks", "Maternal hyperglycaemia"],
            ["Enoxaparin", "40 mg SC once daily", "Admission and after surgery", "Bleeding; stop 12 h before spinal"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test", "Treatment"],
          rows: [
            ["Appendicitis", "Right-sided fixed tenderness", "Ultrasound, MRI", "Appendicectomy"],
            ["Cholecystitis", "Murphy sign, fever", "Ultrasound: stones, thick wall", "Laparoscopic cholecystectomy"],
            ["Adnexal torsion", "Sudden pain, vomiting, IVF", "Enlarged ovary, whirlpool sign", "Laparoscopic detorsion"],
            ["Abruption", "Painful bleeding, hard uterus", "Clinical, CTG, fibrinogen", "Resuscitate and deliver"],
            ["Red degeneration", "Tender fibroid at 12-22 weeks", "Ultrasound", "Analgesia, rest"],
            ["HELLP", "Epigastric pain, hypertension", "Platelets, AST, LDH", "MgSO4, BP control, deliver"],
          ],
        },
        {
          heading: "Imaging and fetal dose",
          columns: ["Test", "Fetal dose", "Role"],
          rows: [
            ["Ultrasound", "None", "First line"],
            ["MRI without gadolinium", "None", "Second line"],
            ["Chest X-ray", "Under 0.01 mGy", "Pneumonia, free gas"],
            ["CT abdomen-pelvis", "About 10-50 mGy", "If MRI unavailable or unstable"],
          ],
        },
      ],
      remember: [
        "**Never deny surgery because she is pregnant** - delay kills the fetus.",
        "**Alder sign**: shifting tenderness is uterine, fixed tenderness is extrauterine.",
        "**Ultrasound, then MRI, then CT** - under 50 mGy is safe.",
        "**WBC 16,000 is normal in pregnancy.**",
        "**Epigastric pain after 20 weeks = HELLP** until BP and platelets are normal.",
        "**Shock out of proportion to bleeding = concealed abruption.**",
        "**No NSAIDs after 20 weeks.**",
      ],
    },
  },
};

export default revision;
