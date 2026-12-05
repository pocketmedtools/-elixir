import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-adnexal-mass-ovarian-torsion": {
    checked: "2026-10",
    updated: [
      "ACR O-RADS US v2022: risk categories 0-5 with management by category; typical benign lesions under 10 cm are O-RADS 2.",
      "ACR O-RADS MRI 2022: MRI score for sonographically indeterminate adnexal masses.",
      "ESGO-ISUOG-IOTA-ESGE consensus 2021: IOTA simple rules and ADNEX preferred over RMI where expert ultrasound exists.",
      "WHO Classification of Female Genital Tumours 5th edition 2020: STIC recognised as precursor of high-grade serous carcinoma.",
      "ACOG CO 783 (2019, reaffirmed): detorsion with ovarian conservation even for a dusky ovary.",
      "UKCTOCS 2021: no mortality benefit from ovarian cancer screening in average-risk women.",
    ],
    master: {
      heading: "Master revision table - adnexal masses, ovarian cysts and torsion",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Adnexal mass** = swelling of ovary, tube or paraovarian tissue; mostly **functional cysts** in premenopausal women; simple cyst under 10 cm has **under 1%** malignancy risk."],
        ["Epidemiology", "5-10% of women have surgery for an ovarian mass; torsion **2.7% of gynae emergencies**, up to a fifth in pregnancy; India - ovarian cancer **third commonest female cancer** (ICMR-NCRP 2020), mostly stage III-IV."],
        ["Classification", "**Functional** (follicular, corpus luteum, theca lutein) vs **pathological** (dermoid, cystadenoma, endometrioma, TOA, malignant); WHO: epithelial 65-70%, germ cell 20%, sex cord-stromal 5-10%, metastatic."],
        ["Pathophysiology of torsion", "Twist on IP and utero-ovarian ligaments; **veins occlude first** - oedema - then arterial infarction; dual supply means **Doppler flow may persist**; right side commoner (sigmoid on left)."],
        ["History", "**LMP and UPT first**; torsion - sudden severe unilateral pain with vomiting; rupture - mid-luteal, after intercourse, shoulder-tip pain, syncope; cancer - bloating, early satiety, urinary frequency over 12 times a month at 50+."],
        ["Examination", "Vitals (shock = haemoperitoneum), mass separate from uterus, CMT; malignancy - fixed, solid, bilateral, ascites, omental cake, POD nodules."],
        ["Investigations", "**UPT**, TVS with Doppler, Hb and cross-match; CA-125 (35 U/mL) mainly postmenopausal; AFP, hCG, LDH under 40 with complex mass; MRI for indeterminate."],
        ["Ultrasound hallmarks", "Haemorrhagic - **reticular pattern, retracting clot**; endometrioma - **ground glass**; dermoid - **Rokitansky nodule, tip-of-iceberg**; torsion - **enlarged ovary, peripheral follicles, whirlpool sign**."],
        ["Risk scores", "**RMI = U x M x CA-125**, refer over 200 (RCOG) or 250 (NICE); **IOTA** B and M features; **O-RADS 4-5** to gynae-oncology."],
        ["OPD management", "Premenopausal simple cyst **under 5 cm** - no follow-up; **5-7 cm** yearly scan; **over 7 cm** MRI or surgery; haemorrhagic - rescan 6-12 weeks; COCs do not shrink cysts; never aspirate blindly."],
        ["Torsion management", "NBM, IV access, morphine 0.1 mg/kg IV, ondansetron 4 mg IV, **same-day laparoscopy**; **detorsion and conserve** even if black; cystectomy now or 6-8 weeks; oophoropexy if recurrent or solitary ovary."],
        ["Ruptured cyst", "Stable - admit, serial Hb, analgesia; unstable or falling Hb - resuscitate, laparoscopy or laparotomy and haemostasis."],
        ["Special groups", "Pregnancy - corpus luteum resolves by 16 weeks, elective surgery second trimester, progesterone if corpus luteum removed before 10 weeks; premenarchal solid mass - germ cell tumour; postmenopausal complex - oncology."],
        ["Exam one-liners", "**UPT first**; **normal Doppler does not exclude torsion**; dermoid commonest to tort; detorse, do not remove; no ovarian cancer screening (UKCTOCS 2021)."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute pelvic pain with an adnexal mass",
        steps: [
          { label: "Urine pregnancy test", detail: "Positive with pain or free fluid = ectopic pathway", tone: "warn" },
          { label: "Vitals and abdomen", detail: "Shock, guarding, shoulder-tip pain = haemoperitoneum; resuscitate", tone: "decision" },
          { label: "Transvaginal ultrasound with Doppler", detail: "Enlarged ovary, peripheral follicles, whirlpool sign, free fluid, clot" },
          { label: "Torsion suspected?", detail: "Do not be reassured by preserved Doppler flow", tone: "decision" },
          { label: "Same-day laparoscopy", detail: "Detorsion with ovarian conservation; cystectomy now or at 6-8 weeks", tone: "good" },
          { label: "Ruptured cyst, stable", detail: "Admit, serial Hb 6-hourly, analgesia; surgery if Hb falls or unstable" },
        ],
      },
      {
        kind: "ladder",
        heading: "Incidental ovarian cyst - from reassurance to oncology",
        steps: [
          { label: "Simple cyst under 5 cm, premenopausal", detail: "Functional; reassure, no follow-up", tone: "good" },
          { label: "Simple cyst 5-7 cm or haemorrhagic cyst", detail: "Rescan early follicular phase in 6-12 weeks or yearly" },
          { label: "Simple cyst over 7 cm or persistent", detail: "MRI or gynaecology referral for cystectomy" },
          { label: "Endometrioma or dermoid", detail: "Do not resolve; dienogest 2 mg daily or laparoscopic surgery" },
          { label: "Indeterminate (IOTA neither, O-RADS 3-4)", detail: "Expert scan, ADNEX model or O-RADS MRI", tone: "decision" },
          { label: "RMI over 200, O-RADS 5, ascites", detail: "Urgent gynae-oncology referral, CT staging", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Torsion vs ruptured cyst vs ectopic",
        columns: ["Feature", "Torsion", "Ruptured haemorrhagic cyst", "Ruptured ectopic"],
        rows: [
          ["Onset", "Sudden, after exercise", "Mid-luteal, after intercourse", "After 6-8 weeks amenorrhoea"],
          ["Vomiting", "Prominent (about 70%)", "Mild", "Variable"],
          ["UPT", "Negative", "Negative", "Positive"],
          ["Ultrasound", "Enlarged ovary, peripheral follicles, whirlpool", "Cyst with clot, free fluid", "Empty uterus, adnexal mass, free fluid"],
          ["Treatment", "Laparoscopic detorsion", "Observe if stable", "Emergency surgery"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **adnexal mass** arises from the ovary, tube or tissues beside them.",
            "Most masses in premenopausal women are **functional cysts** that resolve in 6-12 weeks.",
            "A **simple cyst under 10 cm** carries less than 1% cancer risk at any age.",
            "**Torsion** causes about 2.7% of gynaecological emergencies; up to a fifth occur in pregnancy.",
            "Ovarian cancer is the **third commonest cancer** in Indian women (ICMR-NCRP 2020).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Functional**: follicular cyst, corpus luteum cyst, theca lutein cysts with high hCG.",
            "**Benign neoplasms**: dermoid (commonest under 30), serous and mucinous cystadenoma, fibroma.",
            "**Torsion risk**: mass of 5-10 cm, dermoid, ovarian hyperstimulation, pregnancy.",
            "**Cancer risk**: age over 50, **BRCA1/2**, Lynch, endometriosis, nulliparity.",
            "**COC use** for 5 years halves ovarian cancer risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Torsion twists the adnexa on its ligaments; **veins block first**, so the ovary swells.",
            "Arterial supply then fails, causing **haemorrhagic infarction**.",
            "Dual blood supply means **Doppler flow can persist** in a torsed ovary.",
            "Right side is commoner because the **sigmoid colon** limits the left adnexa.",
            "**CA-125** comes from coelomic epithelium, so endometriosis, PID and menses raise it.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Torsion**: sudden severe one-sided pain with vomiting, often after exercise.",
            "**Rupture**: mid-luteal pain after intercourse, dizziness, **shoulder-tip pain**.",
            "**Ectopic** mimics both; always ask the LMP and test urine hCG.",
            "**Cancer symptoms** at 50 or over: bloating, early satiety, urinary frequency, pelvic pain.",
            "Examine for shock, a mass separate from the uterus, ascites and **omental cake**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Urine hCG** before any imaging.",
            "**Transvaginal ultrasound** with Doppler is the first-line test.",
            "Torsion signs: **enlarged ovary, peripheral follicles, whirlpool sign**.",
            "Haemorrhagic cyst: **reticular pattern** and retracting clot; endometrioma: **ground glass**.",
            "**CA-125** mainly in postmenopausal women; AFP, hCG, LDH in young women with complex masses.",
            "**RMI = U x M x CA-125**; over 200 (RCOG) or 250 (NICE) means oncology.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Premenopausal simple cyst **under 5 cm**: reassure, no follow-up.",
            "**5-7 cm**: yearly scan; **over 7 cm**: MRI or surgery.",
            "Haemorrhagic cyst: rescan in **6-12 weeks** in the early follicular phase.",
            "**COCs do not shrink** existing cysts; they only prevent new ones.",
            "Paracetamol 1 g 6-hourly and ibuprofen 400 mg 8-hourly for pain.",
            "Never aspirate a cyst blindly in the OPD.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Suspected torsion: **nil by mouth**, IV line, analgesia, same-day laparoscopy.",
            "**Detorse and conserve** the ovary, even if it looks black.",
            "Oophoropexy for recurrent torsion or a **solitary ovary**.",
            "Stable rupture: admit and watch Hb; unstable: **resuscitate and operate**.",
            "Tubo-ovarian abscess: IV ceftriaxone, doxycycline and metronidazole; drain if large.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: most masses are corpus luteum cysts gone by 16 weeks.",
            "Elective surgery in pregnancy in the **second trimester**; torsion at any gestation.",
            "Give **progesterone** if the corpus luteum is removed before 10 weeks.",
            "Premenarchal girl with a solid mass: think **germ cell tumour**.",
            "Postmenopausal complex mass or raised CA-125: **gynae-oncology**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: torsion, peritonism, shock, positive hCG with pain, fever with mass.",
            "**Two-week**: ascites, solid mass, RMI over 200, O-RADS 4-5.",
            "Scan after detorsion at **6-12 weeks** to confirm recovery.",
            "BRCA carriers: genetic counselling and risk-reducing surgery after childbearing.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**O-RADS US v2022** sets risk categories 0-5 with management for each.",
            "**ESGO-ISUOG-IOTA-ESGE 2021** prefers IOTA rules and ADNEX over RMI in expert hands.",
            "**UKCTOCS 2021**: screening average-risk women does not cut deaths.",
            "**WHO 2020**: serous tubal intraepithelial carcinoma is the precursor of high-grade serous cancer.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around adnexal masses and torsion",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g orally or IV 6-hourly, max 4 g/day", "As needed", "Liver toxicity in overdose"],
            ["Ibuprofen", "400 mg orally 8-hourly with food", "3-5 days", "Gastritis, renal impairment, late pregnancy"],
            ["Morphine", "0.1 mg/kg IV in small aliquots", "Titrate to pain", "Respiratory depression, nausea"],
            ["Ondansetron", "4 mg IV 8-hourly", "While vomiting", "QT prolongation"],
            ["Dienogest", "2 mg orally daily", "Continuous, review 6 months", "Irregular bleeding, mood change"],
            ["Micronised progesterone", "200 mg vaginally daily", "To 10-12 weeks of pregnancy", "Drowsiness"],
          ],
        },
        {
          heading: "Functional vs pathological cysts",
          columns: ["Cyst", "Ultrasound hallmark", "Course"],
          rows: [
            ["Follicular", "Simple anechoic, thin wall", "Resolves in 1-2 cycles"],
            ["Corpus luteum / haemorrhagic", "Reticular pattern, retracting clot", "Resolves in 6-12 weeks; may rupture"],
            ["Endometrioma", "Ground-glass echoes", "Persists; medical or surgical"],
            ["Dermoid", "Rokitansky nodule, shadowing", "Persists; cystectomy; commonest to tort"],
            ["Malignant", "Solid parts, papillae, strong flow, ascites", "Gynae-oncology"],
          ],
        },
        {
          heading: "IOTA simple rules",
          columns: ["Benign (B) features", "Malignant (M) features"],
          rows: [
            ["B1 Unilocular", "M1 Irregular solid tumour"],
            ["B2 Solid parts under 7 mm", "M2 Ascites"],
            ["B3 Acoustic shadows", "M3 Four or more papillae"],
            ["B4 Smooth multilocular under 10 cm", "M4 Irregular multilocular-solid 10 cm or more"],
            ["B5 No flow", "M5 Very strong flow"],
          ],
        },
      ],
      remember: [
        "**UPT first** in every woman with pain and an adnexal mass.",
        "**Normal Doppler does not exclude torsion.**",
        "**Detorse, do not remove** - the black ovary usually recovers.",
        "**Dermoid, right side** - commonest torsion.",
        "**RMI = U x M x CA-125**; 200 RCOG, 250 NICE.",
        "**Only B = benign, only M = malignant** (IOTA).",
        "COCs prevent new cysts but do not shrink old ones.",
      ],
    },
  },
};

export default revision;
