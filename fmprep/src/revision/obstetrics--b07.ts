import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-eclampsia-management": {
    checked: "2026-10",
    updated: [
      "ISSHP 2021: pre-eclampsia diagnosable without proteinuria if organ or uteroplacental dysfunction",
      "NICE NG133 (updated 2023): BP target 135/85; PlGF-based testing to rule out pre-eclampsia",
      "WHO 2022 antenatal corticosteroids: 24-34 weeks only with reliable dating and newborn care available",
      "USPSTF 2023: BP at every antenatal visit to screen for hypertensive disorders",
      "WHO 2011 and ACOG 2020 (reaffirmed): Pritchard or Zuspan magnesium for 24 hours remains the standard",
    ],
    master: {
      heading: "Eclampsia - emergency management in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "New generalised fits in pre-eclampsia, after 20 weeks, in labour or up to 6 weeks postpartum, no other cause"],
        ["Burden", "1.5-10/10,000 deliveries in rich countries, up to 69/10,000 in LMICs; India MMR 93 (SRS 2019-21); HDP a top-three cause"],
        ["Mechanism", "sFlt-1 endothelial injury; loss of cerebral autoregulation; PRES with parieto-occipital vasogenic oedema"],
        ["Timing", "40-50% antepartum, 20% intrapartum, 30-40% postpartum; most postpartum fits within 48 hours"],
        ["First aid", "Call help, left lateral, airway, oxygen, protect from injury, IV line, catheter"],
        ["Pritchard", "4 g of 20% IV + 10 g of 50% IM (5 g each buttock); then 5 g IM 4-hourly alternate buttocks"],
        ["Zuspan", "4 g IV over 10-20 min, then 1 g/h infusion; continue 24 h after delivery or last fit"],
        ["Monitoring", "Knee jerk present, RR 16 or more, urine 30 mL/h or more before each dose"],
        ["Toxicity", "Reflex lost about 10 mEq/L, respiratory depression 12-15, cardiac arrest over 25; calcium gluconate 1 g IV"],
        ["BP control", "160/110 or more within 30-60 min: labetalol 20-40-80 mg IV, nifedipine 10-20 mg oral, hydralazine 5-10 mg IV"],
        ["Delivery", "Once stable, within 6-12 h; caesarean only for obstetric indication; steroids under 34 weeks; no methylergometrine"],
        ["Referral", "Loading dose, BP control, escort, 108 ambulance to FRU with blood bank and HDU"],
        ["Prevention", "BP every visit, aspirin 75-150 mg from 12 weeks, calcium 1 g/day, MgSO4 for severe pre-eclampsia"],
        ["Latest", "ISSHP 2021, NICE NG133 2023, WHO 2022 steroids, USPSTF 2023; magnesium regimens unchanged"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Eclamptic fit - first 30 minutes",
        caption: "At any facility, from sub-centre to medical college",
        steps: [
          { label: "Call for help, left lateral, airway, oxygen", detail: "Suction; nothing in the mouth; protect from injury", tone: "warn" },
          { label: "Magnesium sulphate loading dose", detail: "4 g of 20% IV over 5-10 min + 10 g of 50% IM; IM-only 10 g if no IV", tone: "good" },
          { label: "BP 160/110 or more?", detail: "Labetalol 20 mg IV or nifedipine 10 mg oral; repeat in 10-20 min", tone: "decision" },
          { label: "IV line, bloods, Foley catheter", detail: "Hb, platelets, LFT, creatinine, glucose, clotting test; fluids 80 mL/h" },
          { label: "Facility has OT, blood bank, HDU?", detail: "No: refer by 108 with escort and magnesium in kit", tone: "decision" },
          { label: "Stabilised: plan delivery", detail: "Within 6-12 h; magnesium 24 h after delivery or last fit", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Magnesium level and what happens",
        caption: "Reflexes go first, respiration next, the heart last",
        steps: [
          { label: "Therapeutic 4-7 mEq/L", detail: "Flushing, warmth; continue with 4-hourly checks", tone: "good" },
          { label: "About 10 mEq/L: patellar reflex lost", detail: "Withhold dose; check serum level", tone: "decision" },
          { label: "12-15 mEq/L: respiratory depression", detail: "Stop magnesium; calcium gluconate 10 mL of 10% IV over 10 min", tone: "warn" },
          { label: "Over 25 mEq/L: cardiac arrest", detail: "CPR, ventilate, calcium gluconate", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Pritchard versus Zuspan regimen",
        columns: ["Feature", "Pritchard (IM)", "Zuspan (IV)"],
        rows: [
          ["Loading", "4 g IV + 10 g IM", "4 g IV over 10-20 min"],
          ["Maintenance", "5 g IM 4-hourly, alternate buttocks", "1 g/h by infusion pump"],
          ["Equipment", "Syringes only", "Infusion pump, 1:1 nursing"],
          ["Best for", "PHC, CHC, transfer, resource-limited", "Tertiary labour ward, HDU"],
          ["Drawback", "Painful injections; abscess", "Needs pump; overdose if free-flow"],
          ["Duration", "24 h after delivery or last fit", "24 h after delivery or last fit"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Eclampsia**: new generalised fits in pre-eclampsia, not due to another cause, from 20 weeks to 6 weeks postpartum.",
            "Up to **40%** have no recorded hypertension or proteinuria before the first fit.",
            "About **one in three** fits occurs after delivery, most within 48 hours.",
            "Hypertensive disorders are a **top-three** direct cause of maternal death in India.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**sFlt-1** from an ischaemic placenta causes widespread endothelial damage.",
            "Sudden high BP breaks cerebral **autoregulation**, causing vasogenic oedema in the occipital lobes: **PRES**.",
            "Magnesium is an **NMDA antagonist** and calcium antagonist that relaxes cerebral vessels.",
            "Magnesium is cleared only by the **kidneys**, so oliguria causes toxicity.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Warning symptoms: **severe headache**, blurred vision, epigastric pain, vomiting, brisk reflexes.",
            "Fit stages: **premonitory, tonic, clonic, coma**.",
            "Fetal **bradycardia** after a fit usually recovers in 3-5 minutes; stabilise the mother first.",
            "Fits before 20 weeks suggest a **molar pregnancy**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Epilepsy**: known fits, normal BP and urine.",
            "**Cerebral venous thrombosis**: puerperium, papilloedema, focal signs; MR venography.",
            "**Neurocysticercosis**, cerebral malaria, meningitis, hypoglycaemia, hyponatraemia.",
            "Image if focal deficit, prolonged coma, fits after **48 hours postpartum** or despite magnesium.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Bedside **glucose**, urine protein, 20-minute **clotting test**.",
            "**Platelets** under 100,000, AST/ALT over twice normal, **LDH** 600 or more suggest HELLP.",
            "**Creatinine** over 1.1 mg/dL means renal involvement.",
            "Serum magnesium only if oliguria or signs of toxicity.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**ABC**, left lateral, oxygen, protect from injury, call for help.",
            "**Pritchard**: 4 g IV + 10 g IM, then 5 g IM every 4 hours.",
            "**Zuspan**: 4 g IV, then 1 g/h infusion.",
            "Continue **24 hours** after delivery or the last fit, whichever is later.",
            "Recurrent fit: further **2 g IV** over 5 minutes.",
            "Before each dose: **knee jerk**, RR 16 or more, urine 30 mL/h or more.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Treat BP **160/110** or more within 30-60 minutes; target 140-150/90-100.",
            "**Labetalol** 20, 40, 80 mg IV every 10 minutes, or **nifedipine** 10-20 mg oral every 20 minutes.",
            "Restrict fluids to about **80 mL/h**; hourly urine output by catheter.",
            "**Deliver** once stable, within 6-12 hours; caesarean only for obstetric reasons.",
            "Steroids if under 34 weeks, without delaying delivery; **oxytocin**, never methylergometrine.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Aspiration**, pulmonary oedema, HELLP, DIC, abruption, AKI, cortical blindness.",
            "**Intracerebral haemorrhage** from uncontrolled systolic BP is the main killer.",
            "Recurrence of pre-eclampsia about **25%**; lifelong doubled cardiovascular risk.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer to an **FRU** with OT, blood bank and HDU after the loading dose.",
            "Escort, **108 ambulance**, left lateral, magnesium and calcium gluconate in the kit.",
            "BP check every 1-2 days for **2 weeks** after discharge; review at 6-8 weeks.",
            "Next pregnancy: **aspirin** from 12 weeks and calcium 1 g daily.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ISSHP 2021**: proteinuria is not required if organ or placental dysfunction is present.",
            "**NICE NG133 2023**: target BP 135/85; PlGF-based tests to rule out pre-eclampsia.",
            "**WHO 2022**: antenatal steroids only 24-34 weeks with reliable dating and newborn care.",
            "Magnesium regimens are **unchanged**; 12-hour postpartum courses are still research.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in eclampsia",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["MgSO4 Pritchard", "4 g of 20% IV + 10 g of 50% IM; then 5 g IM 4-hourly", "24 h after delivery or last fit", "Flushing, injection pain; toxicity; avoid in myasthenia"],
            ["MgSO4 Zuspan", "4 g IV over 10-20 min, then 1 g/h", "24 h after delivery or last fit", "Needs pump; reduce in oliguria"],
            ["Calcium gluconate 10%", "10 mL (1 g) IV over 10 min", "Once, repeat if needed", "Bradycardia if pushed fast"],
            ["Labetalol", "20, 40, 80 mg IV every 10 min", "Until BP under 160/110; max about 300 mg", "Avoid in asthma, heart block"],
            ["Nifedipine IR", "10 mg oral, then 20 mg, 20 mg every 20 min", "Then 10-20 mg 8-12 hourly", "Headache, flushing; never sublingual"],
            ["Hydralazine", "5-10 mg IV over 2 min, repeat in 20 min", "Up to 20 mg then switch", "Tachycardia, hypotension, fetal distress"],
          ],
        },
        {
          heading: "Magnesium level and effect",
          columns: ["Level (mEq/L)", "Effect", "Action"],
          rows: [
            ["4-7", "Therapeutic", "Continue, monitor"],
            ["About 10", "Patellar reflex lost", "Withhold dose"],
            ["12-15", "Respiratory depression", "Calcium gluconate, ventilate"],
            ["Over 25", "Cardiac arrest", "CPR"],
          ],
        },
        {
          heading: "Seizure in pregnancy - differential",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Eclampsia", "Hypertension, proteinuria after 20 weeks", "BP, urine, platelets"],
            ["Epilepsy", "Known fits, normal BP", "History, drug levels"],
            ["Venous sinus thrombosis", "Puerperium, papilloedema", "MR venography"],
            ["Neurocysticercosis", "Focal fits, normal BP", "CT or MRI"],
            ["Hypoglycaemia", "Diabetes, fasting", "Capillary glucose"],
          ],
        },
      ],
      remember: [
        "**Magnesium** beats diazepam and phenytoin: Collaborative Eclampsia Trial 1995.",
        "Before each dose: **knee jerk, RR 16, urine 30**.",
        "Toxicity order: **reflexes, respiration, heart**.",
        "50% solution: **5 g = 10 mL**; 4 g IV = 8 mL + 12 mL water.",
        "**Stabilise, then deliver**; eclampsia alone is not a caesarean indication.",
        "Nifedipine is **swallowed**, never sublingual.",
        "No **methylergometrine** in hypertension.",
        "Magpie trial: magnesium halves eclampsia in **pre-eclampsia**.",
      ],
    },
  },
  "obstetrics-antepartum-haemorrhage": {
    checked: "2026-10",
    updated: [
      "RCOG GTG 27a 2018: 'placenta praevia' (over os) and 'low-lying' (within 20 mm) replace grades I-IV; TVS at 32 and 36 weeks",
      "ACOG CO 831 2021: praevia delivery 36+0 to 37+6 weeks; vasa praevia 34+0 to 35+6 weeks",
      "FIGO 2019 PAS grading and ACOG OCC 7 (reaffirmed 2021): deliver PAS in a specialist centre at 34-36 weeks",
      "WHO 2022 antenatal corticosteroids: 24-34 weeks with reliable dating and newborn care",
      "WOMAN-2 2024: prophylactic tranexamic acid not effective in anaemic women; keep TXA for treatment",
    ],
    master: {
      heading: "Antepartum haemorrhage - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Bleeding from or into genital tract after 24 weeks (28 in India) until birth; 3-5% of pregnancies"],
        ["Causes", "Praevia one-third, abruption one-third, unclassified/local/vasa praevia one-third"],
        ["Praevia risk", "Previous caesarean, multiparity, age over 35, IVF, smoking; PAS 11% after one, 40% after two caesareans"],
        ["Abruption risk", "Pre-eclampsia, previous abruption, trauma, smoking, decompression, PPROM"],
        ["Praevia picture", "Painless, causeless, recurrent; soft uterus; malpresentation; fetal heart present"],
        ["Abruption picture", "Pain, woody-hard tender uterus, fetal distress, shock out of proportion; DIC"],
        ["Classification", "RCOG praevia vs low-lying (20 mm); traditional types I-IV; Page grades 0-3 for abruption"],
        ["First response", "Left lateral, two 16G lines, bloods, fluids, no PV, refer to CEmONC by 108"],
        ["Tests", "Hb, cross-match, platelets, fibrinogen, bedside clotting test, TVS, CTG, Kleihauer if Rh-negative"],
        ["Supportive", "Steroids 24-34+6 weeks, MgSO4 under 32 weeks, anti-D, blood products (FFP, cryo if fibrinogen under 2)"],
        ["Praevia care", "Macafee-Johnson expectant if stable and preterm; caesarean at 36-37 weeks; PAS at 35-36 weeks in specialist centre"],
        ["Abruption care", "Live with distress: caesarean; dead fetus: correct DIC and deliver vaginally; mild preterm: conservative"],
        ["Complications", "Shock, PPH, DIC, AKI, Sheehan syndrome, hysterectomy; prematurity, stillbirth"],
        ["Latest", "RCOG 2018 terms, ACOG 2021 timing, FIGO 2019 PAS, WHO 2022 steroids, WOMAN-2 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Bleeding in late pregnancy - first response",
        caption: "At PHC, CHC or labour room",
        steps: [
          { label: "Bleeding after 24-28 weeks", detail: "Treat as emergency; call for help", tone: "warn" },
          { label: "No digital PV, no packing", detail: "Praevia not yet excluded", tone: "warn" },
          { label: "Left lateral, two 16G lines, bloods", detail: "Hb, group, cross-match 4 units, clotting test; RL or NS" },
          { label: "Shocked or heavy bleeding?", detail: "Shock index 0.9 or more: fluids 1-2 L, oxygen, catheter", tone: "decision" },
          { label: "Refer to CEmONC by 108", detail: "Escort, donors, referral note; JSSK free" },
          { label: "At FRU: TVS, CTG, decide", detail: "Praevia, abruption or other cause", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Management by cause",
        root: "APH after resuscitation",
        arms: [
          {
            label: "Placenta praevia",
            tone: "neutral",
            steps: [
              "Stable, preterm: expectant care (Macafee-Johnson)",
              "Steroids, anti-D, correct anaemia",
              "Caesarean 36-37 weeks",
              "Heavy bleed: caesarean now",
            ],
          },
          {
            label: "Abruption",
            tone: "warn",
            steps: [
              "Live fetus, distress: caesarean",
              "Live, no distress, term: ARM and oxytocin",
              "Dead fetus: correct DIC, vaginal delivery",
              "Mild, preterm, stable: conservative",
            ],
          },
          {
            label: "Vasa praevia",
            tone: "warn",
            steps: ["Bleeding at membrane rupture", "Category-1 caesarean", "Neonatal resuscitation and transfusion"],
          },
          {
            label: "Local cause",
            tone: "good",
            steps: ["Speculum after praevia excluded", "Treat polyp or ectropion", "Pap or VIA after delivery"],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Placenta praevia versus abruption",
        columns: ["Feature", "Praevia", "Abruption"],
        rows: [
          ["Pain", "None", "Present"],
          ["Bleeding", "Bright red, recurrent", "Dark, may be concealed"],
          ["Shock", "Matches visible loss", "Out of proportion"],
          ["Uterus", "Soft, non-tender", "Tense, tender, woody"],
          ["Lie", "Malpresentation common", "Usually normal"],
          ["Fetal heart", "Usually normal", "Distress or absent"],
          ["Ultrasound", "Diagnostic", "Often normal"],
          ["DIC", "Rare", "Common in severe"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**APH**: bleeding from or into the genital tract after 24 weeks (28 in India) until birth.",
            "Affects **3-5%** of pregnancies; praevia and abruption each cause about one-third.",
            "Haemorrhage is the **largest cause** of maternal death in India.",
            "India's caesarean rate of **21.5%** (NFHS-5) is raising praevia and accreta.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Praevia**: previous caesarean, multiparity, age over 35, IVF, smoking.",
            "**Accreta** risk with praevia: 3%, 11%, 40%, 61% after 0, 1, 2, 3 caesareans.",
            "**Abruption**: pre-eclampsia, previous abruption, trauma, smoking, sudden decompression.",
            "**Vasa praevia**: velamentous cord, succenturiate lobe, IVF.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Praevia bleeds as the **lower segment** stretches and shears the placenta.",
            "Abruption: **retroplacental clot** from ruptured spiral arteries; may be concealed.",
            "Clot releases **tissue factor**, causing DIC with low fibrinogen.",
            "**Couvelaire uterus**: blood in the myometrium; still contracts, no hysterectomy needed.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "RCOG: **praevia** over the os; **low-lying** edge within 20 mm.",
            "Traditional: type I low-lying, II marginal, III partial, IV **central**.",
            "**Page grades** of abruption: 0 retrospective, 1 mild, 2 fetal distress, 3 shock and fetal death.",
            "Abruption types: **revealed, concealed**, mixed.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Praevia: **painless, causeless, recurrent** bleeding, soft uterus, malpresentation.",
            "Abruption: pain, **woody-hard** tender uterus, fetal distress, shock beyond visible loss.",
            "Vasa praevia: bleeding at **membrane rupture** with sudden fetal bradycardia.",
            "**No PV** until ultrasound excludes praevia.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Cross-match**, Hb, platelets, PT/aPTT, fibrinogen, creatinine.",
            "**Bedside clotting test**: no clot by 7 minutes means coagulopathy.",
            "**TVS** diagnoses praevia; a normal scan does not exclude abruption.",
            "**Kleihauer** test in Rh-negative women to dose anti-D.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Two **16G** lines, fluids, catheter with urine target 30 mL/h.",
            "**FFP** 15 mL/kg; cryoprecipitate if fibrinogen under 2 g/L; platelets under 75,000.",
            "**Betamethasone** 12 mg IM twice, 24 hours apart, at 24-34+6 weeks.",
            "**Anti-D** for Rh-negative women; MgSO4 neuroprotection under 32 weeks.",
            "Heavy bleeding or fetal distress: **caesarean now**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Praevia stable and preterm: **Macafee-Johnson** expectant care with blood and theatre ready.",
            "Praevia: planned **caesarean at 36-37 weeks**; PAS at 35-36 weeks in a specialist centre.",
            "Abruption with **dead fetus**: correct DIC, ARM and oxytocin for vaginal delivery.",
            "Abruption with **live distressed fetus**: emergency caesarean.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**PPH**, DIC, AKI, Sheehan syndrome, hysterectomy, maternal death.",
            "Fetal: **prematurity**, hypoxia, stillbirth, fetal anaemia in vasa praevia.",
            "Recurrence: abruption **5-15%**, praevia 2-3%.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **same day** to CEmONC by 108; JSSK covers blood and transport.",
            "Low-lying at 20 weeks: rescan by **TVS at 32 weeks**.",
            "**PMSMA** flags previous caesarean and praevia for birth planning.",
            "After big bleeds, check for **Sheehan syndrome**: no lactation, amenorrhoea.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and blood products in APH",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ringer's lactate", "1-2 L IV rapidly if shocked", "Until blood available", "Dilutional coagulopathy"],
            ["FFP", "15 mL/kg IV", "With red cells in massive bleed", "TRALI, allergy"],
            ["Cryoprecipitate", "10 units IV", "If fibrinogen under 2 g/L", "Allergy"],
            ["Betamethasone", "12 mg IM, 2 doses 24 h apart", "Once, 24-34+6 weeks", "Hyperglycaemia"],
            ["MgSO4 neuroprotection", "4 g IV, then 1 g/h", "Under 32 weeks, till birth or 24 h", "Toxicity in oliguria"],
            ["Anti-D", "500 IU or 300 microgram IM", "Within 72 h", "Rh-negative unsensitised only"],
            ["Tranexamic acid", "1 g IV over 10 min", "Repeat once after 30 min", "Thrombosis"],
          ],
        },
        {
          heading: "Praevia versus abruption",
          columns: ["Feature", "Praevia", "Abruption"],
          rows: [
            ["Pain", "Absent", "Present"],
            ["Uterus", "Soft", "Hard, tender"],
            ["Shock", "Proportional", "Disproportionate"],
            ["Fetus", "Usually well", "Distressed or dead"],
            ["Ultrasound", "Diagnostic", "Often normal"],
          ],
        },
        {
          heading: "Page grading of abruption",
          columns: ["Grade", "Mother", "Fetus"],
          rows: [
            ["0", "No symptoms; clot seen after delivery", "Well"],
            ["1", "Bleeding, mild tenderness", "Well"],
            ["2", "Tender uterus, no shock", "Distress"],
            ["3", "Shock; 3b with DIC", "Dead"],
          ],
        },
      ],
      remember: [
        "**No PV** in APH until praevia is excluded.",
        "Praevia: **painless, causeless, recurrent**.",
        "Abruption: **pain, hard uterus, distressed baby**.",
        "Shock beyond visible bleeding means **concealed** abruption.",
        "Normal scan does **not exclude** abruption.",
        "**Couvelaire** uterus is not an indication for hysterectomy.",
        "Previous caesarean plus praevia: think **accreta**.",
        "Dead fetus in abruption: **vaginal delivery** after correcting DIC.",
      ],
    },
  },
};

export default revision;
