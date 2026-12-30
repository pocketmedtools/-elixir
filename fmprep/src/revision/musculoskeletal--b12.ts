import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-polymyalgia-gca": {
    checked: "2026-12",
    updated: [
      "EULAR 2025 (published July 2026): first joint PMR and large-vessel vasculitis recommendations; GCA specialist assessment within 24 hours; GCA steroid 15-20 mg by 2-3 months and stop aimed at 12-18 months",
      "EMA/FDA April 2025: upadacitinib 15 mg daily approved for adult GCA",
      "FDA 2023: sarilumab approved for PMR with inadequate steroid response",
      "ACR/EULAR 2022: halo sign equals biopsy at 5 points; 6 or more classifies as GCA",
    ],
    master: {
      heading: "PMR and GCA on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "PMR: girdle pain and stiffness over 50 with high ESR. GCA: granulomatous large-vessel arteritis"],
        ["Link", "Half of GCA has PMR; 15-20% of PMR develops GCA"],
        ["Mechanism", "Dendritic cells, Th17/IL-6 (systemic), Th1/interferon-gamma (vessel), giant cells, intimal narrowing"],
        ["PMR history", "Both shoulders and hips, stiffness over 45 minutes, cannot turn in bed or comb hair"],
        ["GCA history", "New headache, scalp tenderness, jaw claudication, amaurosis, diplopia"],
        ["Signs", "Normal power; tender pulseless temporal artery; chalky-white disc; arm BP difference"],
        ["Tests", "ESR, CRP, CBC, CK normal, TSH, anti-CCP, protein electrophoresis"],
        ["Confirm", "Ultrasound halo; temporal artery biopsy 1 cm or more; PET or CT angiography"],
        ["PMR treatment", "Prednisolone 15-25 mg; 10 mg by 4-8 weeks; then 1 mg less every 4 weeks"],
        ["GCA treatment", "Prednisolone 40-60 mg today; IV methylprednisolone if eye or brain signs"],
        ["Steroid-sparing", "Methotrexate; tocilizumab; sarilumab (PMR); upadacitinib (GCA)"],
        ["Protect", "Calcium, vitamin D, alendronate, glucose, BP, TB check, vaccines, steroid card"],
        ["Refer", "GCA within 24 hours; visual symptoms the same hour"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Over 50 with girdle pain or new headache",
        steps: [
          {
            label: "Visual loss, amaurosis, diplopia or stroke?",
            detail: "Yes: methylprednisolone 500 mg-1 g IV now, or prednisolone 60 mg orally, and transfer",
            tone: "warn",
          },
          {
            label: "New headache, jaw claudication or scalp tenderness?",
            detail: "Yes: treat as GCA; prednisolone 40-60 mg today, specialist within 24 hours",
            tone: "warn",
          },
          {
            label: "Girdle pain only: test power and CK",
            detail: "Weak or CK high: work up for myositis, statin, thyroid",
            tone: "decision",
          },
          {
            label: "Send ESR, CRP, CBC, TSH, anti-CCP, calcium, ALP, SPEP",
            detail: "ESR and CRP normal: think fibromyalgia, capsulitis",
          },
          {
            label: "PMR likely: prednisolone 15-25 mg daily",
            detail: "Review at 1 week",
          },
          {
            label: "Marked relief within a week?",
            detail: "Yes: PMR supported, start taper. No: revise the diagnosis",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Steroid-sparing steps in PMR and GCA",
        steps: [
          {
            label: "Prednisolone alone",
            detail: "PMR 15-25 mg; GCA 40-60 mg; bone protection from day 1",
          },
          {
            label: "Relapse: go back to last effective dose",
            detail: "Reduce again over 4-8 weeks; check for infection first",
            tone: "decision",
          },
          {
            label: "Add methotrexate weekly",
            detail: "PMR 7.5-10 mg; GCA 10-15 mg; folic acid 5 mg weekly",
          },
          {
            label: "IL-6 receptor blocker by specialist",
            detail: "Tocilizumab 162 mg SC weekly (GCA); sarilumab 200 mg every 2 weeks (PMR)",
            tone: "good",
          },
          {
            label: "Upadacitinib 15 mg daily for GCA",
            detail: "Check TB, zoster, clot and heart risk first",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "PMR versus GCA",
        columns: ["Feature", "PMR", "GCA"],
        rows: [
          ["Site", "Shoulder and hip girdle bursae", "Carotid branches and aorta"],
          ["Main symptom", "Pain and morning stiffness", "Headache, jaw claudication"],
          ["Danger", "Steroid side effects", "Permanent blindness, stroke, aneurysm"],
          ["Best test", "Clinical plus ESR and CRP", "Ultrasound halo or biopsy"],
          ["Start dose", "Prednisolone 15-25 mg", "Prednisolone 40-60 mg or IV pulse"],
          ["Referral", "Routine specialist review", "Within 24 hours"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**PMR**: pain and stiffness of both shoulders and hips after 50, with high ESR and normal power.",
            "**GCA**: granulomatous inflammation of the aorta and carotid branches; can blind within hours.",
            "About **half of GCA patients have PMR**; 15-20% of PMR patients develop GCA.",
            "Peak age is **70-80 years**; women are affected 2-3 times more often.",
            "GCA is under-recognised in India; it does occur here.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Adventitial dendritic cells recruit **CD4 T cells**.",
            "**Th17 and IL-6** cause fever, high CRP and anaemia; steroids quieten this arm fast.",
            "**Th1 and interferon-gamma** drive giant cells and vessel damage; this arm persists, so relapse is common.",
            "**Intimal thickening** narrows the lumen and causes ischaemia.",
            "Posterior ciliary artery occlusion causes **arteritic AION**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Cannot turn in bed, comb hair or rise from a low seat; stiffness **over 45 minutes**.",
            "Low fever, weight loss and fatigue may mimic tuberculosis.",
            "GCA: new headache, scalp tenderness, **jaw claudication**.",
            "**Amaurosis fugax or double vision** warns of permanent blindness.",
            "Large-vessel GCA may show only fever, arm claudication and very high ESR.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Power is **normal** once pain is allowed for.",
            "Temporal artery may be thick, tender and pulseless; a normal artery does not exclude GCA.",
            "Check visual acuity, pupils and fundus: **chalky-white swollen disc**.",
            "Measure **BP in both arms** and listen for bruits.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Myositis**: weakness and high CK.",
            "**Elderly-onset RA**: small joints, anti-CCP positive.",
            "**Osteomalacia and hypothyroidism**: check vitamin D, ALP and TSH.",
            "**Fibromyalgia**: ESR and CRP normal.",
            "**Myeloma, TB, endocarditis**: high ESR with fever, bone pain or murmur.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ESR usually over 50**; CRP is more sensitive; CK is normal.",
            "High platelets support GCA.",
            "Ultrasound **halo sign** first; it fades within days of steroids.",
            "Biopsy **1 cm or more**; positive for at least 2 weeks after starting steroids.",
            "GCA criteria: **6 or more points**; halo or biopsy scores 5.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**PMR**: prednisolone **15-25 mg** daily; expect relief within a week.",
            "Reach 10 mg by 4-8 weeks, then cut 1 mg every 4 weeks.",
            "**GCA**: prednisolone **40-60 mg** daily, first dose in the clinic.",
            "**Eye or brain signs**: methylprednisolone 500 mg-1 g IV for 3 days.",
            "Start calcium, vitamin D and **alendronate** on the same day.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "GCA taper: **15-20 mg by 2-3 months**; stop by 12-18 months.",
            "Relapse: return to last effective dose; add **methotrexate**.",
            "**Tocilizumab** 162 mg weekly or **upadacitinib** 15 mg daily for GCA.",
            "**Sarilumab** 200 mg every 2 weeks for relapsing PMR.",
            "CRP is unreliable on IL-6 blockers; follow symptoms and imaging.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Blindness** is permanent; the second eye may follow in 1-2 weeks.",
            "Stroke, scalp necrosis and late **thoracic aortic aneurysm** can occur.",
            "No response to 20-25 mg prednisolone: look for cancer, infection or RA.",
            "Collapse on long-term steroid: **adrenal crisis**, hydrocortisone 100 mg IV.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Suspected GCA: specialist **within 24 hours**; visual symptoms the same hour.",
            "Review at 1-2 weeks, then every 4-8 weeks in year one.",
            "Each visit: headache, jaw, vision, BP, glucose, ESR and CRP.",
            "Give a written taper chart, steroid card and sick-day rule.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for PMR and GCA",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone (PMR)", "15-25 mg oral daily", "1-2 years with taper", "Sugar, BP, bone loss, infection"],
            ["Prednisolone (GCA)", "40-60 mg oral daily", "12-18 months target", "As above; delirium, myopathy"],
            ["Methylprednisolone", "500 mg-1 g IV daily", "3 days", "High sugar, low potassium, psychosis"],
            ["Methotrexate", "7.5-15 mg once weekly", "Months to years", "Cytopenia, liver; folic acid 5 mg weekly"],
            ["Tocilizumab (GCA)", "162 mg SC weekly", "With 26-week taper", "Infection, perforation; masks CRP"],
            ["Sarilumab (PMR)", "200 mg SC every 2 weeks", "With short taper", "Neutropenia; masks CRP"],
            ["Upadacitinib (GCA)", "15 mg oral daily", "With 26-week taper", "Zoster, TB, clots, heart events"],
            ["Alendronate", "70 mg oral weekly", "While on steroid", "Oesophagitis; avoid eGFR under 35"],
          ],
        },
        {
          heading: "PMR versus mimics",
          columns: ["Condition", "Clue", "ESR", "CK"],
          rows: [
            ["PMR", "Stiffness over 45 minutes, power normal", "High", "Normal"],
            ["Myositis", "Proximal weakness", "Variable", "High"],
            ["Elderly-onset RA", "Small joints, anti-CCP", "High", "Normal"],
            ["Fibromyalgia", "Widespread tenderness", "Normal", "Normal"],
            ["Osteomalacia", "High ALP, low vitamin D", "Normal", "Normal"],
            ["Myeloma", "Bone pain, M band", "Very high", "Normal"],
          ],
        },
        {
          heading: "GCA criteria (ACR/EULAR 2022; age 50 or more)",
          columns: ["Item", "Points"],
          rows: [
            ["Biopsy positive or halo sign", "5"],
            ["ESR 50 or more, or CRP 10 mg/L or more", "3"],
            ["Sudden visual loss", "3"],
            ["Jaw claudication, temporal headache, scalp tenderness, abnormal artery", "2 each"],
            ["Shoulder or neck morning stiffness", "2"],
            ["Bilateral axillary disease, aortic PET activity", "2 each"],
            ["Classify as GCA", "6 or more"],
          ],
        },
      ],
      remember: [
        "**15 for shoulders, 60 for the skull, 1 gram for the eye**.",
        "**Treat first, biopsy later**: histology stays positive for at least 2 weeks.",
        "**Pain is PMR, weakness is myositis**.",
        "**Jaw claudication** predicts visual loss.",
        "**Chalky-white disc** is arteritic AION.",
        "**Normal CRP on tocilizumab means nothing**.",
        "**Poor steroid response** means wrong diagnosis, not low dose.",
      ],
    },
  },
  "musculoskeletal-systemic-sclerosis-myositis": {
    checked: "2026-12",
    updated: [
      "EULAR 2023 update: mycophenolate, rituximab, tocilizumab and nintedanib added for SSc skin and lung disease; first-line combination treatment for SSc-PAH",
      "ERS/EULAR 2025: first joint guideline on connective tissue disease ILD",
      "IMACS 2023: risk-based cancer screening in myositis",
      "FDA August 2026: brepocitinib approved for adult dermatomyositis",
    ],
    master: {
      heading: "SSc, myositis and overlap on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["SSc definition", "Vasculopathy, autoimmunity and fibrosis of skin and organs"],
        ["SSc types", "Limited, diffuse, sine scleroderma"],
        ["SSc criteria", "Thickening proximal to MCP joints 9 points; total 9 or more"],
        ["Antibodies", "Scl-70 ILD; centromere PAH; RNA polymerase III renal crisis and cancer"],
        ["SSc tests", "ANA, HRCT, spirometry with DLCO, echo, NT-proBNP, creatinine, BP"],
        ["Raynaud's", "Warmth, nifedipine ER, sildenafil, iloprost, bosentan for ulcers"],
        ["SSc-ILD", "Mycophenolate, rituximab, tocilizumab, nintedanib"],
        ["Renal crisis", "Captopril, 20 mmHg a day reduction, continue on dialysis"],
        ["Myositis", "Proximal weakness, high CK; rash means dermatomyositis"],
        ["Myositis tests", "CK, TSH, antibodies, MRI, EMG, biopsy, HRCT, cancer screen"],
        ["Myositis drugs", "Prednisolone 0.5-1 mg/kg plus methotrexate or azathioprine; IVIG; rituximab"],
        ["Overlap", "MCTD: anti-U1 RNP, puffy hands, Raynaud's; watch PAH"],
        ["Red flags", "High BP with rising creatinine, dysphagia, rapid ILD, digital gangrene"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult with Raynaud's phenomenon",
        steps: [
          {
            label: "Black, ulcerated or infected fingertip?",
            detail: "Yes: admit for IV iloprost and vascular opinion",
            tone: "warn",
          },
          {
            label: "Look for secondary clues",
            detail: "Onset after 30, pits, puffy fingers, crackles, weakness",
            tone: "decision",
          },
          {
            label: "Nailfold examination and ANA, CBC, urine, creatinine, TSH",
            detail: "Oil and dermatoscope or ophthalmoscope",
          },
          {
            label: "All normal?",
            detail: "Primary Raynaud's: warmth, stop tobacco, amlodipine if needed; review yearly",
            tone: "good",
          },
          {
            label: "Abnormal capillaries or ANA positive",
            detail: "Send Scl-70, centromere, RNA polymerase III, U1-RNP; refer",
            tone: "decision",
          },
          {
            label: "SSc confirmed: BP, HRCT, DLCO, echo",
            detail: "Home BP monitoring and organ-based treatment",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Adult with proximal weakness",
        steps: [
          {
            label: "Dysphagia, weak breathing or chest pain?",
            detail: "Yes: admit, vital capacity, ECG, troponin I",
            tone: "warn",
          },
          {
            label: "Check CK, TSH, potassium, calcium, vitamin D, drugs",
            detail: "Stop statin; correct metabolic cause",
          },
          {
            label: "CK high with rash, ILD or specific antibody?",
            detail: "Yes: inflammatory myositis likely",
            tone: "decision",
          },
          {
            label: "No clue: MRI, EMG and muscle biopsy",
            detail: "Exclude dystrophy and inclusion body disease",
          },
          {
            label: "HRCT, lung function and risk-based cancer screen",
            detail: "All myositis; enhanced panel if high risk",
          },
          {
            label: "Prednisolone 0.5-1 mg/kg plus steroid-sparing drug",
            detail: "Add exercise and bone protection",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "SSc versus dermatomyositis versus MCTD",
        columns: ["Feature", "SSc", "Dermatomyositis", "MCTD"],
        rows: [
          ["Skin", "Tight, telangiectasia, pits", "Heliotrope, Gottron papules", "Puffy hands"],
          ["Muscle", "Mild or absent", "Proximal weakness", "Variable myositis"],
          ["Antibody", "Scl-70, centromere", "Mi-2, TIF1-gamma, MDA5", "U1-RNP"],
          ["Main lung risk", "ILD and PAH", "ILD", "PAH"],
          ["Cancer link", "RNA polymerase III", "Strong", "Weak"],
          ["First drugs", "Nifedipine, mycophenolate", "Prednisolone, methotrexate", "By organ"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**SSc** combines small-vessel damage, autoantibodies and fibrosis.",
            "**Myositis** is immune muscle disease with proximal weakness and usually raised CK.",
            "**MCTD** is an overlap with high-titre **anti-U1 RNP**.",
            "SSc affects women 3-5 times more, usually at 30-50 years.",
            "Indian hospital series show much **diffuse disease, ILD and anti-Scl-70**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Silica dust**, solvents and vinyl chloride are linked to SSc.",
            "**Statins** can trigger anti-HMGCR necrotising myopathy that persists after stopping.",
            "**Cancer** is linked to anti-TIF1-gamma, anti-NXP2 and anti-RNA polymerase III.",
            "Prednisolone **15 mg or more** can trigger renal crisis in diffuse SSc.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "SSc: **endothelial injury**, then immune activation, then fibrosis by TGF-beta.",
            "Renal crisis is **high-renin**, so an ACE inhibitor is specific treatment.",
            "Dermatomyositis is a **type I interferon** disease with perifascicular atrophy.",
            "Inclusion body myositis has rimmed vacuoles and responds poorly to steroids.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Limited**: hands, forearms, face. **Diffuse**: also upper arms, thighs or trunk.",
            "Thickening **proximal to the MCP joints** scores 9 and is enough.",
            "Rodnan skin score: 17 sites, maximum **51**.",
            "Myositis types: dermatomyositis, antisynthetase, necrotising, inclusion body, overlap.",
            "Polymyositis is a **diagnosis of exclusion**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Raynaud's** in over 90% of SSc; pits and ulcers mean secondary disease.",
            "Puffy then tight fingers, small mouth, **salt-and-pepper skin**, reflux.",
            "Myositis: cannot climb stairs, rise from the floor or lift arms.",
            "**Heliotrope and Gottron papules** mean dermatomyositis; often mislabelled as allergy.",
            "**Mechanic's hands**, fever, arthritis and ILD: antisynthetase syndrome.",
            "**Anti-MDA5**: skin ulcers and rapid ILD with little weakness.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Thick skin without Raynaud's: scleredema, eosinophilic fasciitis, diabetic hands, morphea.",
            "Weakness: **hypothyroidism, osteomalacia**, statin, steroid, low potassium, dystrophy.",
            "Ptosis or diplopia points to **myasthenia gravis**, not myositis.",
            "High AST and ALT with normal GGT: check **CK**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "SSc: ANA, specific antibodies, **HRCT, DLCO, echo**, creatinine and urine.",
            "Screen for PAH **every year**; confirm by right heart catheter.",
            "Myositis: CK, TSH, antibody panel, MRI thighs, EMG, biopsy if unclear.",
            "All myositis: lung imaging, ECG, **troponin I**, swallow test.",
            "Cancer screen by risk: basic or enhanced panel (**IMACS 2023**).",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Raynaud's: warmth, stop tobacco, **nifedipine ER 20-60 mg** daily.",
            "Reflux: **omeprazole 20-40 mg** daily.",
            "SSc-ILD: **mycophenolate 1-1.5 g twice daily** by a specialist.",
            "Myositis: **prednisolone 0.5-1 mg/kg** plus weekly methotrexate or azathioprine.",
            "Start supervised exercise and bone protection early.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Raynaud's: **sildenafil 20 mg three times daily**, then IV iloprost.",
            "**Bosentan** prevents new digital ulcers; monthly LFT, teratogenic.",
            "SSc-ILD: rituximab, tocilizumab or **nintedanib 150 mg twice daily**.",
            "Refractory myositis: **IVIG 2 g/kg** every 4 weeks or rituximab.",
            "**Brepocitinib** (FDA, August 2026) is the first oral drug for dermatomyositis.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Renal crisis**: new high BP and creatinine; captopril now, continue on dialysis.",
            "**Dysphagia or weak breathing** in myositis: admit, IV methylprednisolone.",
            "Syncope or loud P2: **PAH**.",
            "Black or infected fingertip: IV iloprost in hospital.",
            "Normal CK with worsening weakness on steroid: **steroid myopathy**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in SSc and myositis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nifedipine ER", "20-60 mg oral daily", "Long term", "Oedema, low BP, reflux"],
            ["Sildenafil", "20 mg oral three times daily", "Long term", "Never with nitrates"],
            ["Bosentan", "62.5 mg, then 125 mg twice daily", "Step up at 4 weeks", "Liver, teratogenic"],
            ["Captopril", "6.25-12.5 mg, raise 6-8 hourly", "Lifelong after renal crisis", "High potassium, cough"],
            ["Mycophenolate", "1-1.5 g oral twice daily", "Years", "Diarrhoea, cytopenia, teratogenic"],
            ["Nintedanib", "150 mg oral twice daily", "Long term", "Diarrhoea, liver enzymes"],
            ["Prednisolone", "0.5-1 mg/kg oral daily", "4 weeks then taper", "Keep low in SSc"],
            ["Methotrexate", "15-25 mg once weekly", "Months to years", "Liver, lung, cytopenia, teratogenic"],
            ["IVIG", "2 g/kg IV over 2-5 days", "Every 4 weeks", "Clots, renal injury"],
          ],
        },
        {
          heading: "Antibody and its meaning",
          columns: ["Antibody", "Disease", "Watch for"],
          rows: [
            ["Anti-Scl-70", "Diffuse SSc", "ILD"],
            ["Anticentromere", "Limited SSc", "PAH"],
            ["Anti-RNA polymerase III", "Diffuse SSc", "Renal crisis, cancer"],
            ["Anti-Jo-1", "Antisynthetase syndrome", "ILD"],
            ["Anti-MDA5", "Amyopathic dermatomyositis", "Rapid ILD"],
            ["Anti-TIF1-gamma, anti-NXP2", "Dermatomyositis", "Cancer"],
            ["Anti-HMGCR, anti-SRP", "Necrotising myopathy", "Very high CK"],
            ["Anti-U1 RNP", "MCTD", "PAH"],
          ],
        },
        {
          heading: "Causes of proximal weakness",
          columns: ["Cause", "Clue", "CK"],
          rows: [
            ["Myositis", "Rash, ILD, weeks to months", "High"],
            ["Hypothyroidism", "Slow reflexes", "High"],
            ["Osteomalacia", "Bone pain, waddling", "Normal"],
            ["Steroid myopathy", "On treatment, Cushingoid", "Normal"],
            ["Myasthenia gravis", "Ptosis, fatigability", "Normal"],
            ["Dystrophy", "Family history, years", "High"],
          ],
        },
      ],
      remember: [
        "**CREST**: Calcinosis, Raynaud's, Esophagus, Sclerodactyly, Telangiectasia.",
        "**Scl-70 scars the lung; centromere clogs the pulmonary artery**.",
        "**RNA polymerase III: Renal crisis**.",
        "**ACE inhibitor treats renal crisis; it does not prevent it**.",
        "**Gottron on the joints, lupus between the joints**.",
        "**MDA5: mild muscle, murderous lung**.",
        "**Dermatomyositis over 40: look for cancer**.",
      ],
    },
  },
  "musculoskeletal-vasculitis-approach": {
    checked: "2026-12",
    updated: [
      "EMA 2026: avacopan EU authorisation revoked (4 August 2026); FDA proposed withdrawal in April 2026",
      "KDIGO 2024: PEXIVAS reduced-dose steroid; plasma exchange considered if creatinine over 3.4 mg/dL or haemorrhage with hypoxaemia",
      "EULAR 2022 update: rituximab preferred for GPA/MPA maintenance; mepolizumab for relapsing non-severe EGPA",
      "ACR/EULAR 2022: weighted criteria for GPA (5 or more) and EGPA (6 or more)",
    ],
    master: {
      heading: "Vasculitis on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Vessel wall inflammation causing ischaemia, bleeding or aneurysm"],
        ["Classification", "Large: TAK, GCA. Medium: PAN, Kawasaki. Small: GPA, MPA, EGPA, IgA, cryoglobulin, anti-GBM. Variable: Behcet"],
        ["Mechanism", "ANCA-primed neutrophils; immune complexes; granulomatous T cells"],
        ["Suspect when", "Multisystem illness with purpura, haematuria, haemoptysis, foot drop, bloody crusts"],
        ["Mimics", "Endocarditis, TB, leprosy, APS, cholesterol emboli, lymphoma, drugs"],
        ["First tests", "Urine dipstick and microscopy, creatinine, CBC, ESR, CRP, chest X-ray, cultures, HBV, HCV, HIV"],
        ["ANCA", "PR3 - GPA; MPO - MPA, EGPA; false positive in infection and drugs"],
        ["Proof", "Biopsy: leukocytoclastic skin lesion; pauci-immune crescentic nephritis; angiography in PAN"],
        ["Severe treatment", "Methylprednisolone pulses, then prednisolone with rituximab or cyclophosphamide"],
        ["Plasma exchange", "Creatinine over 3.4 mg/dL, dialysis, or lung bleed with hypoxaemia"],
        ["Maintenance", "Rituximab every 6 months or azathioprine, 24-48 months; co-trimoxazole"],
        ["IgA vasculitis", "Supportive; urine and BP for 6 months"],
        ["Refer same day", "Lung, kidney, nerve, eye, gut or limb threat"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected vasculitis in the clinic",
        steps: [
          {
            label: "Haemoptysis, visual loss, gangrene, foot drop or shock?",
            detail: "Yes: stabilise, cultures, refer now",
            tone: "warn",
          },
          {
            label: "Dip the urine and check creatinine, CBC, chest X-ray",
            detail: "Blood, protein or casts: glomerulonephritis",
            tone: "decision",
          },
          {
            label: "Exclude mimics",
            detail: "Cultures and echo if fever; TB NAAT; hepatitis B, C, HIV; drug list",
          },
          {
            label: "Judge vessel size",
            detail: "Pulses: large. Nodules, nerve: medium. Purpura, casts: small",
            tone: "decision",
          },
          {
            label: "Choose the test",
            detail: "ANCA, C3, C4, cryoglobulins, angiography",
          },
          {
            label: "Biopsy an affected site and refer",
            detail: "Do not delay urgent treatment for biopsy",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating GPA and MPA",
        steps: [
          {
            label: "Protect first",
            detail: "Hepatitis B, TB, HIV checks; co-trimoxazole; bone care",
          },
          {
            label: "Not organ-threatening",
            detail: "Prednisolone plus rituximab, methotrexate or mycophenolate",
          },
          {
            label: "Organ-threatening",
            detail: "Methylprednisolone 500 mg-1 g for 3 days, plus rituximab or cyclophosphamide",
            tone: "warn",
          },
          {
            label: "Creatinine over 3.4 mg/dL or hypoxaemic lung bleed",
            detail: "Consider plasma exchange",
            tone: "decision",
          },
          {
            label: "Remission",
            detail: "Rituximab 500 mg every 6 months, or azathioprine 2 mg/kg, for 24-48 months",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Vasculitis by vessel size",
        root: "Vasculitis (Chapel Hill 2012)",
        arms: [
          {
            label: "Large",
            steps: ["Takayasu: under 40, absent pulse", "Giant cell: over 50, headache"],
          },
          {
            label: "Medium",
            steps: ["PAN: neuropathy, high BP, hepatitis B", "Kawasaki: child, coronary aneurysm"],
          },
          {
            label: "Small - ANCA",
            tone: "warn",
            steps: ["GPA: PR3, sinus, lung, kidney", "MPA: MPO, kidney, lung bleed", "EGPA: asthma, eosinophils"],
          },
          {
            label: "Small - immune complex",
            steps: ["IgA vasculitis: child, purpura", "Cryoglobulinaemic: hepatitis C, low C4", "Anti-GBM: linear IgG"],
          },
          {
            label: "Variable",
            steps: ["Behcet: oral and genital ulcers, uveitis", "Cogan: eye and ear"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vasculitis** is vessel wall inflammation causing ischaemia, bleeding or aneurysm.",
            "Secondary causes and **mimics** are commoner than primary disease in the OPD.",
            "Age helps: Kawasaki under 5, IgA 3-15, Takayasu under 40, GCA over 50.",
            "**Takayasu arteritis** is relatively common in Asian populations.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Hepatitis B** causes PAN; **hepatitis C** causes cryoglobulinaemia.",
            "**Propylthiouracil and hydralazine** can cause ANCA vasculitis.",
            "Antibiotics and NSAIDs cause skin vasculitis 7-10 days after starting.",
            "SLE, RA, cancer and infection are other causes.",
            "Tobacco drives **Buerger disease**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**ANCA** activates primed neutrophils, which injure small vessels.",
            "Biopsy is **pauci-immune** in ANCA disease.",
            "**Immune complexes** cause IgA and cryoglobulinaemic vasculitis; C4 may be low.",
            "Granulomatous T-cell disease causes Takayasu and giant cell arteritis.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Large**: Takayasu, GCA. **Medium**: PAN, Kawasaki.",
            "**Small, ANCA**: GPA, MPA, EGPA.",
            "**Small, immune complex**: IgA, cryoglobulinaemic, anti-GBM.",
            "**Variable**: Behcet, Cogan.",
            "2022 criteria: GPA needs **5**, EGPA **6** points, after mimics are excluded.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Palpable purpura** on the legs: small vessel.",
            "Nodules, livedo, **foot drop**, high BP: medium vessel.",
            "Absent pulses, bruit, unequal BP: large vessel.",
            "GPA: **bloody nasal crusts**, lung cavities and nephritis.",
            "EGPA: late asthma, polyps, eosinophils; heart disease kills.",
            "Kidney disease is silent, so **dip the urine every time**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Endocarditis**: fever, murmur, may have positive ANCA; take three cultures.",
            "**Tuberculosis**: cavities and haemoptysis; may give low-titre ANCA.",
            "Leprosy reaction, antiphospholipid syndrome, cholesterol emboli.",
            "Flat purpura: check platelets, dengue and meningococcaemia.",
            "Black nasal crust in a diabetic: **mucormycosis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Same day: **urine, creatinine, CBC, ESR, CRP, chest X-ray**.",
            "Cultures, hepatitis B and C, HIV, TB tests.",
            "**PR3** suggests GPA; **MPO** suggests MPA or EGPA.",
            "ANCA alone neither proves nor excludes vasculitis.",
            "**Biopsy** a fresh lesion; angiography for PAN and Takayasu.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Skin-only disease: stop the drug, rest, elevate legs; settles in 2-4 weeks.",
            "**IgA vasculitis**: supportive; steroids do not prevent nephritis.",
            "**Severe GPA/MPA**: steroid plus **rituximab or cyclophosphamide**.",
            "Fast taper at 50-75 kg: **60 mg week 1, 30 mg week 2**.",
            "Kawasaki: **IVIG 2 g/kg** within 10 days, plus aspirin.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Maintenance: **rituximab 500 mg every 6 months** or azathioprine, for 24-48 months.",
            "**Plasma exchange** if creatinine over 3.4 mg/dL or hypoxaemic lung bleed.",
            "**Co-trimoxazole 480 mg daily** to prevent Pneumocystis.",
            "Relapsing EGPA: **mepolizumab 300 mg** every 4 weeks.",
            "**Avacopan**: EU authorisation revoked August 2026; do not start there.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Same day**: haemoptysis, casts, rising creatinine, foot drop, eye or limb threat.",
            "Early deaths: infection and active disease.",
            "Fever on immunosuppression is an emergency.",
            "Shared care: urine, BP, creatinine and CBC every 1-3 months.",
            "**PR3 disease** relapses more often.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in vasculitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methylprednisolone", "500 mg-1 g IV daily", "3 days", "High sugar, infection"],
            ["Prednisolone (50-75 kg)", "60 mg, then 30 mg in week 2", "Fast taper over months", "Diabetes, bone loss"],
            ["Rituximab", "375 mg/m2 IV weekly x4", "500 mg every 6 months after", "Hepatitis B flare, low IgG"],
            ["Cyclophosphamide", "15 mg/kg IV, maximum 1.2 g", "3-6 months", "Cystitis, cytopenia, infertility"],
            ["Azathioprine", "2 mg/kg oral daily", "24-48 months", "Cytopenia; avoid allopurinol"],
            ["Co-trimoxazole", "480 mg oral daily", "While immunosuppressed", "Rash, high potassium"],
            ["IVIG (Kawasaki)", "2 g/kg IV once", "Within 10 days", "Haemolysis; delay live vaccines"],
          ],
        },
        {
          heading: "GPA, MPA, EGPA and PAN",
          columns: ["Feature", "GPA", "MPA", "EGPA", "PAN"],
          rows: [
            ["ANCA", "PR3", "MPO", "MPO in 30-40%", "Negative"],
            ["Lung", "Cavities", "Haemorrhage", "Asthma", "Spared"],
            ["Kidney", "Nephritis", "Nephritis", "Less often", "Infarcts, high BP"],
            ["Granuloma", "Yes", "No", "Yes", "No"],
            ["Clue", "Nasal crusts", "Creatinine rising", "Eosinophils", "Hepatitis B, foot drop"],
          ],
        },
        {
          heading: "Mimics to exclude",
          columns: ["Mimic", "Clue", "Test"],
          rows: [
            ["Endocarditis", "Fever, murmur", "Cultures, echo"],
            ["Tuberculosis", "Cavity, contact", "Sputum NAAT"],
            ["Leprosy", "Thick nerves", "Slit-skin smear"],
            ["Antiphospholipid syndrome", "Clots, pregnancy loss", "Antibodies"],
            ["Cholesterol emboli", "Blue toes after angiography", "Biopsy"],
            ["Low platelets", "Flat purpura", "CBC"],
          ],
        },
      ],
      remember: [
        "**Dip the urine**: the cheapest test that saves a kidney.",
        "**GPA is the C disease**: c-ANCA, Cavities, Crusts, Crescents.",
        "**PAN spares lung and glomerulus**.",
        "**EGPA: asthma, eosinophils, heart**.",
        "**Culture before steroid** if fever and murmur.",
        "**Failed \"TB\" with haematuria**: think GPA.",
        "**Old names**: Wegener GPA, Churg-Strauss EGPA, Henoch-Schonlein IgA vasculitis.",
      ],
    },
  },
  "musculoskeletal-juvenile-idiopathic-arthritis": {
    checked: "2026-12",
    updated: [
      "ACR 2026: DMARD first for polyarthritis and jaw arthritis; IL-1 or IL-6 inhibitor first for systemic JIA; 3-monthly eye screening in high-risk children",
      "ACR 2026: oral methotrexate conditionally preferred over subcutaneous; adalimumab preferred biologic for uveitis",
      "EULAR/PReS 2024: systemic JIA and adult Still's disease treated as one disease",
      "AAP 2026: new clinical report on eye screening in JIA",
    ],
    master: {
      heading: "JIA on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Arthritis of unknown cause, onset under 16 years, 6 weeks or more, others excluded"],
        ["Subtypes", "Systemic, oligo, poly RF-negative, poly RF-positive, ERA, psoriatic, undifferentiated"],
        ["India", "ERA is large in a Pune cohort (36%); polyarticular leads in a Bengaluru series"],
        ["Mechanism", "T cells with TNF and IL-6; systemic type is innate with IL-1, IL-6, IL-18"],
        ["History", "Morning limp, gelling, loss of squatting; daily fever and rash in systemic type"],
        ["Signs", "Swollen joint, contracture, longer leg, heel tenderness, small jaw"],
        ["Exclude", "Sepsis, TB, leukaemia, rheumatic fever, haemophilia"],
        ["Tests", "CBC with smear, ESR, CRP, ANA; RF or HLA-B27 by pattern; X-ray, ultrasound"],
        ["Eye", "Slit lamp at diagnosis; every 3 months if high risk, otherwise 6-12 months"],
        ["Drugs", "Joint steroid, methotrexate weekly, TNF or IL-6 inhibitor"],
        ["Systemic", "IL-1 or IL-6 inhibitor with short steroid course"],
        ["MAS", "Ferritin over 684 plus two others; methylprednisolone 30 mg/kg"],
        ["Follow-up", "JADAS, growth, bloods 3-monthly, eye date, school, vaccines"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with joint swelling",
        steps: [
          {
            label: "Hot single joint, fever, refuses movement?",
            detail: "Yes: aspirate and treat as septic arthritis today",
            tone: "warn",
          },
          {
            label: "Night bone pain, bruising or abnormal smear?",
            detail: "Yes: marrow and oncology; no steroids",
            tone: "warn",
          },
          {
            label: "Swelling for 6 weeks or more?",
            detail: "Less: viral, reactive, rheumatic fever; review weekly",
            tone: "decision",
          },
          {
            label: "CBC with smear, ESR, CRP, ANA, X-ray, TB check",
            detail: "Add RF or HLA-B27 only if the pattern fits",
          },
          {
            label: "Count joints and look for fever, rash, psoriasis, enthesitis",
            detail: "Assign ILAR subtype at 6 months",
            tone: "decision",
          },
          {
            label: "Refer to rheumatology and book slit lamp",
            detail: "Joint clinic within 2 weeks; eye check within 6 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treating JIA by severity",
        steps: [
          {
            label: "All children",
            detail: "Exercise, school support, vaccines, eye screening, short NSAID bridge",
          },
          {
            label: "Oligoarthritis",
            detail: "Triamcinolone hexacetonide 1 mg/kg into the joint, maximum 40 mg",
          },
          {
            label: "Polyarthritis or persistent oligoarthritis",
            detail: "Methotrexate 10-15 mg/m2 weekly; early biologic if poor signs",
            tone: "decision",
          },
          {
            label: "Active at about 3 months",
            detail: "Etanercept, adalimumab, tocilizumab or abatacept",
          },
          {
            label: "Systemic JIA",
            detail: "IL-1 or IL-6 inhibitor with short steroid course",
          },
          {
            label: "Macrophage activation syndrome",
            detail: "PICU, methylprednisolone 30 mg/kg, maximum 1 g, for 3 days",
            tone: "warn",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Uveitis in JIA: which child, which eye",
        root: "Child with JIA: slit lamp at diagnosis",
        arms: [
          {
            label: "High risk",
            tone: "warn",
            steps: ["ANA positive", "Onset under 7 years", "Within 4 years of onset", "Oligo, RF-negative poly, psoriatic", "Slit lamp every 3 months"],
          },
          {
            label: "Lower risk",
            tone: "good",
            steps: ["ANA negative or older onset", "Systemic or RF-positive", "Slit lamp every 6-12 months"],
          },
          {
            label: "Enthesitis-related",
            tone: "decision",
            steps: ["Acute red painful eye", "Same-day eye care", "Routine check every 6-12 months"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**JIA**: arthritis of unknown cause, onset **under 16 years**, lasting **6 weeks or more**.",
            "Joint swelling is needed, or two of: limited movement, warmth, pain. Pain alone is not arthritis.",
            "**Enthesitis-related arthritis** was the largest group (36%) in a Pune cohort.",
            "It is not adult RA in a child, and not rheumatic fever.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Oligo and poly types: T cells with **TNF, IL-6 and IL-17**.",
            "Systemic type: innate disease with **IL-1, IL-6 and IL-18**.",
            "Inflamed growth plates grow faster, so the affected **leg is longer**.",
            "Uveitis is linked to **ANA** and may be active when joints are quiet.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Oligoarthritis**: 1-4 joints in 6 months; extended if more than 4 later.",
            "**Polyarthritis**: 5 or more joints, RF-negative or RF-positive.",
            "**Systemic**: 2 weeks of fever plus rash, nodes, large spleen or serositis.",
            "**ERA**: boy over 6, heel pain, HLA-B27, sacroiliac pain.",
            "**Psoriatic**: psoriasis, dactylitis, nail pits or family history.",
            "**Undifferentiated**: fits none or more than one.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Morning limp, stiffness after rest, refusal to squat or walk.",
            "Systemic: **daily fever spike** with fading salmon-pink rash.",
            "Young children seldom complain of pain, so examine every joint.",
            "Look for contracture, wasting, small jaw and leg length difference.",
            "Plot height and weight every visit.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Septic arthritis**: hot single joint; aspirate today.",
            "**Tuberculosis**: chronic single joint with wasting.",
            "**Leukaemia**: night bone pain, bruising, low counts.",
            "**Rheumatic fever**: migrating pain with murmur.",
            "Also haemophilia, viral arthritis, Perthes disease and scurvy.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; tests may be normal.",
            "**CBC with smear**, ESR, CRP, X-ray, TB check.",
            "**ANA** guides eye risk, not lupus diagnosis.",
            "RF and anti-CCP for polyarthritis; **HLA-B27** for ERA.",
            "Systemic: high ferritin, platelets and CRP.",
          ],
        },
        {
          title: "Uveitis screening",
          points: [
            "Uveitis is usually **silent with a white eye**.",
            "First slit lamp within about **6 weeks** of diagnosis.",
            "**High risk every 3 months**: ANA positive, onset under 7, first 4 years.",
            "Others every **6-12 months**.",
            "ERA gives an **acute red painful eye**: same-day care.",
            "Continue screening after joints settle or drugs stop.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Oligo: **joint steroid injection**, then methotrexate if it returns.",
            "Poly: **DMARD first** (ACR 2026).",
            "**Methotrexate 10-15 mg/m2 once weekly** with folic acid.",
            "Naproxen 5-7.5 mg/kg twice daily as a short bridge.",
            "Systemic: **IL-1 or IL-6 inhibitor** with a short steroid course.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Active at 3 months: etanercept, **adalimumab**, tocilizumab or abatacept.",
            "Uveitis: steroid drops, methotrexate, then **adalimumab**; not etanercept.",
            "Screen for TB and hepatitis B before biologics.",
            "Give inactivated vaccines; **avoid live vaccines** on strong immunosuppression.",
            "Bloods at 1 month, then every 3 months.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**MAS**: continuous fever, falling platelets and ESR, ferritin over 684.",
            "Treat MAS with **methylprednisolone 30 mg/kg**, maximum 1 g, for 3 days.",
            "Blindness, contracture, short stature and small jaw are preventable.",
            "Fever or chickenpox contact on treatment: same-day review.",
            "RF-positive polyarthritis has the worst joint outcome.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in JIA",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Naproxen", "5-7.5 mg/kg/dose twice daily", "Weeks, as bridge", "Gastritis, renal injury"],
            ["Triamcinolone hexacetonide", "1 mg/kg in joint, maximum 40 mg", "Single", "Skin atrophy"],
            ["Methotrexate", "10-15 mg/m2 once weekly", "Long term", "Nausea, liver, cytopenia"],
            ["Etanercept", "0.8 mg/kg SC weekly, maximum 50 mg", "Review at 3 months", "TB; not for uveitis"],
            ["Adalimumab", "20 mg (15-<30 kg) or 40 mg (30 kg or more) every 2 weeks", "Review at 3 months", "TB, infection"],
            ["Tocilizumab (systemic)", "12 mg/kg under 30 kg, 8 mg/kg from 30 kg, IV every 2 weeks", "Long term", "Infection; hides CRP"],
            ["Methylprednisolone (MAS)", "30 mg/kg IV, maximum 1 g", "3 days", "High BP, high sugar"],
          ],
        },
        {
          heading: "Subtypes at a glance",
          columns: ["Subtype", "Child", "Marker", "Eye"],
          rows: [
            ["Oligo", "Girl 1-5 years", "ANA", "Silent, common"],
            ["Poly RF-negative", "Girl, any age", "ANA in some", "Silent"],
            ["Poly RF-positive", "Teenage girl", "RF, anti-CCP", "Rare"],
            ["Systemic", "Any", "Ferritin", "Rare"],
            ["ERA", "Boy over 6", "HLA-B27", "Acute, red"],
            ["Psoriatic", "Toddler or teenager", "ANA in some", "Silent in young"],
          ],
        },
        {
          heading: "Flare versus MAS",
          columns: ["Feature", "Systemic flare", "MAS"],
          rows: [
            ["Fever", "Daily spike", "Continuous"],
            ["Platelets", "High", "Falling"],
            ["ESR", "High", "Falling"],
            ["Fibrinogen", "High", "Low or falling"],
            ["Action", "IL-1 or IL-6 inhibitor", "PICU, methylprednisolone"],
          ],
        },
      ],
      remember: [
        "**16 and 6**: under 16 years, 6 weeks, subtype at 6 months.",
        "**Silent eye in the small girl, red eye in the bigger boy**.",
        "**ANA here means eye risk, not lupus**.",
        "**Falling ESR in a sick child is MAS**.",
        "**Smear before steroid**.",
        "**Etanercept for joints, adalimumab for joints and eyes**.",
        "**Methotrexate once a WEEK**.",
      ],
    },
  },
};

export default revision;
