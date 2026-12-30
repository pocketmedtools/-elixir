import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-sudden-vision-loss": {
    checked: "2026-10",
    updated: [
      "AHA Scientific Statement on CRAO 2021: ocular stroke, immediate stroke-centre transfer, thrombolysis within 4.5 h may be considered.",
      "AHA/ASA secondary stroke prevention 2021: retinal infarction managed as ischaemic stroke.",
      "ACR/EULAR 2022 GCA classification criteria: sudden visual loss 3 points, halo or biopsy 5 points, total 6 or more.",
      "EULAR 2023 large vessel vasculitis update: ultrasound first-line, prednisolone 40-60 mg, tocilizumab, no routine aspirin.",
      "Lancet Neurology 2022 optic neuritis criteria, MOGAD criteria 2023 and McDonald 2024 (optic nerve as fifth site).",
      "EMA PRAC 2025: NAION recognised as a very rare side effect of semaglutide.",
    ],
    master: {
      heading: "Master revision table - Sudden painless loss of vision",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Loss of vision over seconds to days without pain; transient or persistent; monocular (pre-chiasmal) or binocular"],
        ["Causes (VOID-AR)", "Vitreous haemorrhage, Occlusion (CRAO, CRVO), Ischaemic optic neuropathy, Detachment, Arteritis (GCA), Retrobulbar neuritis"],
        ["Burden", "RVO prevalence 0.5-0.8%; CRAO 1-2/100,000; India NBVIS 2015-19 blindness 1.99% at 50+; diabetes 11.4% (ICMR-INDIAB)"],
        ["Key pathophysiology", "CRA is an end artery; retina dies by about 240 min; cherry-red spot = fovea shows choroid; VEGF drives oedema and neovascularisation"],
        ["History", "Onset speed, one or both eyes, curtain/flashes/floaters, altitudinal defect, pain on eye movement, GCA symptoms"],
        ["Examination", "Acuity, RAPD, red reflex, dilated fundus, fields, BP, pulse (AF), temporal arteries"],
        ["Fundus signs", "CRAO white retina + cherry-red spot; CRVO blood and thunder; RD grey mobile retina + tobacco dust; AION swollen disc"],
        ["Investigations", "ESR/CRP if over 50; ECG, carotid Doppler, MRI DWI for CRAO; OCT/FFA for RVO; B-scan for VH; MRI orbits, AQP4/MOG for neuritis"],
        ["CRAO management", "Stroke centre now; alteplase 0.9 mg/kg within 4.5 h may be considered; no ocular massage; statin, antiplatelet, CEA 70-99%"],
        ["GCA management", "IV methylprednisolone 500-1000 mg x 3 days before biopsy; prednisolone 40-60 mg taper; tocilizumab 162 mg SC weekly"],
        ["RVO management", "Control BP, sugar, IOP; anti-VEGF monthly for macular oedema; PRP if neovascularisation; no anticoagulants"],
        ["RD / VH management", "Same-day retina referral; laser for tears; buckle or vitrectomy; macula-on within 24 h; head up for VH"],
        ["Optic neuritis", "IV methylprednisolone 1 g x 3 days then oral taper speeds recovery; oral prednisolone alone increases recurrence"],
        ["Prognosis", "CRAO 80% CF or worse; NVG at 3 months in ischaemic CRVO; RD 85-90% success; ON 95% recover to 6/12"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnostic flow: sudden painless loss of vision",
        steps: [
          { label: "Confirm sudden painless loss; one eye or both?", detail: "Binocular with normal fundus: think cortical, PRES, apoplexy", tone: "decision" },
          { label: "Check red reflex", detail: "Dull or absent: vitreous haemorrhage; B-scan to exclude RD", tone: "decision" },
          { label: "Swinging flashlight test for RAPD", detail: "RAPD: retina or optic nerve disease", tone: "neutral" },
          { label: "Dilated fundus", detail: "Cherry-red spot CRAO; blood and thunder CRVO; grey retina RD; swollen disc AION", tone: "neutral" },
          { label: "Age over 50 with AION or CRAO", detail: "ESR and CRP today; ESR 50+ or CRP 10+ suggests GCA", tone: "warn" },
          { label: "Normal fundus, pain on eye movement", detail: "Retrobulbar optic neuritis: MRI brain and orbits", tone: "neutral" },
        ],
      },
      {
        kind: "ladder",
        heading: "Referral speed ladder",
        steps: [
          { label: "Within the hour: CRAO", detail: "Stroke-ready centre; thrombolysis window 4.5 h", tone: "warn" },
          { label: "Within the hour: GCA with visual loss", detail: "IV methylprednisolone 500-1000 mg before transfer", tone: "warn" },
          { label: "Same day: RD, retinal tear, vitreous haemorrhage", detail: "Macula-on RD operated within about 24 h", tone: "decision" },
          { label: "1-2 days: optic neuritis, NAION", detail: "MRI, exclude GCA", tone: "neutral" },
          { label: "1-2 weeks: CRVO, BRVO", detail: "OCT, anti-VEGF for macular oedema; control BP and sugar", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "CRAO versus CRVO versus NAION",
        columns: ["Feature", "CRAO", "CRVO", "NAION"],
        rows: [
          ["Onset", "Seconds", "Hours, on waking", "On waking"],
          ["Vision", "CF to PL", "Variable", "Moderate, altitudinal"],
          ["Fundus", "White retina, cherry-red spot", "Haemorrhages all quadrants", "Sectoral disc swelling"],
          ["Main risk", "Carotid, AF", "Hypertension, glaucoma", "Small cupless disc, OSA"],
          ["Key action", "Stroke centre", "Anti-VEGF if oedema", "Risk-factor control, exclude GCA"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Sudden visual loss** develops over seconds to days; painless loss means retina, media or optic nerve.",
            "Monocular loss means a lesion **in front of the chiasm**; binocular loss suggests chiasm or cortex.",
            "**CRAO is an ocular stroke**: retina is irreversibly damaged by about 4 hours.",
            "RVO is the **second commonest retinal vascular disease** after diabetic retinopathy.",
            "India NBVIS 2015-19: blindness **1.99%** in people aged 50 and over.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**CRAO**: carotid or cardiac emboli, atrial fibrillation, and giant cell arteritis.",
            "**CRVO**: hypertension, diabetes, glaucoma, age; thrombophilia in the young.",
            "**Vitreous haemorrhage**: proliferative diabetic retinopathy, PVD with tear, trauma.",
            "**Retinal detachment**: high myopia, cataract surgery, trauma, lattice degeneration.",
            "**NAION**: small cupless disc, nocturnal hypotension, sleep apnoea, PDE5 inhibitors.",
            "**Optic neuritis**: MS, NMOSD, MOG antibody disease, infection.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The central retinal artery is an **end artery** supplying the inner retina.",
            "**Cherry-red spot**: white ischaemic retina everywhere except the thin fovea.",
            "A **cilioretinal artery** in 15-30% spares central vision.",
            "Ischaemic retina releases **VEGF**, causing macular oedema and iris new vessels.",
            "Vitreous pulls on retina causing **flashes**, then a tear and detachment.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**CRAO**: abrupt, profound loss, often after amaurosis fugax.",
            "**CRVO**: blur noticed on waking, variable severity.",
            "**RD**: flashes, shower of floaters, then a **curtain**.",
            "**NAION**: painless altitudinal loss on waking; **GCA** adds headache and jaw claudication.",
            "**Optic neuritis**: young woman, pain on eye movement, washed-out colours.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Record **acuity** in each eye; it predicts outcome.",
            "**RAPD** is present in CRAO, AION, optic neuritis and large RD.",
            "**No RAPD** in vitreous haemorrhage or cataract.",
            "Fundus: **blood and thunder** in CRVO; grey mobile retina in RD.",
            "**Shafer sign** (tobacco dust) means a retinal break.",
            "Check BP, pulse for AF, carotid bruit and temporal arteries.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ESR and CRP** the same day in anyone over 50 with CRAO or AION.",
            "CRAO: **MRI DWI, carotid Doppler, ECG and Holter**, echo.",
            "RVO: BP, HbA1c, lipids, IOP; **thrombophilia** screen if under 50.",
            "**B-scan** when the fundus is hidden by blood.",
            "Optic neuritis: **MRI with gadolinium**, AQP4 and MOG antibodies if atypical.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "CRAO within 4.5 h: **call ahead, transfer to a stroke-ready centre**.",
            "Ocular massage, paracentesis and acetazolamide have **no proven benefit**.",
            "GCA: **IV methylprednisolone** 500-1000 mg for 3 days before biopsy.",
            "RD or tear: **same-day referral**; laser for a tear.",
            "Vitreous haemorrhage: head up, rest, retina review within 24 hours.",
            "Optic neuritis: IV steroids speed recovery; **never oral prednisolone alone**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "CRAO: antiplatelet, **high-intensity statin**, anticoagulate AF, endarterectomy for 70-99% stenosis.",
            "RVO macular oedema: **monthly anti-VEGF** until stable.",
            "Ischaemic CRVO: **PRP** when new vessels appear.",
            "RD: buckle or **vitrectomy**; macula-on within about 24 hours.",
            "GCA: prednisolone taper; **tocilizumab** spares steroids.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "CRAO: **80%** end with counting fingers or worse; high early stroke risk.",
            "Ischaemic CRVO: **neovascular glaucoma** at about 3 months.",
            "Untreated GCA blinds the **second eye in up to 50%**.",
            "Red flag: bilateral loss with normal pupils means **cortical blindness** or PRES.",
            "Red flag: blurred vision after illicit liquor means **methanol** poisoning.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA 2021**: CRAO treated as stroke; thrombolysis may be considered.",
            "**ACR/EULAR 2022**: GCA criteria give sudden visual loss 3 points.",
            "**EULAR 2023**: ultrasound first-line for GCA; aspirin not routine.",
            "**McDonald 2024** adds the optic nerve as a fifth MS site.",
            "**EMA 2025**: semaglutide linked to very rare NAION.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in sudden visual loss",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Alteplase (CRAO)", "0.9 mg/kg IV, max 90 mg", "Once, within 4.5 h, stroke centre", "Intracranial bleeding"],
            ["Aspirin", "75-150 mg oral daily", "Long term after CRAO", "GI bleeding"],
            ["Atorvastatin", "40-80 mg oral at night", "Long term", "Myalgia, raised enzymes"],
            ["Methylprednisolone", "500-1000 mg IV daily", "3 days (GCA, optic neuritis)", "High sugar, BP, psychosis"],
            ["Prednisolone (GCA)", "40-60 mg oral daily", "15-20 mg by 2-3 months; stop in 12-18 months", "Diabetes, osteoporosis"],
            ["Tocilizumab", "162 mg SC weekly", "52 weeks", "Infection; CRP falsely normal"],
            ["Anti-VEGF (ranibizumab, aflibercept, bevacizumab)", "0.5 / 2 / 1.25 mg intravitreal", "Monthly until stable", "Endophthalmitis, IOP rise"],
          ],
        },
        {
          heading: "Differential diagnosis at the bedside",
          columns: ["Cause", "RAPD", "Red reflex", "Fundus"],
          rows: [
            ["CRAO", "Marked", "Normal", "White retina, cherry-red spot"],
            ["CRVO", "If ischaemic", "Normal", "Haemorrhages all quadrants"],
            ["Vitreous haemorrhage", "Absent", "Dull or absent", "Not seen"],
            ["Retinal detachment", "If large", "Grey", "Elevated mobile retina"],
            ["AION", "Present", "Normal", "Swollen disc"],
            ["Optic neuritis", "Present", "Normal", "Normal or swollen disc"],
          ],
        },
        {
          heading: "Field defect and site",
          columns: ["Defect", "Site", "Cause"],
          rows: [
            ["Altitudinal", "Optic disc or branch artery", "NAION, BRAO"],
            ["Central scotoma", "Macula or optic nerve", "Optic neuritis, wet AMD"],
            ["Curtain from periphery", "Retina", "Retinal detachment"],
            ["Bitemporal", "Chiasm", "Pituitary apoplexy"],
            ["Homonymous hemianopia", "Occipital cortex", "Posterior cerebral artery stroke"],
          ],
        },
      ],
      remember: [
        "**VOID-AR**: Vitreous haemorrhage, Occlusion, Ischaemic optic neuropathy, Detachment, Arteritis, Retrobulbar neuritis.",
        "**Time is retina**: CRAO goes to a stroke centre, not tomorrow's eye OPD.",
        "Over 50 with AION: **ESR and CRP today**, steroids before biopsy.",
        "Patient sees nothing, doctor sees nothing: **retrobulbar neuritis**.",
        "**No RAPD** behind a dense vitreous haemorrhage is reassuring.",
        "Ischaemic CRVO: beware **100-day glaucoma**.",
        "ONTT: **oral prednisolone alone** increases recurrence.",
      ],
    },
  },
  "eye-ent-impacted-ear-wax": {
    checked: "2026-10",
    updated: [
      "AAO-HNSF Earwax guideline update 2017: treat only impacted wax; no ear candling or cotton buds; examine hearing aid users regularly.",
      "NICE NG98 2018: wax removal in primary or community care by electronic irrigation, microsuction or manual removal; no manual syringing.",
      "Cochrane 2018: softening drops beat no treatment, but no drop beats water or saline.",
      "WHO World Report on Hearing 2021 and Primary ear and hearing care manual 2023: wax removal is core primary ear care.",
    ],
    master: {
      heading: "Master revision table - Impacted ear wax and ear syringing",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Wax causing symptoms or preventing ear examination, or both (AAO-HNSF 2017)"],
        ["Burden", "10% of children, 5% of adults, up to 57% of nursing home residents, 36% with intellectual disability"],
        ["Physiology", "Made in outer cartilaginous third; epithelial migration 0.05 mm/day; protective, antibacterial"],
        ["Causes", "Cotton buds, hearing aids, ear plugs, narrow canals, exostoses, old age, dementia"],
        ["Symptoms", "Hearing loss (sudden after bath), fullness, tinnitus, itch, otalgia, reflex cough, vertigo"],
        ["Signs", "Plug on otoscopy; Rinne negative, Weber to the blocked ear; up to 40 dB conductive loss"],
        ["Children", "Inattention, poor marks, speech delay; RBSK and school screening"],
        ["Softening", "Sodium bicarbonate, olive oil, water or saline 3-4 times daily for 3-5 days"],
        ["Removal", "Electronic irrigation, microsuction or manual (Jobson Horne probe, wax hook)"],
        ["Syringing technique", "Water at 37 C, pinna up and back, jet on posterosuperior wall, stop if pain or vertigo, dry-mop"],
        ["Contraindications", "POSED-C: Perforation, Operated ear, Single hearing ear, External/middle ear infection, Diabetes, Cleft palate"],
        ["Complications", "Otitis externa, perforation 1 in 1000, vertigo, trauma, syncope, failure"],
        ["Referral", "Two failed attempts, contraindication, discharge, mass, persistent hearing loss"],
        ["Prevention", "No cotton buds or oils; regular drops for recurrent impaction; check hearing aid users"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnostic and treatment flow: wax in the ear canal",
        steps: [
          { label: "Otoscopy shows wax", detail: "Is it causing symptoms or blocking the view?", tone: "decision" },
          { label: "Asymptomatic, drum visible", detail: "Leave alone; counsel no cotton buds", tone: "good" },
          { label: "Impacted: check contraindications", detail: "Perforation, surgery, infection, only ear, diabetes, cleft palate", tone: "warn" },
          { label: "Soften for 3-5 days", detail: "Sodium bicarbonate, olive oil, water or saline 3-4 times daily", tone: "neutral" },
          { label: "Remove", detail: "Electronic irrigation at 37 C, microsuction or manual removal", tone: "neutral" },
          { label: "Inspect drum and recheck hearing", detail: "Persistent loss: audiometry; failure after two attempts: ENT", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Removal ladder",
        steps: [
          { label: "Reassure and leave asymptomatic wax", detail: "Wax is protective", tone: "good" },
          { label: "Cerumenolytic drops alone", detail: "3-5 days; may clear wax without removal", tone: "neutral" },
          { label: "Irrigation after softening", detail: "Electronic irrigator preferred over metal syringe", tone: "neutral" },
          { label: "Repeat softening then re-irrigate", detail: "If first attempt fails", tone: "decision" },
          { label: "Microsuction or manual removal by ENT", detail: "Failed removal or any contraindication", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing the method",
        root: "Impacted wax after softening",
        arms: [
          { label: "No contraindication", tone: "good", steps: ["Irrigation at 37 C", "Bulb self-irrigation acceptable", "Dry-mop afterwards"] },
          { label: "Perforation, operated ear, only ear", tone: "warn", steps: ["No water", "Microsuction by ENT"] },
          { label: "Diabetes or immunosuppression", tone: "warn", steps: ["Avoid irrigation", "Microsuction or manual removal", "Watch for malignant otitis externa"] },
          { label: "Infection present", tone: "decision", steps: ["Treat otitis externa first", "Remove wax once canal settles"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Impacted wax** causes symptoms or blocks examination of the ear.",
            "Asymptomatic wax is **protective** and needs no treatment.",
            "Affects **10% of children** and up to 57% of nursing home residents.",
            "Commonest ear finding in **Indian school screening**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Wax is made only in the **outer cartilaginous third** of the canal.",
            "**Cotton buds** push wax deep and break epithelial migration.",
            "**Hearing aids** and ear plugs block natural clearance.",
            "Old age, narrow canals, exostoses and dementia predispose.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Hearing loss, often **sudden after bathing** as wax swells.",
            "Fullness, tinnitus, itch, earache and **reflex cough** (Arnold nerve).",
            "Children seem **inattentive** and fall behind at school.",
            "Elderly may seem confused; hearing aids whistle.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Pull pinna **up and back** in adults, down and back in infants.",
            "Tuning forks: **Rinne negative, Weber to the blocked ear**.",
            "Weber to the other ear suggests **hidden sensorineural loss**.",
            "Always inspect the **drum after removal**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Otomycosis**: wet newspaper debris with black or white spores.",
            "**Keratosis obturans**: young, painful, dense keratin, widened canal.",
            "**Canal cholesteatoma**: elderly, discharge, bony erosion.",
            "Foreign body, otitis externa and CSOM must not be syringed blindly.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Soften for 3-5 days** with sodium bicarbonate, olive oil, water or saline.",
            "No drop is better than **water or saline** (Cochrane 2018).",
            "Then **electronic irrigation**, microsuction or manual removal.",
            "Water at **37 C**; jet along the **posterosuperior wall**.",
            "Stop if **pain, vertigo or bleeding**; dry-mop afterwards.",
            "**No ear candling** and no cotton buds.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Contraindications **POSED-C**: perforation, operated ear, single ear, infection, diabetes, cleft palate.",
            "**Otitis externa** is the commonest complication of irrigation.",
            "Perforation occurs in about **1 in 1000** irrigations.",
            "Cold water causes **caloric vertigo** and vomiting.",
            "Diabetic with canal granulations: suspect **malignant otitis externa**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer to **ENT** after two failed attempts or any contraindication.",
            "**Audiometry** if hearing loss persists with a clear canal.",
            "Recurrent impaction: **drops once or twice weekly** or removal every 6-12 months.",
            "Check hearing aid users' canals **at every visit**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AAO-HNSF 2017**: treat only impacted wax; no candling or swabs.",
            "**NICE NG98 2018**: no manual metal syringing; use electronic irrigation or microsuction.",
            "**WHO 2021 and 2023**: wax removal is core primary ear care.",
            "**NPPCD, RBSK and Ayushman Arogya Mandirs** deliver screening and removal in India.",
          ],
        },
      ],
      tables: [
        {
          heading: "Cerumenolytic drops",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sodium bicarbonate 5-10% drops", "2-4 drops 3-4 times daily", "3-5 days", "Dryness; avoid in perforation"],
            ["Olive or almond oil", "2-3 drops 2-3 times daily", "3-5 days; weekly for prevention", "Irritation; almond in nut allergy"],
            ["Water or saline", "Instil 15 min before irrigation", "Single session", "Safe, as effective as others"],
            ["Hydrogen peroxide 3% / carbamide peroxide 6.5%", "5-10 drops twice daily", "Up to 4 days", "Fizzing, irritation"],
            ["Paradichlorobenzene combination (Waxolve)", "4-5 drops twice daily", "1-3 days", "Contact dermatitis; not with perforation"],
          ],
        },
        {
          heading: "Contraindications to irrigation",
          columns: ["Contraindication", "Risk", "Use instead"],
          rows: [
            ["Perforation or grommets", "Middle ear infection, vertigo", "Microsuction"],
            ["Previous ear surgery", "Infection, vertigo", "Microsuction"],
            ["Only-hearing ear", "Total deafness if injured", "ENT removal"],
            ["Otitis externa or media", "Pain, spread of infection", "Treat infection first"],
            ["Diabetes, immunosuppression", "Malignant otitis externa", "Microsuction or manual"],
            ["Cleft palate", "Middle ear complications", "Manual or microsuction"],
          ],
        },
        {
          heading: "Removal methods",
          columns: ["Method", "Best for", "Limitation"],
          rows: [
            ["Electronic irrigation", "Softened wax, intact drum", "Not with contraindications"],
            ["Manual metal syringe", "Where nothing else exists", "Uncontrolled pressure; NICE advises against"],
            ["Microsuction", "Perforation, mastoid cavity, diabetes", "Needs microscope and training"],
            ["Manual instruments", "Hard flakes, foreign bodies", "Needs still patient; canal trauma"],
          ],
        },
      ],
      remember: [
        "**POSED-C**: Perforation, Operated ear, Single hearing ear, External/middle ear infection, Diabetes, Cleft palate.",
        "Water at **37 C** prevents caloric vertigo.",
        "Aim at the **posterosuperior wall**, not the plug.",
        "**Rinne negative, Weber to the blocked side** in wax.",
        "Nothing smaller than your **elbow** in your ear.",
        "Cough during syringing: **Arnold nerve**.",
        "Wax deep in the bony canal means **cotton buds**.",
      ],
    },
  },
};

export default revision;
