import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-erectile-dysfunction": {
    checked: "2026-10",
    updated: [
      "EAU Sexual and Reproductive Health 2025: patient-centred (not stepwise) approach; Li-ESWT weak recommendation for mild vasculogenic ED; no PRP or stem cells outside trials.",
      "ESC 2021 Prevention: assess cardiovascular risk factors and CVD symptoms in every man with ED.",
      "ADA Standards of Care 2025: screen diabetic men for sexual dysfunction; morning testosterone if hypogonadism suspected.",
      "TRAVERSE 2023 and FDA labelling 2025: testosterone non-inferior for MACE in hypogonadal men; more AF, AKI and PE.",
      "AHA/ACC 2023 chronic coronary disease: PDE5 inhibitors never with nitrates; sex reasonable in stable patients.",
    ],
    master: {
      heading: "Erectile dysfunction on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Persistent or recurrent inability to attain or maintain an erection sufficient for satisfactory sexual performance, for at least 3 months"],
        ["Epidemiology", "MMAS: 52% of men aged 40-70; 35-75% of diabetics, 10-15 years earlier; India: hospital-based studies only, late presentation, Dhat syndrome"],
        ["Causes", "Vasculogenic (commonest), neurogenic, endocrine (low testosterone, prolactin), drugs (thiazides, beta-blockers, SSRIs, antipsychotics, 5-ARIs), psychogenic; mixed commonest"],
        ["Mechanism", "NO from nerves and endothelium, cGMP rises, smooth muscle relaxes, veno-occlusion traps blood; PDE5 breaks cGMP down"],
        ["CV link", "Shared endothelial dysfunction; artery size 1-2 mm penile vs 3-4 mm coronary; ED precedes CAD by 2-5 years"],
        ["Grading", "IIEF-5: 22-25 none, 17-21 mild, 12-16 mild-moderate, 8-11 moderate, 5-7 severe; EHS 0-4"],
        ["History", "ED vs libido vs ejaculation; onset; situational; morning erections; nitrates; CV symptoms; mood; partner"],
        ["Examination", "BMI, waist, BP, pulses, testes, gynaecomastia, penile plaque, DRE over 50, bulbocavernosus reflex"],
        ["Investigations", "HbA1c, fasting lipids, morning testosterone (repeat with LH, prolactin), TSH, creatinine, PSA, ECG; Doppler PSV under 25 arterial, EDV over 5 venous"],
        ["First line", "Lifestyle, risk-factor control, change culprit drugs; PDE5i (sildenafil 50 mg, tadalafil 10-20 mg or 5 mg daily); psychosexual therapy"],
        ["Second / third line", "Intracavernosal alprostadil 5-20 mcg, intraurethral/topical alprostadil, vacuum device; penile prosthesis"],
        ["Contraindications", "Nitrates, nicorandil, riociguat; Princeton high risk; 24 h (sildenafil) or 48 h (tadalafil) nitrate gap"],
        ["Princeton III", "Low risk: treat; intermediate: stress test; high risk: defer sex until stabilised"],
        ["Emergencies", "Priapism over 4 h (aspirate, phenylephrine); penile fracture (surgery); chest pain on PDE5i (no nitrate)"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Man with ED in the OPD: work-up",
        steps: [
          { label: "Confirm it is ED", detail: "Not premature ejaculation or low libido; grade with IIEF-5" },
          { label: "History and examination", detail: "Onset, morning erections, drugs (nitrates), CV symptoms, mood, testes, pulses, penis" },
          { label: "Red flags?", detail: "Priapism, chest pain, visual loss, neuro deficit, pituitary symptoms", tone: "decision" },
          { label: "Yes: urgent referral or emergency care", tone: "warn" },
          { label: "Baseline tests", detail: "HbA1c, fasting lipids, morning testosterone, CV risk score; LH, prolactin if low T" },
          { label: "Princeton III cardiac risk", detail: "Low treat; intermediate stress test; high defer", tone: "decision" },
          { label: "Treat ED and risk factors together", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder (patient-centred, EAU 2025)",
        steps: [
          { label: "Lifestyle and risk factors", detail: "Weight loss, exercise about 160 min/week, stop smoking, control DM, BP, lipids; change culprit drugs" },
          { label: "Oral PDE5 inhibitor", detail: "Sildenafil 50 mg (25-100) 1 h before; tadalafil 10-20 mg or 5 mg daily; 4-6 attempts at max dose", tone: "good" },
          { label: "Add psychosexual therapy / testosterone", detail: "CBT, sensate focus; testosterone only if hypogonadism confirmed" },
          { label: "Alprostadil or vacuum device", detail: "Intracavernosal 5-20 mcg (first dose in clinic); intraurethral or topical; vacuum ring under 30 min" },
          { label: "Penile prosthesis", detail: "Malleable or inflatable; satisfaction over 90%", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Psychogenic versus organic ED",
        columns: ["Feature", "Psychogenic", "Organic"],
        rows: [
          ["Onset", "Sudden", "Gradual"],
          ["Pattern", "Situational", "All situations"],
          ["Morning erections", "Preserved", "Lost"],
          ["Age", "Usually under 40", "Usually over 40"],
          ["Risk factors", "Anxiety, depression, conflict", "Diabetes, hypertension, smoking, drugs"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**ED** is persistent inability to get or keep an erection good enough for satisfactory sex, for **3 months** or more.",
            "**MMAS**: some degree of ED in **52%** of men aged 40-70.",
            "In **diabetes** ED is three times commoner and starts 10-15 years earlier.",
            "India has no national survey; men often present late after **'sex clinics'** or herbal tonics.",
            "ED is a **sentinel of heart disease**, preceding coronary symptoms by **2-5 years**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "About **80%** is organic or mixed; **vasculogenic** disease is the commonest cause.",
            "Neurogenic: **diabetic neuropathy**, spinal cord injury, radical prostatectomy.",
            "Endocrine: **low testosterone**, high prolactin, thyroid disease.",
            "Drugs: **thiazides**, beta-blockers, spironolactone, SSRIs, antipsychotics, 5-ARIs, opioids, alcohol.",
            "Psychogenic: performance anxiety, depression, relationship conflict, **Dhat syndrome**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Sexual stimulation releases **nitric oxide**, which raises **cGMP** and relaxes cavernosal smooth muscle.",
            "Filled sinusoids compress subtunical veins: the **veno-occlusive mechanism**.",
            "**PDE5** breaks down cGMP; PDE5 inhibitors need sexual stimulation to work.",
            "**Artery-size hypothesis**: penile arteries 1-2 mm narrow before coronary arteries 3-4 mm.",
            "Nocturnal erections in **REM sleep** persist in psychogenic ED.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Separate **ED from low libido** and premature ejaculation.",
            "Sudden, situational ED with **morning erections** suggests psychogenic cause.",
            "Grade with **IIEF-5**: 5-7 severe, 8-11 moderate, 12-16 mild-moderate, 17-21 mild.",
            "Always ask about **nitrates**, chest pain and exercise tolerance.",
            "Examine BP, waist, **pulses**, testes, gynaecomastia, penile plaque, and DRE over 50.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Every man: **HbA1c**, fasting lipids, **morning testosterone** and a CV risk score.",
            "Low testosterone: repeat with **LH and prolactin**; EAU cut-off about **12 nmol/L**.",
            "PSA over 50 or before testosterone; ECG if cardiac symptoms.",
            "**Penile Doppler**: PSV under 25 cm/s means arterial disease; EDV over 5 cm/s means venous leak.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Lifestyle: **weight loss**, about 160 minutes of exercise weekly, stop smoking.",
            "Control diabetes, BP and lipids; swap culprit drugs, for example thiazide to **ARB**.",
            "**Sildenafil** 50 mg one hour before sex; range 25-100 mg; empty stomach.",
            "**Tadalafil** 10-20 mg on demand, lasts 36 hours, or **5 mg daily**.",
            "Allow **4-6 attempts** at the maximum dose before calling it a failure.",
            "**Never with nitrates**: wait 24 hours after sildenafil, 48 hours after tadalafil.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Testosterone** only for confirmed hypogonadism; check haematocrit and PSA.",
            "**Intracavernosal alprostadil** 5-20 mcg, first dose given in clinic.",
            "Vacuum device, intraurethral or topical alprostadil if needles are refused.",
            "**Penile prosthesis** when all else fails; satisfaction over 90%.",
            "Psychosexual therapy plus PDE5 inhibitor for psychogenic or mixed ED.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: lower response; use maximum dose or daily tadalafil.",
            "**CKD**: sildenafil 25 mg start if CrCl under 30; avoid daily tadalafil.",
            "**Ritonavir**: sildenafil 25 mg per 48 hours, tadalafil 10 mg per 72 hours.",
            "**Stable heart disease**: sex equals 3-5 METs; PDE5 inhibitors safe without nitrates.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Priapism over 4 hours**: emergency aspiration and phenylephrine.",
            "Sudden **visual or hearing loss** on PDE5 inhibitor: stop drug, refer urgently.",
            "Chest pain on PDE5 inhibitor: treat as ACS, but **no nitrates**.",
            "ED with headache and field defect suggests **pituitary tumour**.",
            "**Penile fracture** with snap and swelling needs emergency surgery.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **4-6 weeks** after starting a PDE5 inhibitor, then every 6-12 months.",
            "Refer **urology** for PDE5 failure, Peyronie's, trauma or prosthesis.",
            "Refer **cardiology** for Princeton intermediate or high risk.",
            "**ESC 2021**: assess CV risk in every man with ED.",
            "**EAU 2025**: Li-ESWT weakly recommended for mild vasculogenic ED.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for erectile dysfunction",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sildenafil", "50 mg oral 1 h before (25-100 mg)", "4-5 h; once in 24 h", "Headache, flushing, blue vision; no nitrates for 24 h"],
            ["Tadalafil", "10-20 mg oral on demand, or 5 mg daily", "Up to 36 h", "Back pain, myalgia; no nitrates for 48 h"],
            ["Vardenafil", "10 mg oral 1 h before (5-20 mg)", "4-5 h", "Headache; QT caution; no nitrates"],
            ["Avanafil", "100 mg oral 15-30 min before (50-200 mg)", "About 6 h", "Headache, flushing; no nitrates"],
            ["Alprostadil", "5-20 mcg intracavernosal; first dose in clinic", "Up to 3 times a week", "Pain, fibrosis, priapism"],
            ["Testosterone", "Gel 50 mg daily or undecanoate 1000 mg IM every 10-14 weeks", "Long term if hypogonadal", "Polycythaemia (stop if Hct over 54%); not in prostate cancer or wanting fertility"],
          ],
        },
        {
          heading: "Princeton III cardiac risk",
          columns: ["Risk", "Examples", "Action"],
          rows: [
            ["Low", "Fewer than 3 risk factors, controlled BP, mild stable angina, MI over 6-8 weeks, NYHA I-II", "Treat ED"],
            ["Intermediate", "3 or more risk factors, moderate angina, MI 2-8 weeks, NYHA III", "Stress test, then restratify"],
            ["High", "Unstable angina, uncontrolled BP, NYHA IV, MI under 2 weeks, severe valve disease", "Defer sex until stable"],
          ],
        },
        {
          heading: "IIEF-5 severity",
          columns: ["Score", "Severity"],
          rows: [
            ["22-25", "No ED"],
            ["17-21", "Mild"],
            ["12-16", "Mild to moderate"],
            ["8-11", "Moderate"],
            ["5-7", "Severe"],
          ],
        },
      ],
      remember: [
        "ED is a **window to the heart**: 2-5 years before CAD.",
        "**Nitrate plus PDE5i** means profound hypotension: 24 hours sildenafil, 48 hours tadalafil.",
        "**Morning erections preserved** means psychogenic.",
        "**No stimulation, no erection** with PDE5 inhibitors.",
        "Sildenafil gives **blue vision** (PDE6); tadalafil gives **back pain** (PDE11).",
        "Low libido: check **testosterone and prolactin**.",
        "**Priapism over 4 hours** is an emergency.",
      ],
    },
  },
};

export default revision;
