import type { RevisionSet } from "./index";

const revision: RevisionSet = {};

revision["infectious-fever-infective-endocarditis"] = {
  checked: "2026-10",
  updated: [
    "Duke-ISCVID 2023: cardiac CT, FDG PET/CT and surgical inspection added as major criteria; typical organisms widened; PCR and Bartonella serology added.",
    "ESC 2023 IE: Endocarditis Team Class I; urgent surgery redefined as within 3-5 days.",
    "ESC 2023 IE: partial oral step-down after at least 10 days IV in stable left-sided IE (POET).",
    "ESC 2023 IE: cefazolin equal to cloxacillin for MSSA; no gentamicin in staphylococcal native-valve IE; TOE even after positive TTE.",
    "ESC 2023 IE and AHA 2021: clindamycin removed from dental prophylaxis; transcatheter valves and VADs added to high-risk group.",
  ],
  master: {
    heading: "Infective endocarditis on one page",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Infection of endocardium (valve, prosthesis, device) with a vegetation; acute (S. aureus) or subacute (viridans streptococci)"],
      ["Burden", "3-10 per 100 000/year; India: young, RHD substrate, culture-negative 30-50% from prior antibiotics; in-hospital mortality 15-30%"],
      ["Organisms", "Viridans streptococci, S. aureus, E. faecalis, S. gallolyticus (colon cancer), CoNS (early PVE), HACEK; culture-negative: Coxiella, Bartonella, Brucella"],
      ["Pathogenesis", "Jet injury, sterile platelet-fibrin NBTE, bacteraemia with adhesins, vegetation on low-pressure side; emboli and immune complexes"],
      ["Clinical", "Fever 90%, murmur 85%, splinters, Osler (tender), Janeway (painless), Roth spots, splenomegaly, clubbing, emboli, heart failure"],
      ["Diagnosis", "Duke-ISCVID 2023: definite = 2 major, 1 major + 3 minor, or 5 minor; possible = 1 major + 1 minor, or 3 minor"],
      ["Blood cultures", "3 sets, separate venepunctures, 30 minutes apart, 10 mL per bottle, before antibiotics"],
      ["Imaging", "TTE first, TOE for prosthesis, negative TTE with suspicion, or to define complications; repeat in 5-7 days; CT and PET/CT"],
      ["Empirical", "Ampicillin + (flu)cloxacillin + gentamicin; early PVE: vancomycin + gentamicin + rifampicin"],
      ["Targeted", "Strep: penicillin or ceftriaxone 4 weeks; MSSA: cloxacillin or cefazolin 4-6 weeks; MRSA: vancomycin/daptomycin; E. faecalis: ampicillin + ceftriaxone 6 weeks; HACEK: ceftriaxone"],
      ["Surgery", "Emergency for shock/pulmonary oedema; urgent (3-5 days) for abscess, block, fistula, fungal/MDR, persistent bacteraemia, vegetation 10 mm with emboli"],
      ["Complications", "Heart failure, root abscess, emboli (stroke), mycotic aneurysm, GN, splenic abscess, drug nephrotoxicity"],
      ["Prevention", "Dental hygiene; amoxicillin 2 g 30-60 min before dental procedures in high-risk only; azithromycin 500 mg if allergic; no clindamycin"],
      ["Viva traps", "Cultures before antibiotics; Osler Ouch; duration from first negative culture; S. gallolyticus means colonoscopy; benzathine penicillin does not prevent IE"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Suspected infective endocarditis: work-up",
      steps: [
        { label: "Fever with murmur, prosthesis, device or SAB", detail: "Suspect IE; examine for stigmata and emboli", tone: "neutral" },
        { label: "Three blood culture sets before antibiotics", detail: "Separate sites, 30 minutes apart, 10 mL per bottle", tone: "warn" },
        { label: "Transthoracic echo", detail: "Sensitivity about 70% native, 50% prosthetic", tone: "neutral" },
        { label: "TOE: prosthesis, negative TTE, or complications", detail: "Repeat in 5-7 days if negative and suspicion persists", tone: "decision" },
        { label: "Still unclear: cardiac CT, FDG PET/CT, serology", detail: "Coxiella, Bartonella, Brucella; valve PCR", tone: "decision" },
        { label: "Apply Duke-ISCVID 2023", detail: "Definite, possible or rejected", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Management ladder in IE",
      steps: [
        { label: "Endocarditis Team at a reference centre", detail: "Cardiology, surgery, ID, microbiology, imaging", tone: "neutral" },
        { label: "Empirical IV antibiotics after cultures", detail: "Ampicillin + cloxacillin + gentamicin; early PVE vancomycin + gentamicin + rifampicin", tone: "neutral" },
        { label: "Targeted therapy by organism and MIC", detail: "4 weeks NVE, 6 weeks PVE, from first negative culture", tone: "good" },
        { label: "Oral step-down if stable after 10 days IV", detail: "POET; no abscess on TOE", tone: "decision" },
        { label: "Urgent surgery within 3-5 days", detail: "Abscess, block, fungal, persistent bacteraemia, vegetation 10 mm with emboli", tone: "warn" },
        { label: "Emergency surgery within 24 hours", detail: "Cardiogenic shock or refractory pulmonary oedema", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Acute versus subacute IE",
      columns: ["Feature", "Acute IE", "Subacute IE"],
      rows: [
        ["Organism", "S. aureus", "Viridans streptococci, enterococci"],
        ["Valve", "Can infect normal valve", "Damaged valve (RHD, congenital)"],
        ["Course", "Days, toxic, destructive", "Weeks to months, low-grade fever"],
        ["Signs", "Abscess, heart failure, metastatic infection", "Immune signs: Osler, Roth, GN, clubbing, splenomegaly"],
        ["Mortality", "High without surgery", "Lower; curable with antibiotics"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Infective endocarditis** is infection of a valve, prosthesis or device with a **vegetation**.",
          "Incidence is **3-10 per 100 000** a year and rising with prostheses and devices.",
          "In India, patients are young and **rheumatic heart disease** is the commonest substrate.",
          "**Culture-negative IE** is 30-50% in India, mostly from antibiotics before cultures.",
          "In-hospital mortality is **15-30%**; worst with S. aureus, PVE and heart failure.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Viridans streptococci** cause most community native-valve IE in India.",
          "**S. aureus** causes acute IE and can infect a normal valve.",
          "**S. gallolyticus** IE means a search for colorectal cancer.",
          "Culture-negative organisms: **Coxiella, Bartonella, Brucella**, fungi.",
          "High risk: previous IE, **prosthetic valve**, cyanotic congenital heart disease.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Jet injury leads to a sterile platelet-fibrin clot (**NBTE**).",
          "Bacteraemic organisms stick using **adhesins** and form a vegetation.",
          "Vegetations sit on the **low-pressure side**: atrial mitral, ventricular aortic.",
          "Dense, slow-growing bacteria need **high-dose bactericidal drugs for weeks**.",
          "Emboli cause Janeway lesions and strokes; **immune complexes** cause Osler nodes, Roth spots and GN.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "**Fever** in 90% and a **new or changing murmur** in 85%.",
          "**Osler nodes** are tender finger pulp nodules; **Janeway lesions** are painless palm macules.",
          "Look for **Roth spots**, splinters, splenomegaly and clubbing.",
          "Embolic stroke, limb ischaemia or renal infarct may be the first sign.",
          "Right-sided IE in drug users presents as **septic pulmonary emboli**.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**Three blood culture sets**, 30 minutes apart, **before any antibiotic**.",
          "**TTE first**; TOE for prosthesis, negative TTE with suspicion, or complications.",
          "Repeat echo in **5-7 days** if negative and suspicion persists.",
          "**PET/CT** is a major criterion for prosthetic valves implanted over 3 months ago.",
          "Culture-negative: **Coxiella, Bartonella, Brucella serology** and valve PCR.",
          "New **PR prolongation** on ECG suggests an aortic root abscess.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Empirical: **ampicillin plus cloxacillin plus gentamicin** after cultures.",
          "Penicillin allergy or early PVE: **vancomycin plus gentamicin** (plus rifampicin for PVE).",
          "Streptococci: **penicillin or ceftriaxone for 4 weeks**; 2 weeks with gentamicin if uncomplicated.",
          "MSSA: **cloxacillin or cefazolin 4-6 weeks**; no gentamicin in native-valve staphylococcal IE.",
          "E. faecalis: **ampicillin plus ceftriaxone for 6 weeks**.",
          "Count duration from the **first negative blood culture**.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Emergency surgery** within 24 hours for cardiogenic shock or refractory pulmonary oedema.",
          "**Urgent surgery** in 3-5 days for abscess, heart block, fungal IE or persistent bacteraemia.",
          "Vegetation **10 mm or more with an embolus** needs urgent surgery.",
          "Ischaemic stroke does not delay surgery; **haemorrhage defers it about 4 weeks**.",
          "**Remove the whole device** in CIED infection.",
          "Stable patients may step down to **oral therapy after 10 days IV**.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "Elderly: atypical presentation; **colonoscopy** for S. gallolyticus.",
          "CKD: dose **vancomycin and gentamicin by levels**; prefer ampicillin-ceftriaxone.",
          "Drug users: right-sided MSSA IE may need only **2 weeks of cloxacillin**.",
          "Pregnancy: beta-lactams and vancomycin are usable; avoid aminoglycosides where possible.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "**Heart failure** is the commonest complication and the main reason for surgery.",
          "Emboli occur in **20-50%**; the brain is the commonest site.",
          "**Mycotic aneurysm**, splenic abscess and glomerulonephritis are classic.",
          "Persistent fever after a week suggests abscess, metastatic focus or drug fever.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**Duke-ISCVID 2023** added CT, PET/CT and surgical inspection as major criteria.",
          "**ESC 2023**: Endocarditis Team, urgent surgery within 3-5 days, oral step-down.",
          "Dental prophylaxis: **amoxicillin 2 g** for high risk only; clindamycin removed.",
          "RHD alone is not high risk in ESC/AHA, though prophylaxis is often given in India.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs in infective endocarditis",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Benzylpenicillin", "12-18 million U/day IV in 4-6 doses", "4 weeks NVE, 6 weeks PVE", "Allergy; seizures at high dose in renal failure"],
          ["Ceftriaxone", "2 g IV once daily (2 g 12-hourly with ampicillin for E. faecalis)", "4-6 weeks", "Biliary sludge, C. difficile"],
          ["(Flu)cloxacillin", "12 g/day IV in 4-6 doses", "4-6 weeks", "Phlebitis, cholestasis, neutropenia"],
          ["Cefazolin", "6 g/day IV in 3 doses", "4-6 weeks", "Rash; usable in non-severe penicillin allergy"],
          ["Vancomycin", "15-20 mg/kg IV 8-12-hourly after loading", "4-6 weeks; AUC 400-600", "Nephrotoxicity, infusion reaction"],
          ["Daptomycin", "10 mg/kg IV once daily", "4-6 weeks", "Myopathy; check CPK weekly"],
          ["Gentamicin", "3 mg/kg IV once daily", "2 weeks only", "Nephro- and ototoxicity; trough under 1 mg/L"],
          ["Rifampicin", "900 mg/day in 2-3 doses", "6 weeks or more in PVE", "Hepatotoxicity, drug interactions; never alone"],
        ],
      },
      {
        heading: "Duke-ISCVID 2023 in brief",
        columns: ["Type", "Criteria"],
        rows: [
          ["Major - micro", "Typical organism in 2 sets; non-typical in 3 sets; Coxiella phase I IgG 1:800 or more; PCR for Coxiella, Bartonella, Tropheryma"],
          ["Major - imaging", "Vegetation, abscess, perforation, fistula, new regurgitation or dehiscence on echo/CT; PET/CT uptake over 3 months post-implant"],
          ["Major - surgical", "IE seen at operation"],
          ["Minor", "Predisposition, fever above 38 C, vascular phenomena, immunological phenomena, sub-major micro or imaging"],
          ["Definite", "2 major, or 1 major + 3 minor, or 5 minor, or pathology"],
          ["Possible", "1 major + 1 minor, or 3 minor"],
        ],
      },
      {
        heading: "Surgery in IE: indication and timing",
        columns: ["Indication", "Timing"],
        rows: [
          ["Cardiogenic shock or refractory pulmonary oedema", "Emergency, within 24 hours"],
          ["Abscess, fistula, new heart block, enlarging vegetation", "Urgent, 3-5 days"],
          ["Fungal or MDR organism; cultures positive after 1 week", "Urgent"],
          ["Vegetation 10 mm or more with embolus", "Urgent"],
          ["Intracranial haemorrhage", "Defer about 4 weeks"],
        ],
      },
    ],
    remember: [
      "**Cultures before antibiotics** - three sets, 30 minutes apart.",
      "**Osler Ouch**: tender pulps; Janeway painless: palms and soles.",
      "**FROM JANE**: Fever, Roth, Osler, Murmur, Janeway, Anaemia, Nail splinters, Emboli.",
      "Vegetation on the **low-pressure side** of the jet.",
      "**S. gallolyticus means colonoscopy.**",
      "Duration from the **first negative culture**.",
      "New **PR prolongation** in aortic IE means root abscess.",
    ],
  },
};

revision["infectious-fever-bloodstream-catheter-infections"] = {
  checked: "2026-10",
  updated: [
    "SHEA/IDSA/APIC Compendium 2022: chlorhexidine bathing and chlorhexidine dressings as essential CLABSI prevention practices.",
    "BALANCE trial 2025: 7 days non-inferior to 14 days for uncomplicated bloodstream infection.",
    "SABATO trial 2024: early oral step-down acceptable in selected low-risk S. aureus bacteraemia.",
    "ASHP/IDSA 2020: vancomycin dosed by AUC 400-600 rather than trough alone.",
    "WHO Fungal Priority Pathogens List 2022: Candida auris in the critical group; echinocandin first line, contact precautions.",
  ],
  master: {
    heading: "Bloodstream and catheter infections on one page",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definitions", "BSI = true pathogen in blood; CLABSI = surveillance (line over 2 days, no other source); CRBSI = line proved as source"],
      ["Indian burden", "CLABSI about 9 per 1000 line-days (ICMR-AIIMS network); MRSA about 40% (AMRSN); Klebsiella, Acinetobacter, Candida tropicalis, C. auris"],
      ["Pathogenesis", "Extraluminal spread early, intraluminal from hub later; biofilm explains need for removal"],
      ["Contaminant or not", "S. aureus, Gram-negatives, Candida always true; CoNS in 1 of 2 sets usually contaminant"],
      ["Cultures", "2-3 sets of 20 mL before antibiotics; paired catheter and peripheral sets; contamination under 3%"],
      ["CRBSI proof", "DTP 2 hours or more; tip 15 CFU or more (roll plate) with same organism in blood"],
      ["SAB bundle", "ID consult, repeat cultures, echo (TOE if high risk), source control, beta-lactam for MSSA, right duration"],
      ["MSSA / MRSA", "MSSA cefazolin 2 g 8-hourly or cloxacillin 2 g 4-hourly; MRSA vancomycin AUC 400-600 or daptomycin 8-10 mg/kg"],
      ["Duration", "Uncomplicated SAB 14 days; complicated 4-6 weeks; CoNS 5-7 days; GNB 7 days; candidaemia 14 days after clearance"],
      ["Line removal", "Always for S. aureus, Pseudomonas, Candida, fungi, mycobacteria; tunnel infection, shock, persistent bacteraemia"],
      ["Candidaemia", "Echinocandin, remove line, fundus exam, step down to fluconazole if susceptible; C. auris misidentified as C. haemulonii"],
      ["Prevention", "Insertion bundle (hand hygiene, full barrier, CHG-alcohol, avoid femoral) and maintenance bundle (daily review, scrub hub, CHG bath)"],
      ["Viva traps", "Never vancomycin for MSSA; never treat single CoNS bottle; quaternary ammonium fails against C. auris"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "S. aureus bacteraemia bundle",
      steps: [
        { label: "S. aureus in any blood culture", detail: "Never a contaminant; admit", tone: "warn" },
        { label: "Start vancomycin until susceptibility known", detail: "Loading 25-30 mg/kg", tone: "neutral" },
        { label: "Repeat blood cultures every 24-48 hours", detail: "First negative culture starts the clock", tone: "neutral" },
        { label: "Echo in all; TOE if high risk", detail: "Prosthesis, device, persistent bacteraemia, drug use, no source", tone: "decision" },
        { label: "Source control within 72 hours", detail: "Remove lines, drain abscesses", tone: "neutral" },
        { label: "MSSA: switch to cefazolin or cloxacillin", detail: "MRSA: vancomycin AUC 400-600 or daptomycin", tone: "good" },
        { label: "Duration by category", detail: "Uncomplicated 14 days; complicated 4-6 weeks", tone: "good" },
      ],
    },
    {
      kind: "branch",
      heading: "Suspected CRBSI: keep or remove the line",
      root: "Fever with a central line and positive paired cultures (DTP 2 hours or more)",
      arms: [
        { label: "Remove the line", tone: "warn", steps: ["S. aureus, Pseudomonas, Candida, fungi, mycobacteria", "Septic shock, tunnel or pocket infection", "Endocarditis or thrombophlebitis", "Bacteraemia beyond 72 hours", "Any short-term catheter"] },
        { label: "Salvage may be tried", tone: "decision", steps: ["Long-term tunnelled line or port", "CoNS, enterococci or non-Pseudomonas GNB", "Stable patient, cultures clearing", "Antibiotic lock plus systemic therapy 10-14 days"] },
      ],
    },
    {
      kind: "compare",
      heading: "Uncomplicated versus complicated SAB",
      columns: ["Feature", "Uncomplicated", "Complicated"],
      rows: [
        ["Endocarditis", "Excluded", "Present or not excluded"],
        ["Prosthesis", "None", "Present"],
        ["Repeat cultures", "Negative by 2-4 days", "Positive after 72 hours"],
        ["Fever", "Settles in 72 hours", "Persists"],
        ["Metastatic focus", "None", "Spine, joint, abscess"],
        ["Duration", "14 days IV", "4-6 weeks"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**Bloodstream infection** is a true pathogen in blood with a compatible illness.",
          "**CLABSI** is a surveillance label: line in place over 2 days, no other source.",
          "**CRBSI** is the clinical diagnosis proving the catheter is the source.",
          "SAB has a **30-day mortality of 20-30%**.",
          "Indian ICUs report **CLABSI about 9 per 1000 line-days** and MRSA in about 40%.",
        ],
      },
      {
        title: "Causes and pathophysiology",
        points: [
          "Line organisms: **CoNS, S. aureus, Gram-negatives, enterococci and Candida**.",
          "Early lines are colonised from **skin**; long-term lines from the **hub**.",
          "**Biofilm** shields organisms, so most infected lines must come out.",
          "**mecA** makes PBP2a, so MRSA resists almost all beta-lactams.",
          "**C. auris** is fluconazole-resistant and spreads on skin and surfaces.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "**Rigors during line flushing or dialysis** suggest CRBSI.",
          "Exit-site signs are **absent in most CRBSI**.",
          "SAB may present as **back pain, septic joint or new murmur**.",
          "Candidaemia can cause **endophthalmitis**; examine the fundus.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Take **2-3 sets of 20 mL** before antibiotics.",
          "**DTP of 2 hours or more** (catheter first) means CRBSI.",
          "Tip culture of **15 CFU or more** with matching blood culture confirms CRBSI.",
          "In SAB, **repeat cultures every 24-48 hours** until negative.",
          "**Echo in every SAB**; TOE if prosthesis, device or persistent bacteraemia.",
          "Report of **C. haemulonii** should prompt MALDI-TOF for C. auris.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "MSSA: **cefazolin 2 g IV 8-hourly** or **cloxacillin 2 g IV 4-hourly**.",
          "MRSA: **vancomycin to AUC 400-600** or daptomycin 8-10 mg/kg daily.",
          "Uncomplicated SAB: **at least 14 days** from first negative culture.",
          "Complicated SAB: **4-6 weeks**.",
          "Candidaemia: **echinocandin**, remove line, 14 days after clearance.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Remove the line** for S. aureus, Pseudomonas and Candida.",
          "CoNS in a long-term line: **lock plus systemic therapy 10-14 days**.",
          "Uncomplicated Gram-negative BSI: **7 days** is enough (BALANCE).",
          "No benefit from **adding rifampicin** in SAB (ARREST).",
          "Step down to **fluconazole** only for a susceptible, cleared isolate.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "Dialysis lines: **S. aureus, Pseudomonas and Candida** still need removal.",
          "Neonatal candidaemia: do **lumbar puncture and eye examination**.",
          "Prosthesis plus SAB is **complicated by definition**.",
          "Elderly and diabetics: look daily for **spine and joint** seeding.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "SAB seeds **endocarditis in 10-15%** and metastatic foci in up to a third.",
          "**Persistent bacteraemia** beyond 72 hours means IE, thrombophlebitis or undrained pus.",
          "Back pain with SAB needs **urgent MRI** for epidural abscess.",
          "Candidaemia mortality is **30-40%**.",
        ],
      },
      {
        title: "Referral and follow-up",
        points: [
          "Monitor **vancomycin AUC and creatinine** twice weekly.",
          "Check **CPK weekly** on daptomycin.",
          "Follow up SAB at **4 and 12 weeks** for relapse.",
          "CLABSI bundle: **full barrier, chlorhexidine-alcohol, avoid femoral, daily review**.",
          "C. auris: **contact precautions** and chlorine or peroxide cleaning.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**SHEA/IDSA/APIC 2022**: chlorhexidine bathing and dressings are essential CLABSI practices.",
          "**BALANCE 2025**: 7 days non-inferior to 14 days for bloodstream infection.",
          "**SABATO 2024**: early oral switch possible in low-risk SAB.",
          "**AUC-guided vancomycin** replaced trough-only dosing (2020).",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs for bloodstream infections",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Cefazolin", "2 g IV 8-hourly", "14 days to 6 weeks", "Rash, C. difficile"],
          ["Cloxacillin", "2 g IV 4-hourly", "14 days to 6 weeks", "Phlebitis, cholestasis, neutropenia"],
          ["Vancomycin", "25-30 mg/kg load, then 15-20 mg/kg 8-12-hourly", "By AUC 400-600", "AKI, infusion reaction"],
          ["Teicoplanin", "6-12 mg/kg 12-hourly x 3, then daily", "As vancomycin", "Rash, thrombocytopenia"],
          ["Daptomycin", "8-10 mg/kg IV daily", "14 days to 6 weeks", "Myopathy; not for pneumonia"],
          ["Caspofungin", "70 mg load, then 50 mg IV daily", "14 days after clearance", "Mild hepatotoxicity"],
          ["Fluconazole", "800 mg load, then 400 mg daily", "Step-down only", "QT, hepatotoxicity; most C. auris resistant"],
        ],
      },
      {
        heading: "Diagnosing CRBSI",
        columns: ["Test", "Positive result"],
        rows: [
          ["Differential time to positivity", "Catheter set positive 2 hours or more before peripheral"],
          ["Roll-plate tip culture", "15 CFU or more plus same organism in blood"],
          ["Quantitative tip culture", "More than 10^2 CFU"],
          ["Paired quantitative cultures", "Catheter count 3 times peripheral or more"],
        ],
      },
      {
        heading: "Line management by organism",
        columns: ["Organism", "Line", "Duration"],
        rows: [
          ["CoNS", "Remove, or salvage long-term line with lock", "5-7 days removed; 10-14 days retained"],
          ["S. aureus", "Remove", "14 days to 6 weeks"],
          ["Enterococcus / GNB", "Remove short-term; salvage possible long-term", "7-14 days"],
          ["Pseudomonas", "Remove", "7-14 days"],
          ["Candida", "Remove", "14 days after clearance"],
        ],
      },
    ],
    remember: [
      "**S. aureus in blood is never a contaminant.**",
      "**MSSA gets a beta-lactam, not vancomycin.**",
      "**DTP 2 hours** and **15 CFU** are the CRBSI numbers.",
      "Lines out for **SPC**: S. aureus, Pseudomonas, Candida.",
      "Clock starts at the **first negative culture**.",
      "**C. auris**: wrong ID, wrong azole, wrong disinfectant.",
    ],
  },
};

revision["infectious-fever-mdr-gram-negative"] = {
  checked: "2026-10",
  updated: [
    "IDSA AMR Guidance 2024: sulbactam-durlobactam preferred for CRAB; combination therapy for moderate-severe CRAB.",
    "IDSA AMR Guidance 2024: ceftazidime-avibactam plus aztreonam or cefiderocol for MBL (NDM) CRE; carbapenem for ESBL-E outside the urinary tract; cefepime for AmpC-E if MIC 2 or less.",
    "WHO Bacterial Priority Pathogens List 2024: CRAB and CRE critical; carbapenem-resistant Pseudomonas moved to high.",
    "WHO AWaRe 2023: ceftazidime-avibactam, cefiderocol and polymyxins classed as Reserve.",
    "Aztreonam-avibactam approved in Europe (2024) and USA (2025).",
    "BLING III 2024: supports prolonged beta-lactam infusion in critical illness.",
  ],
  master: {
    heading: "MDR Gram-negative infections on one page",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definitions", "MDR = resistant to 3 or more classes; XDR = susceptible to 1-2 classes; PDR = none; DTR-Pseudomonas = all first-line beta-lactams and quinolones"],
      ["Indian burden", "Over half of K. pneumoniae and 85-90% of A. baumannii carbapenem-resistant (ICMR AMRSN); NDM and OXA-48-like dominate"],
      ["Mechanisms", "ESBL (CTX-M), inducible AmpC, carbapenemases A (KPC), B (NDM, VIM, IMP), D (OXA-48, OXA-23); porins, efflux, mcr"],
      ["Risk factors", "Prior antibiotics, ICU, devices, long stay, transfers, colonisation"],
      ["Lab", "mCIM/eCIM, lateral flow, Xpert Carba-R, synergy test, colistin by broth microdilution, rectal screening"],
      ["ESBL-E", "Carbapenem for serious infection (MERINO); not pip-tazo; nitrofurantoin/fosfomycin/TMP-SMX for cystitis; no ertapenem in shock"],
      ["AmpC-E", "Cefepime if MIC 2 or less; avoid ceftriaxone except cystitis"],
      ["CRE", "KPC: ceftazidime-avibactam; NDM: ceftazidime-avibactam + aztreonam or cefiderocol; OXA-48: ceftazidime-avibactam"],
      ["CRAB", "Sulbactam-durlobactam + imipenem, or high-dose sulbactam + second agent (polymyxin B, minocycline, tigecycline, cefiderocol)"],
      ["DTR-Pseudomonas", "Ceftolozane-tazobactam, ceftazidime-avibactam, imipenem-relebactam; cefiderocol for MBL"],
      ["Polymyxins", "Polymyxin B for blood, colistin for urine; loading doses; nephrotoxicity 30-60%"],
      ["ICU principles", "Source control, loading doses, extended infusion, de-escalate at 48-72 hours, 7-day courses, reserve-drug authorisation"],
      ["Infection control", "Hand hygiene, contact precautions, cohorting, active surveillance, environmental cleaning, stewardship"],
      ["Viva traps", "Treating colonisation; tigecycline for bacteraemia; ceftazidime-avibactam alone for NDM"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Carbapenem-resistant Enterobacterales: choosing the drug",
      steps: [
        { label: "CRE isolate from a sterile site", detail: "Confirm infection, not colonisation", tone: "neutral" },
        { label: "Identify the carbapenemase", detail: "Lateral flow, Xpert Carba-R, or mCIM/eCIM", tone: "decision" },
        { label: "KPC", detail: "Ceftazidime-avibactam, meropenem-vaborbactam or imipenem-relebactam", tone: "good" },
        { label: "OXA-48-like", detail: "Ceftazidime-avibactam 2.5 g IV 8-hourly", tone: "good" },
        { label: "NDM or other MBL (commonest in India)", detail: "Ceftazidime-avibactam + aztreonam 2 g together, or cefiderocol", tone: "warn" },
        { label: "No newer agent available", detail: "Polymyxin B (blood) or colistin (urine) plus a second active drug", tone: "decision" },
      ],
    },
    {
      kind: "ladder",
      heading: "Escalation ladder by resistance",
      steps: [
        { label: "Susceptible Enterobacterales", detail: "Ceftriaxone or narrow agent per susceptibility", tone: "good" },
        { label: "AmpC-E", detail: "Cefepime 2 g 8-hourly if MIC 2 or less", tone: "neutral" },
        { label: "ESBL-E", detail: "Meropenem 1 g 8-hourly or ertapenem 1 g daily", tone: "neutral" },
        { label: "CRE (KPC / OXA-48)", detail: "Ceftazidime-avibactam", tone: "decision" },
        { label: "CRE (NDM)", detail: "Ceftazidime-avibactam + aztreonam, or cefiderocol", tone: "warn" },
        { label: "Pan-resistant", detail: "Polymyxin-based combination, ID input, synergy testing", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Colistin versus polymyxin B",
      columns: ["Feature", "Colistin", "Polymyxin B"],
      rows: [
        ["Form given", "Prodrug (colistimethate)", "Active drug"],
        ["Clearance", "Renal", "Non-renal"],
        ["Urine levels", "High", "Low"],
        ["Renal dose change", "Yes", "No"],
        ["Best use", "Lower UTI", "Bloodstream and systemic infection"],
        ["Nephrotoxicity", "Higher", "Lower"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**MDR** means resistance to 3 or more antibiotic classes.",
          "**DTR-Pseudomonas** resists all first-line beta-lactams and fluoroquinolones.",
          "WHO 2024 lists **CRAB and CRE as critical** priority pathogens.",
          "In India, over half of **K. pneumoniae** and most **A. baumannii** are carbapenem-resistant.",
          "**NDM and OXA-48-like** are the dominant Indian carbapenemases.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "**Prior antibiotics** are the strongest risk factor.",
          "ICU stay, **ventilation, lines and catheters** add risk.",
          "Acinetobacter survives **weeks on dry surfaces**.",
          "Community spread comes from **over-the-counter antibiotics** and sewage.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**ESBLs** destroy cephalosporins but spare carbapenems.",
          "**AmpC** is inducible in Enterobacter, K. aerogenes and Citrobacter.",
          "**MBLs (NDM)** destroy all beta-lactams except aztreonam.",
          "**Avibactam** protects aztreonam from co-produced ESBL and AmpC.",
          "**Cefiderocol** enters through bacterial iron channels.",
          "Genes spread on **plasmids** between species.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "MDR GNB cause **UTI, VAP, bloodstream and wound infection**.",
          "Suspect them when **empirical therapy fails** at 48-72 hours.",
          "**Colonisation is not infection**; do not treat tracheal or catheter growth alone.",
          "Always search for an **undrained focus** first.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Send cultures with **MIC values** before changing drugs.",
          "**mCIM** detects carbapenemase; **eCIM** identifies MBL.",
          "**Lateral-flow tests** name KPC, OXA-48 or NDM within 15 minutes.",
          "Test colistin by **broth microdilution** only.",
          "**Rectal swabs** screen ICU patients for CRE carriage.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "ESBL bacteraemia: **meropenem**, not piperacillin-tazobactam (MERINO).",
          "ESBL cystitis: **nitrofurantoin, fosfomycin or TMP-SMX**.",
          "AmpC-E: **cefepime** if MIC 2 or less.",
          "KPC or OXA-48 CRE: **ceftazidime-avibactam**.",
          "NDM CRE: **ceftazidime-avibactam plus aztreonam**, or cefiderocol.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "CRAB: **sulbactam-durlobactam**, or high-dose sulbactam plus a second drug.",
          "DTR-Pseudomonas: **ceftolozane-tazobactam** or ceftazidime-avibactam.",
          "**Polymyxin B for blood**, colistin for urine.",
          "Give **loading doses** and extended beta-lactam infusions.",
          "**De-escalate at 48-72 hours**; 7 days for most infections.",
          "Never use **tigecycline alone** for bacteraemia or UTI.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "Critically ill or low albumin: use **meropenem, not ertapenem**.",
          "CKD: adjust colistin; **polymyxin B needs no renal change**.",
          "Pregnancy: **meropenem** usable; avoid aminoglycosides where possible.",
          "Neonates: MDR **Klebsiella and Acinetobacter** drive NICU sepsis.",
        ],
      },
      {
        title: "Complications and infection control",
        points: [
          "Polymyxin **nephrotoxicity** affects 30-60%.",
          "MDR infection roughly **doubles mortality**.",
          "**Contact precautions**, cohorting and hand hygiene stop spread.",
          "Stewardship **pre-authorises Reserve** antibiotics.",
          "Report clusters to the **infection control team** the same day.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**IDSA 2024**: sulbactam-durlobactam preferred for CRAB.",
          "**IDSA 2024**: carbapenem for ESBL; cefepime for AmpC-E.",
          "**WHO BPPL 2024** moved carbapenem-resistant Pseudomonas to high priority.",
          "**Aztreonam-avibactam** approved in Europe 2024 and USA 2025.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs for MDR Gram-negative infections",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Meropenem", "1 g IV 8-hourly; 2 g over 3 hours if severe", "7 days typical", "Seizures, C. difficile; lowers valproate"],
          ["Ertapenem", "1 g IV daily", "Non-critical ESBL", "Not in shock or low albumin"],
          ["Cefepime", "2 g IV 8-hourly", "AmpC-E", "Encephalopathy in renal failure"],
          ["Ceftazidime-avibactam", "2.5 g IV 8-hourly over 2 hours", "KPC, OXA-48; with aztreonam for NDM", "Renal adjustment"],
          ["Aztreonam", "2 g IV 8-hourly with ceftazidime-avibactam", "NDM CRE", "Never alone for NDM"],
          ["Cefiderocol", "2 g IV 8-hourly over 3 hours", "MBL CRE, DTR-Pseudomonas", "Costly; renal adjustment"],
          ["Polymyxin B", "2-2.5 mg/kg load, then 1.25-1.5 mg/kg 12-hourly", "Systemic infection", "Nephro- and neurotoxicity, pigmentation"],
          ["Colistin", "9 MIU load, then 4.5 MIU 12-hourly", "Lower UTI", "Nephrotoxicity 30-60%"],
        ],
      },
      {
        heading: "Enzyme and drug of choice",
        columns: ["Enzyme", "Organisms", "Drug of choice"],
        rows: [
          ["ESBL", "E. coli, K. pneumoniae", "Carbapenem"],
          ["AmpC", "Enterobacter, K. aerogenes, Citrobacter", "Cefepime"],
          ["KPC", "K. pneumoniae", "Ceftazidime-avibactam"],
          ["NDM (MBL)", "K. pneumoniae, E. coli", "Ceftazidime-avibactam + aztreonam, or cefiderocol"],
          ["OXA-48-like", "K. pneumoniae", "Ceftazidime-avibactam"],
          ["OXA-23", "A. baumannii", "Sulbactam-durlobactam or sulbactam combination"],
        ],
      },
      {
        heading: "Colonisation versus infection",
        columns: ["Sample", "Colonisation", "Infection"],
        rows: [
          ["Tracheal aspirate", "Growth only, stable patient", "New infiltrate, fever, worse oxygenation"],
          ["Catheter urine", "No symptoms", "Fever or flank pain, no other source"],
          ["Wound swab", "Clean wound", "Pus, cellulitis, breakdown"],
          ["Rectal swab", "CRE carriage", "Never treated"],
        ],
      },
    ],
    remember: [
      "**MERINO**: meropenem over piperacillin-tazobactam for ESBL bacteraemia.",
      "**NDM: add aztreonam** - MBLs spare it, avibactam protects it.",
      "**SPICE/HECK-Yes**: inducible AmpC, use cefepime.",
      "**Colistin for urine, polymyxin B for blood.**",
      "**Ertapenem not in shock**; no Pseudomonas cover.",
      "**Tigecycline never alone** in bacteraemia.",
      "Ambler: **A KPC, B NDM, C AmpC, D OXA**.",
    ],
  },
};

revision["infectious-fever-hospital-acquired-infection"] = {
  checked: "2026-10",
  updated: [
    "SHEA/IDSA/APIC Compendium 2022: updated CLABSI, CAUTI, SSI and VAP bundles; chlorhexidine oral care dropped for VAP.",
    "WHO Global Strategy on IPC 2023 and Action Plan 2024-2030; WHO Global IPC Report 2024.",
    "NACO 2021: HIV PEP is tenofovir + lamivudine + dolutegravir (TLD) for 28 days.",
    "BMW (Amendment) Rules 2018: chlorinated bags and gloves phased out, bar-coding, on-site pre-treatment of lab waste.",
    "IDSA/SHEA 2021: fidaxomicin preferred for initial C. difficile infection.",
    "NCDC National IPC Guidelines 2020 remain the Indian standard; Kayakalp continues as the facility award scheme.",
  ],
  master: {
    heading: "Healthcare-associated infections and IPC on one page",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Not present or incubating at admission; appears from day 3 (48 hours or more), or within 30 days of surgery (90 with implant)"],
      ["Burden", "WHO: 7% (high-income) and 15% (LMIC) of inpatients; ICU up to 30%; India CLABSI about 9 per 1000 line-days; 50-70% preventable"],
      ["Types", "CLABSI, CAUTI, VAP, SSI, C. difficile, viral outbreaks"],
      ["Chain of infection", "Agent, reservoir, portal of exit, transmission, portal of entry, susceptible host"],
      ["Standard precautions", "Hand hygiene, PPE by risk, respiratory hygiene, safe injections, sharps safety, cleaning, linen, waste, reprocessing"],
      ["Hand hygiene", "WHO 5 moments; rub 20-30 seconds; soap and water 40-60 seconds for soiling, C. difficile, norovirus"],
      ["Isolation", "Contact (MDR, C. diff), droplet (influenza, meningococcus), airborne (TB, measles, varicella - N95, negative pressure)"],
      ["CAUTI", "Avoid, aseptic insertion, closed drainage, bag below bladder, daily review; do not treat asymptomatic bacteriuria"],
      ["SSI", "No shaving; cefazolin 2 g before incision; stop after surgery; CHG-alcohol prep; normothermia; glucose control"],
      ["VAP", "Head up 30-45 degrees, sedation breaks, SBT, subglottic suction, early mobilisation"],
      ["Needle-stick", "Wash, report, assess source; TLD 28 days within 72 hours; HBIG + vaccine if unvaccinated; HCV no PEP"],
      ["BMW Rules", "Yellow burn, Red recycle plastic, White sharps, Blue glass/metal; treat within 48 hours; 2018 bar-coding"],
      ["Programme", "NCDC IPC 2020: HICC, infection control team, surveillance; Kayakalp 2015; NQAS, NABH"],
      ["Viva traps", "Shaving, prolonged prophylaxis, alcohol rub for C. difficile, treating catheter bacteriuria"],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Needle-stick injury: what to do",
      steps: [
        { label: "Wash with soap and running water", detail: "Do not squeeze, scrub or apply bleach; rinse splashes with water", tone: "warn" },
        { label: "Report to the designated officer", detail: "Document exposure type and device", tone: "neutral" },
        { label: "Assess source HIV, HBV, HCV status", detail: "Rapid tests with consent", tone: "decision" },
        { label: "HIV risk: start TLD", detail: "Within 72 hours, ideally 2 hours; 28 days", tone: "good" },
        { label: "HBV: check vaccination and anti-HBs", detail: "Unvaccinated: HBIG 0.06 mL/kg + vaccine", tone: "decision" },
        { label: "HCV: no PEP, follow-up testing", detail: "HCV RNA at 3 weeks or later; anti-HCV at 6 months", tone: "neutral" },
        { label: "Follow-up HIV tests", detail: "6 weeks, 3 and 6 months (WHO 2024: 3 months)", tone: "neutral" },
      ],
    },
    {
      kind: "cycle",
      heading: "Chain of infection and where to break it",
      steps: [
        { label: "Infectious agent", detail: "Rational antibiotics, stewardship", tone: "neutral" },
        { label: "Reservoir", detail: "Cleaning, disinfection, treating carriers", tone: "neutral" },
        { label: "Portal of exit", detail: "Cough etiquette, dressings, waste segregation", tone: "neutral" },
        { label: "Mode of transmission", detail: "Hand hygiene, PPE, isolation", tone: "warn" },
        { label: "Portal of entry", detail: "Aseptic technique, device bundles", tone: "neutral" },
        { label: "Susceptible host", detail: "Vaccination, nutrition, glucose control", tone: "good" },
      ],
    },
    {
      kind: "compare",
      heading: "Contact, droplet and airborne precautions",
      columns: ["Feature", "Contact", "Droplet", "Airborne"],
      rows: [
        ["Spread", "Touch, fomites", "Particles over 5 micrometres, 1-2 metres", "Nuclei 5 micrometres or less, long range"],
        ["Examples", "MRSA, CRE, C. auris, C. difficile, scabies", "Influenza, meningococcus, pertussis, mumps", "TB, measles, varicella"],
        ["Mask", "Not needed for contact alone", "Surgical mask", "N95 respirator"],
        ["Room", "Single or cohort", "Single or spaced over 1 metre", "Negative pressure, 12 or more air changes per hour"],
        ["Other", "Gown, gloves, dedicated equipment", "Mask the patient in transport", "Keep door closed"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "**HAI** is an infection not present at admission, appearing from **day 3** onward.",
          "Surgical infections count up to **30 days**, or **90 days** with an implant.",
          "WHO: **7%** of inpatients in rich countries and **15%** in LMIC get an HAI.",
          "Indian ICUs report **CLABSI about 9 per 1000** line-days.",
          "At least **half of HAIs are preventable**.",
        ],
      },
      {
        title: "Causes and transmission",
        points: [
          "**Devices** are the biggest modifiable risk.",
          "The **chain of infection** has six links; IPC breaks each one.",
          "**Hands of staff** are the main vehicle in hospitals.",
          "**Droplets** travel 1-2 metres; **droplet nuclei** stay airborne.",
          "Unsafe injections spread **HBV, HCV and HIV**.",
        ],
      },
      {
        title: "Classification that matters",
        points: [
          "Big four: **CLABSI, CAUTI, VAP and SSI**.",
          "SSI is **superficial, deep or organ/space**.",
          "Wounds are **clean, clean-contaminated, contaminated or dirty**.",
          "**Spaulding**: critical sterilise, semi-critical high-level disinfection, non-critical low-level.",
        ],
      },
      {
        title: "Standard precautions and hand hygiene",
        points: [
          "Standard precautions apply to **every patient**.",
          "**WHO 5 moments**: before patient, before aseptic task, after fluids, after patient, after surroundings.",
          "**Alcohol rub 20-30 seconds** is the default.",
          "**Soap and water** for soiled hands, C. difficile and norovirus.",
          "**Gloves never replace** hand hygiene.",
          "One needle, one syringe, **one time**; never recap.",
        ],
      },
      {
        title: "Isolation",
        points: [
          "**Contact**: gown and gloves for MRSA, CRE, C. auris, C. difficile.",
          "**Droplet**: surgical mask for influenza and meningococcus.",
          "**Airborne**: N95 and negative pressure for TB, measles, varicella.",
          "No negative-pressure room: **single room with open windows**.",
          "Meningococcus isolation ends after **24 hours of therapy**.",
        ],
      },
      {
        title: "Device and surgical bundles",
        points: [
          "CAUTI: **avoid catheters**, closed drainage, bag below bladder, daily review.",
          "Do not treat **asymptomatic catheter bacteriuria**.",
          "SSI: **clip, never shave**; chlorhexidine-alcohol skin prep.",
          "**Cefazolin 2 g before incision**; stop at the end of surgery.",
          "VAP: **head up 30-45 degrees**, sedation breaks, early mobilisation.",
        ],
      },
      {
        title: "Needle-stick and staff health",
        points: [
          "**Wash with soap and water**; do not squeeze or use bleach.",
          "HIV PEP: **TLD for 28 days**, within 72 hours, ideally 2 hours.",
          "HBV: **HBIG plus vaccine** if unvaccinated; nothing if a known responder.",
          "HCV: **no PEP**; test and treat early with DAAs.",
          "All staff need **hepatitis B vaccination**.",
        ],
      },
      {
        title: "Biomedical waste",
        points: [
          "**Yellow**: anatomical and soiled waste, expired drugs; incinerate.",
          "**Red**: tubing, catheters, gloves; autoclave, shred, recycle.",
          "**White**: sharps in puncture-proof containers.",
          "**Blue**: glassware and metallic implants.",
          "Treat waste **within 48 hours**; keep records for **5 years**.",
          "2018 amendment: **no chlorinated bags**, bar-coding.",
        ],
      },
      {
        title: "Referral and programme",
        points: [
          "**HICC** and an infection control team run IPC (NCDC 2020).",
          "Track **device rates per 1000 device-days** and SSI rates.",
          "**Kayakalp** (2015) rewards clean, safe public facilities.",
          "Report any **cluster** to the infection control team the same day.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**SHEA/IDSA/APIC 2022**: chlorhexidine oral care dropped for VAP.",
          "**WHO IPC Strategy 2023** and Action Plan 2024-2030.",
          "**NACO 2021**: dolutegravir-based PEP.",
          "**IDSA/SHEA 2021**: fidaxomicin preferred for C. difficile.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs and biologicals in infection prevention",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["TLD (tenofovir + lamivudine + dolutegravir)", "One tablet orally daily", "28 days", "Nausea, headache; separate from antacids and iron"],
          ["HBIG", "0.06 mL/kg IM", "Single dose within 24 hours (up to 7 days)", "Local pain; different site from vaccine"],
          ["Hepatitis B vaccine", "20 micrograms IM deltoid", "0, 1, 6 months", "Check anti-HBs after course"],
          ["Cefazolin (surgical prophylaxis)", "2 g IV (3 g if 120 kg or more)", "Before incision; redose after 4 hours; stop after surgery", "Allergy"],
          ["Mupirocin + chlorhexidine", "Nasal twice daily + daily body wash", "5 days pre-operatively", "Mupirocin resistance with overuse"],
          ["Sodium hypochlorite 1%", "Spill disinfection", "About 10 minutes contact", "Corrosive; make fresh daily"],
        ],
      },
      {
        heading: "BMW colour coding",
        columns: ["Colour", "Examples", "Treatment"],
        rows: [
          ["Yellow", "Anatomical, soiled dressings, expired medicines, chemical waste", "Incineration, plasma pyrolysis, deep burial"],
          ["Red", "Tubing, IV sets, catheters, urine bags, gloves", "Autoclave or microwave, shred, recycle"],
          ["White", "Needles, scalpels, blades", "Autoclave, shred or encapsulate"],
          ["Blue", "Glass vials, ampoules, metal implants", "Disinfect, recycle"],
        ],
      },
      {
        heading: "Spaulding classification",
        columns: ["Category", "Examples", "Processing"],
        rows: [
          ["Critical", "Surgical instruments, implants, urinary catheters", "Sterilisation"],
          ["Semi-critical", "Endoscopes, laryngoscope blades", "High-level disinfection (glutaraldehyde)"],
          ["Non-critical", "BP cuffs, stethoscopes, bed rails", "Low-level disinfection"],
        ],
      },
    ],
    remember: [
      "**WHO 5 moments**: 2 before, 3 after.",
      "**Rub 20-30 seconds, wash 40-60 seconds.**",
      "**Yellow burn, Red recycle, White sharps, Blue glass.**",
      "Airborne: **Measles, Chickenpox, TB**.",
      "**Clip, never shave**; prophylaxis stops at the end of surgery.",
      "**No PEP for hepatitis C.**",
      "**Kayakalp 2015**, NCDC IPC guidelines 2020, BMW Rules 2016/2018.",
    ],
  },
};

export default revision;
