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
            ["Prednisolone (GCA)", "40-60 mg oral daily", "Taper to 5 mg or less by 1 year", "Diabetes, osteoporosis"],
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
};

export default revision;
