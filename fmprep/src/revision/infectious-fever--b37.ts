import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-typhoid-carrier-widal": {
    checked: "2026-12",
    updated: [
      "UKHSA enteric fever public health guidelines, updated January 2024: clearance sampling wording revised",
      "NTAGI 2022: typhoid conjugate vaccine recommended for the universal programme; routine rollout not found as of November 2025",
      "PLOS ONE 2022 systematic review: fluoroquinolones more effective than amoxicillin for carriage, but only small old trials",
    ],
    master: {
      heading: "Typhoid tests and carriers in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Confirmed case", "Typhi or Paratyphi grown from blood, marrow or another sterile site"],
        ["Blood culture", "Two sets, 8-10 mL each, before antibiotics; sensitivity about 59%"],
        ["Marrow culture", "About 90%; useful after antibiotics"],
        ["Widal", "O from day 6-8, H from day 10-12; single titre never diagnostic"],
        ["False positives", "Past typhoid, other salmonellae, malaria, dengue, whole-cell vaccine"],
        ["Rapid tests", "Typhidot 84/79; TUBEX 78/87; cannot replace culture"],
        ["Relapse", "1-3 weeks after recovery; culture, then a full susceptible course"],
        ["Chronic carrier", "Sheds over 12 months; 1-4% of cases; gallstones"],
        ["Finding a carrier", "Three stool cultures 48 hours apart; Vi antibody; ultrasound"],
        ["Eradication", "Ciprofloxacin 750 mg twice daily for 28 days if susceptible; amoxicillin 6 weeks"],
        ["Surgery", "For symptomatic stones or suspected cancer; cures about 70-80%"],
        ["Food handler", "Off food work until cleared; yearly examination; enteric vaccination"],
        ["Danger", "Perforation, bleeding, cholangitis, gall bladder cancer"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "The patient with a positive Widal slip",
        steps: [
          { label: "Ask the day of illness", detail: "Before day 7 the titre cannot be from this illness", tone: "decision" },
          { label: "Look for danger signs", detail: "Shock, drowsiness, bleeding, rigid abdomen: admit", tone: "warn" },
          { label: "Exclude the common mimics", detail: "Malaria smear or RDT, NS1 or IgM by day, scrub typhus" },
          { label: "Sustained fever for 5 days or more?", detail: "Two blood cultures, 8-10 mL each, before antibiotics", tone: "decision" },
          { label: "Treat as suspected if the picture fits", detail: "Review at day 4-5 of treatment and when culture reports" },
          { label: "Do not repeat the Widal", detail: "It does not show cure", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Managing a chronic carrier",
        steps: [
          { label: "Confirm shedding for over 12 months", detail: "Repeated stool culture, off antibiotics", tone: "decision" },
          { label: "Stop food handling", detail: "Non-food duties; protect confidentiality", tone: "warn" },
          { label: "Susceptibility and gall bladder ultrasound" },
          { label: "Ciprofloxacin susceptible", detail: "750 mg twice daily for 28 days" },
          { label: "Resistant to ciprofloxacin", detail: "Amoxicillin or cotrimoxazole for 6 weeks if susceptible; else specialist" },
          { label: "Symptomatic stones or mass", detail: "Cholecystectomy with antibiotic cover and histology", tone: "decision" },
          { label: "Repeat stools up to 12 months", detail: "One negative sample is not cure", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Relapse, reinfection or carriage",
        columns: ["Feature", "Relapse", "Reinfection", "Chronic carriage"],
        rows: [
          ["Timing", "1-3 weeks", "Months to years", "Over 12 months"],
          ["Symptoms", "Milder illness", "Full illness", "None or biliary"],
          ["Strain", "Same", "Usually different", "Same"],
          ["Test", "Blood culture", "Blood culture", "Repeated stool culture"],
          ["Action", "Full susceptible course", "Treat; water; vaccine", "Eradicate; no food work"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Typhoid is **confirmed only by culture** from blood, marrow or another sterile site.",
            "A **chronic carrier** sheds the organism for more than **12 months**.",
            "About **1-4%** of typhoid patients become chronic carriers.",
            "**Relapse** comes 1-3 weeks after recovery with the same strain.",
            "**Humans are the only reservoir** of Salmonella Typhi.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Carriers are typically **women over 50 with gallstones**, and they feel well.",
            "Urinary carriage goes with stones, obstruction or **schistosomiasis**.",
            "Relapse follows a wrong drug, a short course or weak immunity.",
            "False-positive Widal follows past typhoid, other salmonellae, **malaria or dengue**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Typhi hides in **macrophages**; blood carries only about one organism per mL.",
            "Marrow has about ten times more organisms and shelters them from antibiotics.",
            "**O antibody** appears at day 6-8; **H antibody** at day 10-12 and lasts years.",
            "Typhi forms a **biofilm on gallstones**, which protects it from drugs.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask the **day of illness** before reading any slip.",
            "'Typhoid every year' usually means a persistent **H titre**.",
            "Relapse shows a clear afebrile gap, then a milder illness.",
            "Ask every typhoid patient: **do you cook for others?**",
            "In a carrier look for Murphy sign, jaundice, a mass and weight loss.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Take **two blood cultures of 8-10 mL each** before antibiotics.",
            "Blood culture sensitivity is about **59%**; a negative report does not exclude typhoid.",
            "**Marrow culture** reaches about 90%, even after antibiotics.",
            "A **single Widal is never diagnostic**; only a fourfold rise counts.",
            "**Typhidot**: 84% sensitive, 79% specific. **TUBEX**: 78% and 87%.",
            "For carriers send **three stool cultures** at least 48 hours apart, off antibiotics.",
            "**Vi antibody** screens for carriers but misleads after Vi or conjugate vaccine.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Do not treat a titre. Test for **malaria and dengue** first.",
            "Relapse: repeat culture, then give a **full susceptible course**.",
            "Carrier, susceptible strain: **ciprofloxacin 750 mg twice daily for 28 days**.",
            "Most Indian strains resist ciprofloxacin, so **check susceptibility first**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Alternatives if susceptible: **amoxicillin or cotrimoxazole for 6 weeks**.",
            "Cholecystectomy is for **symptomatic stones, cholecystitis or suspected cancer**.",
            "Surgery alone cures about **70-80%**; carriage can persist in the liver.",
            "Second relapse: ultrasound, stool culture, HIV and glucose tests.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **no ciprofloxacin**; rely on hygiene and treat after delivery if possible.",
            "CKD: reduce ciprofloxacin and cotrimoxazole doses.",
            "Diabetes: ciprofloxacin can cause **low glucose**.",
            "Schistosomiasis: add **praziquantel**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Rigid abdomen or sudden fall in fever with fast pulse: **perforation**.",
            "Black stool or fainting: **intestinal bleeding**.",
            "Fever after 5-7 days of a suitable drug: abscess, resistance or wrong diagnosis.",
            "Long carriage raises the risk of **gall bladder cancer**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Keep food handlers **off food work** until stool clearance is met.",
            "Clearance rules differ; three negative stools 48 hours apart is a cautious plan.",
            "FSSAI Schedule 4: **yearly medical examination** and enteric vaccination.",
            "Review 2-4 weeks after treatment for relapse.",
            "Report clusters through **IDSP-IHIP** and check water and cooks.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for relapse and carriage",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Azithromycin (relapse)", "1 g oral once daily", "7 days", "Diarrhoea, QT prolongation"],
            ["Ceftriaxone (sicker relapse)", "2 g IV once daily", "10-14 days", "Allergy, biliary sludge"],
            ["Ciprofloxacin (carrier)", "750 mg oral twice daily if susceptible", "28 days", "Tendon, QT, low glucose; not in pregnancy"],
            ["Amoxicillin (carrier)", "About 100 mg/kg/day oral in 3 doses if susceptible", "6 weeks", "Rash, diarrhoea; penicillin allergy"],
            ["Cotrimoxazole (carrier)", "160/800 mg oral twice daily if susceptible", "6 weeks", "Rash, high potassium, cytopenia"],
          ],
        },
        {
          heading: "Which specimen, when",
          columns: ["Specimen", "Best time", "Yield or use"],
          rows: [
            ["Blood", "Week 1, before antibiotics", "About 59%; best with 10 mL"],
            ["Bone marrow", "Any week, after antibiotics too", "About 90%; hospital test"],
            ["Stool", "Weeks 2-3 and carriers", "Intermittent; send three"],
            ["Serum for Widal", "Paired, 7-14 days apart", "Not recommended for diagnosis"],
          ],
        },
        {
          heading: "Types of carrier",
          columns: ["Type", "Duration", "Action"],
          rows: [
            ["Convalescent", "Up to 3 months", "Hygiene; food handlers stay off until cleared"],
            ["Temporary", "3-12 months", "Reculture"],
            ["Chronic", "Over 12 months", "Ultrasound, eradication, follow-up stools"],
          ],
        },
      ],
      remember: [
        "**BASU**: Blood, Antibody, Stool, Urine for weeks 1, 2, 3, 4.",
        "**O is Ongoing, H is History.**",
        "**Ten mL beats two** for blood culture.",
        "Where 5% of fevers are typhoid, only **1 in 6** positive Typhidots is true.",
        "**Chronic means 12 months.**",
        "Vi antibody finds carriers, but **Vi vaccine fools it**.",
        "Remove the stone and the carriage may still stay.",
      ],
    },
  },
  "infectious-fever-fever-with-joint-pain": {
    checked: "2026-12",
    updated: [
      "WHO arboviral guideline, July 2025: paracetamol for pain and fever; NSAIDs and corticosteroids avoided in non-severe disease",
      "WHO rheumatic fever guideline 2024: no recommendation for or against anti-inflammatory drugs to prevent rheumatic heart disease",
      "SANJO 2023: joint fluid sampling before antibiotics unless the patient has sepsis",
      "FDA August 2025: licence of the live chikungunya vaccine Ixchiq suspended",
    ],
    master: {
      heading: "Fever with joint pain in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Four questions", "True arthritis? How many joints? Which day? What else?"],
        ["One hot joint", "Aspirate today; blood cultures; no oral antibiotic first"],
        ["Viral", "Chikungunya, dengue, parvovirus, rubella, hepatitis B, HIV"],
        ["Migratory", "Rheumatic fever, gonococcal infection"],
        ["Symmetrical small joints", "Chikungunya, parvovirus, SLE, rheumatoid"],
        ["Days 1-4", "CBC, NS1, malaria test, chikungunya RT-PCR"],
        ["Days 5-10", "Chikungunya and dengue IgM, LFT, creatinine, urine"],
        ["Days 7-14", "Blood cultures, echo, ASO, brucella, gonococcal NAAT"],
        ["Over 2-3 weeks", "ANA, complement, ferritin, anti-CCP, TB tests"],
        ["OPD treatment", "Paracetamol, fluids, rest; no NSAID or steroid until dengue is excluded"],
        ["Septic joint", "Drain; cloxacillin or cefazolin; vancomycin if MRSA risk; 4-6 weeks"],
        ["Gonococcal", "Ceftriaxone 1 g daily for at least 7 days; treat partners"],
        ["Rheumatic fever", "Echo, benzathine penicillin, then prophylaxis every 3-4 weeks"],
        ["Refer", "New murmur, proteinuria, cannot walk, arthritis over 6 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "First visit: fever with joint pain",
        steps: [
          { label: "Shock, bleeding, drowsy or breathless?", detail: "Yes: admit now", tone: "warn" },
          { label: "Is one joint hot and far worse than the rest?", detail: "Aspirate the same day; blood cultures", tone: "decision" },
          { label: "Listen to the heart, dip the urine, look at skin", detail: "Murmur, proteinuria, pustules change the plan" },
          { label: "Fix the day of illness", detail: "Days 1-4 NS1 and RT-PCR; IgM from about day 5-7", tone: "decision" },
          { label: "Paracetamol, fluids, cold packs", detail: "Maximum 4 g a day; no NSAID, steroid or IM injection" },
          { label: "Review in 24-48 hours, then at 1 and 3-4 weeks", detail: "Swelling beyond 6 weeks: rheumatology", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Sort by joint pattern",
        root: "Fever with true arthritis",
        arms: [
          { label: "One joint", tone: "warn", steps: ["Septic", "Gonococcal", "Gout or CPP", "TB if slow"] },
          { label: "Migratory", tone: "decision", steps: ["Rheumatic fever: heart, throat", "Gonococcal: pustules, tendons"] },
          { label: "Many, symmetrical", steps: ["Chikungunya", "Parvovirus, hepatitis B", "SLE", "Still's disease"] },
          { label: "Spine or sacroiliac", steps: ["Brucellosis", "TB", "Reactive arthritis", "Endocarditis with back pain"] },
        ],
      },
      {
        kind: "compare",
        heading: "Dengue or chikungunya",
        columns: ["Feature", "Dengue", "Chikungunya"],
        rows: [
          ["Pain", "Muscle, back, behind eyes", "Joints, often swollen"],
          ["Platelets", "Often under 100,000", "Usually normal or mildly low"],
          ["Haematocrit", "Rises with leak", "Usually steady"],
          ["Danger", "Shock at defervescence", "Chronic arthritis"],
          ["Early test", "NS1", "RT-PCR"],
          ["Pain relief", "Paracetamol only", "Paracetamol; NSAID only after dengue is excluded"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Arthralgia** is pain only; **arthritis** has swelling, warmth and painful passive movement.",
            "Most cases are viral, but one hot joint is **septic until aspirated**.",
            "Sort by **joints, number, days and company**.",
            "Acute means under **6 weeks**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Viral: **chikungunya**, dengue, parvovirus, rubella, hepatitis B, HIV.",
            "Bacterial: **S. aureus**, streptococci, gonococcus, Brucella, TB, endocarditis.",
            "After infection: **rheumatic fever** (throat) and reactive arthritis (bowel or genital).",
            "Immune: **SLE**, Still's disease, early rheumatoid arthritis.",
            "Ask about raw milk, new partner, dysentery, valve disease and new drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Septic joints lose cartilage within **24-48 hours**.",
            "Chikungunya virus infects tissue around joints and may persist.",
            "Parvovirus, hepatitis B and SLE act through **immune complexes**, so rash is common.",
            "Rheumatic fever is **molecular mimicry**; joints heal, valves scar.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Chikungunya**: abrupt fever, symmetrical wrists and ankles, bent walk.",
            "**Rheumatic fever**: migratory large joints 2-3 weeks after sore throat.",
            "**Gonococcal**: tenosynovitis, migratory pain and pustules.",
            "**Brucellosis**: sweats, sacroiliac pain, spleen, tender testis.",
            "**SLE**: malar rash, oral ulcers, low counts, frothy urine.",
            "**Still's disease**: evening spike of 39 C or more with salmon rash.",
            "Always check **heart, skin and urine**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Chikungunya: acute to 3 weeks, post-acute to 3 months, then **chronic**.",
            "In India, **polyarthralgia or monoarthritis** can be a major Jones criterion.",
            "Jones minor in India: fever **38 C**, ESR **30**, CRP **3 mg/dL**, prolonged PR.",
            "A joint finding counts **once only**, as major or minor.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Hot joint: **cell count, Gram stain, culture, crystals** the same day.",
            "Days 1-4: CBC, **NS1**, malaria test, chikungunya **RT-PCR**.",
            "Days 5-10: chikungunya and dengue **IgM**, LFT, creatinine, urine.",
            "Days 7-14: **three blood cultures, echo**, ASO, brucella tests, NAAT.",
            "After 2-3 weeks: ANA, complement, ferritin, anti-CCP and TB tests.",
            "**Raised ASO alone** is not rheumatic fever.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Paracetamol** 500 mg-1 g every 6 hours, maximum 4 g a day.",
            "**No NSAID, steroid or IM injection** until dengue is excluded.",
            "Later in chikungunya: naproxen 250-500 mg twice daily for 5-7 days if safe.",
            "Rheumatic fever: **benzathine penicillin 1.2 million units** deep IM, then every 3-4 weeks.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Sample the joint and blood, then start antibiotics; in **sepsis start at once**.",
            "Use **cloxacillin or cefazolin**; add vancomycin for MRSA risk; **drain the joint**.",
            "Gonococcal: **ceftriaxone 1 g daily** for at least 7 days; treat partners.",
            "Brucellosis: **doxycycline 6 weeks plus gentamicin 7 days**.",
            "Chikungunya arthritis beyond 3 months: weekly **methotrexate** by a rheumatologist.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: paracetamol; **no NSAID from 20 weeks**; watch parvovirus, rubella and Zika.",
            "Children: exclude **septic hip and leukaemia**; no aspirin in viral fever.",
            "Rheumatoid patient: one joint out of step is **septic until aspirated**.",
            "CKD: no NSAID; adjust vancomycin and gentamicin.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Cannot move or bear weight on one joint: **aspirate today**.",
            "New murmur or breathlessness: **carditis or endocarditis**.",
            "Cold hands or narrow pulse pressure: **dengue shock**.",
            "Pustules or purpura: bloodstream infection.",
            "Refer arthritis beyond **6 weeks** and any proteinuria.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g oral every 6 hours, maximum 4 g/day", "While symptomatic", "Liver; 2-3 g/day if frail or liver disease"],
            ["Naproxen", "250-500 mg oral twice daily", "5-7 days", "Only after dengue is excluded; ulcer, kidney, heart"],
            ["Cloxacillin", "2 g IV every 6 hours", "4-6 weeks in all", "Penicillin allergy"],
            ["Ceftriaxone (gonococcal)", "1 g IV or IM once daily", "At least 7 days", "Allergy, biliary sludge"],
            ["Benzathine penicillin", "1.2 million units deep IM; 600,000 under 27 kg", "Once, then every 3-4 weeks", "Anaphylaxis; never IV"],
            ["Doxycycline plus gentamicin", "100 mg oral twice daily plus 5 mg/kg daily", "6 weeks plus 7 days", "Pregnancy; kidney and ear toxicity"],
          ],
        },
        {
          heading: "Main differentials",
          columns: ["Disease", "Pattern", "Clue", "Test"],
          rows: [
            ["Chikungunya", "Symmetrical", "Abrupt, rash", "RT-PCR, IgM"],
            ["Septic", "One joint", "No movement", "Joint fluid"],
            ["Rheumatic fever", "Migratory", "Murmur", "Jones, echo"],
            ["Gonococcal", "Migratory, tendons", "Pustules", "NAAT"],
            ["Brucellosis", "Sacroiliac", "Raw milk, sweats", "Culture, agglutination"],
            ["SLE", "Symmetrical", "Rash, proteinuria", "ANA, complement"],
          ],
        },
        {
          heading: "Test by day",
          columns: ["Day", "Send", "Do not send"],
          rows: [
            ["1-4", "CBC, NS1, malaria, RT-PCR", "IgM, ANA, RF"],
            ["5-10", "IgM tests, LFT, creatinine, urine", "ASO without a reason"],
            ["7-14", "Blood cultures, echo, ASO, NAAT, brucella", "Steroid trial"],
            ["Over 14-21", "ANA, ferritin, complement, TB tests", "Another fever panel"],
          ],
        },
      ],
      remember: [
        "**Dengue breaks the back; chikungunya bends the back.**",
        "**Rheumatic fever licks the joints and bites the heart.**",
        "One joint worse than the rest **gets the needle**.",
        "Migratory means **rheumatic or gonococcal**.",
        "Lupus fever with a **high CRP**: look for infection.",
        "**No NSAID until dengue is out; no steroid until the diagnosis is in.**",
        "Raised ASO shows a **past sore throat**, nothing more.",
      ],
    },
  },
  "infectious-fever-antipyretics-fever-advice": {
    checked: "2026-12",
    updated: [
      "MoHFW S.O. 6091(E), 29 December 2025: oral immediate-release nimesulide above 100 mg prohibited",
      "MoHFW June 2026: 16 more fixed-dose combinations banned, including dicyclomine, paracetamol and clidinium",
      "WHO arboviral guideline, July 2025: paracetamol and oral fluids; NSAIDs avoided",
      "WHO September 2025 and a January 2026 meta-analysis: no proven link between paracetamol in pregnancy and autism",
    ],
    master: {
      heading: "Fever treatment in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Comfort, not a normal thermometer reading"],
        ["Fever or hyperthermia", "Raised set-point: tablet. Normal set-point: cool the body"],
        ["Paracetamol", "500 mg-1 g every 6 hours; maximum 4 g in 24 hours from all sources"],
        ["Lower ceiling", "2-3 g a day if under 50 kg, frail, alcohol excess or liver disease"],
        ["Child", "15 mg/kg per dose every 4-6 hours, written in mL"],
        ["Avoid in possible dengue", "Aspirin, ibuprofen, diclofenac, mefenamic acid, IM injections"],
        ["Never for fever", "Nimesulide, steroids, two painkillers together"],
        ["Sponging", "Optional, lukewarm, after the tablet; stop if shivering"],
        ["Fluids", "2.5-3 litres a day; urine at least every 6 hours; limit in heart failure"],
        ["Danger signs", "Pain, vomiting, bleeding, breathless, drowsy, no urine"],
        ["Review", "24-48 hours, at defervescence, and beyond 3 days"],
        ["Overdose", "150 mg/kg once or over 4 g a day with symptoms: N-acetylcysteine assessment"],
        ["Evidence", "Treating fever in adults does not change mortality (BMJ 2022)"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult with fever: what to give",
        steps: [
          { label: "Any red sign?", detail: "Shock, confusion, bleeding, breathless, purpura, neutropenia: transfer", tone: "warn" },
          { label: "Heat exposure with confusion?", detail: "Cool now; no antipyretic", tone: "decision" },
          { label: "Is the patient uncomfortable?", detail: "No: fluids and review only", tone: "decision" },
          { label: "Paracetamol 500 mg-1 g every 6 hours", detail: "Maximum 4 g; 2-3 g if high risk; count hidden doses" },
          { label: "Is dengue possible?", detail: "Yes: no NSAID, aspirin or IM injection", tone: "warn" },
          { label: "Written home plan and review", detail: "Danger signs; 24-48 hours; day fever falls", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Steps for comfort",
        steps: [
          { label: "Fluids, rest, light clothes, fresh air", detail: "2.5-3 litres a day unless restricted", tone: "good" },
          { label: "Oral paracetamol as needed", detail: "500-650 mg every 6 hours" },
          { label: "Paracetamol 1 g doses", detail: "Over 50 kg, low risk; maximum 4 g a day" },
          { label: "Lukewarm sponging if wanted", detail: "After the tablet; stop if shivering" },
          { label: "Cannot swallow or keep tablets down", detail: "Assess today; rectal or IV paracetamol", tone: "decision" },
          { label: "Still very ill despite lower temperature", detail: "Look for sepsis, dengue leak, malaria", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Fever or heat stroke",
        columns: ["Feature", "Fever", "Heat stroke"],
        rows: [
          ["Set-point", "Raised", "Normal"],
          ["Setting", "Infection or inflammation", "Heat, exertion, closed room"],
          ["Mental state", "Usually clear", "Confused or unconscious"],
          ["Paracetamol", "Relieves discomfort", "Does not work"],
          ["Cooling", "Optional comfort", "Immediate and life-saving"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Fever** is a raised hypothalamic set-point; oral **38 C or more**.",
            "**Hyperthermia** has a normal set-point, so antipyretics fail.",
            "Treat **discomfort**, not the number.",
            "Treating fever in adults **does not change mortality**.",
            "Above **41 C**, or fever with confusion, is an emergency.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Cytokines induce COX-2, and **PGE2** raises the set-point.",
            "Paracetamol lowers **brain PGE2** with little effect on platelets.",
            "NSAIDs also weaken platelets, stomach lining and kidney blood flow.",
            "Sponging leaves the set-point high, so the patient **shivers**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask the day of illness and **every tablet and injection** taken.",
            "Record the **time of the last dose** beside the temperature.",
            "Check pulse, pulse pressure, breathing, hydration and urine.",
            "**Fever gone but patient worse** suggests dengue leak.",
            "Cold hands with a hot trunk mean **shock**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Paracetamol **500 mg-1 g every 6 hours**, maximum **4 g** in 24 hours.",
            "Use **2-3 g a day** if under 50 kg, frail, alcohol excess or liver disease.",
            "Child: **15 mg/kg per dose**, written in mL.",
            "It works in 30-60 minutes, lasts 4-6 hours and lowers fever by 1-1.5 C.",
            "Count paracetamol hidden in **cold remedies and painkiller combinations**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**No NSAID or aspirin** until dengue is excluded.",
            "If dengue is excluded and risk is low: ibuprofen 400 mg with food for 1-3 days.",
            "**IV paracetamol** only when the patient cannot swallow or absorb.",
            "**No IM injection** for fever: haematoma, abscess, sciatic injury, Nicolau syndrome.",
            "Never use **nimesulide or steroids** as antipyretics.",
            "Sponging is optional, lukewarm and after the tablet; **no ice or alcohol**.",
          ],
        },
        {
          title: "Home plan",
          points: [
            "Drink **2.5-3 litres a day**; limit it in heart failure or CKD.",
            "Pass urine at least every **6 hours**.",
            "Write the **dose, gap, maximum, danger signs and review date**.",
            "Allow normal light food and bathing; avoid alcohol.",
            "Use a mosquito net if dengue or malaria is possible.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **paracetamol**, lowest effective dose; no NSAID from 20 weeks.",
            "Elderly: confusion or a fall may be the only sign of infection.",
            "Diabetes: **never stop basal insulin**; pause metformin and SGLT2 inhibitor if vomiting.",
            "CKD or heart failure: **no NSAID**.",
            "Warfarin: check INR if paracetamol is regular for several days.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Return for abdominal pain, vomiting, bleeding, breathlessness, drowsiness or no urine.",
            "Fever after chemotherapy needs **hospital within the hour**.",
            "**150 mg/kg at once**, or over 4 g a day with symptoms, needs assessment.",
            "N-acetylcysteine works best within **8 hours**.",
            "The nomogram is **not valid for staggered overdose**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review in **24-48 hours** and on the day fever falls.",
            "Investigate fever lasting beyond **3 days**, earlier in dengue season.",
            "Use **teach-back**: dose, maximum and three danger signs.",
            "Refer unexplained fever beyond **2 weeks**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "December 2025: oral immediate-release **nimesulide above 100 mg banned**.",
            "June 2026: **16 more fixed-dose combinations** banned.",
            "July 2025: WHO supports **paracetamol, not NSAIDs**, in arboviral fever.",
            "WHO 2025: **no conclusive link** between paracetamol in pregnancy and autism.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antipyretic doses",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol, adult", "500 mg-1 g oral every 6 hours, maximum 4 g/day", "While uncomfortable", "Liver injury in excess; INR"],
            ["Paracetamol, high risk", "500 mg oral every 6 hours, maximum 2-3 g/day", "Shortest time", "Under 50 kg, frail, liver, alcohol"],
            ["Paracetamol, child", "15 mg/kg oral every 4-6 hours", "While uncomfortable", "Maximum 4-5 doses a day; check syrup strength"],
            ["Paracetamol IV", "1 g over 15 min; under 50 kg 15 mg/kg", "Until able to swallow", "Count oral doses in the maximum"],
            ["Ibuprofen", "400 mg oral up to three times daily", "1-3 days", "Only when dengue is excluded; ulcer, kidney, asthma"],
          ],
        },
        {
          heading: "Avoid for fever",
          columns: ["Drug", "Danger"],
          rows: [
            ["Aspirin", "Bleeding; Reye syndrome"],
            ["Diclofenac IM", "Haematoma, nerve injury, kidney injury"],
            ["Nimesulide", "Liver failure"],
            ["Metamizole", "Agranulocytosis"],
            ["Steroid", "Hides sepsis and typhoid perforation"],
          ],
        },
        {
          heading: "Triage of the febrile adult",
          columns: ["Group", "Who", "Plan"],
          rows: [
            ["Green", "Well, drinking, under 3 days", "Home plan"],
            ["Yellow", "Comorbidity, pregnant, over 65, over 3 days", "Tests; review in 24 hours"],
            ["Red", "Shock, bleeding, confused, breathless, neutropenic", "Stabilise and transfer"],
          ],
        },
      ],
      remember: [
        "**Treat the patient, not the thermometer.**",
        "**4-6-4**: at least 4 hours apart, better 6; never over 4 g.",
        "**In the monsoon, paracetamol only.**",
        "Set-point up, give a tablet; **set-point normal, cool the body**.",
        "**An injection is not a stronger tablet.**",
        "**Shivering means stop sponging.**",
        "Five parts: **dose, gap, maximum, danger signs, review date**.",
      ],
    },
  },
};

export default revision;
