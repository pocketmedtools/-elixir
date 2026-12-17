import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-catheter-associated-uti": {
    checked: "2026-10",
    updated: [
      "IDSA 2025 complicated UTI guideline: CAUTI treated as complicated UTI; 7 days for prompt responders, early IV-to-oral switch.",
      "EAU Urological Infections 2025: no screening or treatment of catheter bacteriuria; replace long-term catheter before culture.",
      "NICE NG139 (updated 2023): no routine antiseptic meatal cleaning or bladder washouts; single-use sterile lubricant.",
      "CDC NHSN 2025: surveillance CAUTI needs catheter over 2 days and 10^5 CFU/mL; Candida excluded.",
      "IDSA AMR Guidance 2024: carbapenem for ESBL pyelonephritis or cUTI unless an oral agent is susceptible.",
    ],
    master: {
      heading: "CAUTI and catheter care - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Symptoms, no other source, 10^3 CFU/mL or more in catheter urine, or within 48 h of removal (IDSA)"],
        ["CA-ASB", "10^5 CFU/mL without symptoms; expected; not screened, not treated"],
        ["Burden", "Bacteriuria 3-7% per catheter day; nearly 100% by 30 days; 70-80% of hospital UTIs are catheter-related"],
        ["Organisms", "E. coli, Klebsiella, Pseudomonas, Enterococcus, Candida; long-term: polymicrobial, Proteus"],
        ["Pathogenesis", "Extraluminal (two-thirds) and intraluminal routes; biofilm; urease and encrustation"],
        ["Symptoms", "Fever, rigors, delirium without cause, flank pain, haematuria; dysuria only after removal"],
        ["Investigations", "Culture before antibiotics from port or new catheter; no dipstick; blood cultures if febrile; USG if no response"],
        ["Catheter action", "Remove if not needed; replace if over 2 weeks old, then culture"],
        ["Mild treatment", "Oral by antibiogram: cefixime or amoxicillin-clavulanate; levofloxacin 5 days only if susceptible"],
        ["Severe treatment", "Pip-taz or ceftriaxone plus amikacin; meropenem in shock or ESBL; de-escalate at 48-72 h"],
        ["Duration", "7 days if prompt response; 10-14 days if delayed; Candida fluconazole 14 days if symptomatic"],
        ["Long-term care", "CISC or suprapubic preferred; closed drainage; change silicone up to 12 weeks; manage blockage"],
        ["Prevention", "Indication only, aseptic insertion, closed drainage, daily review, removal within 24 h post-op"],
        ["Do not", "Treat CA-ASB, culture bag urine, give prophylaxis at change, do routine washouts"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Fever in a catheterised patient",
        steps: [
          { label: "Fever or sepsis signs in a catheterised patient", detail: "qSOFA or NEWS2; check catheter drainage", tone: "neutral" },
          { label: "Search for another source", detail: "Chest, lines, wounds, pressure sores, C. difficile, DVT", tone: "decision" },
          { label: "Catheter over 2 weeks old?", detail: "Yes: replace it first; still needed? if not, remove", tone: "decision" },
          { label: "Urine culture from new catheter or sampling port", detail: "Never from the bag; blood cultures if febrile", tone: "neutral" },
          { label: "Empirical antibiotic by severity and antibiogram", detail: "Oral if mild; IV pip-taz or ceftriaxone plus amikacin if septic", tone: "warn" },
          { label: "Review at 48-72 hours", detail: "De-escalate by culture; USG if no response", tone: "decision" },
          { label: "Total 7 days if prompt response", detail: "10-14 days if delayed; no test-of-cure culture", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Choosing bladder drainage - least invasive first",
        steps: [
          { label: "No catheter: toileting, urinal, pads, bladder scan", detail: "Incontinence alone is not an indication", tone: "good" },
          { label: "External (condom) catheter", detail: "Men with incontinence, no retention", tone: "good" },
          { label: "Clean intermittent self-catheterisation", detail: "4-6 times daily; under 500 mL each time", tone: "neutral" },
          { label: "Suprapubic catheter", detail: "Long-term need, urethral damage, sexually active", tone: "neutral" },
          { label: "Indwelling urethral catheter", detail: "Shortest time; 12-14 Fr; review daily", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "CA-ASB versus CAUTI",
        columns: ["Feature", "CA-ASB", "CAUTI"],
        rows: [
          ["Symptoms", "None", "Fever, rigors, flank pain, delirium without other cause"],
          ["Culture", "10^5 CFU/mL", "10^3 CFU/mL"],
          ["Pyuria", "Common", "Common; absence argues against"],
          ["Treat?", "No (except pregnancy, pre-urology)", "Yes, 7-14 days"],
          ["Catheter", "Review need", "Remove or replace"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**CAUTI**: symptoms, no other source, and 10^3 CFU/mL or more in catheter urine.",
            "Counts up to **48 hours** after catheter removal.",
            "**CA-ASB**: 10^5 CFU/mL without symptoms; expected and not treated.",
            "Bacteriuria rises **3-7% per catheter day**; nearly universal by 30 days.",
            "**Long-term** catheter means 30 days or more; infections often polymicrobial.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Duration** of catheterisation is the biggest risk.",
            "Others: **female sex**, elderly, diabetes, broken closed drainage, poor aseptic insertion.",
            "**E. coli** commonest; also Klebsiella, Pseudomonas, Enterococcus, Candida.",
            "**Proteus** and other urease producers cause encrustation and blockage.",
            "In India, **ESBL and carbapenem resistance** are common in catheter isolates.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Extraluminal** route along the outer surface causes about two-thirds of infections.",
            "**Intraluminal** route follows a contaminated bag or broken closed system.",
            "**Biofilm** shields bacteria from antibiotics and neutrophils.",
            "**Urease** makes urine alkaline and deposits struvite on the catheter.",
            "**Purple urine bag**: alkaline urine, constipation and indigo from indoxyl sulfate.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Fever and rigors** with no other cause are the main clues.",
            "Also flank pain, **delirium** without other cause, haematuria, pelvic discomfort.",
            "**Dysuria and frequency** count only after the catheter is removed.",
            "Spinal injury: new **spasticity or autonomic dysreflexia** may be the only sign.",
            "**Cloudy or smelly urine** alone is not CAUTI.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Culture before antibiotics** in every suspected CAUTI.",
            "Catheter over 2 weeks old: **replace first**, culture from the new one.",
            "Take urine from the **sampling port**, never from the bag.",
            "**Dipstick and pyuria** are not valid in catheterised patients.",
            "**Blood cultures** if febrile; ultrasound if no response by 72 hours.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Remove** the catheter if not needed; otherwise replace if over 2 weeks.",
            "Mild: oral **cefixime or amoxicillin-clavulanate** by local antibiogram.",
            "**Levofloxacin 750 mg** daily for 5 days only for non-severe, susceptible infection.",
            "**Nitrofurantoin** only for cystitis after removal; never for febrile CAUTI.",
            "**7 days** if prompt response; 10-14 days if delayed.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Sepsis bundle** within 1 hour: lactate, cultures, IV antibiotic, fluids.",
            "Empirical **pip-taz** or **ceftriaxone plus amikacin**; meropenem in shock or ESBL.",
            "**Relieve obstruction**: change blocked catheter, nephrostomy for infected hydronephrosis.",
            "**De-escalate** by culture; switch to oral after 48 hours afebrile.",
            "Symptomatic Candida: **fluconazole 200-400 mg** daily for 14 days.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: catheter bacteriuria is treated with pregnancy-safe drugs.",
            "**Before TURP**: screen and treat bacteriuria just before the procedure.",
            "**Neurogenic bladder**: intermittent catheterisation preferred; no long-term prophylaxis.",
            "**Elderly**: delirium is a poor marker; look for another source first.",
            "**CKD**: adjust aminoglycosides, carbapenems and fluconazole to eGFR.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Urosepsis**, pyelonephritis, renal or prostatic abscess, epididymo-orchitis.",
            "**Blockage**, bypassing, bladder stones and autonomic dysreflexia.",
            "**Stricture**, false passage and meatal erosion with long-term urethral catheters.",
            "Bladder **squamous cell carcinoma** after more than 10 years of catheters.",
          ],
        },
        {
          title: "Referral, follow-up and latest updates",
          points: [
            "Refer for **recurrent blockage**, stones, failed insertion or non-deflating balloon.",
            "**Review need daily** and plan trial without catheter; alpha-blocker before TWOC in BPH.",
            "**IDSA 2025**: CAUTI is complicated UTI; 7 days for prompt responders.",
            "**NICE NG139 2023**: no routine antiseptic meatal cleaning or washouts.",
            "**CDC NHSN 2025**: surveillance threshold 10^5 CFU/mL; Candida excluded.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for CAUTI",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cefixime", "200 mg orally twice daily", "7 days", "Misses ESBL, Enterococcus, Pseudomonas"],
            ["Amoxicillin-clavulanate", "625 mg orally three times daily", "7 days", "Diarrhoea, cholestasis; penicillin allergy"],
            ["Levofloxacin", "750 mg orally once daily", "5 days, non-severe and susceptible", "Tendon rupture, QT, aortic aneurysm"],
            ["Nitrofurantoin MR", "100 mg orally twice daily", "5 days, cystitis after removal", "No tissue levels; avoid eGFR under 45"],
            ["Piperacillin-tazobactam", "4.5 g IV every 6-8 hours", "7 days with oral step-down", "Hypokalaemia; renal dose adjust"],
            ["Ceftriaxone plus amikacin", "2 g IV daily plus 15 mg/kg IV daily", "Short amikacin course", "Amikacin nephro- and ototoxicity"],
            ["Meropenem", "1 g IV every 8 hours", "Shock or ESBL; de-escalate", "Seizures, C. difficile; reserve drug"],
            ["Fluconazole", "200-400 mg orally daily", "14 days, symptomatic Candida", "QT, liver, interactions"],
          ],
        },
        {
          heading: "Catheter indications",
          columns: ["Appropriate", "Inappropriate"],
          rows: [
            ["Acute retention or outlet obstruction", "Incontinence alone"],
            ["Output monitoring in the critically ill", "Nursing convenience"],
            ["Selected perioperative use", "Post-op beyond 24 h without reason"],
            ["Sacral wound healing in incontinence", "To get a urine sample"],
            ["End-of-life comfort", "When CISC or condom catheter would do"],
          ],
        },
        {
          heading: "Catheter routes",
          columns: ["Route", "Use", "Main problem"],
          rows: [
            ["Urethral Foley", "Short-term retention, critically ill", "Highest infection, stricture"],
            ["Suprapubic", "Long-term need", "Insertion injury, stoma infection"],
            ["Intermittent (CISC)", "Neurogenic bladder", "Needs dexterity and training"],
            ["Condom", "Male incontinence, no retention", "Skin maceration"],
          ],
        },
      ],
      remember: [
        "**Treat the patient, not the culture** - catheter bacteriuria is expected.",
        "**10^3 with symptoms, 10^5 without.**",
        "Old catheter: **change, culture, then treat**.",
        "Best antibiotic for CAUTI is **catheter removal**.",
        "Bundle **ABCDE**: Adherence, Bladder scan, Condom/alternatives, Do not use without indication, Early removal.",
        "**Proteus** means encrustation, blockage and struvite.",
        "Nitrofurantoin is **bladder-only** - not for fever.",
      ],
    },
  },
};

export default revision;
