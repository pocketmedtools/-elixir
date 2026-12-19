import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-fetal-wellbeing": {
    checked: "2026-10",
    updated: [
      "Saving Babies' Lives Care Bundle v3 (2023): CTG within 2 hours of RFM, no induction for RFM alone before 39 weeks",
      "NICE NG229 (2022): fetal monitoring in labour with holistic risk assessment; intermittent auscultation for low risk",
      "ACOG Practice Bulletin 229 and Committee Opinion 828 (2021): test criteria, false-negative rates, indication-wise start of testing",
      "ISUOG Doppler Practice Guidelines (2021) and ISUOG FGR (2020): Doppler technique, CPR, DV and STV delivery triggers",
      "WHO preterm birth recommendations (2022): steroids at 24-34 weeks, MgSO4 neuroprotection before 32 weeks",
      "NICE NG201 (2021): no routine formal fetal movement counting or routine antenatal CTG in low-risk women",
    ],
    master: {
      heading: "Fetal well-being assessment: what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Tests to find the fetus at risk of hypoxia or stillbirth: movements, NST, BPP, liquor, Doppler"],
        ["Burden", "1.9 million stillbirths a year worldwide; India has the highest number; INAP target single-digit SBR by 2030"],
        ["Who to test", "Hypertension, diabetes on drugs, FGR, post-term 41 weeks, previous stillbirth, BMI 35+, age 40+, recurrent RFM"],
        ["Physiology", "Quickening 18-20 weeks (16-18 in multigravida); movements plateau at 32 weeks; sleep cycles 20-40 min"],
        ["Hypoxia hierarchy", "First to appear, last to go: tone lost last, NST reactivity lost first; liquor is the chronic marker"],
        ["Fetal movement counting", "Cardiff 10 in 12 h (now 10 in 2 h); Sadovsky 3 in 1 h after meal; any reduction from usual pattern matters"],
        ["NST", "Reactive: 2 accelerations of 15 bpm x 15 s in 20 min (10 x 10 before 32 weeks); extend to 40 min"],
        ["BPP", "5 variables x 2 in 30 min; 8-10 normal, 6 equivocal, 4 or less abnormal; oligohydramnios needs action"],
        ["Liquor", "Oligohydramnios = SDP under 2 cm (preferred) or AFI 5 cm or less"],
        ["Doppler", "UA PI up, AEDF, REDF; MCA PI down and CPR low; DV a-wave absent; MCA PSV over 1.5 MoM = anaemia"],
        ["RFM pathway", "Handheld Doppler, CTG within 2 h if 28 weeks+, scan within 24 h if risk factors or recurrent"],
        ["Abnormal test", "Admit, left lateral, steroids under 34 weeks, MgSO4 under 32 weeks, deliver at NICU centre"],
        ["FGR delivery timing", "Raised UA PI 37 weeks; AEDF 33-34 weeks; REDF 30-32 weeks; abnormal DV after steroids"],
        ["Latest", "SBL v3 2023, NICE NG229 2022, ACOG 2021, ISUOG 2020-21, WHO preterm 2022"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Woman reports reduced fetal movements",
        steps: [
          { label: "Same-day assessment, do not wait", detail: "History: duration, recurrence, risk factors, drugs, pain, bleeding" },
          { label: "BP, urine protein, SFH, handheld Doppler", detail: "Compare with maternal pulse; no heart heard: real-time ultrasound" },
          { label: "Gestation?", tone: "decision", detail: "Under 24 weeks: Doppler only; 24-28 weeks: Doppler, test by risk" },
          { label: "28 weeks or more: CTG for 20 minutes", detail: "Ideally within 2 hours of presentation" },
          { label: "Abnormal CTG or FH absent", tone: "warn", detail: "Admit, senior review, BPP and Doppler, deliver as indicated" },
          { label: "Normal CTG but risk factors, SFH lag or recurrence", tone: "decision", detail: "Ultrasound within 24 h: EFW, SDP, UA Doppler" },
          { label: "All normal: reassure and safety-net", tone: "good", detail: "Side sleeping; return at once if reduced again; no IOL for RFM alone before 39 weeks" },
        ],
      },
      {
        kind: "ladder",
        heading: "Doppler deterioration and delivery in FGR",
        steps: [
          { label: "UA PI over 95th centile, forward flow", detail: "Weekly Doppler; deliver at 37 weeks" },
          { label: "MCA PI low, CPR under 5th centile", detail: "Brain-sparing; closer testing, deliver at or before term" },
          { label: "UA absent end-diastolic flow", tone: "warn", detail: "Admit; Doppler 2-3 times a week; deliver 33-34 weeks" },
          { label: "UA reversed end-diastolic flow", tone: "warn", detail: "Steroids, MgSO4 under 32 weeks; deliver 30-32 weeks by CS" },
          { label: "DV a-wave absent or reversed, STV under 3 ms", tone: "warn", detail: "Imminent acidaemia; deliver after steroids if viable" },
        ],
      },
      {
        kind: "compare",
        heading: "NST versus BPP versus CST",
        columns: ["Feature", "NST", "BPP", "CST"],
        rows: [
          ["Measures", "FHR accelerations", "4 acute markers plus liquor", "FHR response to contractions"],
          ["Normal", "Reactive: 2 x 15 bpm x 15 s in 20 min", "8-10/10", "Negative: no late decelerations"],
          ["Time", "20-40 min", "30 min ultrasound plus NST", "Until 3 contractions in 10 min"],
          ["False-negative per 1000", "1.9", "0.8", "0.3"],
          ["Limitation", "Over 50% false positive", "Needs ultrasound skill", "Contraindicated in praevia, classical CS, PPROM"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Fetal surveillance** uses tests to find the fetus at risk of **hypoxia or stillbirth** in time to act.",
            "About **1.9 million stillbirths** happen worldwide each year; **India has the largest number**.",
            "The **India Newborn Action Plan** targets a **single-digit stillbirth rate** by 2030.",
            "**Reduced fetal movements** are reported by 5-15% of women; about a quarter have a poor outcome.",
            "Up to **half of stillbirths** are preceded by a fall in movements.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Test women with **hypertension, diabetes on drugs, FGR**, previous stillbirth or post-term pregnancy.",
            "Also test **BMI 35 or more**, age 40 or more, monochorionic twins and Rh alloimmunisation.",
            "**Supine going-to-sleep** after 28 weeks roughly doubles late stillbirth risk; advise **side sleeping**.",
            "Low-risk women need **no routine CTG or umbilical Doppler**, only movement awareness.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Quickening** is felt at 18-20 weeks in a primigravida and 16-18 weeks in a multigravida.",
            "Movements **plateau at 32 weeks** and do **not** decrease near term.",
            "Fetal **sleep cycles last 20-40 minutes**, rarely over 90 minutes.",
            "Hypoxia rule: **first to appear, last to disappear**; tone is lost last, NST reactivity first.",
            "Chronic hypoxia causes **brain-sparing**, low fetal urine output and **oligohydramnios**.",
            "Placental damage raises **umbilical artery resistance**, then causes absent and reversed diastolic flow.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask how long movements have been reduced and whether this is a **repeat episode**.",
            "Ask about **steroids, MgSO4, opioids and sedatives**, which quieten the fetus.",
            "Ask about **pain, bleeding, fever and leaking**, which suggest abruption or infection.",
            "Check **BP, urine protein and SFH**; an SFH lag suggests FGR.",
            "Listen to the heart and **compare with the maternal pulse** to avoid false reassurance.",
            "IUFD signs on imaging: **Spalding**, **Robert** and **Deuel halo** signs.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Reactive NST**: 2 accelerations of 15 bpm for 15 seconds in 20 minutes; under 32 weeks use 10 x 10.",
            "A **non-reactive NST** is often sleep; extend to 40 minutes or use **vibroacoustic stimulation**.",
            "**BPP** scores NST, breathing, movement, tone and liquor, 2 or 0 each, over 30 minutes.",
            "**Oligohydramnios** is SDP under 2 cm; prefer **SDP over AFI**.",
            "**Sinusoidal CTG** means severe **fetal anaemia**; check Kleihauer and MCA PSV.",
            "False-negative per 1000: **CST 0.3, BPP 0.8, NST 1.9**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Assess RFM **the same day**; never tell her to wait until tomorrow.",
            "At 28 weeks or more do a **CTG within 2 hours**.",
            "Scan **within 24 hours** if risk factors, SFH lag or recurrent RFM.",
            "All normal: **reassure**, advise side sleeping, and return at once if it recurs.",
            "Do **not induce for RFM alone** before 39 weeks.",
            "High-risk women: **NST or modified BPP weekly or twice weekly** from 32 weeks.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for an **abnormal CTG**, BPP 4 or less, or umbilical **AEDF or REDF**.",
            "Give **dexamethasone 6 mg IM 12-hourly x 4** if birth is likely before 34 weeks.",
            "Give **MgSO4 4 g IV then 1 g/hour** if birth is planned before 32 weeks.",
            "Deliver FGR at **37 weeks** for raised PI, **33-34 weeks** for AEDF, **30-32 weeks** for REDF.",
            "Prefer **caesarean** for AEDF, REDF or a pathological CTG; deliver where a **NICU** exists.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes on drugs** and chronic hypertension: start testing at **32 weeks**.",
            "**Post-term**: twice-weekly NST plus liquor from **41 weeks**, and offer induction.",
            "**BMI 40 or more**: weekly testing from 34 weeks; age 40 or more from 36 weeks.",
            "**Steroids** reduce variability and BPP for 2-3 days; do not over-react.",
            "Without CTG, use **SFH, auscultation and early referral** for a scan.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer the **same day** for RFM, no heart heard, bleeding or BP 140/90 or more.",
            "A normal test is reassuring for **about one week** only, so repeat it.",
            "Serial growth scans should be **2-3 weeks apart**.",
            "**JSSK** covers free transport, scans and delivery; PMSMA tracks high-risk women.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Saving Babies' Lives v3 (2023)**: CTG within 2 hours, no RFM-only induction before 39 weeks.",
            "**NICE NG229 (2022)**: holistic risk assessment with CTG; intermittent auscultation for low risk.",
            "**ACOG 2021**: updated NST, BPP and CST criteria and testing schedule by indication.",
            "**ISUOG 2020-2021**: Doppler technique, CPR and DV as delivery triggers in FGR.",
            "**AFFIRM 2018**: movement awareness packages did not reduce stillbirth but increased intervention.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs when fetal well-being is threatened",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Dexamethasone", "6 mg IM 12-hourly", "4 doses, 24-34 weeks", "Hyperglycaemia; transient fall in FHR variability and BPP"],
            ["Betamethasone", "12 mg IM 24-hourly", "2 doses", "As dexamethasone"],
            ["Magnesium sulphate", "4 g IV over 20-30 min, then 1 g/hour", "Up to 24 hours, under 32 weeks", "Respiratory depression, areflexia; calcium gluconate antidote"],
            ["Terbutaline", "0.25 mg SC", "Single dose for tachysystole", "Tachycardia, hyperglycaemia; avoid in heart disease"],
            ["Nifedipine", "20 mg oral, then 10-20 mg 4-6 hourly", "Up to 48 hours", "Hypotension, headache, flushing"],
            ["Aspirin", "150 mg oral at night", "12-16 weeks to 36 weeks", "Bleeding; avoid in peptic ulcer"],
          ],
        },
        {
          heading: "BPP scoring and action",
          columns: ["Component", "2 points", "Score and action"],
          rows: [
            ["NST", "Reactive", "8-10: normal, routine repeat"],
            ["Breathing", "1 episode of 30 s or more", "6: equivocal, repeat in 24 h or deliver at term"],
            ["Movements", "3 or more in 30 min", "4: abnormal, consider delivery"],
            ["Tone", "1 extension with return to flexion", "0-2: deliver urgently"],
            ["Liquor", "SDP over 2 cm", "Oligohydramnios: evaluate whatever the score"],
          ],
        },
        {
          heading: "Differential of reduced movements or non-reactive NST",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["Fetal sleep", "Low risk, quiet trace", "Extend to 40 min, vibroacoustic stimulation"],
            ["Drugs", "Steroids, MgSO4, sedatives", "Drug history, repeat later"],
            ["FGR", "SFH lag, hypertension", "EFW, SDP, UA Doppler"],
            ["Fetal anaemia", "Sinusoidal CTG, Rh negative", "Kleihauer, MCA PSV over 1.5 MoM"],
            ["Abruption", "Pain, tense uterus, bleeding", "Clinical, CTG decelerations"],
            ["IUFD", "No heart heard", "Real-time ultrasound"],
          ],
        },
      ],
      remember: [
        "**2 x 15 x 15 in 20** defines a reactive NST.",
        "**First to appear, last to disappear**: tone is lost last.",
        "**Liquor is the chronic marker** of the BPP.",
        "**Movements do not slow near term.**",
        "**CST 0.3, BPP 0.8, NST 1.9** false-negative per 1000.",
        "**Raised PI 37, AEDF 34, REDF 32** weeks for FGR delivery.",
        "**Sinusoidal means anaemia.**",
      ],
    },
  },
};

export default revision;
