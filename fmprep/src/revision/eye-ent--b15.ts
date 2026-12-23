import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"eye-ent-retinal-detachment": {
    checked: "2026-10",
    updated: [
      "AAO PPP 2019 (latest edition we could confirm): dilate every acute PVD, laser acute horseshoe tears, leave most asymptomatic round holes",
      "PIVOT 2019: pneumatic retinopexy gives better 1-year vision but lower single-procedure success than vitrectomy",
    ],
    master: {
      heading: "Retinal detachment and floaters on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Neurosensory retina separates from the RPE; lifetime risk about 1 in 300"],
        ["Types", "Rhegmatogenous (torn), tractional (pulled), exudative (pushed)"],
        ["Risk factors", "Age, myopia, lattice, cataract surgery, trauma, other eye, family history"],
        ["Mechanism", "Vitreous liquefies, PVD, traction, horseshoe tear, fluid lifts the retina"],
        ["Symptoms", "Four Fs: flashes, floaters, field loss, falling acuity; painless"],
        ["Signs", "Field defect opposite the lesion, RAPD, grey corrugated retina, tobacco dust"],
        ["Tests", "Dilated indirect ophthalmoscopy with indentation; B-scan if no view; OCT for macula"],
        ["Refer", "Curtain or acuity loss: same day. New flashes or floaters: within 24 hours"],
        ["Tear", "Laser or cryo: detachment risk falls from about 50% to under 5%"],
        ["Detachment", "Macula-on within 24 hours; macula-off ideally within 3 days; PR, buckle or vitrectomy"],
        ["After-care", "Posture, drops; with gas no flying, altitude or nitrous oxide"],
        ["Prognosis", "85-90% reattach with one operation; vision depends on the macula"],
      ],
    },
    flows: [
      { kind: "flow", heading: "New flashes or floaters in the OPD", steps: [
        { label: "Ask the four Fs", detail: "Flashes, floaters, field loss, falling acuity; one eye or both?" },
        { label: "Test each eye alone", detail: "Acuity, confrontation field, pupils, red reflex" },
        { label: "Curtain, low acuity, RAPD or no red reflex?", detail: "Vitreoretinal centre today", tone: "warn" },
        { label: "New symptoms, normal findings?", detail: "Dilated examination within 24 hours", tone: "decision" },
        { label: "Old, unchanged floater?", detail: "Routine check and written safety net" },
        { label: "After a clear dilated examination", detail: "Return at once if worse; repeat at 4-6 weeks if high risk", tone: "good" },
      ] },
      { kind: "ladder", heading: "Treatment by stage", steps: [
        { label: "PVD without a break", detail: "Reassure; flashes fade in weeks, floaters in 3-6 months", tone: "good" },
        { label: "Fresh horseshoe tear", detail: "Laser or cryo within 24 hours; firm bond in about 10-14 days" },
        { label: "Macula-on detachment", detail: "Emergency repair, usually within 24 hours", tone: "warn" },
        { label: "Macula-off detachment", detail: "Repair ideally within about 3 days", tone: "decision" },
        { label: "PVR or recurrent detachment", detail: "Repeat vitrectomy, often silicone oil", tone: "warn" },
      ] },
      { kind: "branch", heading: "Types of retinal detachment", root: "Retina is off: why?", arms: [
        { label: "Torn - rhegmatogenous", tone: "warn", steps: ["Myopia, PVD, trauma, cataract surgery", "Corrugated, mobile, tobacco dust", "Surgery"] },
        { label: "Pulled - tractional", tone: "decision", steps: ["Diabetes, ROP, Eales disease", "Concave, fixed, no break", "Vitrectomy if macula involved"] },
        { label: "Pushed - exudative", steps: ["VKH, pre-eclampsia, tumour", "Smooth, shifting fluid", "Treat the cause"] },
      ] },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "The **neurosensory retina separates from the RPE** and loses its blood supply from the choroid.",
          "Incidence is about **10-18 per 100,000 a year**.",
          "In India most patients come late, with the **macula already off**.",
          "**PVD** is normal ageing, but it can tear the retina.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Myopia above 3 dioptres** raises the risk about 10 times.",
          "**Cataract surgery, trauma, lattice degeneration** and family history.",
          "**Other eye**: about 10% risk.",
          "**Diabetes and ROP** cause tractional detachment.",
          "**VKH, pre-eclampsia and tumours** cause exudative detachment.",
        ] },
        { title: "Pathophysiology", points: [
          "Vitreous liquefies, separates and **pulls on the retina**, causing flashes.",
          "A **horseshoe tear** releases pigment or blood, seen as a shower of dots.",
          "Fluid passes through the tear and lifts the retina, seen as a **curtain**.",
          "**Foveal cones** degenerate within days once detached.",
        ] },
        { title: "Classification that matters", points: [
          "**Torn, pulled, pushed**: rhegmatogenous, tractional, exudative.",
          "**Macula-on or macula-off** decides timing.",
          "**PVR** grades A, B and C; it is the main cause of failed surgery.",
        ] },
        { title: "Clinical features", points: [
          "**Four Fs**: flashes, floaters, field loss, falling acuity.",
          "It is **painless** and usually in one eye.",
          "The shadow lies **opposite** to the detached retina.",
          "Test **fields one eye at a time**, then look for RAPD and red reflex.",
          "**Normal acuity does not exclude** a tear or detachment.",
        ] },
        { title: "Investigations", points: [
          "**Dilated indirect ophthalmoscopy** with indentation is the key test.",
          "**Tobacco dust** in the vitreous strongly predicts a tear.",
          "**B-scan** if blood or cataract blocks the view.",
          "**OCT** shows whether the fovea is attached.",
        ] },
        { title: "Treatment - first line", points: [
          "**Curtain or vision loss**: vitreoretinal centre the same day.",
          "**New flashes or floaters**: dilated examination within 24 hours.",
          "**Horseshoe tear**: prompt laser or cryotherapy.",
          "**PVD alone**: reassure, and give written return advice.",
          "No tablet or eye drop **reattaches** a torn retina.",
        ] },
        { title: "Treatment - next steps", points: [
          "**Macula-on**: repair within about 24 hours.",
          "**Macula-off**: repair ideally within about 3 days.",
          "**Pneumatic retinopexy** suits a single upper break.",
          "**Buckle** suits the young phakic eye; **vitrectomy** suits complex or pseudophakic eyes.",
          "**With gas**: no flying, altitude or nitrous oxide.",
        ] },
        { title: "Complications and red flags", points: [
          "**Recurrent detachment** mostly occurs within the first 3 months.",
          "Cataract, raised pressure, macular pucker and double vision can follow surgery.",
          "**Pain and falling vision after surgery**: endophthalmitis or high pressure.",
          "**White pupil in a child**: exclude retinoblastoma.",
        ] },
        { title: "Referral and follow-up", points: [
          "After laser review at **1-2 weeks, 4-6 weeks, 3-6 months**, then yearly.",
          "**Always examine the other eye**.",
          "Teach high myopes and post-cataract patients the **warning symptoms**.",
          "**PIVOT 2019**: pneumatic retinopexy 81% and vitrectomy 93% single-procedure success.",
        ] },
      ],
      tables: [
        { heading: "Drugs", columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"], rows: [
          ["Tropicamide 1%", "1 drop, repeat after 5-10 minutes", "One examination", "Blur; angle-closure risk"],
          ["Prednisolone acetate 1%", "1 drop four times daily after surgery", "Taper 4-6 weeks", "Raised eye pressure"],
          ["Moxifloxacin 0.5%", "1 drop four times daily after surgery", "About 1 week", "Irritation"],
          ["Acetazolamide", "250 mg oral four times daily", "Few days", "Severe CKD, low potassium"],
        ] },
        { heading: "Types compared", columns: ["Feature", "Torn", "Pulled", "Pushed"], rows: [
          ["Cause", "PVD, myopia", "Diabetes, ROP", "VKH, pre-eclampsia"],
          ["Shape", "Corrugated, mobile", "Concave, fixed", "Smooth, shifting"],
          ["Break", "Yes", "No", "No"],
          ["Treatment", "Laser or surgery", "Vitrectomy", "Treat the cause"],
        ] },
        { heading: "How fast to refer", columns: ["Finding", "Urgency"], rows: [
          ["Curtain, field or acuity loss", "Same day, vitreoretinal centre"],
          ["No fundus view with floaters", "Same day, B-scan"],
          ["New flashes or floaters, normal tests", "Within 24 hours"],
          ["Old, unchanged floaters", "Routine"],
        ] },
      ],
      remember: [
        "**Four Fs**: Flashes, Floaters, Field loss, Falling acuity.",
        "**Torn, pulled, pushed**.",
        "A **6/6 eye with a curtain** is the top emergency.",
        "**Tobacco dust** means a tear.",
        "One eye in the dark: retina. **Zigzags in both eyes**: migraine.",
        "**Laser**: about 50% down to under 5%.",
        "**Gas**: no flight, no hills, no nitrous oxide.",
      ],
    },
  },
};

export default revision;
