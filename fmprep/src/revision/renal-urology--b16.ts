import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-renal-tb": {
    checked: "2026-12",
    updated: [
      "ICMR Standard Treatment Workflow for genitourinary TB, 2022: 3-5 morning urines, NAAT, ultrasound, NTEP regimen, 8-week review",
    ],
    master: {
      heading: "Master revision table - Genitourinary tuberculosis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "TB of the kidney, ureter, bladder or genital organs, from **late blood-borne reactivation**."],
        ["Pathology", "Cortex - papillary necrosis - cavities - spread down the ureter - **healing by fibrosis**."],
        ["Urinary features", "**Frequency, dysuria, haematuria, loin pain**; fever and weight loss often absent."],
        ["Genital features", "Men: craggy epididymis, beaded vas, sinus. Women: **infertility**, scanty periods."],
        ["Key clue", "**Sterile pyuria** not settling with antibiotics."],
        ["Differential", "Partly treated UTI, chlamydia, stone, bladder cancer, interstitial nephritis."],
        ["Urine tests", "**3-5 early-morning urines**: NAAT, smear and culture; biopsy if negative."],
        ["Imaging", "Ultrasound, then **CT urography**: moth-eaten calyx, beaded ureter, thimble bladder, putty kidney."],
        ["Treatment", "**2HRZE + 4HRE daily** by weight band, with pyridoxine; notify on Ni-kshay."],
        ["Obstruction", "**Double-J stent or nephrostomy** early; surgery later."],
        ["CKD", "**Z and E three times a week**; H and R as usual."],
        ["Follow-up", "Review at **8 weeks**; repeat culture, creatinine and ultrasound for new stricture."],
        ["Fertility", "ATT cures infection, not always fertility; early IVF or sperm-retrieval referral."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Sterile pyuria: work-up",
        steps: [
          { label: "Pus cells with sterile culture", detail: "Ask recent antibiotics, discharge, stones, past TB", tone: "decision" },
          { label: "Repeat culture off antibiotics; STI test if at risk" },
          { label: "Still sterile, or haematuria", detail: "3-5 early-morning urines for NAAT and culture", tone: "decision" },
          { label: "Ultrasound KUB and creatinine", detail: "Hydronephrosis means urgent urology", tone: "warn" },
          { label: "CT urography; cystoscopy and biopsy if unclear", detail: "Over 40 or smoker: exclude cancer" },
          { label: "GUTB confirmed", detail: "Notify, HIV and glucose tests, start 2HRZE + 4HRE", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing GUTB",
        steps: [
          { label: "ATT for all", detail: "2HRZE + 4HRE daily, weight-band FDC, pyridoxine 10 mg" },
          { label: "Scan during treatment", detail: "Ultrasound and creatinine at about 4-8 weeks", tone: "decision" },
          { label: "Drain obstruction", detail: "Double-J stent; nephrostomy if stent fails", tone: "warn" },
          { label: "Dilate or reconstruct", detail: "Stricture surgery, augmentation cystoplasty after ATT" },
          { label: "Nephrectomy", detail: "Non-functioning kidney with pain, infection or hypertension" },
        ],
      },
      {
        kind: "compare",
        heading: "Bacterial cystitis versus urinary TB",
        columns: ["Feature", "Bacterial cystitis", "Urinary TB"],
        rows: [
          ["Onset", "Hours to days", "Weeks to months"],
          ["Ordinary culture", "Grows organism", "Sterile"],
          ["Antibiotics", "Quick relief", "Little or brief relief"],
          ["Imaging", "Normal", "Calyceal erosion, strictures"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**GUTB** is TB of the urinary or genital tract.",
            "It appears **5-25 years** after first infection.",
            "Peak age is **20-50 years**; a normal chest X-ray does not exclude it.",
            "Risk rises with **HIV, diabetes, CKD, transplant and steroids**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Bacilli reach the **renal cortex by blood**.",
            "They damage the **papilla**, then pass down with urine.",
            "**Fibrosis** causes strictures, a small bladder and a dead kidney.",
            "Strictures may appear **during ATT**, as tissue heals.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Frequency** is the commonest symptom, first at night.",
            "**Haematuria** is common and often painless.",
            "Fever and weight loss are **often absent**.",
            "Men may have scrotal swelling, a sinus or infertility.",
            "Women may have **infertility** or scanty periods.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Examination is often normal.",
            "**Craggy epididymis, beaded vas and posterior sinus** suggest TB.",
            "Feel for a loin mass; examine the chest and spine.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Sterile pyuria: **recent antibiotics, chlamydia, stone, cancer, interstitial nephritis**.",
            "**Bladder cancer** also gives haematuria; do cystoscopy if over 40 or a smoker.",
            "A lump in the testis itself is a **tumour** until ultrasound says otherwise.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Send **3-5 early-morning urines** for NAAT, smear and culture.",
            "A negative NAAT does **not** exclude TB.",
            "**CT urography** shows moth-eaten calyces and multiple strictures.",
            "Use a premenstrual **endometrial sample** in women.",
            "Mantoux and IGRA do **not** prove active disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Give **2HRZE + 4HRE daily** by weight band.",
            "Add **pyridoxine 10 mg daily**.",
            "Never use a **fluoroquinolone trial**.",
            "Notify on **Ni-kshay**; test for HIV and diabetes.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Relieve hydronephrosis with a **double-J stent or nephrostomy**.",
            "Infected obstruction needs **drainage the same day**.",
            "Reconstruction waits until **after ATT**.",
            "Remove a dead kidney if it causes pain, infection or hypertension.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Severe CKD: **pyrazinamide and ethambutol three times a week**.",
            "Pregnancy: HRZE is used; **avoid streptomycin**.",
            "Transplant: rifampicin **lowers tacrolimus**; call the team first.",
            "Rifampicin weakens **contraceptive pills**; advise a copper IUCD.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **8 weeks**; repeat culture if first positive.",
            "Repeat **ultrasound and creatinine** during ATT.",
            "A rising creatinine means **new obstruction** until excluded.",
            "Refer early for **fertility** care.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Isoniazid", "5 mg/kg oral daily", "6 months", "Hepatitis, neuropathy"],
            ["Rifampicin", "10 mg/kg oral daily", "6 months", "Orange urine, interactions"],
            ["Pyrazinamide", "25 mg/kg oral daily", "2 months", "Hepatitis, gout; adjust in CKD"],
            ["Ethambutol", "15 mg/kg oral daily", "6 months", "Optic neuritis; adjust in CKD"],
            ["Pyridoxine", "10 mg oral daily", "With isoniazid", "Prevents neuropathy"],
          ],
        },
        {
          heading: "Imaging signs",
          columns: ["Site", "Sign", "Stage"],
          rows: [
            ["Calyx", "Moth-eaten", "Early"],
            ["Infundibulum", "Phantom calyx", "Middle"],
            ["Ureter", "Beaded or pipe-stem", "Late"],
            ["Bladder", "Thimble bladder", "Late"],
            ["Kidney", "Putty kidney", "End stage"],
          ],
        },
        {
          heading: "Sterile pyuria",
          columns: ["Cause", "Clue", "Test"],
          rows: [
            ["TB", "Months of frequency", "Morning urine NAAT and culture"],
            ["Partly treated UTI", "Recent antibiotics", "Repeat culture"],
            ["Chlamydia", "Discharge", "First-void NAAT"],
            ["Stone", "Colic", "Ultrasound or CT"],
            ["Bladder cancer", "Painless haematuria", "Cystoscopy"],
          ],
        },
      ],
      remember: [
        "**Sterile pyuria + haematuria = think TB**.",
        "**Three to five** morning urines, not one.",
        "Drugs heal, scars block: **scan during ATT**.",
        "**Moth-eaten early, putty late**.",
        "**Craggy, beaded, sinus**: TB scrotum.",
        "In kidney failure, **Z and E go thrice weekly**.",
      ],
    },
  },
};

export default revision;
