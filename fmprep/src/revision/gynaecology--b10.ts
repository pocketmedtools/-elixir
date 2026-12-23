import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-cervical-lesions-colposcopy": {
    checked: "2026-10",
    updated: [
      "WHO 2024: p16/Ki-67 dual-stain cytology added as a triage test after a positive HPV test",
      "WHO HPV genotyping guideline: treat types 16, 18 and 45 directly; VIA or colposcopic impression preferred for triage",
      "ASCCP Enduring Guidelines 2025: self-collected samples accepted; triage by extended genotype",
      "American Cancer Society 2025: self-collected negative repeats at 3 years; test at 60 and 65 before stopping",
    ],
    master: {
      heading: "Abnormal Pap/VIA and colposcopy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Abnormal screen = VIA positive, high-risk HPV positive, or ASC-US and worse. It shows risk; biopsy gives the diagnosis"],
        ["Burden", "India 1.27 lakh new cancers, about 80,000 deaths (2022); only 1.9% of women 30-49 ever screened (NFHS-5)"],
        ["Cause", "Persistent high-risk HPV (16, then 18 and 45); HIV and smoking impair clearance"],
        ["Mechanism", "E6 degrades p53, E7 blocks pRb, p16 rises; crowded nuclei turn white with acetic acid; no glycogen, so iodine negative"],
        ["Classify", "Bethesda: ASC-US, ASC-H, LSIL, HSIL, AGC. Histology: CIN1, 2, 3, AIS. TZ type 1, 2, 3"],
        ["Go to colposcopy", "HPV 16/18, HPV-positive ASC-US or LSIL, all ASC-H, HSIL and AGC, or CIN3+ risk 4% or more"],
        ["At colposcopy", "Saline, green filter, acetic acid 1 minute, iodine, 2-4 biopsies; report TZ type and Swede score"],
        ["CIN1", "Observe; HPV test at 1 year"],
        ["CIN2-3", "Treat. Ablate if TZ fully visible; LLETZ if type 2-3, canal, glandular or recurrent"],
        ["Thermal ablation", "About 100 degrees C, 20-40 seconds, overlapping; no anaesthetic; no intercourse for 4 weeks"],
        ["AIS", "Cold-knife cone, then hysterectomy after childbearing"],
        ["Pregnancy", "Colposcopy only; no curettage; treat after delivery unless cancer"],
        ["Follow-up", "HPV at 12 months (WHO) or 6 months (ASCCP); surveillance for at least 25 years (ASCCP)"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "VIA positive: what happens next",
        caption: "Single-visit pathway for a PHC or CHC",
        steps: [
          { label: "VIA positive", detail: "Dense white area touching the junction" },
          { label: "Any growth, ulcer or contact bleeding?", detail: "Yes: punch biopsy and urgent referral", tone: "warn" },
          { label: "Pregnant?", detail: "Yes: colposcopy only, treat after delivery", tone: "decision" },
          { label: "Whole TZ visible, no canal extension?", detail: "No: colposcopy and LLETZ", tone: "decision" },
          { label: "Thermal ablation the same day", detail: "About 100 degrees C for 20-40 seconds, overlapped", tone: "good" },
          { label: "Advice", detail: "Discharge 4-6 weeks; no intercourse for 4 weeks" },
          { label: "HPV test at 12 months", detail: "Positive: colposcopy, prefer excision", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for cervical precancer",
        steps: [
          { label: "Observe", detail: "CIN1: HPV test at 1 year", tone: "good" },
          { label: "Ablate", detail: "Visible type 1 TZ: thermal ablation, or cryotherapy 3-5-3 minutes" },
          { label: "LLETZ", detail: "Type 2-3 TZ, large or canal lesion, recurrence" },
          { label: "Cold-knife cone", detail: "AIS or suspected microinvasion", tone: "decision" },
          { label: "Hysterectomy", detail: "AIS after childbearing; never first-line for CIN", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Abnormal cytology: where each report goes",
        root: "Cytology report",
        arms: [
          { label: "ASC-US or LSIL", tone: "neutral", steps: ["HPV positive: colposcopy", "ASC-US, HPV negative: 3 years", "Under 25: repeat cytology at 1 year"] },
          { label: "ASC-H or HSIL", tone: "warn", steps: ["Colposcopy in all", "HSIL, 25 or over, not pregnant: see-and-treat possible", "Under 25: biopsy first"] },
          { label: "AGC or AIS", tone: "decision", steps: ["Colposcopy", "Endocervical sampling", "Endometrial biopsy at 35 or over"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An abnormal screen shows **risk**, not disease.",
            "**SIL** is a smear word; **CIN** is a biopsy word.",
            "India: **1.27 lakh** new cervical cancers in 2022 (GLOBOCAN).",
            "Only **1.9%** of women aged 30-49 were ever screened (NFHS-5).",
            "Losing the woman after a positive screen is the commonest programme failure.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "CIN starts in the **transformation zone**, where metaplastic cells are exposed.",
            "**E6** degrades p53 and **E7** blocks pRb; p16 rises.",
            "**Acetic acid** clumps nuclear protein, so crowded nuclei look white.",
            "Dysplastic cells lack **glycogen**, so iodine leaves them yellow.",
            "CIN2: about **50% regress**, 18% progress within 2 years.",
            "Untreated **CIN3** became cancer in about 30% over 30 years.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Squamous: **ASC-US, LSIL, ASC-H, HSIL**, carcinoma.",
            "Glandular: **AGC, AIS**, adenocarcinoma.",
            "**CIN1** lower third, CIN2 two-thirds, CIN3 more than two-thirds.",
            "**TZ type 1** outside, type 2 partly in canal but visible, type 3 not fully visible.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Look first: a **growth or ulcer** is biopsied, not screened.",
            "Order: saline, **green filter**, acetic acid 1 minute, iodine, biopsy.",
            "**Minor**: thin white, fine punctation, fine mosaic.",
            "**Major**: dense white, coarse punctation or mosaic, cuffed glands, sharp edge.",
            "**Atypical vessels** and irregular surface suggest cancer.",
            "**Swede score** 0-10; 8 or more is highly specific for CIN2+.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Colposcopy if immediate CIN3+ risk is **4% or more**.",
            "**HPV 16 or 18** needs colposcopy even with normal cytology.",
            "**ASC-H and HSIL** need colposcopy whatever the HPV result.",
            "**AGC**: add endocervical sampling, and endometrial biopsy at 35 or over.",
            "Take **2-4 targeted biopsies**; curettage of the canal is banned in pregnancy.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**CIN1**: observe and repeat HPV at 1 year.",
            "**Thermal ablation**: about 100 degrees C for 20-40 seconds, overlapped.",
            "**Cryotherapy**: freeze 3, thaw 5, freeze 3 minutes.",
            "Ablate only if the **whole TZ is visible** and cancer is not suspected.",
            "Discharge for 4-6 weeks is normal; no intercourse for **4 weeks**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**LLETZ** for type 2-3 TZ, canal disease, large lesion or recurrence.",
            "**Cold-knife cone** for AIS or suspected microinvasion.",
            "Positive margin: do the **HPV test**, not a reflex second excision.",
            "Hysterectomy is **never first-line** for CIN.",
            "LLETZ raises **preterm birth** about 1.6 times.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: colposcopy only; treat after delivery.",
            "**HIV**: triage before treating; two tests of cure, 12 months apart.",
            "**Under 25**: repeat cytology for ASC-US or LSIL.",
            "**Postmenopausal**: vaginal oestrogen 2-3 weeks, then repeat.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**HPV at 12 months** (WHO) or 6 months (ASCCP).",
            "ASCCP: yearly until 3 negatives, then 3-yearly for **25 years**.",
            "Refer the same week for growth, HSIL, ASC-H, AGC or AIS.",
            "HPV is **not proof of infidelity**; do not treat the partner.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "WHO 2024 added **dual stain** as a triage choice.",
            "Newer WHO genotyping advice: treat **16, 18 and 45** directly.",
            "ASCCP 2025 accepts **self-collected** samples.",
            "India's programme still uses **VIA from 30 to 65 years**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and solutions",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Acetic acid 3-5%", "Swab to cervix", "1 minute", "Stinging; check dilution"],
            ["Lugol iodine", "Paint on cervix", "Once", "Iodine allergy"],
            ["Lignocaine with adrenaline", "Intracervical, maximum 7 mg/kg", "Before LLETZ", "Palpitations; aspirate first"],
            ["Monsel paste", "Press on the raw area", "Until dry", "Black discharge; apply after biopsy"],
            ["Ibuprofen", "400 mg oral", "Before, then 8-hourly 1-2 days", "Ulcer, CKD, late pregnancy"],
            ["Tranexamic acid", "1 g oral TDS", "4-5 days", "Avoid in thrombosis"],
            ["Estriol 0.1% cream", "One applicator vaginally at night", "2-3 weeks", "Undiagnosed bleeding"],
          ],
        },
        {
          heading: "Result and action",
          columns: ["Result", "Action"],
          rows: [
            ["VIA positive", "Ablate the same day if eligible, else colposcopy"],
            ["VIA suspicious for cancer", "Biopsy and urgent referral"],
            ["HPV 16/18", "Colposcopy or direct treatment"],
            ["ASC-US", "HPV test decides"],
            ["ASC-H, HSIL", "Colposcopy in all"],
            ["AGC", "Colposcopy, endocervix, endometrium"],
          ],
        },
        {
          heading: "Ablation or excision",
          columns: ["Point", "Thermal ablation", "LLETZ"],
          rows: [
            ["TZ", "Type 1, fully visible", "Type 2-3 or canal"],
            ["Anaesthetic", "Usually none", "Local block"],
            ["Histology", "None", "Yes, with margins"],
            ["Harm", "Discharge, cramps", "Bleeding, stenosis, preterm birth"],
            ["Who", "Trained nurse or doctor", "Trained doctor"],
          ],
        },
      ],
      remember: [
        "See it all, ablate it; cannot see it all, excise it.",
        "CIN1 watch, CIN2 think, CIN3 treat.",
        "4% colposcopy, 60% treat straight away.",
        "Fine is minor, coarse is major, atypical is cancer.",
        "Cryotherapy is 3-5-3: freeze, thaw, freeze.",
        "AGC: do not forget the endometrium at 35 or over.",
        "Visible growth: biopsy, never a Pap smear.",
        "Test of cure is HPV, not cytology.",
      ],
    },
  },
};

export default revision;
