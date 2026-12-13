import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-gynae-examination": {
    checked: "2026-10",
    updated: [
      "GMC Intimate examinations and chaperones (2024): offer a chaperone whatever the sex of doctor and patient; record name.",
      "Supreme Court of India 2022 (State of Jharkhand v Shailendra Kumar Rai): two-finger test reaffirmed as banned and misconduct.",
      "BNS/BNSS 2023 in force July 2024: survivor examination under BNSS s.184, free treatment under s.397.",
      "WHO cervical screening 2021: HPV DNA primary from 30, self-collected samples acceptable.",
      "US FDA 2024 approval of self-collected HPV samples in health-care settings.",
      "NP-NCD (2023) and Ayushman Arogya Mandir: VIA every 5 years for women 30-65.",
    ],
    master: {
      heading: "Gynaecological history and examination - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Structured, consent-based history plus general, abdominal and pelvic examination (inspection, speculum, bimanual, rectovaginal when indicated)"],
        ["Burden (India)", "NFHS-5: only 1.9% of women 30-49 ever screened for cervical cancer; about 1.27 lakh new cases a year (GLOBOCAN 2022)"],
        ["Indications", "Bleeding, discharge, pain, mass, prolapse, incontinence, screening, IUCD, assault; no routine screening PV in asymptomatic women"],
        ["Consent and chaperone", "Explain, verbal consent, right to stop; offer chaperone always; record name; written consent for EUA"],
        ["History", "Particulars, LMP, menstrual (FIGO 24-38 days, 8 days or less), GPLA, contraception, sexual 5 Ps, screening, family cancer"],
        ["General and abdomen", "Pallor, BMI, thyroid, nodes, hirsutism, breasts; empty bladder; mass you cannot get below; 12 weeks symphysis, 20 umbilicus"],
        ["Inspection", "Vulva, Bartholin's, ulcers, lichen sclerosus; cough for prolapse and stress leak"],
        ["Speculum", "Cusco in dorsal for cervix and samples; Sims in left lateral for walls and VVF; speculum before bimanual"],
        ["Bimanual", "Cervix (CMT), uterus size, position, mobility; adnexa; pouch of Douglas; Oxford pelvic floor grade"],
        ["Rectovaginal", "Uterosacrals, rectovaginal septum, parametria - endometriosis and cervical cancer staging"],
        ["Bedside tests", "UPT, pH, whiff, wet mount, KOH, VIA (3-5% acetic acid, 1 minute), Pap or HPV"],
        ["Special groups", "Virgo intacta: TAS; child: no speculum, EUA; APH: no digital PV; elderly: small speculum, vaginal oestrogen"],
        ["Medico-legal", "Two-finger test banned; BNSS s.184 consent; POCSO mandatory reporting; document consent and chaperone"],
        ["Red flags", "Positive UPT with pain, cervical growth, APH, postmenopausal palpable ovary, cervical shock, child genital injury"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Order of the gynaecological examination",
        caption: "Speculum always before bimanual so samples are not spoiled.",
        steps: [
          { label: "History and indication", detail: "LMP, menstrual, GPLA, contraception, sexual, screening", tone: "neutral" },
          { label: "Consent and chaperone", detail: "Explain, right to stop; record chaperone name", tone: "decision" },
          { label: "Empty bladder, privacy, dorsal position", detail: "Cover sheet, good light, UPT if indicated", tone: "neutral" },
          { label: "General and abdominal examination", detail: "Pallor, nodes, mass, tenderness, uterine size", tone: "neutral" },
          { label: "Inspect vulva and perineum; cough test", detail: "Ulcers, warts, prolapse, stress leak", tone: "neutral" },
          { label: "Cusco speculum with samples", detail: "pH, HVS, NAAT, Pap or HPV, VIA 3-5% acetic acid", tone: "good" },
          { label: "Bimanual, then rectovaginal if indicated", detail: "CMT, size, position, adnexa, pouch of Douglas", tone: "neutral" },
          { label: "Document and explain", detail: "Consent, chaperone, findings by organ, samples, plan", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "When a standard pelvic examination is not possible",
        caption: "Escalate only as far as the clinical question needs.",
        steps: [
          { label: "External inspection and abdominal examination", detail: "Always possible; with consent and chaperone", tone: "neutral" },
          { label: "Transabdominal ultrasound", detail: "Virgo intacta, child, adolescent, distress", tone: "good" },
          { label: "Rectoabdominal examination", detail: "With consent when pelvic mass must be felt", tone: "decision" },
          { label: "Smaller speculum, lubricant, vaginal oestrogen", detail: "Atrophy: estriol 0.5 g PV nightly 2 weeks", tone: "neutral" },
          { label: "Vaginoscopy or examination under anaesthesia", detail: "Child bleeding, foreign body, trauma, cancer staging", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Cusco versus Sims speculum",
        columns: ["Feature", "Cusco (bivalve)", "Sims (single-bladed)"],
        rows: [
          ["Design", "Two hinged blades, self-retaining", "One blade each end, not self-retaining"],
          ["Position", "Dorsal or lithotomy", "Left lateral (Sims')"],
          ["Shows", "Cervix and vault", "Anterior or posterior vaginal wall"],
          ["Main uses", "Pap, HPV, VIA, swabs, IUCD", "Prolapse, VVF, vault inspection"],
          ["Assistant", "Not needed", "Needed to hold it"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Gynaecological assessment is **history**, general and abdominal examination, then **pelvic examination**.",
            "Pelvic examination order: **inspection, speculum, bimanual**, then rectovaginal if indicated.",
            "Examine when the history points to it; **routine PV** in asymptomatic women has no proven benefit.",
            "NFHS-5: only **1.9%** of Indian women 30-49 were ever screened for cervical cancer.",
            "NP-NCD offers **VIA every 5 years** to women 30-65 at Ayushman Arogya Mandirs.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Particulars and **LMP** first; then complaints in order of duration.",
            "**Menstrual**: menarche, cycle 24-38 days, duration 8 days or less, volume, IMB, PCB.",
            "**Obstetric**: G P L A, modes of delivery, complications.",
            "**Contraceptive, sexual (5 Ps)** and last VIA, Pap or HPV.",
            "**Family history** of breast, ovary, endometrium or colon cancer suggests BRCA or Lynch.",
            "Always **exclude pregnancy** in bleeding or pain; ask about IPV privately.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Ask her to **empty the bladder**; cover sheet, good light, dorsal position.",
            "Offer a **chaperone** to every woman; record the name.",
            "A mass you **cannot get below** is pelvic; 20-week uterus reaches the umbilicus.",
            "**Cusco** in dorsal for the cervix; **Sims** in left lateral for walls and fistula.",
            "Insert speculum obliquely, rotate, direct **posteriorly**, avoid pressure on the urethra.",
            "**Speculum before bimanual**, so lubricant and blood do not spoil samples.",
            "Bimanual: **CMT**, uterine size, position, mobility, adnexa and pouch of Douglas.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**UPT** before examining any woman of reproductive age with bleeding or pain.",
            "Vaginal **pH above 4.5** suggests BV, trichomoniasis or atrophy.",
            "**Whiff test** with 10% KOH gives fishy odour in BV.",
            "**Amsel**: BV if 3 of 4 - discharge, pH, whiff, clue cells.",
            "**VIA**: 3-5% acetic acid, read at 1 minute; dense acetowhite at SCJ is positive.",
            "HPV samples may be **self-collected** (WHO 2021).",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**CMT with fever** suggests PID; with positive UPT think **ectopic**.",
            "Bulky, soft, tender uterus suggests **adenomyosis**; firm irregular one, **fibroids**.",
            "Mass moving with the cervix is **uterine**; a groove means **adnexal**.",
            "Nodular uterosacrals with fixed RV uterus suggest **deep endometriosis**.",
            "Palpable ovary after menopause is a **neoplasm** until proved otherwise.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Virgo intacta**: no speculum; use transabdominal ultrasound or rectoabdominal examination.",
            "**Child**: frog-leg position, parent present, no speculum; EUA for bleeding or foreign body.",
            "**APH**: no digital vaginal examination until **placenta praevia** is excluded.",
            "**Elderly**: small speculum, more lubricant, short course of **vaginal oestrogen**.",
            "**Survivors of violence**: trauma-informed approach; give control and allow stopping.",
            "Under 18 and sexually active: **POCSO** mandatory reporting.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Resuscitate first; examination must **not delay surgery** in suspected ruptured ectopic.",
            "**Cervical shock**: products in the os cause bradycardia; remove with sponge forceps.",
            "Vault tears after trauma may need **EUA and repair**.",
            "Sexual assault: treat first; examine with consent under **BNSS s.184**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Pain and **vasovagal** faint usually mean wrong speculum size or angle.",
            "A normal bimanual does **not exclude** ovarian or endometrial cancer.",
            "Refer urgently: **cervical growth**, postmenopausal adnexal mass, ascites, suspected ectopic.",
            "**Document** indication, consent, chaperone, findings, samples and advice.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**GMC 2024**: chaperone offered regardless of sex; consent specifically for EUA.",
            "**Supreme Court 2022** reaffirmed the ban on the **two-finger test**.",
            "**BNSS 2023** (from July 2024): s.184 survivor examination, s.397 free treatment.",
            "**WHO 2021**: HPV DNA primary screening from 30; self-sampling acceptable.",
            "**FDA 2024** approved self-collected HPV samples in clinics.",
          ],
        },
      ],
      tables: [
        {
          heading: "Agents used at the couch",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Acetic acid 3-5%", "Swab to cervix (VIA)", "Read at 1 minute", "Stinging; false positives with inflammation"],
            ["Lugol's iodine 5%", "Swab to cervix (VILI)", "Read immediately", "Avoid in iodine allergy"],
            ["Lidocaine 2% gel / 10% spray", "Topical introitus or cervix", "Wait 2-3 minutes", "Rare allergy"],
            ["Estriol cream 1 mg/g", "0.5 g PV at night", "Daily 2 weeks, then twice weekly", "Local burning; investigate PMB first"],
            ["Conjugated oestrogen cream 0.625 mg/g", "0.5-1 g PV at night", "Daily 2 weeks, then twice weekly", "Spotting, breast tenderness"],
            ["Ibuprofen 400 mg", "Oral, 30-60 minutes before procedure", "Single dose", "Avoid in peptic ulcer, CKD"],
          ],
        },
        {
          heading: "Bimanual findings and meaning",
          columns: ["Finding", "Think of", "Next step"],
          rows: [
            ["Cervical motion tenderness", "PID or ectopic", "UPT, then ultrasound or PID treatment"],
            ["Bulky soft tender uterus", "Adenomyosis", "TVS or MRI"],
            ["Firm irregular uterus", "Fibroids", "TVS"],
            ["Adnexal mass with groove", "Ovarian cyst, TO mass, ectopic", "TVS; CA-125 if postmenopausal"],
            ["Nodular uterosacrals, fixed RV uterus", "Deep endometriosis", "Expert TVS or MRI"],
            ["Palpable ovary after menopause", "Ovarian neoplasm", "TVS and CA-125"],
          ],
        },
        {
          heading: "Bedside tests for discharge",
          columns: ["Test", "Bacterial vaginosis", "Candidiasis", "Trichomoniasis"],
          rows: [
            ["pH", "Above 4.5", "4.5 or less", "Above 4.5"],
            ["Whiff test", "Positive", "Negative", "Often positive"],
            ["Microscopy", "Clue cells over 20%", "Yeast, pseudohyphae (KOH)", "Motile trichomonads"],
            ["Discharge", "Thin, grey, fishy", "Thick, curdy, itchy", "Frothy, green-yellow"],
          ],
        },
      ],
      remember: [
        "**Six Cs**: Consent, Chaperone, Comfort, Communication, Confidentiality, Clear documentation.",
        "**Speculum before bimanual** - always.",
        "**12 at symphysis, 20 at umbilicus, 36 at xiphisternum** - uterine size landmarks.",
        "**Cannot get below it** = pelvic mass; **moves with cervix** = uterine.",
        "**Sims in left lateral** for walls and VVF; **Cusco in dorsal** for cervix.",
        "**No digital PV in APH** until placenta praevia is excluded.",
        "**Two-finger test** is banned in India - never do or record it.",
        "Pregnancy signs: **Hegar's, Goodell's, Chadwick's, Osiander's**.",
      ],
    },
  },
};

export default revision;
