import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-acute-angle-closure": {
    checked: "2026-12",
    updated: [
      "AAO Primary Angle-Closure Disease PPP 2026: acute steps unchanged; more support for early lens extraction; fellow eye stressed",
      "ZAP 14-year follow-up 2023: laser cuts progression, but acute attacks in suspects are few",
    ],
    master: {
      heading: "Acute angle closure in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Sudden rise in eye pressure because the peripheral iris blocks the trabecular meshwork"],
        ["Burden", "Urban Chennai, age 40 and over: PACS 7.24%, PAC 2.75%, PACG 0.88%"],
        ["Risk", "Hypermetropia, shallow chamber, age over 50, female, Asian, family history"],
        ["Triggers", "Dark, stress, mydriatics, anticholinergics, decongestants; topiramate by effusion"],
        ["Mechanism", "Pupillary block, iris bombe, closed angle, pressure 40-80 mmHg"],
        ["Symptoms", "Eye pain, blur, haloes, headache, vomiting"],
        ["Signs", "Hazy cornea, fixed mid-dilated oval pupil, shallow chamber, stony hard eye"],
        ["Differential", "Uveitis, corneal ulcer, neovascular and lens-induced glaucoma, migraine"],
        ["First hour", "Supine; acetazolamide 500 mg; timolol; brimonidine; ondansetron; transfer"],
        ["Hospital", "Mannitol 20% 1-2 g/kg; pilocarpine when pressure falls; iridoplasty if resistant"],
        ["Definitive", "Laser iridotomy or lens extraction; treat fellow eye"],
        ["Topiramate type", "Stop drug, cycloplegic, aqueous suppressants; no pilocarpine or iridotomy"],
        ["Follow-up", "Lifelong gonioscopy, pressure, disc and fields; screen relatives"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Painful red eye with vomiting",
        steps: [
          { label: "Check vision, cornea, pupil and digital tension", detail: "Do this before CT or abdominal tests" },
          { label: "Hazy cornea, fixed mid-dilated pupil, hard eye?", detail: "If yes, treat as acute angle closure", tone: "decision" },
          { label: "Check both eyes and the drug list", detail: "Both eyes with new myopia: think topiramate", tone: "decision" },
          { label: "Do not dilate and do not pad", tone: "warn" },
          { label: "Start drugs and transfer the same day", detail: "Tonometry and gonioscopy at the eye centre", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment steps for pupil-block closure",
        steps: [
          { label: "Position and comfort", detail: "Supine, lit room, ondansetron 4 mg, analgesia" },
          { label: "Cut aqueous production", detail: "Acetazolamide 500 mg; timolol 0.5%; brimonidine 0.2%" },
          { label: "Open the angle as pressure falls", detail: "Pilocarpine 2%, repeat after 15 minutes" },
          { label: "Still high at 30-60 minutes", detail: "Mannitol 20% 1-2 g/kg IV; not in heart failure", tone: "warn" },
          { label: "Drugs fail", detail: "Laser iridoplasty or paracentesis by the specialist", tone: "warn" },
          { label: "Definitive care", detail: "Iridotomy or lens extraction, and the fellow eye", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which mechanism closed the angle?",
        root: "Acute angle closure",
        arms: [
          { label: "Pupillary block", steps: ["Older, long-sighted, usually one eye", "Drugs, then iridotomy"], tone: "neutral" },
          { label: "Ciliary effusion", steps: ["Topiramate; both eyes; new myopia", "Stop drug; cycloplegic; no iridotomy"], tone: "warn" },
          { label: "Lens-induced", steps: ["White swollen cataract", "Lower pressure, then remove the lens"], tone: "neutral" },
          { label: "Neovascular", steps: ["Diabetes or vein occlusion; iris vessels", "Anti-VEGF and retinal laser"], tone: "neutral" },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Angle closure** means the iris blocks the trabecular meshwork.",
          "It is called **glaucoma** only when the optic nerve is damaged.",
          "Urban Chennai, age 40 and over: **PACG 0.88%**, PACS 7.24%.",
          "Damage can become permanent within **hours to days**.",
        ] },
        { title: "Causes and risk factors", points: [
          "Eye risk: **hypermetropia**, short eye, shallow chamber, thick lens.",
          "Person risk: over 50, female, Asian, affected relative.",
          "Triggers: dim light, stress, **mydriatic drops**.",
          "Drugs: tricyclics, antihistamines, oxybutynin, ipratropium nebules, decongestants.",
          "**Topiramate** swells the ciliary body and closes both angles.",
        ] },
        { title: "Pathophysiology", points: [
          "**Pupil block** is greatest when the pupil is mid-dilated.",
          "Aqueous collects behind the iris, which bows forward and shuts the angle.",
          "High pressure makes the cornea swell, causing **haloes**.",
          "The iris sphincter becomes **ischaemic**, so pilocarpine fails at first.",
        ] },
        { title: "Classification that matters", points: [
          "**PACS**: narrow angle only.",
          "**PAC**: narrow angle plus raised pressure or synechiae.",
          "**PACG**: PAC plus disc and field damage.",
          "Mechanisms: pupil block, plateau iris, lens, effusion.",
        ] },
        { title: "Clinical features", points: [
          "Sudden eye pain, blur, **haloes, headache and vomiting**.",
          "Signs: hazy cornea, **fixed mid-dilated oval pupil**, shallow chamber, stony hard eye.",
          "It can look like migraine, gastroenteritis or a brain bleed.",
          "Older or confused patients may only vomit.",
          "Check the **fellow eye** with an oblique torch.",
        ] },
        { title: "Investigations", points: [
          "Diagnosis is **clinical**; do not delay treatment.",
          "Tonometry is usually **above 40 mmHg**.",
          "**Gonioscopy** of both eyes confirms closure.",
          "UBM or AS-OCT shows plateau iris, lens or effusion.",
        ] },
        { title: "Treatment - first line", points: [
          "Lay supine in a lit room; **no pad, no dilation**.",
          "**Acetazolamide 500 mg** IV or oral at once.",
          "**Timolol 0.5%** unless asthma, COPD or heart block; add brimonidine.",
          "Ondansetron 4 mg; avoid hyoscine.",
          "**Pilocarpine 2%** only when pressure starts to fall.",
        ] },
        { title: "Inpatient / emergency care", points: [
          "Recheck pressure after **30-60 minutes**.",
          "**Mannitol 20%** 1-2 g/kg IV if still high; avoid in heart failure.",
          "Definitive: **laser iridotomy** or lens extraction.",
          "About **half of untreated fellow eyes** may have an attack within five years.",
        ] },
        { title: "Special groups", points: [
          "Topiramate: stop drug, give **cycloplegic**; no pilocarpine or laser hole.",
          "Severe CKD or sickle disease: avoid **acetazolamide**.",
          "Diabetes: avoid oral **glycerol**.",
          "Pregnancy: drops with punctal occlusion and early laser.",
        ] },
        { title: "Latest updates", points: [
          "**AAO 2026**: acute steps unchanged; early lens extraction gains support.",
          "**EAGLE**: lens extraction for PAC with pressure 30 or more, or PACG.",
          "**ZAP**: laser is not needed for every narrow-angle suspect.",
          "Follow-up with gonioscopy is **lifelong**.",
        ] },
      ],
      tables: [
        {
          heading: "Emergency drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Acetazolamide", "500 mg IV or oral stat", "250 mg 6-hourly until definitive care", "Acidosis, low potassium; avoid in severe CKD, sickle disease"],
            ["Timolol 0.5%", "1 drop", "Twice daily", "Avoid in asthma, COPD, heart block"],
            ["Brimonidine 0.2%", "1 drop", "2-3 times daily", "Drowsiness; never under 2 years"],
            ["Pilocarpine 2%", "1 drop after pressure falls", "Repeat at 15 min; until laser", "Not in effusion or lens-induced type"],
            ["Mannitol 20%", "1-2 g/kg IV over 30-60 min", "Single dose", "Avoid in heart failure, anuria"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Pupil", "Key clue"],
          rows: [
            ["Acute angle closure", "Mid-dilated, fixed", "Haloes, hard eye"],
            ["Anterior uveitis", "Small, irregular", "Photophobia, cells"],
            ["Corneal ulcer", "Normal or small", "White spot, stains"],
            ["Neovascular glaucoma", "Distorted", "Iris vessels, diabetes"],
            ["Cluster headache", "Small", "Normal tension, short attacks"],
          ],
        },
        {
          heading: "Pupil block versus effusion",
          columns: ["Feature", "Pupil block", "Topiramate effusion"],
          rows: [
            ["Eyes", "Usually one", "Both"],
            ["Refraction", "Long-sighted", "New short-sight"],
            ["Pilocarpine", "After pressure falls", "Never"],
            ["Definitive", "Iridotomy or lens surgery", "Stop drug, cycloplegic"],
          ],
        },
      ],
      remember: [
        "**TAP**: Timolol, Acetazolamide, then Pilocarpine.",
        "Headache plus vomiting plus red eye: shine a torch before ordering a CT.",
        "Small pupil is uveitis; mid-dilated pupil is angle closure.",
        "Both eyes plus new myopia equals topiramate until proved otherwise.",
        "Treat the eye that hurts and the eye that does not.",
        "Deep chamber in the other eye: look for a secondary cause.",
      ],
    },
  },
};

export default revision;
