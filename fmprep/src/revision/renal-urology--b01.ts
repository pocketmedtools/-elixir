import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-acute-urinary-retention": {
    checked: "2026-10",
    updated: [
      "AUA BPH guideline 2021 (amended 2023): alpha-blocker before trial without catheter in AUR.",
      "EAU Non-neurogenic Male LUTS 2024: TWOC after 2-3 days with alpha-blocker; surgery for refractory retention.",
      "BAUS suprapubic catheter guideline 2020: ultrasound-guided bedside SPC; open or cystoscopic insertion in high-risk patients.",
      "EAU Urethral Strictures 2024: no repeated urethrotomy, urethroplasty after one failed endoscopic treatment, buccal mucosa in lichen sclerosus, drug-coated balloon option.",
      "NICE NG194 Postnatal care 2021: assess for retention if no void within 6 hours of birth.",
      "EAU Urological Infections 2024: no routine antibiotic prophylaxis for catheter insertion or change.",
    ],
    master: {
      heading: "Master revision table - Acute urinary retention and urethral stricture",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**AUR**: sudden painful inability to void, palpable bladder, **500-1000 mL** drained; **chronic**: painless, **PVR over 300 mL**; **acute-on-chronic**: drained **over 1000 mL**"],
        ["Epidemiology", "**4.5-6.8 per 1000 man-years**, about 1 in 10 men in their 70s over 5 years; **M:F 13:1**; **BPH causes half to two-thirds**; India - BPH in elderly, **stricture** in younger men"],
        ["Causes", "**Obstructive** (BPH, Ca prostate, stricture, phimosis, clot; women - pelvic mass, retroverted gravid uterus), **neurogenic** (cauda equina, MS, diabetes), **drugs** (anticholinergics, TCAs, antihistamines, decongestants, opioids), **infective**, postoperative/postpartum"],
        ["Pathophysiology", "Static (adenoma) plus **dynamic alpha-1A** obstruction; overdistension injures detrusor; **high-pressure chronic retention** causes hydronephrosis and renal failure; relief causes **post-obstructive diuresis**"],
        ["Classification", "Acute / chronic (high vs low pressure) / acute-on-chronic; **spontaneous vs precipitated**; **refractory** = failed one TWOC; stricture by site, length, cause"],
        ["History and examination", "LUTS, precipitant, haematuria, neuro symptoms; tender dull suprapubic mass; genitalia, **DRE after drainage**; **saddle sensation and anal tone**; blood at meatus"],
        ["Investigations", "Bladder scan, **volume drained**, creatinine/U&E, urine culture, glucose, USG KUB; **defer PSA**; MRI spine if neuro signs; stricture - **uroflowmetry (plateau), RGU + MCU**"],
        ["Urethral catheter", "**14-16 Fr Foley**, **10-11 mL 2% lignocaine gel**, wait 3-5 min, to the hilt, **10 mL sterile water after urine flows**, replace foreskin; **Coude** for BPH; never force"],
        ["Suprapubic catheter", "Failed urethral, **urethral injury**, stricture, prostatitis; bladder full, **2-3 cm above symphysis midline**, needle first, **ultrasound-guided** (BAUS 2020); avoid blind after pelvic surgery"],
        ["Post-retention care", "**Drain completely** (no clamping); **tamsulosin 0.4 mg or alfuzosin 10 mg OD**; **TWOC at 2-3 days**; success PVR under 150-200 mL; failure - catheter or CISC, refer for TURP/HoLEP; **5-ARI** long term"],
        ["Inpatient care", "Admit if raised creatinine, volume over 1 L, sepsis, clot retention, neuro cause; **diuresis over 200 mL/h for 2 h or 3 L/day** - monitor U&E 12-hourly, replace half to two-thirds"],
        ["Urethral stricture", "Iatrogenic, idiopathic, **lichen sclerosus**, trauma; **bulbar commonest**; short first-time bulbar - **DVIU/dilatation**; recurrent or long - **urethroplasty** (EPA, buccal mucosa graft); avoid repeat DVIU"],
        ["Special groups", "**Postpartum 6-hour rule**; retroverted uterus 12-16 weeks; **Fowler syndrome** - sacral neuromodulation; elderly - delirium, anticholinergic burden; children - posterior urethral valves"],
        ["Red flags", "Raised creatinine, painless retention with **saddle anaesthesia**, **blood at meatus**, failed catheter, fever with tender prostate, clot retention, falling BP with diuresis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Man who cannot pass urine - assessment and drainage",
        caption: "Confirm retention, drain it safely, then look for the cause and the danger signs.",
        steps: [
          { label: "Painful inability to void, suprapubic mass", detail: "Bladder scan if obese or unsure; empty bladder means AKI or ureteric obstruction" },
          { label: "Blood at meatus or pelvic fracture?", detail: "Yes - no urethral catheter; SPC and RGU", tone: "decision" },
          { label: "Urethral catheter 14-16 Fr", detail: "Lignocaine gel 10-11 mL, wait 3-5 min; balloon 10 mL water after urine flows" },
          { label: "Fails or known stricture?", detail: "One gentle attempt only; Coude for BPH; else ultrasound-guided SPC", tone: "warn" },
          { label: "Record volume drained, check creatinine", detail: "Over 1 L or raised creatinine - admit, hourly output, watch diuresis" },
          { label: "Neurological screen", detail: "Saddle anaesthesia or lax anal tone - emergency MRI spine", tone: "warn" },
          { label: "Treat cause, stop offending drugs", detail: "Culture urine, treat constipation, defer PSA", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Post-retention ladder in BPH",
        caption: "From the first catheter to definitive treatment.",
        steps: [
          { label: "Drain completely, no clamping", detail: "Watch for diuresis over 200 mL/hour for 2 hours" },
          { label: "Alpha-blocker at catheterisation", detail: "Tamsulosin 0.4 mg or alfuzosin 10 mg once daily" },
          { label: "Trial without catheter at 2-3 days", detail: "Success: good voids, PVR under 150-200 mL", tone: "decision" },
          { label: "Passed: long-term medical therapy", detail: "Add finasteride 5 mg or dutasteride 0.5 mg if prostate over 30-40 mL; review at 2-6 weeks", tone: "good" },
          { label: "Failed: re-catheterise or CISC", detail: "Refractory retention - refer for TURP, HoLEP or prostatectomy", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Urethral versus suprapubic catheter",
        caption: "Choose the route by the urethra and the abdomen.",
        columns: ["Feature", "Urethral catheter", "Suprapubic catheter"],
        rows: [
          ["Best for", "Most AUR, short-term drainage", "Urethral injury, stricture, failed urethral, long-term use"],
          ["Contraindication", "Suspected urethral injury, impassable stricture", "Impalpable bladder, prior pelvic surgery (blind), bladder cancer"],
          ["Main complications", "False passage, paraphimosis, CAUTI, stricture", "Bowel injury, bleeding, displacement"],
          ["Long-term problems", "Urethral erosion, epididymitis", "Fewer urethral problems; sexual activity easier"],
          ["Who inserts", "Family physician, nurse", "Urologist or trained doctor, ultrasound-guided"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Acute retention** is sudden, painful inability to void with a full bladder, usually 500-1000 mL.",
            "**Chronic retention** is painless with a post-void residual over about 300 mL.",
            "**Acute-on-chronic** retention is suggested by a drained volume over 1000 mL.",
            "Men are affected about **13 times** more than women; BPH causes half to two-thirds.",
            "**Urethral stricture** is scarring of the corpus spongiosum; the **bulbar urethra** is the commonest site.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Obstructive**: BPH, prostate cancer, stricture, phimosis, clot; in women pelvic masses and prolapse.",
            "**Neurogenic**: cauda equina, cord compression, multiple sclerosis, diabetic cystopathy, Fowler syndrome.",
            "**Drugs**: anticholinergics, tricyclics, antihistamines, decongestants, opioids and anaesthesia.",
            "**Infective**: acute prostatitis, cystitis, genital herpes; also postoperative and postpartum retention.",
            "Stricture causes: **catheters and TURP**, lichen sclerosus, old gonorrhoea, straddle or pelvic injury.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "BPH obstruction is **static** (adenoma) plus **dynamic** (alpha-1A smooth muscle tone).",
            "Alpha-blockers relax the bladder neck; **5-ARIs shrink** the prostate and prevent future retention.",
            "**High-pressure chronic retention** backs up into the kidneys, causing hydronephrosis and renal failure.",
            "**Post-obstructive diuresis** comes from retained salt and urea plus a tubular concentrating defect.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "AUR: severe suprapubic pain, urge to void, tender dull mass arising from the pelvis.",
            "Elderly patients may present with **delirium or agitation** only.",
            "**New bed-wetting in an older man** suggests high-pressure chronic retention.",
            "Always check **saddle sensation and anal tone**; painless retention may be cauda equina.",
            "**Blood at the meatus** after pelvic injury means urethral injury; avoid urethral catheter.",
            "Stricture: thin **spraying stream**, straining, dribbling and recurrent UTI.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Bladder scan** confirms retention; record the **volume drained** after catheterisation.",
            "Check **creatinine and electrolytes**, urine culture, glucose and ultrasound KUB.",
            "**Defer PSA**; retention and catheterisation raise it falsely.",
            "Emergency **MRI spine** if neurological signs or painless retention.",
            "Stricture: **uroflowmetry** shows a flat plateau curve; **RGU with MCU** gives site and length.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**14-16 Fr Foley** with lignocaine gel; inflate with **10 mL sterile water** after urine flows.",
            "Use a **Coude catheter** for prostatic obstruction; never force against resistance.",
            "**Drain completely**; clamping does not prevent haematuria or diuresis.",
            "Start **tamsulosin 0.4 mg** or **alfuzosin 10 mg** daily at catheterisation.",
            "**Trial without catheter** at 2-3 days; success means PVR under 150-200 mL.",
            "Stop offending drugs, treat constipation and culture-proven UTI.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Failed TWOC**: re-catheterise or teach self-catheterisation, then refer for TURP or HoLEP.",
            "Add **finasteride 5 mg** or **dutasteride 0.5 mg** when prostate is over 30-40 mL.",
            "**Suprapubic catheter**: two finger breadths above the symphysis, bladder full, ultrasound-guided.",
            "Short first-time bulbar stricture: **dilatation or urethrotomy**.",
            "Recurrent or long stricture: **urethroplasty**, with buccal mucosa graft for longer segments.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **raised creatinine**, volume over 1 L, sepsis, clot retention or neurological cause.",
            "**Diuresis**: output over 200 mL per hour for 2 hours, or over 3 L daily.",
            "Let alert patients drink; if IV needed, replace **half to two-thirds** of hourly output.",
            "Clot retention needs a **3-way 20-24 Fr catheter** with washout and irrigation.",
            "Pelvic fracture with meatal blood: **suprapubic catheter**, then retrograde urethrogram.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Postpartum**: assess if no urine passed within 6 hours of birth.",
            "Retroverted gravid uterus at **12-16 weeks** can trap the urethra.",
            "Young woman with painless large retention: **Fowler syndrome**, treated by sacral neuromodulation.",
            "Diabetic cystopathy often suits **clean intermittent self-catheterisation**.",
            "Children: think of **posterior urethral valves** and constipation; refer.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Catheter: false passage, **paraphimosis**, infection and later stricture.",
            "Suprapubic catheter: **bowel injury**, especially after previous abdominal surgery.",
            "Relief: haematuria, hypotension and **post-obstructive diuresis**.",
            "Stricture: abscess, **watering-can perineum**, stones and hydronephrosis.",
            "Repeated urethrotomy has falling success; **urethroplasty cures** about 85-95%.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in retention",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 2% gel", "10-11 mL intraurethral", "Wait 3-5 minutes", "Avoid with urethral trauma"],
            ["Tamsulosin", "0.4 mg orally once daily", "From catheter; TWOC at 2-3 days", "Postural hypotension, floppy iris syndrome"],
            ["Alfuzosin SR", "10 mg orally once daily", "As tamsulosin", "Dizziness; avoid strong CYP3A4 inhibitors"],
            ["Finasteride", "5 mg orally once daily", "Long term, works over 6 months", "Low libido; halves PSA"],
            ["Dutasteride", "0.5 mg orally once daily", "Long term with alpha-blocker", "As finasteride"],
            ["Dexamethasone", "16 mg daily orally or IV", "Malignant cord compression until definitive care", "Hyperglycaemia; give PPI"],
          ],
        },
        {
          heading: "Differential of a man who cannot pass urine",
          columns: ["Condition", "Bladder on scan", "Key feature"],
          rows: [
            ["Acute retention", "Full, painful", "Relief on catheter"],
            ["High-pressure chronic retention", "Full, painless", "Hydronephrosis, raised creatinine, bed-wetting"],
            ["Anuric AKI", "Empty", "Little urine on catheter"],
            ["Bilateral ureteric obstruction", "Empty", "Bilateral hydronephrosis"],
            ["Cauda equina", "Full, painless", "Saddle anaesthesia, lax anal tone"],
          ],
        },
        {
          heading: "Stricture treatment by type",
          columns: ["Stricture", "First choice", "Note"],
          rows: [
            ["Meatal", "Meatotomy or meatoplasty", "Treat lichen sclerosus"],
            ["Short bulbar, first time", "Dilatation or DVIU", "EPA also acceptable"],
            ["Recurrent bulbar", "Urethroplasty", "Avoid repeat DVIU"],
            ["Long bulbar or penile", "Buccal mucosa graft urethroplasty", "Staged for penile"],
            ["Posterior (pelvic fracture)", "SPC, delayed anastomotic urethroplasty", "Repair at about 3 months"],
          ],
        },
      ],
      remember: [
        "Causes of retention - **OPEN-I**: Obstruction, Pharmacological, Endocrine, Neurological, Infection.",
        "Balloon: **10 mL sterile water**, only after urine flows.",
        "BPH needs a **bigger Coude catheter**; stricture needs a smaller one or SPC.",
        "**Never clamp** after drainage; watch for diuresis over 200 mL per hour.",
        "**Alpha-blocker then TWOC** at 2-3 days; ALFAUR success about 62% versus 48%.",
        "**PSA after retention** is falsely high; defer it.",
        "Stricture: **bulbar commonest, RGU to define, urethroplasty to cure**.",
        "**Box-shaped flow curve** means stricture.",
      ],
    },
  },
};

export default revision;
