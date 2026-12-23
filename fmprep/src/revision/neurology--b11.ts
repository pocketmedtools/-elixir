import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-lumbar-puncture-csf": {
    checked: "2026-10",
    updated: [
      "WHO 2025 meningitis guideline: early LP, CT first only for defined features.",
      "NICE NG240 2024: antibiotics within 1 hour; no routine CT before LP.",
      "ABN 2026: aspirin continues; LMWH held 12 or 24 hours; platelets 40,000/microL or more.",
      "Multisociety PDPH guideline 2023: early mobilisation; blood patch for disabling headache.",
    ],
    master: {
      heading: "Lumbar puncture and CSF - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Aseptic needle entry into the lumbar subarachnoid space at L3-L4 or L4-L5"],
        ["Indications", "Meningitis, encephalitis, SAH with normal late CT, GBS, MS, IIH pressure, drug delivery"],
        ["Contraindications", "Mass effect, shock, bleeding tendency, local sepsis, cord compression"],
        ["CT first if", "GCS below 10, focal or cranial nerve deficit, papilloedema, new seizure, severe immunocompromise"],
        ["Technique", "Left lateral, Tuffier line, asepsis, lidocaine, 22G atraumatic needle, pressure, 10-12 mL, stylet back"],
        ["Normal CSF", "10-20 cm, 0-5 lymphocytes, protein 15-45 mg/dL, glucose over 60% of blood"],
        ["Bacterial", "Neutrophils 1000-5000, high protein, glucose ratio under 0.4"],
        ["Tuberculous", "Lymphocytes 100-500, protein 100-500, ratio under 0.5, Xpert Ultra"],
        ["Viral", "Lymphocytes, normal glucose; PCR or JE IgM"],
        ["Cryptococcal", "Very high pressure, few cells, CrAg positive"],
        ["Bloody tap", "Clears and clots = traumatic; uniform and xanthochromic = SAH"],
        ["Complications", "Postural headache, herniation, epidural haematoma, infection, backache"],
        ["Key rule", "Antibiotic within 1 hour, before LP if LP is delayed"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected meningitis: LP or CT first?",
        steps: [
          { label: "Fever, headache, neck stiffness or confusion", detail: "ABC, glucose, blood cultures", tone: "neutral" },
          { label: "Any reason to scan first?", detail: "GCS below 10, focal or cranial nerve sign, papilloedema, seizure, immunocompromise", tone: "decision" },
          { label: "No: LP at once, then treat", detail: "Whole sequence within 1 hour", tone: "good" },
          { label: "Yes: treat, CT, then LP if safe", detail: "Dexamethasone 10 mg plus ceftriaxone 2 g IV first", tone: "warn" },
          { label: "Read CSF with paired blood glucose", detail: "Cells, protein, glucose, Gram stain, Xpert Ultra, CrAg, PCR", tone: "neutral" },
          { label: "Narrow, stop or switch treatment", detail: "TB pattern: ATT plus steroids", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Post-dural puncture headache",
        steps: [
          { label: "Confirm postural pattern and exclude mimics", detail: "Fever, focal signs, non-postural pain: scan", tone: "decision" },
          { label: "Paracetamol 1 g 6-hourly, NSAID, oral fluids", detail: "Mobilise as comfort allows", tone: "neutral" },
          { label: "Oral caffeine", detail: "First 24 hours; not in arrhythmia", tone: "neutral" },
          { label: "Epidural blood patch", detail: "Severe or persistent headache", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "CSF in four types of meningitis",
        columns: ["Feature", "Bacterial", "TB", "Viral", "Cryptococcal"],
        rows: [
          ["Main cell", "Neutrophil", "Lymphocyte", "Lymphocyte", "Few lymphocytes"],
          ["Count/microL", "1000-5000", "100-500", "10-500", "0-200"],
          ["Protein mg/dL", "100-500", "100-500", "Up to 100", "50-200"],
          ["Glucose ratio", "Under 0.4", "Under 0.5", "Normal", "Normal or low"],
          ["Test", "Gram, culture", "Xpert Ultra", "PCR, JE IgM", "CrAg"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**LP** puts a needle into the lumbar subarachnoid space **below the end of the cord**.",
            "Use **L3-L4 or L4-L5**; the line joining the iliac crests marks L4.",
            "The cord ends at **L1-L2 in adults** and about **L3 in newborns**.",
            "CSF volume is **150 mL**; about 500 mL is made each day.",
            "Uses: diagnosis, pressure, drainage and drug delivery.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Why do it**: meningitis, encephalitis, SAH with normal late CT, GBS, MS, raised pressure without a mass.",
            "**Do not do it**: mass effect, shock, bleeding tendency, skin infection at the site, cord compression.",
            "**Scan first**: GCS below 10, focal or cranial nerve sign, papilloedema, new seizure, severe immunocompromise.",
            "Aspirin is **not** a reason to delay LP.",
            "Hold LMWH **12 hours** (prophylactic) or **24 hours** (treatment dose).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Low glucose**: poor transport into CSF plus use by cells and organisms.",
            "**High protein**: leaky barrier, blocked flow or local antibody.",
            "**Xanthochromia** is bilirubin and needs about **12 hours** to form.",
            "**Coning** follows when lumbar drainage widens the pressure gradient across the foramen magnum.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check **GCS, pupils, fundi**, eye movements and limb power first.",
            "Kernig and Brudzinski signs are **specific but not sensitive**.",
            "Look for petechiae, skin sepsis and spinal deformity.",
            "Left lateral position, knees up; sitting falsely raises the pressure reading.",
            "**The give** is the ligamentum flavum; then dura and arachnoid.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Normal**: 10-20 cm, 0-5 lymphocytes, protein 15-45 mg/dL, glucose over 60% of blood.",
            "Take **blood glucose at the same time**.",
            "Collect **10-12 mL**; TB needs at least 5-10 mL.",
            "Count cells within **1-2 hours**; do not chill the culture tube.",
            "Lactate above **3.5 mmol/L** supports bacterial disease.",
            "**HSV PCR** can be negative in the first 72 hours.",
            "Multiplex panels **do not include TB**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Neutrophils, low glucose**: bacterial; also early TB.",
            "**Lymphocytes, low glucose**: TB, cryptococcus, partly treated bacterial, malignancy.",
            "**Lymphocytes, normal glucose**: viral, syphilis, leptospirosis.",
            "**High protein, few cells**: GBS or spinal block.",
            "**Uniform blood, yellow supernatant**: SAH; clearing blood is traumatic.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Antibiotic **within 1 hour**, before LP if LP is delayed.",
            "**Dexamethasone 10 mg IV** with or just before **ceftriaxone 2 g IV**.",
            "Add ampicillin for Listeria risk and aciclovir if encephalitis is possible.",
            "Subacute lymphocytic CSF with low glucose: start **ATT plus steroids**.",
            "Cryptococcus with high pressure: **drain CSF daily**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Postural headache** within 5 days; atraumatic needle lowers it from 11% to 4%.",
            "Bed rest does **not** prevent headache.",
            "Persistent headache: **epidural blood patch**.",
            "Leg weakness or retention after LP: **epidural haematoma**, emergency MRI.",
            "Falling GCS or unequal pupils: stop, mannitol, neurosurgery.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2025**: first global meningitis guideline; early LP, selective CT.",
            "**NICE NG240 2024**: no routine CT before LP.",
            "**ABN 2026**: platelet threshold stays at 40,000/microL.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around LP",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ceftriaxone", "2 g IV 12-hourly; child 100 mg/kg/day, max 4 g", "7-14 days by organism", "Allergy; no calcium in neonates"],
            ["Dexamethasone", "10 mg IV 6-hourly", "4 days", "High sugar, GI bleed"],
            ["Aciclovir", "10 mg/kg IV 8-hourly", "14-21 days if HSV", "Kidney injury; hydrate"],
            ["Mannitol 20%", "0.5-1 g/kg IV", "Repeat 6-hourly if needed", "Dehydration, renal failure"],
            ["Lidocaine", "Up to 3 mg/kg local", "Single", "Not into a vessel"],
          ],
        },
        {
          heading: "CSF patterns",
          columns: ["Type", "Cells", "Protein", "Glucose", "Test"],
          rows: [
            ["Bacterial", "1000-5000 neutrophils", "100-500", "Low", "Gram, culture"],
            ["TB", "100-500 lymphocytes", "100-500", "Low", "Xpert Ultra"],
            ["Viral", "10-500 lymphocytes", "Up to 100", "Normal", "PCR, JE IgM"],
            ["Cryptococcal", "0-200 lymphocytes", "50-200", "Normal or low", "CrAg"],
            ["GBS", "Under 10", "Raised", "Normal", "Nerve conduction"],
          ],
        },
        {
          heading: "Traumatic tap or SAH",
          columns: ["Feature", "Traumatic", "SAH"],
          rows: [
            ["Tubes", "Clears", "Uniform"],
            ["Clot", "May clot", "No clot"],
            ["Supernatant", "Clear", "Yellow"],
            ["Pressure", "Normal", "Raised"],
          ],
        },
      ],
      remember: [
        "**Antibiotics never wait for LP.**",
        "**Pair the sugars**: CSF with blood.",
        "Low-sugar lymphocytes in India: **think TB**.",
        "**6 and 12**: CT within 6 hours for SAH, LP after 12 hours.",
        "**Stylet in, stylet back in.**",
        "Few cells, high protein: **GBS or block**.",
        "Never put the culture tube in the fridge.",
      ],
    },
  },
  "neurology-tuberculous-meningitis": {
    checked: "2026-10",
    updated: [
      "HARVEST (NEJM 2025): high-dose rifampicin gave no survival benefit; keep 10 mg/kg.",
      "ACT HIV (NEJM 2023): no significant steroid benefit in HIV-positive TBM.",
      "LAST ACT: genotype-guided omission of dexamethasone is not supported.",
      "ICMR STW 2022: at least 12 months of ATT; dexamethasone 0.4 mg/kg/day, then taper.",
    ],
    master: {
      heading: "Tuberculous meningitis - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Subacute granulomatous meningitis from M. tuberculosis with basal exudate"],
        ["Who", "Children under 5, HIV, diabetes, malnutrition, TB contact, no BCG"],
        ["Pathogenesis", "Rich focus ruptures; basal exudate causes palsy, hydrocephalus and infarct"],
        ["Features", "1-3 weeks of fever, headache, vomiting, apathy; then sixth nerve palsy, coma"],
        ["MRC stage", "I GCS 15; II GCS 11-14 or deficit; III GCS 10 or less"],
        ["CSF", "100-500 lymphocytes, protein 100-500 mg/dL, glucose ratio under 0.5"],
        ["Tests", "Xpert Ultra first, MGIT culture, ADA over 10 U/L, CrAg, HIV"],
        ["Imaging", "Basal enhancement, hydrocephalus, infarcts, tuberculoma"],
        ["ATT", "2HRZE plus at least 10 months of three drugs; pyridoxine"],
        ["Steroid", "Dexamethasone 0.4 mg/kg/day, weekly taper, 8-12 weeks"],
        ["Hydrocephalus", "Acetazolamide with furosemide if communicating; shunt or ETV if obstructive or worse"],
        ["HIV", "ATT first; ART after 4-8 weeks"],
        ["Programme", "Ni-kshay notification, contact screening, preventive treatment, BCG"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected TBM: from OPD to treatment",
        steps: [
          { label: "Fever and headache for over 5 days", detail: "Ask contact, HIV, past TB; check GCS and sixth nerve", tone: "neutral" },
          { label: "Admit; imaging, then early LP", detail: "At least 5-10 mL CSF; paired blood glucose", tone: "neutral" },
          { label: "Lymphocytes, high protein, low glucose?", detail: "Send Xpert Ultra, MGIT, ADA, CrAg", tone: "decision" },
          { label: "Start 2HRZE and dexamethasone now", detail: "0.4 mg/kg/day IV; do not wait for culture", tone: "good" },
          { label: "Negative Xpert does not stop ATT", detail: "Review diagnosis if no response", tone: "warn" },
          { label: "Continue to 12 months or more", detail: "Monthly vision, LFT if symptoms, adherence", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Patient worse on ATT",
        root: "New drowsiness, deficit, fever or seizure",
        arms: [
          { label: "Hydrocephalus", tone: "warn", steps: ["Urgent CT", "Drain, VP shunt or third ventriculostomy"] },
          { label: "Infarct", tone: "warn", steps: ["MRI diffusion", "Keep volume normal, rehabilitation"] },
          { label: "Low sodium", tone: "decision", steps: ["Dry: saline (salt wasting)", "Normal volume: careful restriction (SIADH)"] },
          { label: "Paradoxical reaction", tone: "neutral", steps: ["Continue ATT", "Increase steroid and taper slowly"] },
          { label: "Resistance or hepatitis", tone: "neutral", steps: ["Repeat Ultra and culture", "ALT high: stop HRZ and bridge"] },
        ],
      },
      {
        kind: "compare",
        heading: "Modified MRC stage",
        columns: ["Stage", "GCS", "Deficit", "Outlook"],
        rows: [
          ["I", "15", "None", "Good"],
          ["II", "11-14, or 15 with deficit", "Often", "Guarded"],
          ["III", "10 or less", "With or without", "Over half die"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**TBM** is the most lethal form of tuberculosis.",
            "It is about **1% of all TB**; India has a quarter of the world's TB.",
            "Peaks: **children under 5** and young adults or people with HIV.",
            "**BCG** protects about 70-75% of children from TBM.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "A **Rich focus** under the pia ruptures into the CSF.",
            "Thick **exudate at the base** traps nerves, vessels and CSF pathways.",
            "Trapped nerves: **sixth nerve palsy** most often.",
            "Blocked CSF: **communicating hydrocephalus** is the usual type.",
            "Inflamed perforators: infarcts in the **basal ganglia and thalamus**.",
            "Much damage is **immune**, so steroids save lives.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Stage I**: GCS 15, no deficit.",
            "**Stage II**: GCS 11-14, or GCS 15 with a deficit.",
            "**Stage III**: GCS 10 or less.",
            "Stage at the start is the **best predictor** of outcome.",
            "**Thwaites index 4 or less** favours TB over bacterial meningitis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**1-3 weeks** of low fever, headache, vomiting and weight loss.",
            "Apathy or odd behaviour may be labelled psychiatric.",
            "Later: double vision, hemiparesis, seizures and coma.",
            "Look for **choroid tubercles**, papilloedema and TB elsewhere.",
            "Infants: **bulging fontanelle**, setting-sun eyes, poor weight gain.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "CSF: **100-500 lymphocytes**, protein 100-500 mg/dL, glucose ratio **under 0.5**.",
            "Neutrophils may lead in the first few days.",
            "**Xpert Ultra** finds about 89% of culture-positive cases.",
            "A **negative Xpert does not exclude TBM**.",
            "ADA above **10 U/L** supports TB but is not proof.",
            "MRI: **basal enhancement, hydrocephalus, infarct, tuberculoma**.",
            "Always test HIV, CrAg, sodium and LFT.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Start on suspicion**; do not wait for culture.",
            "**2HRZE, then at least 10 months** of three drugs; 12 months or more in total.",
            "NTEP continues **HRE**; the ICMR TBM workflow continues **HRZ**; WHO uses HR.",
            "**Dexamethasone 0.4 mg/kg/day IV**, reduce weekly, total 8-12 weeks.",
            "Add **pyridoxine 10 mg** daily.",
            "Isoniazid and pyrazinamide enter CSF **best**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Watch **GCS, pupils, sodium and vision**.",
            "Communicating hydrocephalus, alert: **acetazolamide with furosemide**.",
            "Obstructive or worsening: **shunt, drain or third ventriculostomy**.",
            "Low sodium: check volume first; **do not dehydrate**.",
            "Seizures: **levetiracetam** avoids rifampicin interaction.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**HIV**: ATT first, ART after **4-8 weeks**, dolutegravir twice daily with rifampicin.",
            "**Hepatitis**: stop HRZ, bridge with ethambutol, levofloxacin and a third drug.",
            "**Resistant TBM**: BPaLM is not used for CNS disease.",
            "**Pregnancy**: HRZE is safe; avoid streptomycin.",
            "**Children**: WHO allows a 6-month high-dose regimen with ethionamide.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "About **one in four** HIV-negative adults dies.",
            "Worse after starting ATT: **Hydrocephalus, Infarct, Paradoxical reaction, Sodium**.",
            "Falling vision: arachnoiditis, pressure or **ethambutol**.",
            "Paraparesis or retention: urgent **spine MRI**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**HARVEST 2025**: high-dose rifampicin did not reduce deaths.",
            "**ACT HIV 2023**: no clear steroid gain in HIV.",
            "**LAST ACT**: keep steroids for all HIV-negative adults.",
            "Notify on **Ni-kshay**; screen contacts for preventive treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in TBM",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Isoniazid", "5 mg/kg, max 300 mg oral", "12 months or more", "Hepatitis, neuropathy"],
            ["Rifampicin", "10 mg/kg, max 600 mg oral", "12 months or more", "Hepatitis, interactions"],
            ["Pyrazinamide", "25 mg/kg oral", "2 months, or throughout (ICMR)", "Hepatitis, gout"],
            ["Ethambutol", "15 mg/kg oral", "2 months, or throughout (NTEP)", "Optic neuritis"],
            ["Dexamethasone", "0.4 mg/kg/day IV, then oral", "8-12 weeks with taper", "High sugar, infection"],
            ["Prednisolone", "1-2 mg/kg/day oral, max 60 mg", "4 weeks, then 4-week taper", "As above"],
            ["Acetazolamide", "250 mg oral 2-4 times a day", "Until hydrocephalus settles", "Acidosis, low potassium"],
          ],
        },
        {
          heading: "TBM and its mimics",
          columns: ["Condition", "Tempo", "CSF", "Clue"],
          rows: [
            ["TBM", "1-3 weeks", "Lymphocytes, low glucose", "Sixth nerve, basal enhancement"],
            ["Cryptococcal", "Weeks", "High pressure, few cells", "HIV, CrAg"],
            ["Partly treated bacterial", "Days", "Neutrophils", "Prior antibiotics"],
            ["Viral", "Days", "Normal glucose", "PCR, JE IgM"],
            ["Malignant", "Weeks", "Very low glucose", "Cytology"],
          ],
        },
        {
          heading: "MRC stage",
          columns: ["Stage", "GCS", "Deficit"],
          rows: [
            ["I", "15", "None"],
            ["II", "11-14, or 15 with deficit", "May be present"],
            ["III", "10 or less", "With or without"],
          ],
        },
      ],
      remember: [
        "**HIPS** explains worsening: Hydrocephalus, Infarct, Paradoxical, Sodium.",
        "**Sixth nerve = TBM nerve.**",
        "**12 months ATT, about 2-3 months steroid.**",
        "Negative Xpert: **keep treating**.",
        "Base of brain: **nerves, vessels, CSF** all blocked by one exudate.",
        "HIV: **ATT first, ART 4-8 weeks later**.",
        "Dry patient with TBM = **more infarcts**.",
      ],
    },
  },
};

export default revision;
