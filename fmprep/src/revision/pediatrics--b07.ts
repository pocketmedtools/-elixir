import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-common-infections-under-five": {
    checked: "2026-10",
    updated: [
      "WHO AWaRe Antibiotic Book 2022: amoxicillin 5 days for AOM and sinusitis, 10 days for strep pharyngitis.",
      "WHO AWaRe classification 2023 and UNGA AMR declaration 2024: 70% of antibiotic use to be Access drugs by 2030.",
      "SCOUT trial 2023: 5 days non-inferior to 10 days for febrile UTI that improves by day 5.",
      "NICE NG224 2022 (UTI in under-16s) replaced CG54: oral first line over 3 months, less routine imaging.",
      "WHO pneumonia and diarrhoea guideline 2024: amoxicillin 3 days fast-breathing, 5 days chest-indrawing pneumonia.",
      "CDSCO December 2023: chlorpheniramine-phenylephrine cold FDC labelled not for children under 4 years.",
      "ICMR AMRSN 2023: rising carbapenem and cephalosporin resistance in E. coli and Klebsiella.",
    ],
    master: {
      heading: "Fever and common infections in under-fives - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Most fever in under-fives is viral URTI; pick out AOM, strep throat, sinusitis and UTI that need antibiotics"],
        ["Burden", "6-8 colds a year; 80% have AOM by 3 years; UTI in 5-7% of febrile infants; about 25 antibiotic courses by age 5 in LMICs"],
        ["Organisms", "Cold: rhinovirus; AOM/sinusitis: pneumococcus, NTHi, Moraxella; throat: GAS (5-15 y); UTI: E. coli 80-90%"],
        ["AOM diagnosis", "Moderate-severe bulging, new otorrhoea, or mild bulging + pain under 48 h; severe = pain 48 h+ or 39 C+"],
        ["AOM treatment", "Under 6 mo all; 6-23 mo bilateral/severe; else watchful waiting 48-72 h; amoxicillin 80-90 mg/kg/day"],
        ["Strep pharyngitis", "Test with RADT/culture only if 3 years or more; amoxicillin 50 mg/kg OD 10 d or benzathine penicillin"],
        ["Sinusitis", "Persistent over 10 days, severe, or double sickening; amoxicillin 45 or 90 mg/kg/day"],
        ["UTI diagnosis", "Catheter/SPA in infants; LE + microscopy; culture 50,000 (catheter) or 100,000 (clean catch) CFU/mL"],
        ["UTI treatment", "Oral cefixime or co-amoxiclav if over 3 mo and well; IV ceftriaxone or amikacin if toxic; 7-10 d (5 if improving)"],
        ["UTI imaging", "Ultrasound after first febrile UTI 2-24 mo; VCUG if abnormal or recurrent; DMSA at 4-6 months for scars"],
        ["Admit/refer", "Danger signs, infant under 3 months febrile, mastoiditis, neck abscess, orbital signs, toxic UTI"],
        ["Stewardship", "No antibiotics for colds, viral throat, OME; Access before Watch; shortest effective course; delayed prescribing"],
        ["Prevention", "PCV 6 wk, 14 wk, 9 mo; Hib; influenza vaccine; breastfeeding; smoke-free home; treat constipation"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Febrile under-five: finding the focus",
        steps: [
          { label: "Check IMNCI general danger signs", detail: "Unable to drink, vomits everything, convulsions, lethargy", tone: "warn" },
          { label: "Count respiratory rate for 60 seconds", detail: "Fast breathing or chest indrawing means LRTI - IMNCI pneumonia path", tone: "decision" },
          { label: "Look in ears and throat", detail: "Bulging drum = AOM; exudate + nodes, age 3+ = test for GAS", tone: "neutral" },
          { label: "No focus? Send urine", detail: "Catheter/SPA in infants; dipstick, microscopy and culture", tone: "decision" },
          { label: "Infant under 3 months or toxic", detail: "CBC, blood culture, CRP/PCT, urine, LP by risk; admit", tone: "warn" },
          { label: "Viral URTI with no focus", detail: "Paracetamol 15 mg/kg, fluids, safety-net, review if fever beyond 3 days", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acute otitis media - treatment ladder",
        steps: [
          { label: "Analgesia for every child", detail: "Paracetamol 15 mg/kg or ibuprofen 10 mg/kg", tone: "good" },
          { label: "Watchful waiting 48-72 hours", detail: "Unilateral non-severe 6-23 mo; non-severe 2 years or more", tone: "decision" },
          { label: "High-dose amoxicillin", detail: "80-90 mg/kg/day in 2 doses; 10 d under 2 y, 7 d at 2-5 y", tone: "neutral" },
          { label: "Amoxicillin-clavulanate", detail: "90/6.4 mg/kg/day if failure, recent amoxicillin or conjunctivitis", tone: "neutral" },
          { label: "Ceftriaxone IM or IV", detail: "50 mg/kg daily for 3 days if oral fails", tone: "warn" },
          { label: "ENT referral", detail: "Mastoiditis, recurrent AOM, OME over 3 months with hearing loss", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Suspected UTI: which route of treatment",
        root: "Febrile child with pyuria and positive dipstick, culture sent",
        arms: [
          {
            label: "Over 3 months, well, taking orally",
            tone: "good",
            steps: [
              "Oral cefixime 8 mg/kg/day or co-amoxiclav or cephalexin",
              "Adjust to culture at 48 hours",
              "7-10 days; 5 days if afebrile and improving",
              "Ultrasound if 2-24 months, first febrile UTI",
            ],
          },
          {
            label: "Under 3 months, toxic or vomiting",
            tone: "warn",
            steps: [
              "Admit; blood culture, creatinine",
              "IV ceftriaxone 50-75 mg/kg/day or amikacin 15 mg/kg/day",
              "Neonate: ampicillin plus gentamicin",
              "Oral switch after 24-48 h afebrile; urgent ultrasound if no response",
            ],
          },
          {
            label: "Afebrile cystitis, older child",
            tone: "neutral",
            steps: [
              "Nitrofurantoin or cephalexin 3-5 days",
              "Treat constipation and voiding dysfunction",
              "No imaging after one simple cystitis",
            ],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Most fever in under-fives is a **viral URTI** that needs no antibiotic.",
            "A child has **6-8 colds a year**; cough can last 3 weeks.",
            "**AOM** peaks at 6-24 months; 80% have had one by 3 years.",
            "**UTI** is found in 5-7% of febrile infants without a focus.",
            "LMIC children get about **25 antibiotic courses** by age 5, mostly unnecessary.",
            "India's under-five mortality is about 31 per 1000 (SRS 2021).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Colds: **rhinovirus** in 30-50%, plus RSV, influenza, adenovirus.",
            "AOM and sinusitis: **pneumococcus, NTHi and Moraxella**.",
            "Strep throat: **group A streptococcus**, mostly 5-15 years, rare under 3.",
            "UTI: **E. coli 80-90%**; Proteus and Enterococcus in complicated cases.",
            "AOM risks: day care, **passive smoke**, supine bottle feeding, no breastfeeding.",
            "UTI risks: VUR, posterior urethral valves, **constipation**, uncircumcised infant boys.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "A cold blocks the short, horizontal infant **Eustachian tube**.",
            "Pus under pressure makes the drum **bulge** - the true sign of AOM.",
            "High-dose amoxicillin overcomes **altered penicillin-binding proteins** in pneumococcus.",
            "Clavulanate is added for **beta-lactamase** from NTHi and Moraxella.",
            "UTI ascends; **P-fimbriated E. coli** and VUR carry infection to the kidney, causing scars.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**AOM**: moderate-severe bulging, new otorrhoea, or mild bulging with pain under 48 hours.",
            "**Severe AOM**: moderate-severe pain, pain 48 hours or more, or fever 39 C or more.",
            "**OME**: fluid without inflammation; clears in 3 months; no antibiotic.",
            "**Sinusitis**: persistent over 10 days, severe, or **double sickening**.",
            "**UTI**: febrile UTI (pyelonephritis) versus afebrile cystitis; atypical if non-E. coli or no response.",
            "IMNCI ear: mastoiditis refer, acute ear infection amoxicillin, chronic ear discharge wick dry.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Infant AOM: fever, irritability, **ear rubbing**, night waking after a cold.",
            "Strep throat: sudden sore throat, fever, abdominal pain, **no cough or coryza**.",
            "Viral throat: cough, runny nose, hoarseness, conjunctivitis, oral ulcers.",
            "Infant UTI: **fever without focus**, vomiting, poor feeding, foul urine.",
            "Older child UTI: dysuria, frequency, **new daytime wetting**.",
            "Examine: drum, throat, nodes, loin, bladder, genitalia, spine and **blood pressure**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Cold or simple AOM needs **no tests**.",
            "Throat **RADT** only at 3 years or more; back a negative with culture.",
            "Infant urine by **catheter or SPA**; a bag sample only rules out.",
            "**Nitrite** is specific but misses half of infant UTIs.",
            "Culture: SPA any growth, catheter **50,000**, clean catch **100,000** CFU/mL.",
            "First febrile UTI 2-24 months: **ultrasound**; VCUG only if abnormal or recurrent.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Cold: saline drops, fluids, **honey over 1 year**, no cough syrups under 2.",
            "Fever: **paracetamol 15 mg/kg** 4-6 hourly; treat distress, not the number.",
            "AOM: antibiotics for under 6 months, or bilateral/severe at 6-23 months.",
            "Others with AOM: **watchful waiting 48-72 hours** with analgesia.",
            "AOM drug: **amoxicillin 80-90 mg/kg/day** in 2 doses.",
            "Strep throat: amoxicillin **50 mg/kg once daily for 10 days**, or benzathine penicillin.",
            "Febrile UTI over 3 months: oral **cefixime 8 mg/kg/day** or co-amoxiclav, 7-10 days.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit with **danger signs**, SpO2 under 90%, or febrile infant under 3 months.",
            "Toxic UTI: IV **ceftriaxone** or **amikacin**; switch to oral after 24-48 hours afebrile.",
            "Neonatal UTI: **ampicillin plus gentamicin** for 10-14 days.",
            "**Mastoiditis**, neck abscess or orbital cellulitis: IV antibiotics and surgical opinion.",
            "No response in 48 hours: repeat culture and **urgent ultrasound**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review AOM on watchful waiting at **48-72 hours**.",
            "AOM failure: **co-amoxiclav**, then ceftriaxone 3 days.",
            "Recurrent AOM (3 in 6 months) or OME with hearing loss: **ENT for grommets**.",
            "UTI prophylaxis only for **high-grade VUR** or frequent recurrence; it does not prevent scars.",
            "Scarred kidneys need **yearly BP and urine protein**.",
            "Prevent with **PCV**, Hib, influenza vaccine, breastfeeding and smoke-free homes.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO AWaRe 2022**: 5 days for AOM and sinusitis; 10 days for strep throat.",
            "**UNGA 2024**: 70% of antibiotic use should be Access drugs by 2030.",
            "**SCOUT 2023**: 5 days is enough for febrile UTI improving by day 5.",
            "**NICE NG224 2022**: oral first line for UTI over 3 months; less imaging.",
            "**CDSCO 2023**: cold FDC with chlorpheniramine-phenylephrine not for under 4 years.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for common under-five infections",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "15 mg/kg oral 4-6 hourly; max 60 mg/kg/day", "While distressed", "Liver injury in overdose; dose by weight"],
            ["Ibuprofen", "5-10 mg/kg oral 6-8 hourly", "Short course", "Avoid under 3 months, dehydration, varicella"],
            ["Amoxicillin (AOM)", "80-90 mg/kg/day oral in 2 doses", "10 d under 2 y; 7 d at 2-5 y; 5 d WHO/IMNCI", "Diarrhoea, rash"],
            ["Amoxicillin (strep throat)", "50 mg/kg oral once daily, max 1 g", "10 days", "Rash with EBV"],
            ["Co-amoxiclav", "90 mg/kg/day amoxicillin + 6.4 mg/kg/day clavulanate", "AOM failure 10 d; UTI 7-10 d", "More diarrhoea"],
            ["Benzathine penicillin", "600,000 U IM under 27 kg; 1.2 MU 27 kg+", "Single dose", "Anaphylaxis; keep adrenaline ready"],
            ["Cefixime", "8 mg/kg/day oral", "Febrile UTI 7-10 d (5 if improving)", "Watch drug; not for URTI"],
            ["Ceftriaxone", "50-75 mg/kg IV/IM once daily", "Until afebrile 24-48 h", "Watch drug; avoid with IV calcium in neonates"],
            ["Amikacin", "15 mg/kg IV/IM once daily", "Until oral switch", "Kidney and ear toxicity"],
            ["Nitrofurantoin", "5-7 mg/kg/day oral in 4 doses", "Cystitis 3-5 d", "Never for febrile UTI"],
          ],
        },
        {
          heading: "Antibiotic or watchful waiting",
          columns: ["Condition", "Antibiotic needed when", "Wait or no antibiotic when"],
          rows: [
            ["Common cold", "Never", "Always"],
            ["AOM", "Under 6 months; 6-23 months bilateral or severe; otorrhoea", "Unilateral non-severe 6-23 months; non-severe 2 years+"],
            ["OME", "Never", "Observe 3 months"],
            ["Pharyngitis", "Positive RADT or culture for GAS", "Viral features or age under 3 years"],
            ["Sinusitis", "Severe or double sickening", "Persistent pattern - wait 3 days"],
            ["Asymptomatic bacteriuria", "Never", "Always"],
          ],
        },
        {
          heading: "Urine sample and culture cut-offs",
          columns: ["Sample", "Positive culture", "Use"],
          rows: [
            ["Suprapubic aspirate", "Any growth", "Gold standard in infants"],
            ["Catheter", "50,000 CFU/mL or more", "Ill or untrained infants"],
            ["Clean-catch midstream", "100,000 CFU/mL or more", "Toilet-trained children"],
            ["Bag", "Never confirms UTI", "Only to rule out"],
          ],
        },
      ],
      remember: [
        "**Bulge, not red** - the sign of AOM.",
        "Amoxicillin **80-90 ear, 45 sinus, 50 once daily throat** (mg/kg/day).",
        "No strep test **under 3 years**; green snot is not bacterial.",
        "**Nitrite negative** does not rule out infant UTI.",
        "UTI imaging: **ultrasound for all, VCUG if abnormal or again, DMSA for scars**.",
        "**Nitrofurantoin never for pyelonephritis**.",
        "**Access before Watch**: amoxicillin first, cefixime and azithromycin with a reason.",
      ],
    },
  },
};

export default revision;
