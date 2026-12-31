import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-eye-drugs-steroids": {
    checked: "2026-10",
    updated: [
      "AAO Conjunctivitis PPP 2023: no routine antibiotic-steroid combinations for undifferentiated red eye; steroid only with close follow-up.",
      "AAO Bacterial Keratitis PPP 2023: culture large, central or atypical ulcers; adjunct steroid only once organism known and responding (SCUT).",
      "ACR/AAD/RDS/AAO joint statement 2022: hydroxychloroquine ceiling 5 mg/kg real body weight; annual screening after 5 years.",
      "EMA PRAC June 2025: NAION listed as a very rare side effect of semaglutide.",
      "Pilocarpine 1.25% for presbyopia (FDA 2021) reached Indian practice in 2024; retinal detachment warning.",
      "IMI 2023 digest: low-dose atropine 0.01-0.05% for myopia control under ophthalmologist supervision.",
      "MUTT I (2013) and MUTT II (2016): natamycin first for filamentous fungal keratitis; no added benefit of oral voriconazole.",
    ],
    master: {
      heading: "Master revision table - Ocular drugs and steroid eye drop hazards",
      columns: ["Heading", "What to write"],
      rows: [
        ["Scope", "Topical anti-infectives, steroids, NSAIDs, anti-allergics, mydriatics, cycloplegics, miotics, anti-glaucoma drops, anaesthetics, lubricants; plus **systemic drugs with ocular toxicity**."],
        ["Indian problem", "**OTC steroid-antibiotic drops** despite Schedule H; steroid-induced glaucoma in children with **VKC**; fungal keratitis 40-50% of ulcers in south India; corneal opacity second cause of blindness (NBVIS 2019)."],
        ["Pharmacokinetics", "Drop 30-50 microlitres, sac holds **7-10**; 1-5% enters the eye; up to 80% absorbed via **nasolacrimal mucosa**; punctal occlusion 2-3 min; 5 min between drops; ointment last."],
        ["Steroid action", "Glucocorticoid receptor; **annexin A1 inhibits phospholipase A2**; NF-kB suppression; delays healing; potentiates collagenase."],
        ["Steroid hazards", "**Glaucoma, PSC cataract, HSV and fungal flare, delayed healing, melt and perforation, masked diagnosis, rebound**, ptosis, mydriasis."],
        ["Mechanism of steroid glaucoma", "Trabecular **ECM deposition, CLANs, myocilin**; outflow resistance up in open angle; onset **2-6 weeks**; reverses 1-4 weeks after stopping."],
        ["Armaly classes", "**High 5%** (rise over 15 or IOP over 31), **moderate 30%** (6-15), non-responders 60-65%; over 90% of POAG respond."],
        ["Risk factors", "POAG or family history, children, high myopia, type 1 diabetes, connective tissue disease, angle recession; potent drug; **intravitreal or periocular route**."],
        ["Potency ladder", "Difluprednate 0.05% and prednisolone acetate 1% > dexamethasone 0.1% > loteprednol 0.5% > fluorometholone 0.1%."],
        ["Management", "Stop or switch to **loteprednol or FML**; steroid-sparing cyclosporine or tacrolimus; timolol, brimonidine, dorzolamide; SLT; trabeculectomy; excise depot."],
        ["Cycloplegics", "**Tropicamide** 4-6 h < **cyclopentolate** 24 h < **homatropine** 1-3 days < **atropine** 7-14 days; phenylephrine mydriasis only."],
        ["Systemic drug toxicity", "**HCQ** maculopathy (5 mg/kg real weight), **ethambutol** optic neuropathy, **topiramate** effusion angle closure, tamsulosin IFIS, amiodarone vortex keratopathy, semaglutide NAION."],
        ["Special groups", "Brimonidine contraindicated **under 2 years**; no phenylephrine 10% in infants; timolol contraindicated in asthma, COPD, heart block; acetazolamide avoided in CKD and first trimester."],
        ["Safe prescribing rule", "**No steroid for an undiagnosed red eye**; no refills without review; IOP at 2-4 weeks then every 4-6 weeks; never dispense topical anaesthetic."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Red eye in OPD - may I give a steroid drop?",
        caption: "The answer in primary care is almost always no.",
        steps: [
          { label: "Check vision, pain, photophobia, pupil", detail: "Torch, fluorescein and IOP if available" },
          { label: "Any reduced vision, pain, staining or high IOP?", detail: "Ciliary flush, irregular pupil, corneal opacity", tone: "decision" },
          { label: "Yes: refer same day without steroid", detail: "Keratitis, uveitis, angle closure, scleritis", tone: "warn" },
          { label: "No: treat the cause", detail: "Bacterial: antibiotic 5-7 days; allergic: olopatadine or ketotifen; viral: lubricants" },
          { label: "Review at 48-72 hours", detail: "Not improving: refer, still no steroid" },
          { label: "Steroid only by ophthalmologist", detail: "Written taper, stop date, IOP at 2-4 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing steroid-induced ocular hypertension and glaucoma",
        steps: [
          { label: "Confirm steroid exposure by every route", detail: "Drops, creams, inhalers, depots, tablets" },
          { label: "Stop the steroid or switch to a soft steroid", detail: "Loteprednol 0.5% or fluorometholone 0.1%", tone: "good" },
          { label: "Add a steroid-sparing agent", detail: "Cyclosporine 0.1% or tacrolimus 0.03-0.1% in VKC; NSAID" },
          { label: "Aqueous suppressants", detail: "Timolol 0.5% BD, brimonidine 0.2% BD (not under 2 years), dorzolamide 2% TDS" },
          { label: "Short oral acetazolamide for very high IOP", detail: "250 mg 4 times a day; avoid in CKD, sulfa allergy", tone: "decision" },
          { label: "SLT, trabeculectomy or drainage device", detail: "Uncontrolled IOP or advanced disc damage; excise depot", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Drug-induced angle closure - two mechanisms",
        root: "Acute angle closure after a drug",
        arms: [
          {
            label: "Pupillary block",
            tone: "decision",
            steps: [
              "Mydriatics, anticholinergics, antihistamines, adrenergic drugs",
              "Usually one eye, short hypermetropic eye",
              "Treat with pilocarpine, aqueous suppressants",
              "Laser iridotomy is curative",
            ],
          },
          {
            label: "Ciliochoroidal effusion",
            tone: "warn",
            steps: [
              "Topiramate, acetazolamide, hydrochlorothiazide (sulfonamides)",
              "Bilateral, with myopic shift, in first 2 weeks",
              "Stop drug; cycloplegics, steroids, aqueous suppressants",
              "No iridotomy, no pilocarpine",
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
            "**Ocular drugs** include drops, ointments, gels, periocular and intravitreal injections, and implants.",
            "**Topical steroids** are the most hazardous drops in untrained hands.",
            "In India **steroid-antibiotic drops** are sold over the counter despite Schedule H.",
            "**Corneal opacity** is the second commonest cause of blindness in Indians over 50 (NBVIS 2019).",
            "About **40-50%** of corneal ulcers in south India are fungal.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Conjunctival sac holds only **7-10 microlitres**, so one drop is enough.",
            "Up to **80%** of a drop is absorbed through the nasolacrimal mucosa.",
            "Steroids induce **annexin A1**, which blocks phospholipase A2.",
            "Steroids **delay healing** and potentiate collagenase, causing melts.",
            "Trabecular **ECM deposition** and myocilin raise outflow resistance.",
            "**PSC cataract** comes from altered lens epithelial cells migrating backwards.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Armaly**: high responders 5%, moderate 30%, non-responders 60-65%.",
            "Over **90%** of POAG patients are steroid responders.",
            "**Potency**: difluprednate and prednisolone acetate highest; fluorometholone and loteprednol lowest.",
            "**Route risk**: intravitreal and periocular highest, then topical, then systemic and inhaled.",
            "**Cycloplegic duration**: tropicamide, cyclopentolate, homatropine, atropine, in increasing order.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**POAG** or a family history of glaucoma.",
            "**Children**, especially with VKC on OTC dexamethasone.",
            "High myopia, type 1 diabetes, connective tissue disease, angle recession.",
            "Potent drug, frequent dosing, use beyond **2-6 weeks**.",
            "Vegetative trauma and contact lenses raise **infective** risk under steroids.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Steroid glaucoma is **painless** with a quiet eye.",
            "**PSC cataract** gives glare and poor near vision in bright light.",
            "A dendrite turns **geographic** after steroid drops.",
            "Fungal keratitis on steroids shows **feathery edges** and satellite lesions.",
            "**Atropine toxicity**: hot, red, dry, blind and mad.",
            "Ask about **creams, inhalers and tablets** as well as drops.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Baseline **vision, IOP and fluorescein** before any steroid course.",
            "IOP at **2-4 weeks**, then every 4-6 weeks on steroids.",
            "**KOH mount** and Gram stain of corneal scrapings for ulcers.",
            "**HCQ**: SD-OCT plus autofluorescence; fields confirm (24-2 in Asians).",
            "**Ethambutol**: monthly acuity and Ishihara colour vision.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Bacterial conjunctivitis: **moxifloxacin 0.5%** four times daily for 5-7 days.",
            "Allergy: **olopatadine 0.1%** or ketotifen 0.025% twice daily, not steroids.",
            "VKC: **cyclosporine 0.1%** or tacrolimus ointment as steroid-sparing therapy.",
            "HSV epithelial keratitis: **acyclovir 3% ointment** five times daily; stop steroid.",
            "Dilation: **tropicamide 1%** after checking chamber depth.",
            "**Never dispense** proparacaine or other topical anaesthetics.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Steroid glaucoma: **stop or switch** to loteprednol or fluorometholone.",
            "Add **timolol, brimonidine or dorzolamide**; acetazolamide short-term only.",
            "**SLT** or trabeculectomy if IOP stays uncontrolled.",
            "**Excise** a sub-Tenon triamcinolone depot if needed.",
            "Fungal ulcer: **natamycin 5%** hourly and no steroid.",
            "Topiramate closure: stop drug, cycloplege, **no iridotomy**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Brimonidine** is contraindicated under 2 years of age.",
            "Avoid **phenylephrine 10%** in infants and cardiac patients.",
            "**Timolol** is contraindicated in asthma, COPD and heart block.",
            "Avoid **acetazolamide** in CKD and the first trimester.",
            "Reduce **ethambutol** frequency in CKD.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer any red eye with **reduced vision, pain or staining** before any steroid.",
            "No **steroid refills** without ophthalmologist review.",
            "**HCQ**: baseline in year 1, then yearly after 5 years.",
            "Tell the cataract surgeon about **tamsulosin** use.",
            "Long-term systemic steroid: **annual** IOP and lens check.",
          ],
        },
      ],
      tables: [
        {
          heading: "Key ocular drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone acetate 1%", "1 drop 4 times daily; shake well", "Taper over 2-6 weeks", "IOP rise, PSC, HSV and fungal flare"],
            ["Loteprednol 0.5% / fluorometholone 0.1%", "1 drop 2-4 times daily", "Short supervised courses", "Lower but real IOP risk"],
            ["Moxifloxacin 0.5%", "1 drop 4 times daily", "5-7 days", "Resistance; keratitis needs hourly dosing"],
            ["Acyclovir 3% ointment", "5 times daily", "Until healed, then 3 times daily 7 days", "Punctate epitheliopathy"],
            ["Tropicamide 1%", "1 drop, repeat in 5-10 min", "4-6 hours", "Angle closure in shallow chambers"],
            ["Atropine 1% ointment", "Twice daily for 3 days before refraction", "Effect 7-14 days", "Anticholinergic toxicity, allergy"],
            ["Timolol 0.5%", "1 drop twice daily", "Long term", "Bronchospasm, bradycardia"],
            ["Olopatadine 0.1%", "1 drop twice daily", "Allergy season", "Mild stinging"],
          ],
        },
        {
          heading: "Armaly steroid response",
          columns: ["Class", "IOP change", "Share", "Action"],
          rows: [
            ["High responder", "Rise over 15 mmHg or IOP over 31", "About 5%", "Avoid potent steroids"],
            ["Moderate responder", "Rise 6-15 mmHg", "About 30%", "Monitor IOP on courses over 2 weeks"],
            ["Non-responder", "Rise under 6 mmHg", "About 60-65%", "Still check on long courses"],
          ],
        },
        {
          heading: "Steroid hazards versus look-alikes",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Steroid-induced glaucoma", "Quiet eye, open angle, steroid history", "Stop or switch steroid; suppressants"],
            ["POAG", "No steroid; IOP persists", "Target IOP; PGA or SLT"],
            ["Acute angle closure", "Painful red eye, shallow chamber, vomiting", "Emergency referral"],
            ["Steroid-worsened HSV", "Geographic ulcer, low corneal sensation", "Stop steroid; acyclovir"],
            ["Fungal keratitis", "Feathery infiltrate, satellites, KOH positive", "Natamycin 5% hourly"],
          ],
        },
      ],
      remember: [
        "**No slit lamp, no tonometer, no steroid.**",
        "Steroid hazards **GCI-HMD**: glaucoma, cataract, infection, healing delayed, melt, diagnosis masked.",
        "**Armaly 5-30-65**: high, moderate and non-responders.",
        "Steroid IOP rise in **2-6 weeks**; falls in 1-4 weeks after stopping.",
        "Cycloplegics **T-C-H-A**: hours, a day, 1-3 days, 1-2 weeks.",
        "**One drop**, press the inner canthus, wait 5 minutes, ointment last.",
        "**Topiramate** closure is effusion-driven: no iridotomy.",
        "**HCQ 5 mg/kg real weight**; yearly screening after 5 years.",
      ],
    },
  },
};

export default revision;
