import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"infectious-fever-fluoroquinolones-macrolides": {
    checked: "2026-12",
    updated: [
      "MHRA January 2024: systemic fluoroquinolones only when other recommended antibiotics are inappropriate",
      "ATS 2025: stable adult outpatients with pneumonia may stop before 5 days, minimum 3 days",
      "CDSCO April 2025: 35 unapproved combinations listed, including cefixime + azithromycin and cefixime + ofloxacin",
      "National Treatment Guidelines version 2.0, July 2025, is the current national document (contents not opened here)",
    ],
    master: {
      heading: "Fluoroquinolones and macrolides in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Mechanism", "Quinolone: DNA gyrase, topoisomerase IV. Macrolide: 50S ribosome"],
        ["Spectrum", "Cipro: Gram-negative, Pseudomonas. Levo, moxi: add pneumococcus. Macrolide: atypicals"],
        ["Quinolone uses", "Culture-proven pyelonephritis, prostatitis, Pseudomonas, drug-resistant TB"],
        ["Macrolide uses", "Typhoid, pertussis, scrub typhus in pregnancy, atypical pneumonia, cholera"],
        ["Misuse", "Viral fever, colds, watery diarrhoea, simple cystitis, long cough"],
        ["TB masking", "Delay about 2-3 weeks; quinolone resistance odds ratio 2.7"],
        ["Quinolone harms", "Tendon, glucose, QT, seizures, neuropathy, aorta, myasthenia"],
        ["Macrolide harms", "QT, CYP3A4 interactions, cramps, cholestasis, pyloric stenosis"],
        ["Before prescribing", "Age, steroids, heart, QT drugs, potassium, glucose drugs, eGFR"],
        ["QTc", "500 ms or more: do not give"],
        ["Better choices", "Amoxicillin, nitrofurantoin, ORS, or no antibiotic"],
        ["Rules", "Watch group; levofloxacin and moxifloxacin in Schedule H1"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Before writing a fluoroquinolone",
        steps: [
          { label: "Is a bacterial infection likely?", detail: "No: no antibiotic, dated review", tone: "decision" },
          { label: "Could this be TB?", detail: "Cough 2 weeks, weight loss, contact: X-ray and NAAT first", tone: "warn" },
          { label: "Will an Access antibiotic do?", detail: "Amoxicillin, nitrofurantoin, doxycycline", tone: "decision" },
          { label: "Check hazards", detail: "Over 60, steroid, sulfonylurea, QT drugs, aneurysm, myasthenia, eGFR", tone: "warn" },
          { label: "Take a culture, then give full dose", detail: "Ciprofloxacin 500 mg twice daily or levofloxacin 750 mg once daily" },
          { label: "Counsel and set a stop date", detail: "Stop for tendon pain, fainting, shakiness", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "QT check for macrolides and quinolones",
        steps: [
          { label: "Any risk factor?", detail: "Heart disease, blackout, low potassium, QT drug", tone: "decision" },
          { label: "None: short course is acceptable", tone: "good" },
          { label: "Present: ECG, potassium, magnesium" },
          { label: "QTc over 450 (men) or 460-470 (women)", detail: "Prefer a beta-lactam or doxycycline", tone: "decision" },
          { label: "QTc 500 ms or more", detail: "Do not give; stop QT drugs; refer", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Two classes side by side",
        columns: ["Feature", "Fluoroquinolones", "Macrolides"],
        rows: [
          ["Target", "Gyrase, topoisomerase IV", "50S ribosome"],
          ["Best at", "Gram-negatives, prostate, bone", "Atypicals, inside cells"],
          ["Special hazard", "Tendon, glucose, aorta", "CYP3A4 interactions"],
          ["Shared hazard", "QT", "QT"],
          ["Pregnancy", "Avoid", "Azithromycin acceptable"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "Quinolones block **DNA gyrase and topoisomerase IV**; macrolides block the **50S ribosome**.",
          "Both are mainly WHO **Watch-group** drugs.",
          "**Azithromycin 500 mg** was the most used private-sector formulation in India in 2019.",
          "Most use is for illness that needs **no antibiotic**.",
        ] },
        { title: "Spectrum and resistance", points: [
          "**Ciprofloxacin**: Pseudomonas yes, pneumococcus poor.",
          "**Moxifloxacin**: lungs yes, urine no.",
          "Typhoid: **over 95%** of isolates resist quinolones in 2024 surveillance reports.",
          "Streptococci: about **35-50%** macrolide resistance in some Indian centres.",
          "**erm** also blocks clindamycin; **mef** does not.",
        ] },
        { title: "When to use", points: [
          "Quinolones: culture-proven **pyelonephritis, prostatitis, Pseudomonas, drug-resistant TB**.",
          "Azithromycin: **typhoid 1 g daily for 7 days**; child 20 mg/kg/day.",
          "Azithromycin: **pertussis, scrub typhus in pregnancy, cholera, atypical pneumonia**.",
          "Sore throat only with **true penicillin allergy**.",
        ] },
        { title: "Misuse and better choices", points: [
          "Viral fever or cold: **no antibiotic**, dated review.",
          "Streptococcal throat: **penicillin V or amoxicillin**.",
          "Watery diarrhoea: **ORS**, zinc in children; no ofloxacin with ornidazole.",
          "Cystitis: **nitrofurantoin** or fosfomycin.",
          "Do not combine **cefixime and azithromycin** for suspected typhoid.",
        ] },
        { title: "TB masking", points: [
          "Levofloxacin gives **false improvement** and lowers test yield.",
          "Diagnosis is delayed by about **2-3 weeks**.",
          "Risk of quinolone-resistant TB rises, **odds ratio 2.7**.",
          "Cough of 2 weeks or more: **NAAT and X-ray first**.",
        ] },
        { title: "Fluoroquinolone hazards", points: [
          "**Tendon rupture**: age over 60, steroids; can start within 48 hours.",
          "**Dysglycaemia**: elders on sulfonylureas or insulin.",
          "**Seizures, neuropathy, delirium, low mood**.",
          "Avoid in **aortic aneurysm and myasthenia gravis**.",
          "**Tizanidine** with ciprofloxacin is contraindicated.",
        ] },
        { title: "Macrolide hazards and QT", points: [
          "Clarithromycin and erythromycin raise **simvastatin, colchicine and carbamazepine** levels.",
          "QT risk: heart disease, low potassium, **escitalopram, ondansetron, domperidone**.",
          "**QTc 500 ms or more**: do not give.",
          "Torsades: **magnesium sulfate 2 g IV**.",
          "Early infancy: watch for **pyloric stenosis**.",
        ] },
        { title: "Special groups", points: [
          "**Pregnancy**: avoid quinolones; azithromycin is acceptable.",
          "**Children**: quinolones only with a clear need.",
          "**CKD**: reduce ciprofloxacin and levofloxacin; moxifloxacin and azithromycin unchanged.",
          "Take ciprofloxacin **2 hours before or 6 hours after** iron, calcium or antacids.",
        ] },
        { title: "Latest updates", points: [
          "**MHRA 2024**: quinolones only when others are inappropriate.",
          "**ATS 2025**: stable outpatients with pneumonia, 3 to under 5 days.",
          "**CDSCO April 2025** listed cefixime + azithromycin combination as unapproved.",
          "Levofloxacin and moxifloxacin are **Schedule H1** drugs.",
        ] },
      ],
      tables: [
        { heading: "Drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["Ciprofloxacin", "500 mg twice daily, oral", "7 days pyelonephritis", "Tendon, glucose; no tizanidine"],
          ["Levofloxacin", "500-750 mg once daily, oral or IV", "5-7 days", "TB masking, tendon, glucose"],
          ["Moxifloxacin", "400 mg once daily, oral", "By indication", "QT; not for urine"],
          ["Azithromycin", "500 mg once daily; typhoid 1 g", "3-5 days; typhoid 7", "QT, loose stools"],
          ["Clarithromycin", "500 mg twice daily, oral", "5-14 days", "CYP3A4 interactions, QT"],
          ["Erythromycin", "500 mg four times daily, oral", "7-14 days", "Cramps, cholestasis, QT"],
        ] },
        { heading: "Misuse and better choice", columns: ["Problem", "Do not give", "Give"], rows: [
          ["Viral fever", "Azithromycin", "Paracetamol, review"],
          ["Long cough", "Levofloxacin", "NAAT, X-ray"],
          ["Watery diarrhoea", "Ofloxacin + ornidazole", "ORS, zinc"],
          ["Cystitis", "Ciprofloxacin", "Nitrofurantoin"],
          ["Strep throat", "Azithromycin", "Amoxicillin or penicillin V"],
        ] },
        { heading: "Patients at risk from quinolones", columns: ["Patient", "Risk"], rows: [
          ["On steroids, over 60", "Tendon rupture"],
          ["On sulfonylurea or insulin", "Hypoglycaemia"],
          ["Aortic aneurysm", "Rupture, dissection"],
          ["Myasthenia gravis", "Respiratory weakness"],
          ["Epilepsy", "Seizures"],
        ] },
      ],
      remember: [
        "No sputum test, no levofloxacin for a long cough.",
        "Cipro for Pseudomonas, moxi for lungs, neither for colds.",
        "Steroid plus quinolone: tendon. Sulfonylurea plus quinolone: low sugar.",
        "Azithromycin interacts least.",
        "QTc 500: stop.",
        "Save azithromycin for typhoid.",
        "One molecule, one indication, one stop date.",
      ],
    },
  },
};

export default revision;
