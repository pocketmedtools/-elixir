import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-post-turp-care": {
    checked: "2026-12",
    updated: [
      "EAU male LUTS 2026: new subsections on alternative enucleation and ablative techniques, and recommendations on male urinary incontinence.",
      "AUA BPH guideline, 2023 amendment: laser enucleation is size-independent; HoLEP, ThuLEP and PVP considered when bleeding risk is high.",
      "CHEST 2022: DOAC stop and restart schedule; no routine heparin bridging for warfarin.",
    ],
    master: {
      heading: "Prostate surgery and aftercare in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Removal or shrinkage of the transition zone for benign obstruction; peripheral zone stays"],
        ["Indications", "RUSHING: retention, UTI, stones, haematuria, renal insufficiency, no response to drugs, gross overflow"],
        ["Choice by size", "Under 30 mL TUIP; 30-80 TURP; over 80 enucleation or simple prostatectomy; HoLEP any size"],
        ["High bleeding risk", "HoLEP, ThuLEP or PVP"],
        ["Antithrombotics", "Aspirin continue; clopidogrel 5 days; warfarin 5 days; DOAC 2 days, restart 48-72 h"],
        ["Early complications", "Bleeding, TUR syndrome, sepsis, failed voiding"],
        ["Day 10-14", "Secondary haemorrhage and clot retention"],
        ["Clot retention", "22-24 Fr three-way, manual washout, then irrigation, then cystoscopy if it fails"],
        ["TUR syndrome", "Glycine, low sodium; furosemide or 3% saline 100-150 mL; limit 8-10 mmol/L per 24 h"],
        ["Leakage", "Culture, residual, pelvic floor training; sling or artificial sphincter after 6-12 months"],
        ["Sexual effects", "Retrograde ejaculation 65-75%; erections usually kept; not contraception"],
        ["Late", "Stricture and bladder neck contracture: good stream turns poor"],
        ["Follow-up", "2 weeks, 6-12 weeks, 3-6 months; histology; new PSA baseline"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Red urine after prostate surgery",
        steps: [
          { label: "Check pulse, BP, temperature, bladder", detail: "Haemoglobin, creatinine, culture, drug list" },
          { label: "Passing urine well with no clots?", detail: "Pink: fluids, laxative, rest, review in 24-48 h", tone: "decision" },
          { label: "Clots or retention: 22-24 Fr three-way catheter", detail: "Cross-match, IV access, call urology", tone: "warn" },
          { label: "Manual washout with 50 mL saline boluses", detail: "Until no clots return" },
          { label: "Then continuous irrigation", detail: "Keep outflow light pink" },
          { label: "Still bleeding: cystoscopy and diathermy", detail: "Embolisation as rescue", tone: "warn" },
          { label: "Clear urine: written antithrombotic restart date", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which operation?",
        root: "Surgery needed for benign obstruction",
        arms: [
          { label: "Under 30 mL", steps: ["TUIP if no middle lobe", "Ejaculation often kept"] },
          { label: "30-80 mL", steps: ["Mono- or bipolar TURP", "HoLEP or PVP as alternatives"] },
          { label: "Over 80 mL", steps: ["HoLEP or ThuLEP", "Simple prostatectomy"] },
          { label: "High bleeding risk", tone: "warn", steps: ["HoLEP, ThuLEP or PVP"] },
          { label: "Ejaculation is the priority", tone: "decision", steps: ["UroLift, Rezum or aquablation", "Accept more re-treatment"] },
        ],
      },
      {
        kind: "compare",
        heading: "TURP versus HoLEP",
        columns: ["Point", "TURP", "HoLEP"],
        rows: [
          ["Size", "30-80 mL", "Any size"],
          ["Method", "Resects chips", "Enucleates and morcellates"],
          ["Transfusion", "About 6%", "Lower"],
          ["TUR syndrome", "Monopolar only", "Largely avoided (saline)"],
          ["Catheter time", "1-3 days", "Often within a day"],
          ["Retrograde ejaculation", "65-75%", "Also common"],
          ["Limits", "Bleeding in large glands", "Learning curve, few centres"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "Surgery relieves **benign prostatic obstruction** by removing or shrinking the transition zone.",
          "The **peripheral zone remains**, so prostate cancer is still possible.",
          "**TURP** is the reference operation; **HoLEP** enucleates the whole adenoma.",
          "Healing of the raw fossa takes about **6-12 weeks**.",
        ] },
        { title: "Causes and risk factors", points: [
          "Indications are **RUSHING**: retention, UTI, stones, haematuria, insufficiency, no response, gross overflow.",
          "Large size or a high residual **alone** is not an indication.",
          "Bleeding triggers are straining, infection, heavy work and restarted **antithrombotics**.",
          "Suspect a **neurogenic bladder** first in Parkinson's disease, stroke or long diabetes.",
        ] },
        { title: "Classification that matters", points: [
          "**Under 30 mL**: TUIP if there is no middle lobe.",
          "**30-80 mL**: TURP, monopolar or bipolar.",
          "**Over 80 mL**: laser enucleation or simple prostatectomy.",
          "**HoLEP and ThuLEP** suit any size and men with high bleeding risk.",
          "**UroLift, Rezum and aquablation** protect ejaculation better.",
        ] },
        { title: "Clinical features", points: [
          "**Normal for 2-6 weeks**: pink urine, burning, frequency, urgency, mild dribbling.",
          "**Days 10-14**: secondary haemorrhage, often after straining.",
          "**Clot retention**: red urine, clots, painful palpable bladder.",
          "**TUR syndrome**: confusion, nausea, bradycardia and low sodium within 24 hours.",
          "**Stream good then poor**: stricture or bladder neck contracture.",
          "**Dry orgasm** with normal erection: retrograde ejaculation.",
        ] },
        { title: "Investigations", points: [
          "Before: urine culture, creatinine, haemoglobin, **prostate volume**, residual, and PSA if useful.",
          "Bleeding: haemoglobin, coagulation, creatinine, culture and **cross-match**.",
          "Poor stream: flow rate, residual, then **urethrogram or cystoscopy**.",
          "Dipstick stays positive for weeks, so rely on **culture and symptoms**.",
          "Read the **histology**; take a new PSA baseline at 3-6 months.",
        ] },
        { title: "Treatment - first line", points: [
          "Fluids 2-2.5 L a day, **laxative for 4 weeks**, no heavy lifting for 2-4 weeks.",
          "**Pelvic floor exercises** three times a day for at least 3 months.",
          "Stop **BPH drugs** once voiding well.",
          "Continue **aspirin**; stop warfarin or clopidogrel 5 days before surgery.",
          "Restart a **DOAC 48-72 hours** after surgery if urine is clear.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "Pass a **22-24 Fr three-way catheter** for clot retention.",
          "**Wash out by hand first**, then start continuous irrigation.",
          "If washout fails, arrange **cystoscopic clot evacuation**.",
          "TUR syndrome with seizures: **3% saline 100-150 mL** IV.",
          "Limit sodium rise to **8-10 mmol/L in 24 hours**.",
        ] },
        { title: "Complications and red flags", points: [
          "TURP pooled rates: **incontinence 8%**, transfusion 6%, stricture 3%, bladder neck stenosis 2%.",
          "**Retrograde ejaculation** follows about 65-75% of TURPs and is usually permanent.",
          "Leakage beyond 6-12 months may need a **sling or artificial sphincter**.",
          "Admit for clots, retention, **fever with rigors**, hypotension or confusion.",
          "Haematuria beyond **3 months** needs a cancer work-up.",
        ] },
        { title: "Referral and follow-up", points: [
          "**2 weeks**: bleeding, voiding, histology and antithrombotic plan.",
          "**6-12 weeks**: IPSS, residual, leakage and sexual function.",
          "**3-6 months**: PSA baseline and stream.",
          "Refer any late fall in stream, recurrent UTI or persistent leakage.",
        ] },
        { title: "Latest updates", points: [
          "**EAU 2026** adds newer enucleation and ablation techniques and advice on male incontinence.",
          "**AUA 2023** supports laser options in men with high bleeding risk.",
          "**CHEST 2022** discourages routine heparin bridging.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs around surgery",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lactulose", "15-30 mL oral daily", "4 weeks", "Bloating"],
            ["Paracetamol", "500 mg-1 g oral every 6-8 h", "3-7 days", "Maximum 3-4 g/day"],
            ["Mirabegron", "25-50 mg oral daily", "Review 4-8 weeks", "Raised BP"],
            ["Solifenacin", "5-10 mg oral daily", "Review 4 weeks", "Retention, constipation, confusion"],
            ["3% saline", "100-150 mL IV over 10-20 min", "Repeat 2-3 times", "Limit rise to 8-10 mmol/L per 24 h"],
            ["Furosemide", "20-40 mg IV", "Single dose if overloaded", "Hypotension"],
          ],
        },
        {
          heading: "Complications by time",
          columns: ["Time", "Problem", "Action"],
          rows: [
            ["0-24 hours", "Primary bleeding, TUR syndrome", "Resuscitate; check sodium"],
            ["1-7 days", "Failed voiding, sepsis", "Catheter, culture, antibiotic"],
            ["10-14 days", "Secondary haemorrhage", "Three-way catheter, washout"],
            ["Up to 3 months", "Urgency, stress leakage", "Pelvic floor training"],
            ["Months", "Stricture, bladder neck contracture", "Urethrogram, urology"],
          ],
        },
        {
          heading: "Antithrombotic timing",
          columns: ["Drug", "Stop", "Restart"],
          rows: [
            ["Aspirin", "Continue", "Not stopped"],
            ["Clopidogrel", "5 days", "Surgeon's date"],
            ["Warfarin", "5 days or more", "12-24 h if haemostasis secure"],
            ["Apixaban, rivaroxaban", "2 days", "48-72 h"],
            ["Dabigatran", "1-4 days by renal function", "48-72 h"],
          ],
        },
      ],
      remember: [
        "**RUSHING** gives the indications for surgery.",
        "**30 and 80 mL** are the two volumes to remember.",
        "**Wash before you irrigate.**",
        "**Day 10-14** = slough separates = secondary bleed.",
        "**Dry orgasm** is not impotence and not contraception.",
        "**Good stream gone bad** = stricture.",
        "No stopped blood thinner without a **written restart date**.",
      ],
    },
  },
};

export default revision;
