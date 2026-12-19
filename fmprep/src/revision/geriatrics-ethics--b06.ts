import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-vision-hearing-elderly": {
    checked: "2026-10",
    updated: [
      "WHO World Report on Hearing 2021: disabling hearing loss is now 35 dB or more in the better ear; new grade bands.",
      "World Health Assembly 2021 targets: refractive error coverage up 40%, cataract surgical coverage up 30%, ear and hearing care up 20% by 2030.",
      "WHO SPECS 2030 initiative (2024) on refractive error and spectacles.",
      "Lancet Commission 2024: hearing loss largest modifiable dementia risk (7%); untreated vision loss newly added.",
      "ACHIEVE trial (Lancet 2023): hearing intervention slowed cognitive decline only in the higher-risk subgroup.",
      "WHO ICOPE Handbook 2nd edition 2024: vision and hearing screening as intrinsic-capacity domains.",
      "US FDA 2022 over-the-counter hearing aids; FDA 2023 complement inhibitors for geographic atrophy.",
      "NPCBVI 2017: blindness redefined as presenting acuity worse than 3/60 in the better eye.",
    ],
    master: {
      heading: "Master revision table - Sensory impairment in the elderly",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Vision: presenting acuity worse than **6/12** better eye; blindness worse than **3/60**. Hearing: disabling loss **35 dB or more** better ear (WHO 2021)."],
        ["Burden", "2.2 billion vision, 1.5 billion hearing loss worldwide; over 25% of over-60s disabling hearing loss; India blindness 1.99% in over-50s (NBVIS 2015-19)."],
        ["Causes - vision", "**Cataract (66% of blindness)**, refractive error and presbyopia, glaucoma (POAG, PACG), AMD, diabetic retinopathy, corneal opacity."],
        ["Causes - hearing", "**Presbycusis**, wax, noise, chronic otitis media, ototoxic drugs (aminoglycosides, cisplatin, loop diuretics), schwannoma."],
        ["Pathophysiology", "Lens stiffening (presbyopia), lens protein oxidation (cataract), drusen and VEGF (AMD), ganglion cell loss (glaucoma), basal hair-cell loss (presbycusis)."],
        ["Classification", "WHO vision and hearing grades; Schuknecht types (sensory, neural, strial, cochlear conductive); AMD dry vs wet; RPwD Act 2016 benchmark 40%."],
        ["History", "Loud TV, trouble in noise, glare, distortion, sudden loss, pain, ototoxic drugs, falls, medicine errors, hallucinations with insight."],
        ["Examination", "Snellen/E with **pinhole**, near N6, red reflex, disc cup-disc ratio, Amsler, otoscopy, **whispered voice at 60 cm**, Rinne and Weber."],
        ["Investigations", "HHIE-S over 10, hearWHO, pure-tone audiometry (sloping high-frequency SNHL), tonometry over 21 mmHg, perimetry, OCT, fundus photo in diabetes."],
        ["Treatment - vision", "Reading glasses, **cataract surgery** (phaco or MSICS), latanoprost or SLT, AREDS2, anti-VEGF for wet AMD, low-vision aids."],
        ["Treatment - hearing", "Wax removal, **bilateral digital hearing aids** with 4-8 week review, cochlear implant if severe-profound, communication tactics."],
        ["Emergencies", "Acute angle-closure (acetazolamide 500 mg), GCA (IV methylprednisolone), sudden SNHL (prednisolone 1 mg/kg, max 60 mg, 10-14 days)."],
        ["Consequences", "Falls (vision doubles risk), depression, isolation, delirium in hospital, dementia, medicine errors, dependence."],
        ["Programmes", "NPCBVI, NPPCD, NPHCE, Ayushman Arogya Mandir eye-ENT package, **Rashtriya Vayoshri Yojana**, ADIP, UDID card, Elderline 14567."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Sensory screening of an older person in OPD",
        steps: [
          { label: "Ask patient and carer about seeing and hearing", detail: "Loud TV, trouble in noise, glare, reading difficulty, falls" },
          { label: "Vision: Snellen/E chart each eye, then pinhole", detail: "Worse than 6/12; near chart cannot read N6", tone: "decision" },
          { label: "Pinhole improves: refractive error", detail: "Spectacles, reading glasses +1.5 to +3.0 D", tone: "good" },
          { label: "No improvement: red reflex, disc, Amsler", detail: "Cataract, glaucoma, AMD - refer ophthalmology" },
          { label: "Hearing: otoscopy first", detail: "Remove impacted wax before testing", tone: "decision" },
          { label: "Whispered voice test and HHIE-S", detail: "Fewer than 3 of 6 correct or HHIE-S over 10: audiometry" },
          { label: "Red flags: sudden, painful or unilateral loss", detail: "Same-day eye or ENT referral", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for hearing loss in the elderly",
        steps: [
          { label: "Communication tactics and noise reduction", detail: "Face to face, lower pitch, write key points", tone: "good" },
          { label: "Treat reversible causes", detail: "Wax removal, stop ototoxic drugs, treat otitis media" },
          { label: "Assistive listening devices", detail: "Pocket amplifier, TV listener, phone amplifier, captions" },
          { label: "Bilateral digital hearing aids", detail: "When 35 dB or more or handicap; review at 4-8 weeks; free via RVY" },
          { label: "Cochlear implant", detail: "Severe-profound loss with poor benefit from aids", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Cataract versus glaucoma versus AMD",
        columns: ["Feature", "Cataract", "Open-angle glaucoma", "AMD"],
        rows: [
          ["Main symptom", "Glare, generalised blur", "Silent peripheral loss", "Central blur, distortion"],
          ["Acuity", "Reduced early", "Preserved until late", "Reduced centrally"],
          ["Key sign", "Dull red reflex", "Cup-disc over 0.6, IOP over 21", "Drusen, Amsler distortion"],
          ["Reversible?", "Yes, with surgery", "No, but halted", "Wet form slowed by anti-VEGF"],
          ["Treatment", "Phaco or MSICS with IOL", "Latanoprost, timolol, SLT", "AREDS2; anti-VEGF if wet"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vision impairment**: presenting acuity worse than 6/12 in the better eye (WHO).",
            "**Blindness**: worse than 3/60 in the better eye; India adopted this in 2017.",
            "**Disabling hearing loss**: 35 dB or more in the better ear (WHO 2021).",
            "Over **25% of people over 60** have disabling hearing loss worldwide.",
            "India: blindness **1.99%** in people over 50; cataract causes **66%** (NBVIS 2015-19).",
            "**Dual sensory impairment** carries the highest risk of disability and depression.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Vision: **cataract**, refractive error, presbyopia, glaucoma, AMD, diabetic retinopathy.",
            "Hearing: **presbycusis**, wax, noise, chronic otitis media, ototoxic drugs.",
            "Ototoxic drugs: **aminoglycosides**, cisplatin, high-dose loop diuretics, aspirin, quinine.",
            "Smoking is the strongest modifiable risk factor for **AMD**.",
            "Diabetes, hypertension and smoking also speed **presbycusis**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Presbyopia**: lens stiffens, accommodation falls below 2 dioptres by 50-55.",
            "**Wet AMD** is driven by VEGF, so anti-VEGF injections work.",
            "**Presbycusis**: loss of basal outer hair cells gives high-frequency sloping loss.",
            "Consonants are lost, so the patient **hears but does not understand**.",
            "Hearing loss raises cognitive load and isolation, linking it to **dementia**.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Family notices **loud TV** and repeated 'what?' before the patient complains.",
            "**Glare and haloes** suggest cataract; **wavy lines** suggest AMD.",
            "**Pinhole** improves refractive error but not organic eye disease.",
            "**Whispered voice test** at 60 cm: fewer than 3 of 6 correct is a fail.",
            "Presbycusis: **Rinne positive** both sides, **Weber central**.",
            "**Charles Bonnet syndrome**: hallucinations with insight in visual loss.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Otoscopy first**; wax is the commonest reversible cause.",
            "**HHIE-S** over 10 suggests hearing handicap; refer for audiometry.",
            "**Audiometry**: symmetrical downward-sloping sensorineural curve at 2-8 kHz.",
            "Eye: tonometry (IOP over 21 raised), perimetry, OCT, dilated fundoscopy.",
            "Yearly **retinal photography** for every diabetic.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reading glasses** and spectacles; free near-vision spectacles under NPCBVI.",
            "**Cataract surgery** (phaco or MSICS) once vision limits daily life.",
            "Glaucoma: **latanoprost** one drop at night, or SLT laser.",
            "Intermediate AMD: **AREDS2** formula and stop smoking.",
            "Wax: softening drops 3-5 days, then irrigation; never cotton buds.",
            "**Bilateral hearing aids** with review at 4-8 weeks.",
            "Communication: face the person, **lower pitch, do not shout**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Acute angle-closure**: acetazolamide 500 mg, drops, then laser iridotomy.",
            "**GCA with visual symptoms**: IV methylprednisolone before biopsy.",
            "**Sudden SNHL**: prednisolone 1 mg/kg (max 60 mg) for 10-14 days.",
            "On wards keep **glasses and hearing aids** on to prevent delirium.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Visual impairment roughly **doubles fall risk**.",
            "Sensory loss raises risk of depression, isolation and **dementia**.",
            "Red flags: **sudden loss**, painful red eye, unilateral deafness, jaw claudication.",
            "Severe ear pain with discharge in a diabetic: **malignant otitis externa**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Screen vision and hearing **every year** and after any fall or confusion.",
            "Glaucoma: IOP and fields every **3-12 months**; check drop technique.",
            "Wet AMD: monthly anti-VEGF, then treat-and-extend; weekly **Amsler** checks.",
            "Link to **Rashtriya Vayoshri Yojana**, ADIP, UDID card and Elderline 14567.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2021** hearing grades: disabling loss now 35 dB, not 41 dB.",
            "**Lancet 2024**: untreated vision loss added as a dementia risk factor.",
            "**ACHIEVE 2023**: hearing aids slowed decline only in higher-risk adults.",
            "**WHO ICOPE 2024**: vision and hearing are core intrinsic-capacity screens.",
            "**FDA 2023**: first drugs for geographic atrophy; not routine in India yet.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in sensory impairment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Latanoprost 0.005%", "1 drop at night", "Lifelong", "Iris darkening, eyelash growth"],
            ["Timolol 0.5%", "1 drop twice daily", "Lifelong", "Bradycardia, bronchospasm; avoid asthma"],
            ["Acetazolamide", "500 mg IV/oral, then 250 mg 6-8 hourly", "Short term", "Hypokalaemia, paraesthesia; sulfa allergy"],
            ["AREDS2", "Vit C 500 mg, E 400 IU, lutein 10 mg, zeaxanthin 2 mg, zinc 80 mg, copper 2 mg", "Long term", "GI upset"],
            ["Anti-VEGF (ranibizumab, aflibercept, bevacizumab)", "Intravitreal by ophthalmologist", "Monthly x3, then extend", "Endophthalmitis, raised IOP"],
            ["Prednisolone (sudden SNHL)", "1 mg/kg/day oral, max 60 mg", "10-14 days with taper", "Hyperglycaemia, hypertension"],
          ],
        },
        {
          heading: "WHO grades of impairment",
          columns: ["Grade", "Vision (better eye)", "Hearing (better ear)"],
          rows: [
            ["Mild", "Worse than 6/12 to 6/18", "20 to under 35 dB"],
            ["Moderate", "Worse than 6/18 to 6/60", "35 to under 50 dB"],
            ["Moderately severe", "No separate vision band", "50 to under 65 dB"],
            ["Severe", "Worse than 6/60 to 3/60", "65 to under 80 dB"],
            ["Blindness / profound", "Worse than 3/60", "80 to under 95 dB"],
          ],
        },
        {
          heading: "Hearing loss differentials",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Presbycusis", "Bilateral, gradual, worse in noise", "Hearing aids"],
            ["Wax", "Seen on otoscopy, conductive", "Drops and removal"],
            ["Sudden SNHL", "Within 72 hours, one ear", "Same-day steroids"],
            ["Vestibular schwannoma", "Asymmetric loss, unilateral tinnitus", "MRI"],
            ["Ototoxicity", "After aminoglycoside or cisplatin", "Stop drug, audiometry"],
          ],
        },
      ],
      remember: [
        "**Cataract = two-thirds of blindness** in Indians over 50.",
        "**Pinhole helps refraction, not disease.**",
        "**Hears but cannot understand** = presbycusis.",
        "**Don't shout**: face, lower pitch, slow, write it down.",
        "**Fix senses before testing memory.**",
        "Causes of visual loss **CAGeD**: Cataract, AMD, Glaucoma, Diabetic retinopathy.",
        "**Whisper at 60 cm, 3 of 6** to pass.",
      ],
    },
  },
};

export default revision;
