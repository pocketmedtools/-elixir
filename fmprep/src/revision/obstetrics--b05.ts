import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-recurrent-pregnancy-loss": {
    checked: "2026-10",
    updated: [
      "ESHRE RPL guideline 2022 (published 2023): two losses define RPL; thrombophilia, TORCH and immune tests not routine",
      "RCOG Green-top 17 (2023): three losses; tissue cytogenetics from third loss; selective parental karyotype",
      "ALIFE2 trial (Lancet 2023): LMWH gives no benefit in inherited thrombophilia",
      "2023 ACR/EULAR APS classification criteria: weighted points; isolated early losses score low",
      "NICE NG126 (2021, updated 2023): vaginal progesterone 400 mg BD for bleeding with previous miscarriage",
      "ASRM uterine septum guideline (2024) versus TRUST trial (2021): septum resection contested",
    ],
    master: {
      heading: "Master revision table - recurrent pregnancy loss",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**2 or more losses before 24 weeks (ESHRE 2022)**; **3 or more (RCOG 2023)**; includes non-visualised losses; excludes ectopic and molar"],
        ["Burden", "1-3% of couples; recurrence risk **20% after 1, 28% after 2, 43% after 3**; about **50% unexplained**"],
        ["Causes (GAIT-UP)", "Genetic (aneuploidy, **translocation 2-5%**), Anatomical (**septate uterus**, cervical insufficiency), Immunological (**APS 15%**), Thyroid/endocrine, Unexplained, Personal lifestyle"],
        ["Pathophysiology", "aPL bind beta2GPI on trophoblast - poor invasion, **complement activation**, later placental thrombosis; translocation carriers make unbalanced gametes"],
        ["Classify by gestation", "Under 10 weeks: aneuploidy, APS; **16-24 weeks painless: cervical insufficiency**; fetal death after 10 weeks: APS"],
        ["History and examination", "Loss-by-loss table, thrombosis, SLE features, cervical surgery, Asherman; BMI, hirsutism, goitre, livedo, speculum"],
        ["Investigations", "**LA, aCL, anti-beta2GPI twice 12 weeks apart**; TSH + TPO; HbA1c; **3D TVS**; tissue microarray from 3rd loss; parental karyotype selectively"],
        ["Not recommended", "**Inherited thrombophilia, TORCH**, NK cells, HLA, cytokines, luteal progesterone"],
        ["APS treatment", "**Aspirin 75-150 mg OD + enoxaparin 40 mg SC OD** from positive test to 6 weeks postpartum; therapeutic LMWH if thrombosis"],
        ["Other treatment", "Cerclage at 12-14 weeks; levothyroxine for SCH; **vaginal progesterone 400 mg BD if bleeding** (PRISM); supportive care"],
        ["Avoid", "Steroids, IVIG, hCG, intralipid, lymphocyte immunisation, heparin for unexplained RPL"],
        ["Prognosis", "Unexplained RPL: **60-75% live birth** next time; treated APS 70-80%; later risk of PE, FGR, preterm birth"],
        ["Latest updates", "ESHRE 2022, RCOG 2023, **ALIFE2 2023**, ACR/EULAR APS 2023, NICE NG126 2023"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Evaluation of recurrent pregnancy loss",
        steps: [
          { label: "Confirm RPL: 2 (ESHRE) or 3 (RCOG) losses before 24 weeks", detail: "Exclude ectopic and molar pregnancies" },
          { label: "Loss-by-loss history and examination", detail: "Gestation, heartbeat, painless dilatation, thrombosis, SLE, BMI" },
          { label: "Core tests for all", detail: "LA, aCL, anti-beta2GPI; TSH + TPO; 3D transvaginal scan; HbA1c if at risk" },
          { label: "aPL positive?", tone: "decision", detail: "Repeat after 12 weeks; persistent = APS" },
          { label: "Tissue cytogenetics from 3rd loss", detail: "Unbalanced rearrangement - parental karyotype" },
          { label: "Painless mid-trimester loss?", tone: "decision", detail: "Cervical insufficiency - cerclage plan" },
          { label: "All normal: unexplained RPL", tone: "good", detail: "Supportive care; 60-75% live birth" },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment by cause",
        root: "Cause identified in RPL",
        arms: [
          { label: "Antiphospholipid syndrome", tone: "warn", steps: ["Aspirin 75-150 mg OD", "Enoxaparin 40 mg SC OD from positive test", "Continue LMWH 6 weeks postpartum"] },
          { label: "Cervical insufficiency", steps: ["History-indicated cerclage 12-14 weeks", "Or cervical length scans 16-24 weeks", "Cerclage if 25 mm or less"] },
          { label: "Uterine lesion", steps: ["Adhesiolysis for Asherman", "Myomectomy for submucous fibroid", "Septum resection contested"] },
          { label: "Parental translocation", steps: ["Genetic counselling", "Natural conception 50-70% live birth", "PGT-SR option"] },
          { label: "Unexplained", tone: "good", steps: ["Early scans and support", "Progesterone 400 mg BD vaginal if bleeding", "No heparin, steroids or IVIG"] },
        ],
      },
      {
        kind: "compare",
        heading: "Do and do not in RPL work-up",
        columns: ["Area", "Do", "Do not"],
        rows: [
          ["Thrombophilia", "Antiphospholipid antibodies twice", "Inherited thrombophilia screen"],
          ["Infection", "Treat clinical infection", "TORCH serology"],
          ["Genetics", "Tissue microarray from 3rd loss", "Karyotype every couple blindly"],
          ["Hormones", "TSH and TPO antibodies", "Luteal progesterone, routine prolactin"],
          ["Treatment", "Aspirin + LMWH for APS only", "Heparin or steroids for unexplained RPL"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ESHRE 2022**: two or more pregnancy losses before 24 weeks, consecutive or not.",
            "**RCOG 2023**: three or more losses before 24 weeks; investigate after one second-trimester loss.",
            "Affects **1-3%** of couples; sporadic miscarriage ends about 15% of pregnancies.",
            "Recurrence risk is **43% after three losses**, rising with maternal age.",
            "About **half remain unexplained** even after full investigation.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Aneuploidy** causes 50-60% of first-trimester losses, mostly sporadic.",
            "**Balanced translocation** in one partner in 2-5% of couples.",
            "**Antiphospholipid syndrome** in about 15%: the commonest treatable cause.",
            "**Septate uterus** is the commonest uterine anomaly linked to loss.",
            "**Cervical insufficiency** gives painless loss at 16-24 weeks.",
            "Thyroid disease, uncontrolled diabetes, obesity, smoking and alcohol add risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Antibodies bind **beta2-glycoprotein I** on trophoblast and impair invasion.",
            "**Complement activation** causes early loss; placental thrombosis causes later loss.",
            "Heparin blocks antibody binding and complement, not only clotting.",
            "Translocation carriers form **unbalanced gametes**, so embryos miscarry.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Record each loss: gestation, heartbeat seen, mode, and tissue karyotype.",
            "Painless dilatation with bulging membranes suggests **cervical insufficiency**.",
            "Thrombosis, rash, arthritis or early pre-eclampsia suggest **APS**.",
            "Look for BMI, hirsutism, goitre, galactorrhoea and **livedo reticularis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Lupus anticoagulant, anticardiolipin and anti-beta2GPI**, repeated after 12 weeks.",
            "**TSH and TPO antibodies**, and HbA1c if at risk.",
            "**3D transvaginal ultrasound** is the first-choice uterine imaging.",
            "Microarray of pregnancy tissue from the **third loss**.",
            "Parental karyotype only if tissue shows an **unbalanced** rearrangement.",
            "No inherited thrombophilia screen and **no TORCH** testing.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**APS**: aspirin 75-150 mg daily plus enoxaparin 40 mg SC daily from a positive test.",
            "Continue LMWH for **6 weeks postpartum**.",
            "Bleeding with a previous loss: **vaginal progesterone 400 mg twice daily** until 16 weeks.",
            "Subclinical hypothyroidism: **levothyroxine** if TSH is over 10; if milder, repeat, then consider up to the first trimester. Not for TPO antibodies alone.",
            "Unexplained: **supportive care** and early reassurance scans.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Cerclage** at 12-14 weeks after three cervical mid-trimester losses.",
            "Ultrasound-indicated cerclage if cervix **25 mm or less** before 24 weeks.",
            "Hysteroscopic surgery for Asherman, fibroids; septum resection is **contested**.",
            "Refractory APS: therapeutic LMWH, **hydroxychloroquine** or low-dose prednisolone.",
            "Avoid steroids, IVIG, hCG and heparin for unexplained loss.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Later pregnancies risk **pre-eclampsia, FGR, preterm birth** and stillbirth.",
            "Admit heavy bleeding, sepsis, or pain with an **empty uterus**.",
            "APS with leg swelling or chest pain suggests **thrombosis**.",
            "Screen for **depression and anxiety** after repeated loss.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ALIFE2 2023**: heparin does not help inherited thrombophilia.",
            "**ACR/EULAR 2023** APS criteria weight placental disease over early loss.",
            "**RCOG 2023** and **ESHRE 2022** both drop routine thrombophilia and immune tests.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in recurrent pregnancy loss",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Aspirin", "75-150 mg orally OD", "Preconception to 36 weeks", "Bleeding, dyspepsia"],
            ["Enoxaparin", "40 mg SC OD (1 mg/kg BD if thrombosis)", "Positive test to 6 weeks postpartum", "Bleeding, HIT; stop 12-24 h before regional block"],
            ["Micronised progesterone", "400 mg vaginally BD", "From bleeding to 16 weeks", "Discharge; no benefit without bleeding"],
            ["Dydrogesterone", "10 mg orally BD", "Until 12-20 weeks", "Weak evidence"],
            ["Levothyroxine", "25-50 microgram OD", "Titrate TSH under 2.5", "Separate from iron and calcium"],
            ["Hydroxychloroquine", "200 mg orally BD", "Refractory APS, SLE", "Retinopathy with long use"],
          ],
        },
        {
          heading: "Cause, test and treatment",
          columns: ["Cause", "Key test", "Treatment"],
          rows: [
            ["APS", "aPL panel twice, 12 weeks apart", "Aspirin + LMWH"],
            ["Translocation", "Tissue microarray, parental karyotype", "Counselling, PGT-SR"],
            ["Septate uterus", "3D ultrasound", "Septum resection (debated)"],
            ["Cervical insufficiency", "History, cervical length", "Cerclage"],
            ["Thyroid", "TSH, TPO antibodies", "Levothyroxine"],
            ["Unexplained", "Normal work-up", "Supportive care"],
          ],
        },
        {
          heading: "Sydney APS criteria (obstetric)",
          columns: ["Domain", "Criterion"],
          rows: [
            ["Early loss", "3 or more unexplained consecutive losses under 10 weeks"],
            ["Fetal death", "1 or more unexplained death of a normal fetus at or after 10 weeks"],
            ["Preterm birth", "Before 34 weeks for severe pre-eclampsia or placental insufficiency"],
            ["Laboratory", "LA, aCL over 40 units or anti-beta2GPI above 99th centile, twice 12 weeks apart"],
          ],
        },
      ],
      remember: [
        "**ESHRE 2, RCOG 3** - quote both definitions.",
        "Causes mnemonic **GAIT-UP**: Genetic, Anatomical, Immunological, Thyroid, Unexplained, Personal.",
        "APS needs **two positive tests 12 weeks apart**.",
        "**Aspirin plus LMWH** for APS only - not for thrombophilia (ALIFE2).",
        "Progesterone helps with **bleeding plus previous loss** (PRISM), not otherwise (PROMISE).",
        "**No TORCH** in RPL work-up.",
        "Painless mid-trimester loss: **cerclage at 12-14 weeks**.",
      ],
    },
  },

  "obstetrics-perinatal-mental-health": {
    checked: "2026-10",
    updated: [
      "ACOG Clinical Practice Guidelines No. 4 and 5 (2023): screen antenatally and postpartum; bipolar screen before SSRI",
      "FDA approval of zuranolone (2023): first oral drug for postpartum depression",
      "USPSTF 2023: anxiety screening includes pregnant and postpartum women",
      "WHO 2022 guide on integrating perinatal mental health into maternal and child health services",
      "DSM-5-TR (2022) and ICD-11 (2022) peripartum specifiers",
      "Tele-MANAS (2022) and National Suicide Prevention Strategy (2022) as Indian referral routes",
      "MHRA 2024 valproate restrictions",
    ],
    master: {
      heading: "Master revision table - perinatal mental health",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Psychiatric illness from **conception to 12 months after birth**; DSM-5-TR peripartum onset within 4 weeks; ICD-11 6E20/6E21 within 6 weeks"],
        ["Burden", "Blues **50-80%**; PPD **10-20%** (India about **22%**, Bull WHO 2017); psychosis **1-2 per 1000**; suicide a leading late maternal death"],
        ["Risk factors", "**Antenatal depression** (strongest), past depression, poor support, IPV, female infant when son desired, NICU baby; psychosis - **bipolar (20-25%)**, previous puerperal psychosis (50%)"],
        ["Pathophysiology", "Fall of oestrogen, progesterone and **allopregnanolone** (GABA-A); HPA blunting; sleep loss; postpartum thyroiditis"],
        ["Classification", "Blues (day 3-5, under 2 weeks) - depression (5 of 9 symptoms, 2 weeks) - psychosis (abrupt, within 2 weeks); anxiety, OCD, PTSD, tokophobia"],
        ["Clinical features", "Low mood, anhedonia, guilt, poor bonding, somatic complaints; psychosis - mania, delusions about baby, confusion"],
        ["Screening", "**Whooley questions**; **EPDS 10 possible, 13 probable, item 10 urgent**; PHQ-9, GAD-7; MDQ for bipolar"],
        ["Investigations", "Hb, **TSH**, glucose, sodium, calcium; psychosis - sepsis screen, drug screen, MRI/MRV if neuro signs"],
        ["Treatment - depression", "CBT, IPT, Thinking Healthy; **sertraline 25-50 mg up to 200 mg** for moderate-severe; continue 6-12 months"],
        ["Treatment - psychosis", "**Admit (mother-baby unit)**; olanzapine or quetiapine, lithium, lorazepam; **ECT** for catatonia or high risk"],
        ["Special groups", "**No valproate**; lithium levels 4-weekly then weekly from 36 weeks, **stop at labour**; prophylaxis right after birth in bipolar"],
        ["Complications", "Suicide, infanticide, poor bonding, infant stunting; recurrence PPD 30%, psychosis 50%"],
        ["Programme link", "DMHP, **Tele-MANAS 14416**, NSPS 2022, **MHCA 2017** - child under 3 not separated"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Screening and stepped care for perinatal depression",
        steps: [
          { label: "Screen at booking, late pregnancy and postnatal visits", detail: "Whooley questions or EPDS" },
          { label: "EPDS 10 or more, or Whooley positive?", tone: "decision", detail: "Full assessment: PHQ-9, history, MSE" },
          { label: "Risk check: item 10, harm to baby, psychosis", tone: "warn", detail: "Any present - same-day psychiatry" },
          { label: "Exclude organic causes", detail: "Hb, TSH, glucose, electrolytes" },
          { label: "Mild-moderate: psychological therapy", detail: "CBT, IPT, behavioural activation, Thinking Healthy" },
          { label: "Moderate-severe: add sertraline", detail: "25-50 mg, titrate to 50-200 mg; screen for bipolar first" },
          { label: "Review 1-2 weeks, then 2-4 weekly", tone: "good", detail: "Repeat EPDS/PHQ-9; continue 6-12 months after remission" },
        ],
      },
      {
        kind: "compare",
        heading: "Blues, depression and psychosis",
        columns: ["Feature", "Blues", "Depression", "Psychosis"],
        rows: [
          ["Incidence", "50-80%", "10-20%", "1-2 per 1000"],
          ["Onset", "Day 3-5", "Up to 12 months", "Abrupt, within 2 weeks"],
          ["Insight", "Kept", "Kept", "Lost"],
          ["Key risk", "None", "Antenatal depression", "Bipolar disorder"],
          ["Treatment", "Reassure", "Therapy plus sertraline", "Admit, antipsychotic, lithium, ECT"],
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation of care by severity",
        steps: [
          { label: "Blues: reassurance and family support", detail: "Review at 2 weeks" },
          { label: "Mild depression: guided self-help, CBT", detail: "ASHA or peer-delivered Thinking Healthy" },
          { label: "Moderate-severe: therapy plus SSRI", detail: "Sertraline first in breastfeeding" },
          { label: "Non-response or bipolar: psychiatrist", detail: "Mood stabiliser or antipsychotic" },
          { label: "Psychosis or suicidal: admit", tone: "warn", detail: "Mother-baby unit, antipsychotic, lithium, ECT" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Perinatal period** runs from conception to 12 months after birth.",
            "**Postpartum blues** affects 50-80% of mothers.",
            "**Postpartum depression** affects about 22% of Indian mothers.",
            "**Postpartum psychosis** affects 1-2 per 1000 deliveries.",
            "Suicide is a leading cause of **late maternal death**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Antenatal depression** is the strongest predictor of postpartum depression.",
            "Past depression, poor support, **intimate partner violence** and unplanned pregnancy add risk.",
            "In India, a **girl baby when a son was wanted** raises risk.",
            "**Bipolar disorder** gives a 20-25% risk of postpartum psychosis.",
            "Hormone fall, **allopregnanolone** withdrawal and sleep loss are the biology.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Blues: tearful and labile from **day 3-5**, settles by 2 weeks.",
            "Depression: low mood, **anhedonia**, guilt, insomnia, poor bonding for 2 weeks or more.",
            "Indian women often present with **somatic complaints** like fatigue and aches.",
            "Psychosis: abrupt **mania, delusions about the baby**, confusion, lost insight.",
            "Perinatal OCD: unwanted harm thoughts the mother **resists**; insight is kept.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Screen everyone with **Whooley questions** or EPDS.",
            "**EPDS 10** possible, **13** probable depression.",
            "Any positive answer on **item 10** needs same-day risk assessment.",
            "Check **Hb and TSH**; postpartum thyroiditis mimics depression.",
            "In psychosis, exclude **sepsis, eclampsia, CVT and PRES** first.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Blues need only **reassurance** and review at 2 weeks.",
            "Mild-moderate depression: **CBT, IPT** or behavioural activation.",
            "Moderate-severe: **sertraline 25-50 mg**, up to 200 mg daily.",
            "Screen for **bipolar disorder** before any antidepressant.",
            "Continue treatment **6-12 months** after remission.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit psychosis, **suicidal plans** or thoughts of harming the baby.",
            "Prefer a **mother-baby unit** to keep bonding and breastfeeding.",
            "Use **olanzapine or quetiapine**, with lithium for mania.",
            "**ECT** is safe and fastest for catatonia or high suicide risk.",
            "MHCA 2017: a child under 3 should not be **separated** from the mother.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Never valproate** in women who could become pregnant.",
            "Lithium: levels every 4 weeks, weekly from 36 weeks, **stop at labour onset**.",
            "Bipolar women: start **prophylaxis right after delivery**.",
            "SSRIs late in pregnancy: small **PPHN** risk and neonatal adaptation symptoms.",
            "Sertraline, olanzapine and quetiapine are **compatible with breastfeeding**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Untreated illness risks **suicide and infanticide**.",
            "Infants face poor bonding, early weaning and **stunting**.",
            "Recurrence: depression about **30%**, psychosis about **50%**.",
            "Red flag: sudden confusion or delusions in the **first 2 weeks**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACOG 2023**: screen antenatally and postpartum, bipolar screen before SSRIs.",
            "**Zuranolone** (FDA 2023): oral 14-day neurosteroid course, not in India.",
            "**USPSTF 2023** adds anxiety screening in pregnancy and postpartum.",
            "**Tele-MANAS 14416** (2022) is India's mental health helpline.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in perinatal mental illness",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "25-50 mg orally OD, up to 200 mg", "6-12 months after remission", "Nausea, insomnia; preferred in breastfeeding"],
            ["Escitalopram", "5-10 mg orally OD, max 20 mg", "6-12 months after remission", "QT prolongation at high dose"],
            ["Zuranolone", "50 mg orally each evening", "14 days", "Sedation; not in India"],
            ["Olanzapine", "5-10 mg at night, max 20 mg", "Months after remission", "Weight gain, GDM, sedation"],
            ["Quetiapine", "Titrate to 300-600 mg/day", "Months after remission", "Sedation, postural hypotension"],
            ["Lithium", "Level 0.6-0.8 mmol/L", "Long term; stop at labour onset", "Toxicity, hypothyroidism; infant monitoring"],
            ["Lorazepam", "0.5-2 mg orally or IM", "Days only", "Sedation, floppy infant"],
          ],
        },
        {
          heading: "Postpartum disorders compared",
          columns: ["Feature", "Blues", "Depression", "Psychosis"],
          rows: [
            ["Incidence", "50-80%", "10-20%", "1-2 per 1000"],
            ["Onset", "Day 3-5", "Pregnancy to 12 months", "Within 2 weeks"],
            ["Duration", "Under 2 weeks", "Months", "Weeks to months"],
            ["Insight", "Kept", "Kept", "Lost"],
            ["Treatment", "Reassure", "Therapy plus SSRI", "Admit, antipsychotic, lithium"],
          ],
        },
        {
          heading: "Screening tools",
          columns: ["Tool", "Cut-off", "Use"],
          rows: [
            ["Whooley questions", "Yes to either", "First-contact screen"],
            ["EPDS", "10 possible, 13 probable; item 10 urgent", "Antenatal and postnatal"],
            ["PHQ-9", "10 or more", "Severity and follow-up"],
            ["GAD-7", "10 or more", "Anxiety"],
            ["MDQ", "7 or more with impairment", "Bipolar before SSRI"],
          ],
        },
      ],
      remember: [
        "Blues **day 3-5, gone by 2 weeks**; longer means depression.",
        "Psychosis is **bipolar until proved otherwise**.",
        "**EPDS 10 / 13 / item 10.**",
        "**Sertraline** in breastfeeding.",
        "**Stop lithium at labour**, restart after birth with a 24-hour level.",
        "**No valproate** in women of child-bearing potential.",
        "Check **TSH** in every postpartum depression.",
      ],
    },
  },
};

export default revision;
