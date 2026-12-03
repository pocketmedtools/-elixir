import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-csom": {
    checked: "2026-10",
    updated: [
      "Cochrane CSOM reviews 2020-2021: topical quinolones preferred over oral antibiotics and antiseptics.",
      "WHO Primary ear and hearing care training manual 2023: dry mopping, topical drops and referral at primary level.",
      "EAONO/JOS 2017 cholesteatoma staging (STAM sites, stages I-IV) remains the current consensus.",
      "Non-EPI DWI MRI now used in place of routine second-look surgery after canal wall up mastoidectomy.",
      "NICE DG51 2023: MT-RNR1 genotyping before aminoglycosides in neonates - aminoglycoside ototoxicity reminder.",
    ],
    master: {
      heading: "Master revision table - Chronic suppurative otitis media",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic inflammation of middle ear and mastoid with **discharge through a perforation for over 2 weeks** (WHO 2004); British texts use 6 weeks-3 months."],
        ["Burden", "65-330 million worldwide, 60% with hearing impairment; WHO prevalence over 4% = massive problem; **India about 7.8%**; leading preventable cause of conductive deafness."],
        ["Causes", "Recurrent AOM, **Eustachian tube dysfunction** (adenoids, sinusitis, cleft palate), poverty, passive smoke, water entry, oil in ear. Organisms: **Pseudomonas**, S. aureus, Proteus, anaerobes, fungi."],
        ["Pathophysiology", "Mucosal: oedematous goblet-cell mucosa, profuse odourless pus, no bone erosion. Squamous: **cholesteatoma** (keratinising epithelium) erodes bone via osteoclasts, IL-1, TNF-alpha, RANKL."],
        ["Classification", "**Mucosal / tubotympanic (safe)** vs **squamous / atticoantral (unsafe)**, each active or inactive. Central vs marginal vs attic perforation. EAONO/JOS stages I-IV."],
        ["History", "Discharge character (profuse mucoid vs scanty foul), hearing loss, **complication questions** (vertigo, facial weakness, headache, vomiting, neck stiffness, diplopia), nose and home remedies."],
        ["Examination", "Aural toilet first; perforation site; keratin, polyp, granulations; Rinne negative, Weber to bad ear; **fistula test**; facial nerve; mastoid; Griesinger, Gradenigo."],
        ["Investigations", "Pus culture + KOH if persistent; PTA (air-bone gap 15-40 dB mucosal); **HRCT temporal bone** in unsafe disease; non-EPI DWI MRI for recurrence; CT/MRI brain for complications."],
        ["OPD treatment", "**Dry mopping** 3-4 times daily; **ciprofloxacin 0.3% 3-4 drops TDS or ofloxacin 0.3% 10 drops BD for 7-14 days** with tragal pumping; dry ear precautions; no aminoglycoside drops with perforation."],
        ["Systemic antibiotics", "Only for acute exacerbation: **amoxicillin-clavulanate 625 mg TDS x 7 days** or ciprofloxacin 500 mg BD (adults). IV ceftriaxone 2 g BD + metronidazole 500 mg 8-hourly for intracranial spread."],
        ["Surgery", "Mucosal: **myringoplasty** when dry 6 weeks-3 months (graft take 85-90%). Squamous: **mastoidectomy** always - canal wall up (second look/MRI at 1 year) or canal wall down."],
        ["Complications", "Intratemporal: mastoiditis, Bezold/Citelli abscess, petrositis, fistula, facial palsy. Intracranial: **meningitis** (commonest), extradural, subdural, lateral sinus thrombosis, brain abscess, otitic hydrocephalus."],
        ["Referral and follow-up", "Same day for red flags; routine ENT for unsafe ear or discharge beyond 2-4 weeks; review at 2 weeks; children hearing check every 3 months; mastoid cavity cleaning 3-6 monthly."],
        ["Prevention and programme", "Breastfeeding, PCV, smoke-free home, treat AOM; **NPPCD**, **RBSK** (otitis media in 4 Ds), ENT package at **Ayushman Arogya Mandir**, surgery under PM-JAY."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Discharging ear in the OPD",
        caption: "Clean first, look second, decide third.",
        steps: [
          { label: "Ear discharge over 2 weeks", detail: "Ask character, hearing, complication symptoms" },
          { label: "Any red flag?", detail: "Headache, vomiting, vertigo, facial palsy, neck stiffness, mastoid swelling", tone: "warn" },
          { label: "Aural toilet, then otoscopy", detail: "Dry mopping or suction; see the perforation", tone: "decision" },
          { label: "Central perforation, mucoid discharge", detail: "Mucosal (safe) CSOM - treat in OPD", tone: "good" },
          { label: "Attic/marginal perforation, keratin, polyp", detail: "Squamous (unsafe) - refer ENT, HRCT", tone: "warn" },
          { label: "Review at 2 weeks", detail: "Still wet: culture and ENT; dry: myringoplasty referral" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for mucosal CSOM",
        steps: [
          { label: "Dry mopping 3-4 times daily", detail: "Until the wick comes out dry; dry ear precautions" },
          { label: "Topical quinolone drops", detail: "Ciprofloxacin 0.3% TDS or ofloxacin 0.3% BD for 7-14 days, tragal pumping" },
          { label: "Treat nose, sinus and adenoids", detail: "Intranasal steroid; adenoidectomy in children" },
          { label: "Culture-guided drops or antiseptic", detail: "Boric acid, 2% acetic acid; oral antibiotic only for exacerbation", tone: "decision" },
          { label: "Cortical mastoidectomy if persistent", detail: "Discharge despite adequate treatment", tone: "warn" },
          { label: "Myringoplasty when dry", detail: "Dry 6 weeks-3 months; graft take 85-90%", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Complications of CSOM",
        root: "CSOM, usually squamous",
        arms: [
          {
            label: "Intratemporal",
            tone: "warn",
            steps: ["Acute mastoiditis", "Subperiosteal abscess (postauricular, Bezold, Citelli, Luc)", "Petrositis (Gradenigo)", "Labyrinthitis / fistula", "Facial nerve palsy"],
          },
          {
            label: "Intracranial",
            tone: "warn",
            steps: ["Meningitis (commonest)", "Extradural abscess", "Subdural empyema", "Lateral sinus thrombosis", "Brain abscess (temporal, cerebellar)", "Otitic hydrocephalus"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**CSOM** is middle ear discharge through a perforation lasting over 2 weeks (WHO).",
            "Many British texts use **6 weeks to 3 months** instead.",
            "WHO calls prevalence over 4% a massive problem; **India is about 7.8%**.",
            "It is the commonest **preventable cause** of conductive deafness in Indian children.",
            "About **60%** of affected people have significant hearing impairment.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Usually follows **recurrent acute otitis media** with an unhealed perforation.",
            "**Eustachian tube dysfunction**: adenoids, sinusitis, allergy, cleft palate, Down syndrome.",
            "Poverty, crowding, passive smoke, supine bottle feeding, pond bathing and oil in the ear.",
            "Commonest organism is **Pseudomonas aeruginosa**, then Staphylococcus aureus.",
            "Anaerobes and fungi are common in cholesteatoma and after long antibiotic drops.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Mucosal (tubotympanic, safe)**: central perforation, no bone erosion.",
            "**Squamous (atticoantral, unsafe)**: attic or marginal perforation with cholesteatoma.",
            "Each type is **active** (discharging) or **inactive**.",
            "**Cholesteatoma** is keratinising squamous epithelium in the middle ear: skin in the wrong place.",
            "EAONO/JOS stages: I one site, II two sites, III extracranial complication, IV intracranial.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Mucosal: **profuse, mucoid, odourless**, intermittent discharge after colds or water.",
            "Squamous: **scanty, foul**, continuous, sometimes blood-stained discharge.",
            "CSOM is painless; **new pain or headache** means a complication.",
            "Conductive hearing loss; Rinne negative, Weber to the diseased ear.",
            "**Fistula test** positive means lateral semicircular canal erosion.",
            "Never avulse an **aural polyp**; it may arise from the facial nerve.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Clean the ear first; **otoscopy** after aural toilet is the key test.",
            "Send pus culture and **KOH** if discharge persists after 2 weeks of drops.",
            "**Pure tone audiometry**: air-bone gap 15-40 dB in mucosal disease.",
            "**HRCT temporal bone** in unsafe disease, complications and before surgery.",
            "**Non-EPI DWI MRI** detects residual or recurrent cholesteatoma.",
            "Image the brain before lumbar puncture if an intracranial complication is suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Dry mopping** three to four times daily until the wick is dry.",
            "**Ciprofloxacin 0.3%** or **ofloxacin 0.3%** drops for 7-14 days, with tragal pumping.",
            "Topical quinolones beat **oral antibiotics** for drying the ear.",
            "Avoid **aminoglycoside drops** with a perforation; ototoxic.",
            "Keep the ear dry: Vaseline cotton when bathing, no swimming, no oil.",
            "Oral co-amoxiclav only for an **acute exacerbation** with pain or fever.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Mucosal disease: **myringoplasty** once dry for 6 weeks to 3 months.",
            "Persistent mucosal discharge: cortical mastoidectomy with tympanoplasty.",
            "Squamous disease: **mastoidectomy always**; drops never cure cholesteatoma.",
            "Canal wall up needs second look or **MRI at about 1 year**.",
            "Canal wall down needs lifelong **cavity cleaning** every 3-6 months.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Intratemporal: mastoiditis, subperiosteal abscess, petrositis, fistula, **facial palsy**.",
            "Intracranial: **meningitis** (commonest), extradural, subdural, sinus thrombosis, brain abscess.",
            "**Gradenigo syndrome**: discharge, retro-orbital pain and sixth nerve palsy.",
            "**Griesinger sign** and picket-fence fever suggest lateral sinus thrombosis.",
            "Admit for headache, vomiting, vertigo, facial weakness, neck stiffness or drowsiness.",
            "IV **ceftriaxone plus metronidazole**, imaging, then mastoid surgery.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every **unsafe ear** and discharge persisting beyond 2-4 weeks.",
            "Review at **2 weeks**: dry ear, visible perforation, hearing.",
            "Children: hearing check every **3 months** and school liaison.",
            "Prevent AOM with breastfeeding, **PCV** and a smoke-free home.",
            "Programmes: **NPPCD**, RBSK and the ENT package at Ayushman Arogya Mandir.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "No new major CSOM guideline 2023-2026; **Cochrane 2020-2021** guides drops.",
            "**WHO 2023** primary ear care manual: dry mopping, drops, refer.",
            "**Non-EPI DWI MRI** replaces routine second-look surgery in many centres.",
            "Terminology now **mucosal / squamous**; write safe / unsafe as well.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in CSOM",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ciprofloxacin 0.3% ear drops", "3-4 drops TDS after dry mopping", "7-14 days", "Irritation; fungal overgrowth if prolonged"],
            ["Ofloxacin 0.3% ear drops", "Adults 10 drops BD; children 5 drops BD", "14 days", "Pruritus, taste change; not ototoxic"],
            ["Boric acid powder / 2% acetic acid", "Insufflation daily or drops TDS", "1-2 weeks", "Stinging; less effective than quinolones"],
            ["Amoxicillin-clavulanate", "625 mg oral TDS (child 25-45 mg/kg/day)", "7 days", "Diarrhoea, rash; penicillin allergy"],
            ["Ciprofloxacin oral", "500 mg BD (adults)", "7-10 days", "Tendinopathy, QT; avoid routinely in children"],
            ["Ceftriaxone + metronidazole", "2 g IV 12-hourly + 500 mg IV 8-hourly", "Weeks, for intracranial spread", "Biliary sludge; neuropathy, alcohol reaction"],
          ],
        },
        {
          heading: "Safe versus unsafe CSOM",
          columns: ["Feature", "Mucosal (safe)", "Squamous (unsafe)"],
          rows: [
            ["Discharge", "Profuse, mucoid, odourless", "Scanty, foul, blood-stained"],
            ["Perforation", "Central", "Attic or posterosuperior marginal"],
            ["Bone erosion", "Rare", "Common"],
            ["Complications", "Rare", "Common"],
            ["Imaging", "Not routine", "HRCT temporal bone"],
            ["Treatment", "Drops, then myringoplasty", "Mastoidectomy"],
          ],
        },
        {
          heading: "Complications at a glance",
          columns: ["Complication", "Clue", "Key step"],
          rows: [
            ["Mastoiditis / abscess", "Postauricular swelling, pinna pushed down", "IV antibiotics, mastoidectomy"],
            ["Labyrinthine fistula", "Vertigo on tragal pressure", "Mastoid surgery"],
            ["Facial palsy", "LMN palsy in a discharging ear", "Urgent exploration"],
            ["Meningitis", "Fever, neck stiffness", "IV ceftriaxone"],
            ["Lateral sinus thrombosis", "Picket-fence fever, Griesinger sign", "Antibiotics, mastoidectomy"],
            ["Brain abscess", "Headache, vomiting, focal signs", "Neurosurgical drainage"],
          ],
        },
      ],
      remember: [
        "**Central = safe; attic or marginal = unsafe.**",
        "Profuse and odourless means mucosa; scanty and foul means bone.",
        "**Aural toilet before drops**, always.",
        "Painless ear turning painful means a complication.",
        "Facial palsy in CSOM needs surgery, not steroids.",
        "Commonest: Pseudomonas, meningitis, temporal lobe abscess, lateral canal fistula.",
        "Never avulse an aural polyp in the OPD.",
      ],
    },
  },
};

export default revision;
