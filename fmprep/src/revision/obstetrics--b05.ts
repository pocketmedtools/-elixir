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
            "Subclinical hypothyroidism: **levothyroxine**, target TSH under 2.5.",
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
};

export default revision;
