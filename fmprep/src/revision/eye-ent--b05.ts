import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-ophthalmic-lasers": {
    checked: "2026-10",
    updated: [
      "LiGHT trial 6-year results (2023): SLT first-line, about 70% drop-free at 6 years",
      "NICE NG81 (updated 2022): offer 360-degree SLT as first treatment for OHT and OAG",
      "AAO Diabetic Retinopathy PPP (2024): anti-VEGF first-line for centre-involving DME; PRP or anti-VEGF for PDR",
      "AAO Primary Angle Closure Disease PPP (2020) with ZAP 2019: no routine LPI for all angle-closure suspects",
      "ICROP3 (2021): aggressive ROP (A-ROP) and posterior zone II defined",
      "Direct (gonioscopy-free) SLT cleared by the FDA in 2023",
    ],
    master: {
      heading: "Lasers in ophthalmology on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "LASER = Light Amplification by Stimulated Emission of Radiation; monochromatic, coherent, collimated"],
        ["What decides effect", "Wavelength (chromophore: melanin, haemoglobin, xanthophyll), power, spot size, pulse duration"],
        ["Photocoagulation", "Argon 488/514, green Nd:YAG 532, diode 810, krypton 647: PRP, focal laser, retinopexy, ROP"],
        ["Photodisruption", "Q-switched Nd:YAG 1064: capsulotomy, iridotomy, hyaloidotomy; femtosecond 1053: SMILE, LASIK flap, FLACS"],
        ["Photoablation", "Excimer ArF 193 nm: PRK, LASEK, LASIK, PTK"],
        ["Photochemical", "Verteporfin + 689 nm diode (PDT): PCV, chronic CSCR"],
        ["Selective photothermolysis", "SLT 532 nm, 3 ns: OAG/OHT first-line (LiGHT, NICE 2022)"],
        ["Glaucoma lasers", "LPI for angle closure and fellow eye; SLT; iridoplasty for plateau iris; diode CPC for refractory"],
        ["Retina lasers", "PRP 1200-1600 x 500 micrometre burns for PDR; barrage for tears; ROP Type 1 within 72 h"],
        ["Peri-laser drugs", "Brimonidine/apraclonidine before and after; pilocarpine 2% before LPI; prednisolone 1% after"],
        ["YAG complications", "IOP spike, IOL pitting, CME, retinal detachment 0.5-1%"],
        ["PRP complications", "Pain, night vision and field loss, macular oedema, foveal burn"],
        ["Diagnostic lasers", "OCT, confocal SLO (HRT, Optos), scanning laser polarimetry, optical biometry"],
        ["Viva traps", "Cataract itself is not lasered (only PCO); cross-linking is UV-A, not laser"],
      ],
    },
    flows: [
      {
        kind: "branch",
        heading: "Lasers by tissue effect",
        root: "Ophthalmic laser",
        arms: [
          { label: "Photocoagulation", tone: "neutral", steps: ["Argon 514, green 532, diode 810", "PRP, focal laser, retinopexy, ROP"] },
          { label: "Photodisruption", tone: "decision", steps: ["Nd:YAG 1064, femtosecond 1053", "Capsulotomy, iridotomy, SMILE, FLACS"] },
          { label: "Photoablation", tone: "neutral", steps: ["Excimer 193 nm", "PRK, LASIK, PTK"] },
          { label: "Photochemical", tone: "neutral", steps: ["Verteporfin + 689 nm", "PCV, chronic CSCR"] },
          { label: "Selective photothermolysis", tone: "good", steps: ["SLT 532 nm, 3 ns", "OAG and OHT"] },
        ],
      },
      {
        kind: "flow",
        heading: "Blurred vision after cataract surgery",
        steps: [
          { label: "Blur months or years after a good operation", detail: "Check acuity, red reflex, IOP" },
          { label: "Painful red eye, hypopyon?", detail: "Endophthalmitis - same-day emergency", tone: "warn" },
          { label: "Flashes, floaters, curtain?", detail: "Retinal detachment - urgent referral", tone: "warn" },
          { label: "Hazy capsule, Elschnig pearls", detail: "Posterior capsule opacification", tone: "decision" },
          { label: "Nd:YAG capsulotomy", detail: "Brimonidine before and after, IOP at 1 hour", tone: "good" },
          { label: "Warn about floaters and RD signs", detail: "Dilated check if new symptoms" },
        ],
      },
      {
        kind: "ladder",
        heading: "Acute angle closure: medical then laser",
        steps: [
          { label: "Acetazolamide 500 mg IV or oral", detail: "Plus timolol 0.5% and brimonidine" },
          { label: "Pilocarpine 2% once IOP falls", detail: "Iris ischaemic at very high IOP" },
          { label: "Mannitol 1-2 g/kg IV if still high", tone: "warn" },
          { label: "Nd:YAG LPI both eyes", detail: "Once cornea clears, usually 24-72 h", tone: "good" },
          { label: "Lens extraction if angle stays closed", detail: "EAGLE 2016; iridoplasty for plateau iris" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**LASER** means Light Amplification by Stimulated Emission of Radiation.",
            "Laser light is **monochromatic, coherent and collimated**, so it focuses to a tiny spot.",
            "Transparent ocular media let laser reach angle, lens and retina **without an incision**.",
            "Indian demand is driven by **diabetic retinopathy**, glaucoma and posterior capsule opacification.",
            "The family physician **selects, counsels and spots complications**; the ophthalmologist fires the laser.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Effect depends on **wavelength**, power, spot size and pulse duration.",
            "**Photocoagulation**: pigment absorbs light and heats tissue, giving a burn and scar.",
            "**Photodisruption**: a very short pulse forms plasma that cuts clear tissue without pigment.",
            "**Photoablation**: excimer UV breaks molecular bonds with no heat.",
            "**PDT**: light-activated verteporfin thromboses abnormal choroidal vessels.",
            "**SLT**: 3 ns pulse heats only pigmented trabecular cells, sparing the meshwork.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Argon 514 / green 532 nm**: PRP, focal laser, retinopexy.",
            "**Nd:YAG 1064 nm**: posterior capsulotomy and peripheral iridotomy.",
            "**Diode 810 nm**: cyclophotocoagulation and ROP laser.",
            "**Excimer 193 nm**: PRK and LASIK; **femtosecond 1053 nm**: SMILE, flaps, FLACS.",
            "Therapeutic lasers are **class 4** under IEC laser safety classes.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**PCO**: gradual blur and glare months after cataract surgery; Elschnig pearls.",
            "**Angle closure**: haloes, brow ache, hypermetropia, shallow chamber on torch test.",
            "**PDR**: silent until vitreous haemorrhage; new vessels on disc or elsewhere.",
            "**Retinal tear**: sudden flashes and a shower of floaters, especially in myopes.",
            "**LASIK candidate**: age 18 plus, stable refraction 12 months, no keratoconus.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Before laser: **acuity, IOP, slit lamp, gonioscopy and dilated fundus**.",
            "**OCT macula** before PRP or capsulotomy in diabetics.",
            "**FFA** maps leakage; ICG angiography confirms polyps before PDT.",
            "Refractive work-up: **topography, pachymetry**, residual stromal bed at least 250-300 micrometre.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**YAG capsulotomy** for PCO: 3-4 mm cruciate opening, 1-2 mJ per pulse.",
            "**LPI** for angle closure and the fellow eye; pilocarpine 2% beforehand.",
            "**SLT first-line** for OAG and OHT; about 70% drop-free at 6 years.",
            "**PRP**: 1200-1600 burns of 500 micrometre for PDR, sparing the macula.",
            "**Brimonidine or apraclonidine** before and after every anterior segment laser.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Anti-VEGF first-line** for centre-involving DME; focal laser for non-centre oedema.",
            "Prefer **PRP over anti-VEGF** for PDR when follow-up is uncertain.",
            "**Barrage laser** within 24 hours for a symptomatic retinal tear.",
            "**Type 1 ROP**: laser or anti-VEGF within 48-72 hours.",
            "**Diode cyclophotocoagulation** for refractory or painful blind-eye glaucoma.",
            "PDT with anti-VEGF for **polypoidal choroidal vasculopathy**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "YAG capsulotomy: **IOP spike**, IOL pitting, CME, retinal detachment 0.5-1%.",
            "LPI: IOP spike, bleeding, **dysphotopsia**; less glare with temporal placement.",
            "PRP: pain, **night vision and field loss**, macular oedema, foveal burn.",
            "LASIK: **dry eye**, flap problems, infective keratitis, ectasia.",
            "New floaters, flashes or curtain after YAG means **urgent retinal check**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Diabetics: **annual dilated fundus**; after PRP review at 3-4 months.",
            "After LPI: confirm patency and open angle; **lifelong IOP checks**.",
            "After SLT: IOP at **6-8 weeks**, then every 3-6 months.",
            "Laser **preserves vision but rarely restores it**; capsulotomy is the exception.",
            "Tell later doctors about refractive surgery: it **alters IOP readings** and IOL power.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**LiGHT 2023**: SLT first gave fewer operations and less progression than drops first.",
            "**NICE NG81 2022**: SLT is the first treatment offered for OHT and OAG.",
            "**AAO DR PPP 2024**: anti-VEGF for centre-involving DME; PRP or anti-VEGF for PDR.",
            "**ZAP 2019**: prophylactic LPI not routine for all angle-closure suspects.",
            "**ICROP3 2021** defined aggressive ROP; direct SLT cleared by FDA in 2023.",
          ],
        },
      ],
      tables: [
        {
          heading: "Peri-laser drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Brimonidine 0.15-0.2% / apraclonidine 1%", "1 drop topical", "Before and after YAG, LPI, SLT", "Dry mouth; brimonidine avoided under 2 years"],
            ["Pilocarpine 2%", "1 drop topical", "30-60 min before LPI", "Brow ache, myopic shift"],
            ["Prednisolone acetate 1%", "1 drop four times daily", "5-7 days after LPI or YAG", "IOP rise; avoid in herpes"],
            ["Acetazolamide", "500 mg oral/IV, then 250 mg 6-8 hourly", "24-48 h for IOP spike", "Paraesthesia, hypokalaemia; sulfa allergy"],
            ["Moxifloxacin 0.5%", "1 drop four times daily", "1 week after LASIK/PRK", "Local irritation"],
          ],
        },
        {
          heading: "Laser, wavelength and use",
          columns: ["Laser", "Wavelength", "Effect", "Use"],
          rows: [
            ["Argon / green Nd:YAG", "514 / 532 nm", "Photocoagulation", "PRP, focal laser, retinopexy, SLT (532 nm)"],
            ["Nd:YAG Q-switched", "1064 nm", "Photodisruption", "Capsulotomy, iridotomy"],
            ["Diode", "810 nm", "Photocoagulation", "Cyclophotocoagulation, ROP"],
            ["Excimer", "193 nm", "Photoablation", "PRK, LASIK, PTK"],
            ["Femtosecond", "1053 nm", "Photodisruption", "SMILE, LASIK flap, FLACS"],
            ["Diode + verteporfin", "689 nm", "Photochemical", "PCV, chronic CSCR"],
          ],
        },
        {
          heading: "Blurred vision after cataract surgery",
          columns: ["Cause", "Timing", "Clue", "Action"],
          rows: [
            ["PCO", "Months to years", "Hazy capsule, quiet eye", "YAG capsulotomy"],
            ["CME", "4-12 weeks", "Cysts on OCT", "NSAID and steroid drops"],
            ["Endophthalmitis", "Days", "Pain, hypopyon", "Emergency referral"],
            ["Retinal detachment", "Any time", "Flashes, floaters, curtain", "Urgent surgery"],
          ],
        },
      ],
      remember: [
        "**YAG cuts, argon cooks, excimer evaporates, PDT poisons.**",
        "Nd:YAG works on **clear tissue** because photodisruption needs no pigment.",
        "**Excimer 193 nm** is ultraviolet; femtosecond is infrared; SMILE uses femtosecond only.",
        "PRP: **1200-1600 x 500 micrometre** burns; halves severe visual loss (DRS).",
        "**SLT first** for OAG/OHT: LiGHT and NICE 2022.",
        "Only **PCO** is lasered; cataract itself needs surgery.",
        "**Cross-linking is UV-A**, not a laser.",
      ],
    },
  },
};

export default revision;
