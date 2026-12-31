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
        ["Investigations", "**UPT**, TVS with Doppler, Hb and cross-match; CA-125 (35 U/mL; NICE lower from 50 years) mainly postmenopausal; AFP, hCG, LDH under 40 with complex mass; MRI for indeterminate."],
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

  "gynaecology-postpartum-contraception": {
    checked: "2026-10",
    updated: [
      "WHO MEC 6th edition (2025): current reference; postpartum windows of 48 hours, 4 weeks, 6 weeks and 6 months retained as the timing framework.",
      "CDC US MEC 2024: more permissive than WHO on early progestogen-only methods, including DMPA, in breastfeeding women.",
      "WHO Abortion Care Guideline 2022: hormonal methods with mifepristone; IUCD once complete abortion is confirmed.",
      "WHO FP Global Handbook 2022: updated LAM and postpartum guidance, DMPA-SC self-injection.",
      "MTP (Amendment) Act and Rules 2021: contraceptive-failure ground for any woman; 24 weeks for special categories.",
      "MoHFW 2024: subdermal implant and DMPA-SC being added to the national basket in selected states.",
    ],
    master: {
      heading: "Master revision table - postpartum and post-abortion contraception",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**PPFP** = preventing unintended and closely spaced pregnancy in the **first 12 months** after birth; WHO interval **24 months after live birth, 6 months after abortion**."],
        ["Burden (India)", "NFHS-5: **unmet need 9.4%**, female sterilisation **37.9%**, IUCD 2.1%, injectables 0.6%; over 80% institutional births = chance for PPIUCD and sterilisation."],
        ["Return of fertility", "Non-breastfeeding ovulation from **day 25-28** - start by **day 21**; post-abortion ovulation by **day 8-10** - start by **day 5**; ovulation precedes first period."],
        ["Pathophysiology", "Suckling - prolactin - suppressed kisspeptin and **GnRH pulses** - anovulation (LAM); **oestrogen cuts milk**, progestogens do not; **VTE highest first 3 weeks**."],
        ["LAM", "**No menses + full breastfeeding (gaps under 4 h day, 6 h night) + baby under 6 months**; 98% effective; switch when any criterion fails."],
        ["PPIUCD", "**Post-placental within 10 min** (Kelly forceps, fundal), **intra-caesarean**, or up to **48 h**; **48 h to 4 weeks = MEC 3**; then from 4 weeks (WHO) or 6 weeks (India); sepsis = MEC 4."],
        ["Progestogen-only", "**Desogestrel 75 mcg** or LNG 30 mcg daily any time; **DMPA 150 mg IM 3-monthly** from 6 weeks if breastfeeding; **implant 68 mg, 3 years** before discharge; **Chhaya 30 mg** twice weekly x 3 months then weekly."],
        ["Combined methods", "Breastfeeding: **MEC 4 under 6 weeks, 3 to 6 months**, 2 after; non-breastfeeding: 4 under 21 days, 2-3 from day 21 (6 weeks with VTE risk, caesarean, PPH, pre-eclampsia)."],
        ["Sterilisation", "**Within 7 days** (minilap, modified Pomeroy) or at caesarean, else **after 6 weeks**; India: married, 22-49 years, one child over 1 year, written consent; partner **NSV** (condoms 3 months)."],
        ["Caesarean", "Intra-caesarean IUCD or tubal ligation; COC delayed to **6 weeks** if not breastfeeding; progestogens any time."],
        ["Post-abortion", "Surgical - **all methods same sitting**; medical - **hormones on day of mifepristone**, IUCD after confirmed completion; IUCD MEC 1 first, 2 second trimester, **4 after septic abortion**."],
        ["Special groups", "Hypertension, cardiomyopathy, VTE - no oestrogen; HIV on efavirenz or rifampicin - DMPA or IUCD; adolescent mothers - LARC before discharge."],
        ["Follow-up and programme", "PPIUCD and sterilisation review at **6 weeks**; HBNC visits days 3-42; free methods under National FP Programme, Mission Parivar Vikas, FP Indemnity Scheme."],
        ["Exam one-liners", "**LAM's three criteria**; **PPIUCD 10 min / 48 h / 4-6 weeks**; **day 21 and day 5**; COC in breastfeeding after 6 months; **sterilisation within 7 days**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Postpartum timeline - when each method can start",
        steps: [
          { label: "Within 10 minutes of placenta", detail: "Post-placental or intra-caesarean PPIUCD (Cu-T 380A)", tone: "good" },
          { label: "Within 48 hours", detail: "Immediate PPIUCD; implant or POP before discharge" },
          { label: "Within 7 days", detail: "Postpartum tubal ligation by minilap or at caesarean" },
          { label: "48 hours to 4 weeks - no IUCD", detail: "MEC 3: higher expulsion and perforation", tone: "warn" },
          { label: "Day 21", detail: "Contraception must be in place if not breastfeeding; COC if no VTE risk", tone: "decision" },
          { label: "4-6 weeks", detail: "Interval IUCD, DMPA 150 mg IM if breastfeeding, interval sterilisation" },
          { label: "6 months", detail: "COC in breastfeeding women; LAM ends", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing a postpartum method by feeding status",
        root: "Postpartum woman wanting contraception",
        arms: [
          {
            label: "Exclusively breastfeeding",
            tone: "good",
            steps: [
              "LAM if all three criteria met",
              "PPIUCD within 48 h or from 4-6 weeks",
              "POP or implant any time",
              "DMPA from 6 weeks; Chhaya any time",
              "COC only from 6 months",
            ],
          },
          {
            label: "Not breastfeeding",
            tone: "neutral",
            steps: [
              "Start by day 21",
              "POP, implant, DMPA any time",
              "COC from day 21, or 6 weeks with VTE risk",
              "IUCD within 48 h or from 4 weeks",
            ],
          },
          {
            label: "Family complete",
            tone: "decision",
            steps: [
              "Tubal ligation within 7 days or at caesarean",
              "Otherwise interval sterilisation after 6 weeks",
              "Partner vasectomy (NSV) at any time",
            ],
          },
        ],
      },
      {
        kind: "compare",
        heading: "Post-abortion contraception - surgical vs medical",
        columns: ["Method", "After surgical abortion", "After medical abortion"],
        rows: [
          ["Pills, implant", "Same day", "Day of mifepristone"],
          ["DMPA", "Same day", "Day of mifepristone (slightly higher ongoing-pregnancy risk)"],
          ["IUCD", "Same sitting if no sepsis", "After complete abortion confirmed"],
          ["Sterilisation", "Same sitting", "After completion"],
          ["Septic abortion", "No IUCD (MEC 4)", "No IUCD (MEC 4)"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**PPFP** prevents unintended and closely spaced pregnancy in the first 12 months after birth.",
            "WHO advises waiting **24 months after a live birth** and 6 months after abortion.",
            "Short intervals raise **preterm birth, low birth weight** and infant death.",
            "NFHS-5: unmet need **9.4%**; sterilisation 37.9%, IUCD only 2.1%.",
            "Institutional delivery is the best moment for **PPIUCD and sterilisation**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Non-breastfeeding women can ovulate from **day 25-28**, so start by day 21.",
            "After abortion ovulation returns by **day 8-10**; start by day 5.",
            "Suckling raises **prolactin** and suppresses GnRH pulses, giving lactational anovulation.",
            "**Oestrogen reduces milk**; progestogens do not.",
            "Postpartum **VTE risk** peaks in the first 3 weeks.",
            "Ovulation can come **before the first period**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "COC breastfeeding: **category 4** under 6 weeks, 3 until 6 months, then 2.",
            "COC not breastfeeding: **4 under 21 days**, 2-3 from day 21, 1 after 6 weeks.",
            "POP and implant in breastfeeding: **category 2** before 6 weeks, then 1.",
            "DMPA in breastfeeding before 6 weeks: **category 3** (WHO 2015), reportedly 2 in 2025.",
            "IUCD: 1 under 48 hours, **3 from 48 hours to 4 weeks**, 1 after; sepsis 4.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Counsel in the **third trimester** and again before discharge, never in active labour.",
            "Ask about breastfeeding, spacing or limiting, partner, and past methods.",
            "Check BP, VTE history, **cardiomyopathy**, HIV drugs and enzyme inducers.",
            "Before PPIUCD exclude **PPH, chorioamnionitis** and prolonged rupture of membranes.",
            "Pregnancy is reasonably excluded if under 4 weeks postpartum or fully breastfeeding and amenorrhoeic.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**LAM**: no menses, full breastfeeding, baby under 6 months; 98% effective.",
            "**Desogestrel 75 mcg** daily any time postpartum, safe in breastfeeding.",
            "**Implant** (etonogestrel 68 mg, 3 years) can go in before discharge.",
            "**DMPA 150 mg IM** every 3 months, from 6 weeks if breastfeeding.",
            "**Chhaya 30 mg** twice weekly for 3 months, then weekly; safe in lactation.",
            "**Mala-N** from day 21 if not breastfeeding, 6 months if breastfeeding.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Post-placental PPIUCD** within 10 minutes with Kelly forceps at the fundus.",
            "**Intra-caesarean IUCD** by hand; do not push strings through the cervix.",
            "**Tubal ligation within 7 days** by minilap, or at caesarean; else after 6 weeks.",
            "Defer sterilisation with sepsis, severe pre-eclampsia, severe PPH or **Hb under 8**.",
            "India: married, 22-49 years, one child over 1 year, **written consent**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Caesarean**: delay COC to 6 weeks if not breastfeeding.",
            "**Hypertension, cardiomyopathy, VTE**: no oestrogen; use IUCD or progestogens.",
            "**HIV on efavirenz** or rifampicin: prefer DMPA or IUCD.",
            "**Adolescent mothers**: offer an implant or PPIUCD before discharge.",
            "**Surgical abortion**: every method, IUCD included, at the same sitting.",
            "**Medical abortion**: hormones with mifepristone; IUCD after completion is confirmed.",
            "No IUCD after **septic abortion** (category 4).",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**PPIUCD expulsion** is the main drawback; teach string checks.",
            "Perforation risk is higher in **breastfeeding women** at interval insertion.",
            "DMPA: weight gain, delayed fertility return, **bone density loss**.",
            "Pregnancy after sterilisation is **ectopic** until proved otherwise.",
            "Leg swelling or chest pain on a COC postpartum means **VTE**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review PPIUCD and sterilisation at **6 weeks**; trim long strings.",
            "Refer missing strings after excluding pregnancy, for ultrasound.",
            "Use **HBNC visits** (days 3 to 42) to reinforce LAM and plan the next method.",
            "Methods are free under the **National FP Programme**; failures covered by the Indemnity Scheme.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO MEC 2025** (6th edition) is the current eligibility reference.",
            "**US MEC 2024** is more permissive on early progestogens in breastfeeding.",
            "**WHO Abortion Care 2022**: start hormones with mifepristone.",
            "**MTP Amendment Act 2021**: contraceptive-failure ground open to unmarried women.",
            "India is adding the **implant and DMPA-SC** to the public basket.",
          ],
        },
      ],
      tables: [
        {
          heading: "Postpartum methods - doses and timing",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Desogestrel POP", "75 mcg orally daily, no break", "Continuous; any time postpartum", "Irregular bleeding; 12-hour window"],
            ["DMPA (Antara)", "150 mg deep IM", "Every 3 months; from 6 weeks if breastfeeding", "Amenorrhoea, weight gain, delayed fertility, bone loss"],
            ["Etonogestrel implant", "68 mg subdermal rod", "3 years", "Irregular bleeding; enzyme inducers"],
            ["Centchroman (Chhaya)", "30 mg orally", "Twice weekly x 3 months, then weekly", "Delayed periods; avoid in PCOS, liver disease"],
            ["Mala-N COC", "1 tablet orally daily", "From day 21 (not BF) or 6 months (BF)", "VTE, less milk; avoid with BP 160/100+"],
            ["Copper IUCD", "Intrauterine, within 48 h or from 4-6 weeks", "10 years (380A), 5 years (375)", "Expulsion; no insertion with sepsis"],
          ],
        },
        {
          heading: "WHO MEC by postpartum time",
          columns: ["Method", "Under 48 h", "48 h-4 weeks", "6 weeks-6 months", "Over 6 months"],
          rows: [
            ["COC - breastfeeding", "4", "4", "3", "2"],
            ["COC - not breastfeeding", "4", "4 to day 21, then 2-3", "1", "1"],
            ["POP / implant - breastfeeding", "2", "2", "1", "1"],
            ["DMPA - breastfeeding", "3", "3", "1", "1"],
            ["Copper IUCD", "1", "3", "1", "1"],
          ],
        },
        {
          heading: "Post-abortion timing",
          columns: ["Method", "Surgical abortion", "Medical abortion"],
          rows: [
            ["Pill, implant, DMPA", "Same day", "Day of mifepristone"],
            ["IUCD", "Same sitting (not if septic)", "After completion confirmed"],
            ["Sterilisation", "Same sitting", "After completion"],
            ["Fertility awareness", "Not until cycles regular", "Not until cycles regular"],
          ],
        },
      ],
      remember: [
        "**LAM = 3 criteria**: no menses, full breastfeeding, baby under 6 months.",
        "**PPIUCD: 10 minutes, 48 hours, or 4-6 weeks** - nothing in between.",
        "**Day 21 postpartum, day 5 post-abortion** - contraception in place.",
        "**Breastfeeding plus oestrogen: wait 6 months.**",
        "**Sterilisation: 7 days or 6 weeks.**",
        "Progestogens spare milk; oestrogen cuts it.",
        "Medical abortion: hormones with mifepristone, IUCD after completion.",
        "Never wait for the first period - ovulation comes first.",
      ],
    },
  },
};

export default revision;
