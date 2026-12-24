import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"eye-ent-herpes-zoster-ophthalmicus": {
    checked: "2026-12",
    updated: [
      "ZEDS (JAMA Ophthalmology 2025): valacyclovir 1 g daily for 12 months missed its 12-month endpoint but had fewer events at 18 months.",
      "NHS Scotland Eyecare Guideline 2026: oral antiviral for 7 days, ideally within 72 hours.",
      "Walia et al 2024: more HZO recurrence in the 56 days after recombinant vaccine, so arrange an eye check.",
    ],
    master: {
      heading: "HZO: the whole answer in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Reactivation of VZV in the V1 dermatome, with or without eye disease"],
        ["Burden", "4-20% of zoster; eye involved in about half if untreated"],
        ["Risk factors", "Age over 50, HIV, cancer, steroids, biologics, JAK inhibitors, diabetes"],
        ["Hutchinson's sign", "Vesicles on the nasal tip or side: nasociliary nerve; about 3-fold eye risk"],
        ["Examination", "Acuity, pupils, movements, fluorescein, corneal sensation"],
        ["Investigations", "Clinical diagnosis; creatinine, glucose, HIV if under 50; PCR if atypical"],
        ["Antiviral", "Acyclovir 800 mg 5 times daily or valacyclovir 1 g 3 times daily for 7 days"],
        ["Timing", "Ideally within 72 hours; later if new vesicles, eye disease or immunosuppression"],
        ["Pain", "Paracetamol, tramadol, gabapentin or amitriptyline"],
        ["Avoid", "Steroid drops in primary care; topical acyclovir alone"],
        ["Refer", "Same day if vision, pain, photophobia or staining; 24-48 hours if Hutchinson's sign only"],
        ["Admit", "Disseminated, CNS, retinitis, severe immunosuppression: IV acyclovir 10 mg/kg 8-hourly"],
        ["Complications", "Keratitis, uveitis with high IOP, neurotrophic ulcer, retinal necrosis, PHN, stroke"],
        ["Prevention", "Recombinant vaccine from 50 years, 2 doses 2-6 months apart"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Unilateral forehead pain or rash: OPD pathway",
        steps: [
          { label: "Unilateral V1 pain or vesicles", detail: "Stops at the midline; note rash onset time" },
          { label: "Check nose tip and visual acuity", detail: "Then pupils, movements, fluorescein, corneal sensation", tone: "decision" },
          { label: "Start full-dose oral antiviral today", detail: "Acyclovir 800 mg 5 times daily or valacyclovir 1 g 3 times daily, 7 days", tone: "good" },
          { label: "Eye symptoms or abnormal eye?", detail: "Yes: ophthalmology the same day; no steroid drops", tone: "warn" },
          { label: "Hutchinson's sign, quiet eye", detail: "Slit lamp within 24-48 hours" },
          { label: "Review days 2-3, 7, 14, then 4-6 weeks", detail: "Vision, pain score, corneal sensation" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder",
        steps: [
          { label: "Oral antiviral for everyone", detail: "7 days; adjust for eGFR" },
          { label: "Pain and surface care", detail: "Paracetamol, gabapentin or amitriptyline, lubricants" },
          { label: "Ophthalmologist: steroid drops under cover", detail: "Stromal keratitis or uveitis; monitor IOP", tone: "decision" },
          { label: "IV acyclovir 10 mg/kg 8-hourly", detail: "Dissemination, CNS disease, severe immunosuppression", tone: "warn" },
          { label: "Consider valacyclovir 1 g daily for 1 year", detail: "Recurrent keratitis or uveitis; shared decision (ZEDS 2025)" },
        ],
      },
      {
        kind: "compare",
        heading: "Zoster pseudodendrite or simplex dendrite",
        columns: ["Feature", "Zoster", "Simplex"],
        rows: [
          ["Lesion", "Raised mucous plaque", "True ulcer"],
          ["Ends", "Tapered", "Terminal bulbs"],
          ["Fluorescein", "Stains poorly", "Base stains brightly"],
          ["Skin", "V1 rash, scars", "Few vesicles, no scar"],
          ["Acyclovir dose", "800 mg 5 times daily", "400 mg 5 times daily"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["HZO is **reactivation of varicella-zoster virus in V1**, with or without eye disease.", "It makes up about **4-20%** of all zoster.", "The eye is involved in about **half** if untreated.", "Lifetime risk of zoster is about 1 in 3, rising after 50 years."] },
        { title: "Causes and risk factors", points: ["**Age over 50** is the main risk factor.", "Others: HIV, cancer, transplant, steroids, biologics, JAK inhibitors and diabetes.", "Zoster under 50 years: **offer an HIV test**."] },
        { title: "Pathophysiology", points: ["Virus stays latent in the **trigeminal ganglion** and reactivates when T-cell immunity falls.", "It travels down the nerve, so **pain comes before rash**.", "The **nasociliary nerve** supplies both the nasal tip and the eyeball.", "Damage comes from virus, immune reaction and nerve loss."] },
        { title: "Clinical features", points: ["Burning unilateral forehead pain for 1-5 days, then vesicles that **stop at the midline**.", "**Hutchinson's sign**: vesicles on the tip, side or root of the nose.", "Hutchinson's sign raises eye risk about **three-fold**; its absence does not exclude eye disease.", "Eye disease may start after the skin heals.", "Lid swelling can cross to the other side by gravity."] },
        { title: "Examination", points: ["Check **visual acuity first**, then pupils and eye movements.", "**Fluorescein**: pseudodendrite is raised, without terminal bulbs.", "Test **corneal sensation** before any anaesthetic drop.", "Uveitis with **high IOP** and sectoral iris atrophy suggests a herpes virus."] },
        { title: "Investigations", points: ["The diagnosis is **clinical**; do not wait for tests.", "Check creatinine and glucose; test HIV when indicated.", "**PCR** of vesicle fluid for atypical or disseminated disease.", "Tzanck smear cannot separate VZV from HSV."] },
        { title: "Treatment - first line", points: ["**Acyclovir 800 mg five times daily for 7 days**, or valacyclovir 1 g three times daily.", "Start ideally **within 72 hours**, but treat later if the eye is involved.", "Pain: paracetamol, then tramadol; add gabapentin or amitriptyline early.", "Use lubricating drops; **no steroid drops** in primary care.", "Oral steroids do not prevent postherpetic neuralgia."] },
        { title: "Inpatient / emergency care", points: ["Admit for dissemination, encephalitis, stroke, retinitis or severe immunosuppression.", "**IV acyclovir 10 mg/kg every 8 hours**, slowly, with fluids.", "Reduce antiviral doses in CKD; **confusion** suggests neurotoxicity.", "Pregnancy: acyclovir is preferred."] },
        { title: "Referral and follow-up", points: ["**Same day**: poor vision, photophobia, ciliary flush, staining or diplopia.", "**24-48 hours**: Hutchinson's sign with a quiet eye.", "Review at days 2-3, 7 and 14, then at 4-6 weeks and 3 months.", "**PHN** is pain for 90 days or more; use gabapentin, pregabalin or amitriptyline."] },
        { title: "Latest updates", points: ["**ZEDS 2025**: valacyclovir 1 g daily for a year missed its 12-month endpoint.", "Fewer events were seen at 18 months, 32% against 40%.", "**Recombinant vaccine** from 50 years: 2 doses, 2-6 months apart.", "After previous HZO, vaccinate when quiet and arrange an eye check."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Acyclovir", "800 mg orally 5 times daily", "7 days", "Reduce in CKD; hydrate"],
            ["Valacyclovir", "1 g orally 3 times daily", "7 days", "Confusion in CKD"],
            ["Famciclovir", "500 mg orally 3 times daily", "7 days", "Reduce in CKD"],
            ["IV acyclovir", "10 mg/kg every 8 hours", "7-14 days", "Nephrotoxicity"],
            ["Gabapentin", "300 mg at night, then 3 times daily", "Titrate to response", "Sedation, falls"],
            ["Amitriptyline", "10-25 mg at night", "Titrate to response", "Retention, heart block, angle closure"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Condition", "Clue"],
          rows: [
            ["Herpes simplex", "Recurrent, true dendrite with terminal bulbs"],
            ["Orbital cellulitis", "Proptosis, painful eye movements, fever"],
            ["Contact dermatitis", "Itch, often bilateral"],
            ["Erysipelas", "Raised edge, crosses midline"],
            ["Giant cell arteritis", "Jaw claudication, high ESR and CRP, no rash"],
          ],
        },
        {
          heading: "Referral urgency",
          columns: ["Finding", "When"],
          rows: [
            ["Poor vision, photophobia, staining", "Same day"],
            ["Hutchinson's sign, quiet eye", "24-48 hours"],
            ["Normal eye, no nasal lesion", "Within a week"],
            ["Dissemination or CNS signs", "Emergency admission"],
          ],
        },
      ],
      remember: [
        "Tip of the nose: look at the eye.",
        "800 for zoster, 400 for simplex.",
        "72 hours is a target, not a barrier.",
        "Zoster lesion sits on the cornea; simplex digs into it.",
        "High IOP with uveitis: think herpes.",
        "Young adult with zoster: test for HIV.",
        "No steroid drops without a slit lamp.",
      ],
    },
  },
};

export default revision;
