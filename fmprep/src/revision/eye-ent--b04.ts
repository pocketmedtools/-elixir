import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-trachoma": {
    checked: "2026-10",
    updated: [
      "WHO validation October 2024: India eliminated trachoma as a public health problem (after Nepal 2018, Myanmar 2020).",
      "WHO simplified grading amended 2020: TT limited to the upper eyelid; CO blurs part of the pupil margin.",
      "WHO Fact Sheet 2025: azithromycin MDA rounds by TF prevalence; enhanced MDA for persistent districts.",
      "WHO NTD Road Map 2021-2030: global validation of trachoma elimination targeted by 2030.",
      "WHO Management of trichiasis 2018: epilation for minor TT, peri-operative azithromycin, PLTR or BLTR.",
    ],
    master: {
      heading: "Master revision table - Trachoma",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic follicular **keratoconjunctivitis** from repeated **C. trachomatis A, B, Ba, C** infection; leading infectious cause of blindness."],
        ["Burden", "About 100 million in endemic districts, 1.9 million visually impaired; India 5% of blindness in 1971, **NTS 2014-17 TF 0.7%**, **WHO validated elimination Oct 2024**."],
        ["Transmission and risk", "Eyes, fingers, fomites, **Musca sorbens** flies; children 1-9 reservoir; women 2-4x more TT; water scarcity, no latrines, unclean faces."],
        ["Pathogenesis", "Elementary body enters epithelium, reticulate body replicates; repeated infection, follicles, fibrosis, **tarsal scarring, entropion, trichiasis**, corneal opacity."],
        ["WHO grading", "**TF** 5+ follicles 0.5 mm+; **TI** thickening hiding half deep vessels; **TS** scar; **TT** upper lid lash on globe; **CO** opacity blurring pupil margin."],
        ["MacCallan", "I incipient; II established (IIa follicles, IIb papillae, IIc bacterial); III cicatrising; IV healed."],
        ["Signs", "**Herbert follicles and pits**, **Arlt line**, superior pannus, trichiasis, entropion, tylosis, xerosis, concretions."],
        ["Investigations", "Clinical with 2.5x loupe; Giemsa **HP bodies, Leber cells**; PCR most sensitive; anti-Pgp3 serology for surveillance."],
        ["Differential", "Inclusion conjunctivitis (D-K), adenovirus, toxic follicular, molluscum, VKC; other trichiasis: SJS, pemphigoid, chemical burn."],
        ["Drugs", "**Azithromycin 20 mg/kg single dose (max 1 g)**; tetracycline 1% ointment BD x 6 weeks (infants under 6 months); doxycycline 100 mg BD x 3 weeks in adults."],
        ["Surgery", "**BLTR or PLTR** for TT; epilation for minor TT (under 6 lashes) if surgery refused; azithromycin at surgery; recurrence 10-20%."],
        ["Complications", "Trichiasis, entropion, corneal ulcer, **corneal opacity**, dry eye, chronic dacryocystitis, symblepharon, ptosis."],
        ["SAFE and MDA", "Surgery, Antibiotics, Facial cleanliness, Environment; MDA if TF 5%+ (1, 3 or 5 rounds for 5-9.9, 10-29.9, 30%+)."],
        ["Elimination and programme", "**TF under 5%** (1-9 y), **TT under 0.2%** (15+ y), system for incident TT; NTCP 1963, NPCB 1976, now NPCBVI; Swachh Bharat."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Natural history of trachoma",
        caption: "Childhood reinfection, adult blindness.",
        steps: [
          { label: "Repeated C. trachomatis infection in childhood", detail: "Serovars A, B, Ba, C; flies, fingers, fomites" },
          { label: "TF / TI - active inflammation", detail: "Follicles on upper tarsus, papillae, pannus", tone: "decision" },
          { label: "TS - tarsal scarring", detail: "Arlt line, Herbert pits" },
          { label: "TT - trichiasis and entropion", detail: "Lash touches globe; refer for surgery", tone: "warn" },
          { label: "CO - corneal opacity", detail: "Irreversible visual loss", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "Managing a patient or district with trachoma",
        steps: [
          { label: "Evert upper lid, grade each eye", detail: "2.5x loupe and torch; WHO simplified grades" },
          { label: "TF or TI present?", detail: "Azithromycin 20 mg/kg once, max 1 g; treat family", tone: "decision" },
          { label: "District TF 5% or more in children 1-9?", detail: "Annual MDA: 1, 3 or 5 rounds, then impact survey", tone: "decision" },
          { label: "TT present?", detail: "Refer for BLTR or PLTR; epilation if minor and surgery refused", tone: "warn" },
          { label: "F and E measures", detail: "Face washing, water, latrines, fly control", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Trachoma vs adult inclusion conjunctivitis",
        columns: ["Feature", "Trachoma", "Inclusion conjunctivitis"],
        rows: [
          ["Serovars", "A, B, Ba, C", "D to K"],
          ["Spread", "Eye-to-eye, flies, fomites", "Genital to eye, sexual"],
          ["Follicles", "Upper tarsus, limbus", "Lower fornix"],
          ["Scarring", "Yes - entropion, trichiasis", "Rare"],
          ["Treatment", "Azithromycin single dose, SAFE", "Azithromycin 1 g, treat partner"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Trachoma** is chronic keratoconjunctivitis from repeated Chlamydia trachomatis infection.",
            "It is the **leading infectious cause** of blindness worldwide.",
            "Children aged 1-9 are the **reservoir**; blinding scarring appears in adults.",
            "**India** was validated by WHO as having eliminated trachoma in October 2024.",
            "Elimination needs **TF under 5%** in children and **TT under 0.2%** in adults.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Caused by **serovars A, B, Ba and C**; D-K cause inclusion conjunctivitis.",
            "Spread by fingers, towels and the fly **Musca sorbens**.",
            "Risks: water scarcity, no latrine, crowding and **unclean faces**.",
            "Women get trichiasis **2-4 times** more often than men.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Elementary body enters cells; **reticulate body** replicates in an inclusion.",
            "Repeated infection causes follicles, then **subepithelial fibrosis**.",
            "Scar contraction rolls the lid in: **entropion and trichiasis**.",
            "Lashes abrade the cornea, causing ulcers and **corneal opacity**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**TF**: five or more follicles, each 0.5 mm or more, on central upper tarsus.",
            "**TI**: thickening hides over half the deep tarsal vessels.",
            "**TS**: visible white scar lines on the tarsus.",
            "**TT**: an upper lid lash touches the globe, or recent epilation.",
            "**CO**: corneal opacity blurs part of the pupil margin.",
            "MacCallan stages I to IV are still asked in viva.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Children: mild redness, discharge and grittiness, often few symptoms.",
            "Adults: foreign-body sensation, watering, photophobia and **falling vision**.",
            "**Herbert pits** and **Arlt line** are pathognomonic signs.",
            "Superior **pannus** lies between epithelium and Bowman layer.",
            "Count lashes touching the globe: **fewer than 6** is minor TT.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Inclusion conjunctivitis**: sexually active adult, lower fornix follicles, no scarring.",
            "**Adenovirus**: acute, watery, tender preauricular node.",
            "**VKC**: itch with giant cobblestone papillae, not follicles.",
            "Other trichiasis: **SJS, pemphigoid**, chemical burn; no Herbert pits.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical** in endemic areas, with a 2.5x loupe.",
            "Giemsa smear shows **HP inclusion bodies** and Leber cells.",
            "**PCR** on a conjunctival swab is the most sensitive test.",
            "Anti-Pgp3 serology tracks transmission after elimination.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Azithromycin 20 mg/kg** once, maximum 1 g, for active trachoma.",
            "**Tetracycline 1% ointment** twice daily for 6 weeks in infants under 6 months.",
            "District MDA when TF is **5% or more**: 1, 3 or 5 annual rounds.",
            "Teach daily **face washing** and separate towels; never give steroid drops.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Every TT patient is offered **lid surgery**: BLTR or PLTR.",
            "**Epilation** is acceptable for minor TT if surgery is refused.",
            "Give azithromycin at surgery; recurrence is about **10-20%**.",
            "Fix dacryocystitis by **DCR** before cataract surgery.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Trichiasis, entropion, **corneal ulcer** and opacity cause blindness.",
            "Dry eye, symblepharon, ptosis and **chronic dacryocystitis** also occur.",
            "Refer same day for **corneal ulcer or hypopyon**.",
            "Refer every **lash touching the cornea** for surgery.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in trachoma",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Azithromycin", "20 mg/kg orally, max 1 g", "Single dose; annual MDA", "GI upset; caution under 6 months"],
            ["Tetracycline 1% ointment", "Both eyes twice daily", "6 weeks", "Stinging, blur, poor compliance"],
            ["Doxycycline", "100 mg orally twice daily", "3 weeks (adults)", "Avoid in pregnancy and under 8 years"],
            ["Carboxymethylcellulose 0.5%", "1 drop 4 times daily", "Long term", "Brief blur"],
          ],
        },
        {
          heading: "WHO simplified grading",
          columns: ["Grade", "Definition", "Action"],
          rows: [
            ["TF", "5+ follicles, each 0.5 mm+, upper tarsus", "Azithromycin; MDA if 5%+"],
            ["TI", "Thickening hides half the deep vessels", "Azithromycin; family treatment"],
            ["TS", "Visible tarsal scarring", "Watch for TT"],
            ["TT", "Upper lid lash touches globe", "Lid surgery"],
            ["CO", "Opacity blurs pupil margin", "Refer; prevent progression"],
          ],
        },
        {
          heading: "SAFE strategy",
          columns: ["Component", "Action", "Target"],
          rows: [
            ["Surgery", "BLTR or PLTR, epilation", "TT under 0.2% in adults"],
            ["Antibiotics", "Azithromycin MDA", "TF under 5% in children"],
            ["Facial cleanliness", "Daily face washing", "Clean faces"],
            ["Environment", "Water, latrines, fly control", "Break transmission"],
          ],
        },
      ],
      remember: [
        "**FISTO**: Follicles, Intense, Scarring, Trichiasis, Opacity.",
        "**SAFE**: Surgery, Antibiotics, Facial cleanliness, Environment.",
        "TF needs **five** follicles, not three.",
        "**Herbert pits** and **Arlt line** are pathognomonic.",
        "A, B, Ba, C trachoma; D-K inclusion; L1-L3 LGV.",
        "India: WHO validation of elimination in **October 2024**.",
        "Trachoma blinds by **scarring**, not by infection itself.",
      ],
    },
  },
  "eye-ent-proptosis-thyroid-eye": {
    checked: "2026-10",
    updated: [
      "EUGOGO 2021: IV methylprednisolone 4.5 g plus mycophenolate 24 weeks first line for active moderate-to-severe TED.",
      "ATA/ETA consensus 2022: teprotumumab preferred where proptosis and diplopia dominate; IV steroids for soft tissue disease.",
      "FDA 2023: teprotumumab label extended regardless of activity; hearing impairment warning and audiometry.",
      "EUGOGO 2021: selenium only for mild TED; statins may be considered; RAI steroid prophylaxis regimen.",
      "ETA 2018: long-term antithyroid drugs acceptable in Graves patients with active TED.",
    ],
    master: {
      heading: "Master revision table - Proptosis and thyroid eye disease",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Proptosis = globe forward beyond rim; **Hertel above about 20 mm or asymmetry over 2 mm**; TED = autoimmune orbitopathy, commonest cause in adults."],
        ["Burden", "TED in **25-50% of Graves**, severe 3-5%; 16/100,000 women and 3/100,000 men yearly; 90% with Graves, 5% euthyroid."],
        ["Risk factors", "**Smoking** (2-8x), radioiodine (15% worsen), hypothyroidism after treatment, high TRAb, older men, high cholesterol."],
        ["Pathogenesis", "TRAb activate **TSHR/IGF-1R** on orbital fibroblasts: hyaluronan, fat, muscle swelling (**I'M SLow**); apex crowding causes optic neuropathy; Rundle curve."],
        ["Signs", "**Dalrymple** (retraction), **von Graefe** (lid lag), Stellwag, Kocher, Joffroy, Mobius, Rosenbach, Enroth, Gifford; proptosis, diplopia, exposure."],
        ["Activity", "**CAS 7 items**: 2 pain, 2 redness, 3 swelling; **3 or more = active**; follow-up out of 10."],
        ["Severity", "EUGOGO **mild**, **moderate-to-severe** (retraction 2 mm+, proptosis 3 mm+ above normal, diplopia), **sight-threatening** (DON, corneal breakdown)."],
        ["Other causes", "Children: **orbital cellulitis**, dermoid, haemangioma, rhabdomyosarcoma, glioma, neuroblastoma. Adults: cavernous malformation, lymphoma, CCF, pseudotumour, mucocele, metastases."],
        ["Investigations", "TSH, FT4, FT3, **TRAb**; CT orbit (**bellies enlarged, tendons spared**); MRI STIR; fields, colour vision, VEP; pre-steroid LFT, hepatitis, glucose."],
        ["General care", "Euthyroid, **stop smoking**, lubricants, head-up sleep, prisms; **selenium 100 mcg BD x 6 months** for mild."],
        ["Active moderate-severe", "**IVMP 500 mg weekly x 6 then 250 mg x 6 (4.5 g) + mycophenolate 24 weeks**; or teprotumumab 10 then 20 mg/kg 3-weekly x 8; second line RT, rituximab, tocilizumab."],
        ["Sight-threatening", "**IVMP 0.5-1 g x 3 days**, repeat week 2; **decompress if no response at 2 weeks**; tarsorrhaphy for exposure."],
        ["Inactive disease", "Surgery after 6 months stable: **decompression, then squint, then lids**."],
        ["Referral", "Same day: vision or colour loss, RAPD, corneal ulcer, subluxation. Urgent: active moderate-severe TED, unilateral proptosis without thyroid disease."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing a patient with proptosis",
        steps: [
          { label: "True proptosis?", detail: "Hertel above about 20 mm or asymmetry over 2 mm; exclude pseudoproptosis", tone: "decision" },
          { label: "Acute, painful, febrile?", detail: "Orbital cellulitis: admit, IV antibiotics, CT", tone: "warn" },
          { label: "Pulsatile with bruit?", detail: "Carotid-cavernous fistula: angiography", tone: "warn" },
          { label: "Lid retraction, lid lag, thyroid symptoms?", detail: "TSH, FT4, TRAb; CT orbit", tone: "decision" },
          { label: "No thyroid evidence", detail: "Contrast CT/MRI for tumour; biopsy as needed" },
          { label: "Check optic nerve every visit", detail: "Acuity, colour vision, RAPD, fields", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for thyroid eye disease",
        steps: [
          { label: "All patients", detail: "Euthyroid, stop smoking, lubricants, head-up sleep", tone: "good" },
          { label: "Mild TED", detail: "Selenium 100 micrograms BD for 6 months; watch" },
          { label: "Active moderate-to-severe", detail: "IVMP 4.5 g over 12 weeks + mycophenolate 24 weeks; or teprotumumab", tone: "decision" },
          { label: "Second line", detail: "Repeat IVMP, radiotherapy 20 Gy, rituximab, tocilizumab, cyclosporine" },
          { label: "Sight-threatening", detail: "IVMP 0.5-1 g x 3 days; decompress if no response at 2 weeks", tone: "warn" },
          { label: "Inactive, stable 6 months", detail: "Decompression, then squint, then lid surgery" },
        ],
      },
      {
        kind: "compare",
        heading: "TED vs orbital pseudotumour vs orbital cellulitis",
        columns: ["Feature", "Thyroid eye disease", "Orbital pseudotumour", "Orbital cellulitis"],
        rows: [
          ["Onset", "Weeks to months", "Acute, days", "Acute, hours to days"],
          ["Pain", "Ache, mild", "Marked", "Marked, with fever"],
          ["Laterality", "Bilateral, may be asymmetric", "Usually unilateral", "Unilateral"],
          ["CT muscles", "Bellies enlarged, tendons spared", "Tendon involved", "Sinusitis, abscess"],
          ["Treatment", "Activity- and severity-based", "Oral steroids, dramatic response", "IV antibiotics, drainage"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Proptosis** is forward displacement of the globe; Hertel above about 20 mm.",
            "Asymmetry of **over 2 mm** between eyes is abnormal.",
            "**Thyroid eye disease** is the commonest cause of proptosis in adults.",
            "TED affects **25-50%** of Graves patients; 3-5% are sight-threatening.",
            "In children, the commonest unilateral cause is **orbital cellulitis**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Smoking** is the strongest modifiable risk factor for TED.",
            "**Radioiodine** worsens TED in about 15%, especially smokers.",
            "Post-treatment **hypothyroidism** and high TRAb also worsen TED.",
            "Other causes: cellulitis, pseudotumour, **carotid-cavernous fistula**, tumours, mucocele.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "TRAb stimulate **TSH and IGF-1 receptors** on orbital fibroblasts.",
            "Fibroblasts make **hyaluronan** and fat; muscles swell.",
            "Muscles affected in order: **I'M SLow** (inferior, medial, superior, lateral).",
            "Apex crowding compresses the optic nerve: **dysthyroid optic neuropathy**.",
            "Active phase lasts **6-18 months**, then becomes inactive and fibrotic.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**CAS**: 7 items; 3 or more means active disease.",
            "CAS items: 2 pain, 2 redness, 3 swelling (lid, chemosis, caruncle).",
            "**EUGOGO**: mild, moderate-to-severe, sight-threatening.",
            "**NOSPECS**: No signs, Only signs, Soft tissue, Proptosis, EOM, Cornea, Sight.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Dalrymple**: lid retraction; **von Graefe**: lid lag on downgaze.",
            "Stellwag, Kocher, Joffroy, Mobius and Rosenbach are other eponyms.",
            "Diplopia on upgaze from a tight **inferior rectus**.",
            "Washed-out colours or **RAPD** mean optic neuropathy, even with mild proptosis.",
            "Pulsation with bruit suggests **carotid-cavernous fistula**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**TSH, FT4, FT3** and TRAb (positive in over 90% of Graves).",
            "**CT orbit**: muscle bellies enlarged, tendons spared.",
            "**MRI STIR** shows active muscle oedema.",
            "Fields, colour vision and VEP for optic neuropathy.",
            "Before IV steroids: liver tests, hepatitis serology, glucose, BP.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Make the patient **euthyroid** and avoid hypothyroidism.",
            "**Stop smoking**; offer cessation support.",
            "Lubricants by day, gel at night, sunglasses, head-up sleep.",
            "Mild TED: **selenium 100 micrograms** twice daily for 6 months.",
            "RAI in at-risk patients needs **oral prednisolone cover**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Active moderate-to-severe: **IV methylprednisolone 4.5 g** over 12 weeks.",
            "Add **mycophenolate** for 24 weeks (EUGOGO 2021).",
            "**Teprotumumab** 8 infusions; watch glucose and hearing.",
            "Keep cumulative IV steroid **under 8 g** to avoid liver failure.",
            "Inactive disease: **decompression, squint, then lids**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Optic neuropathy**: high-dose IV steroids, decompress if no response in 2 weeks.",
            "**Exposure keratopathy** and corneal ulcer from lagophthalmos.",
            "Globe subluxation needs same-day referral.",
            "Rapid unilateral proptosis in a child suggests **rhabdomyosarcoma**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer all but the mildest TED to a **combined thyroid-eye clinic**.",
            "Any unilateral proptosis without thyroid disease needs **imaging**.",
            "Review active mild TED every **3-6 months** with CAS and colour vision.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in thyroid eye disease",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Selenium", "100 micrograms orally twice daily", "6 months", "Only mild TED"],
            ["IV methylprednisolone", "500 mg weekly x 6, then 250 mg x 6", "12 weeks (4.5 g)", "Liver injury, glucose, BP; under 8 g"],
            ["Mycophenolate", "0.72 g/day sodium salt orally", "24 weeks", "Leucopenia, infection, teratogenic"],
            ["Teprotumumab", "10 mg/kg IV, then 20 mg/kg 3-weekly", "8 infusions", "Hyperglycaemia, hearing loss, teratogenic"],
            ["Prednisolone (RAI cover)", "0.3-0.5 mg/kg/day orally", "Taper over 3 months", "Glucose, weight, bone"],
          ],
        },
        {
          heading: "Clinical Activity Score",
          columns: ["Domain", "Items", "Points"],
          rows: [
            ["Pain", "Retrobulbar pain; pain on eye movement", "2"],
            ["Redness", "Eyelid redness; conjunctival redness", "2"],
            ["Swelling", "Eyelid swelling; chemosis; caruncle inflammation", "3"],
            ["Total", "3 or more out of 7 = active", "7"],
          ],
        },
        {
          heading: "Causes of proptosis by age",
          columns: ["Group", "Children", "Adults"],
          rows: [
            ["Commonest", "Orbital cellulitis", "Thyroid eye disease"],
            ["Benign mass", "Dermoid, capillary haemangioma", "Cavernous venous malformation, pleomorphic adenoma"],
            ["Malignant", "Rhabdomyosarcoma, neuroblastoma, leukaemia", "Lymphoma, metastases"],
            ["Vascular", "Lymphatic malformation", "Carotid-cavernous fistula, varix"],
          ],
        },
      ],
      remember: [
        "**I'M SLow**: inferior, medial, superior, lateral rectus.",
        "CT: **bellies enlarged, tendons spared** in TED.",
        "**CAS 3/7** = active; only active disease responds to steroids.",
        "Surgery order: **decompression, squint, lids**.",
        "**NOSPECS** for viva; CAS plus EUGOGO for practice.",
        "Mild proptosis does not exclude **optic neuropathy**: check colour vision.",
        "IV methylprednisolone cumulative dose **under 8 g**.",
      ],
    },
  },
  "eye-ent-periorbital-swelling": {
    checked: "2026-10",
    updated: [
      "NICE NG141 2019: urgent hospital referral for orbital or severe periorbital cellulitis.",
      "ECMM/MSG-ERC 2019 mucormycosis guideline: liposomal amphotericin B first line, early debridement.",
      "ICMR/MoHFW 2021 advisory: COVID-associated mucormycosis - glucose control, judicious steroids, early endoscopy.",
      "Paediatric practice (Nelson 22e, 2024): add vancomycin or clindamycin for severe disease where MRSA is common.",
      "PCV nationwide in UIP from 2021, adding to Hib (pentavalent, 2011) in preventing sinogenic orbital infection.",
    ],
    master: {
      heading: "Master revision table - Periorbital swelling and orbital cellulitis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Preseptal** = infection anterior to orbital septum; **orbital** = posterior to septum; periorbital swelling is a sign with many causes."],
        ["Burden", "Preseptal 80-90%, under 5 years; orbital in older children; **commonest cause of unilateral proptosis in children**; 45,000+ mucormycosis cases in India 2021."],
        ["Causes of swelling", "Infective (stye, dacryocystitis, cellulitis, HZO), allergic (**angioedema**), systemic (**nephrotic, GN, myxoedema**), trauma, tumours (**dermoid**), TED, dermatomyositis."],
        ["Source and organisms", "**Ethmoid sinusitis** (60-90%), dental, trauma; S. pneumoniae, S. aureus/MRSA, S. pyogenes, H. influenzae, anaerobes; mucor in diabetics."],
        ["Anatomy", "Septum from arcus marginalis to levator/tarsus; **lamina papyracea**; **valveless ophthalmic veins** to cavernous sinus."],
        ["Chandler", "**I preseptal, II orbital, III subperiosteal abscess, IV orbital abscess, V cavernous sinus thrombosis**."],
        ["Bedside checks", "**Acuity, pupils (RAPD), motility and pain, proptosis, colour vision**; chemosis; any abnormal = orbital; cannot examine = orbital."],
        ["Investigations", "None in simple preseptal; CBC, CRP, culture, glucose; **contrast CT orbit-sinus-brain** for orbital signs or no response 24-48 h; MRI/MRV for CST."],
        ["Preseptal treatment", "**Co-amoxiclav** adult 625 mg TDS, child 40-45 mg/kg/day x 7-10 days; review 24-48 h; admit infants and unwell."],
        ["Orbital treatment", "Admit; **IV ceftriaxone 50-75 mg/kg/day (100 if CNS) + metronidazole**; vancomycin for MRSA; decongestant; oral step-down to 2-3 weeks total."],
        ["Surgery", "Drain abscess if vision affected, large, non-medial, CNS spread, no response 48-72 h; **lateral canthotomy** for compartment syndrome."],
        ["Mucormycosis", "Glucose control, stop steroids, **liposomal amphotericin B 5 mg/kg/day**, radical debridement; step-down isavuconazole/posaconazole."],
        ["Complications", "Visual loss, abscess, **cavernous sinus thrombosis**, meningitis, brain abscess, subdural empyema, Pott puffy tumour, sepsis."],
        ["Dermoid", "Choristoma at **frontozygomatic suture**, painless, firm, mobile, from infancy; CT if deep; complete excision without rupture."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with a swollen eyelid",
        steps: [
          { label: "Examine: acuity, pupils, motility, proptosis, colour", detail: "Retract lids if needed", tone: "decision" },
          { label: "All normal, well child over 1 year", detail: "Preseptal: oral co-amoxiclav, review 24-48 h", tone: "good" },
          { label: "Any orbital sign or cannot examine", detail: "Admit, IV ceftriaxone + metronidazole", tone: "warn" },
          { label: "Contrast CT orbit, sinuses, brain", detail: "Abscess? Intracranial spread?", tone: "decision" },
          { label: "Abscess with visual threat or no response 48-72 h", detail: "Drain with ENT", tone: "warn" },
          { label: "Improving 24-48 h", detail: "Oral co-amoxiclav to complete 2-3 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Chandler stages and escalation",
        steps: [
          { label: "I - Preseptal cellulitis", detail: "Oral antibiotics; IV if infant or toxic" },
          { label: "II - Orbital cellulitis", detail: "Admit, IV antibiotics, CT", tone: "decision" },
          { label: "III - Subperiosteal abscess", detail: "IV antibiotics; drain if large or vision affected", tone: "warn" },
          { label: "IV - Orbital abscess", detail: "Surgical drainage", tone: "warn" },
          { label: "V - Cavernous sinus thrombosis", detail: "ICU, IV antibiotics, consider anticoagulation", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Causes of periorbital swelling",
        root: "Periorbital swelling",
        arms: [
          { label: "Infective", tone: "warn", steps: ["Stye, chalazion", "Dacryocystitis, dacryoadenitis", "Preseptal and orbital cellulitis", "Mucormycosis, HZO"] },
          { label: "Allergic", steps: ["Angioedema", "Contact dermatitis (hair dye)", "Insect bite"] },
          { label: "Systemic oedema", tone: "decision", steps: ["Nephrotic syndrome", "Acute glomerulonephritis", "Myxoedema", "Heart failure, SVC obstruction"] },
          { label: "Mass or trauma", steps: ["Dermoid cyst", "Haemangioma, rhabdomyosarcoma", "Black eye, orbital fracture", "Raccoon eyes"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Preseptal cellulitis** lies in front of the orbital septum; orbital lies behind it.",
            "Preseptal is far commoner and affects children **under 5 years**.",
            "**Orbital cellulitis** is the commonest cause of unilateral proptosis in children.",
            "India saw over **45,000 mucormycosis** cases in 2021.",
            "**Dermoid cyst** is the commonest orbital tumour of childhood.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Orbital cellulitis usually spreads from **ethmoid sinusitis**.",
            "Preseptal follows skin breaks, stye, dacryocystitis or a cold.",
            "Organisms: pneumococcus, **Staph aureus including MRSA**, Strep pyogenes, anaerobes.",
            "**Mucormycosis**: uncontrolled diabetes, steroids, neutropenia.",
            "Non-infective: **angioedema, nephrotic syndrome**, myxoedema, trauma, tumours.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The **orbital septum** runs from the orbital rim to the levator and tarsus.",
            "Thin **lamina papyracea** lets ethmoid infection reach the orbit.",
            "**Valveless ophthalmic veins** carry infection to the cavernous sinus.",
            "Pus collects under periosteum first: **subperiosteal abscess**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Chandler I**: preseptal cellulitis.",
            "**Chandler II**: orbital cellulitis without abscess.",
            "**Chandler III**: subperiosteal abscess; **IV**: orbital abscess.",
            "**Chandler V**: cavernous sinus thrombosis with bilateral signs.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Check **acuity, pupils, motility, proptosis and colour vision**.",
            "Any abnormality, or an eye you cannot examine, means **orbital** cellulitis.",
            "**Chemosis** and painful eye movement point to orbital disease.",
            "Bilateral morning puffiness suggests **nephrotic syndrome**: dip the urine.",
            "Black nasal eschar in a diabetic means **mucormycosis**.",
            "Dermoid: painless firm mobile lump at the **upper outer orbital rim**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Simple preseptal cellulitis needs **no tests**.",
            "**Contrast CT** orbit, sinuses and brain for any orbital sign.",
            "CT also if no improvement after **24-48 hours** of IV antibiotics.",
            "**MRI with venography** for cavernous sinus thrombosis.",
            "Nasal endoscopy, biopsy and **KOH** for suspected mucormycosis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Preseptal: **oral co-amoxiclav** for 7-10 days and review in 24-48 hours.",
            "Admit **infants under 1 year** and any unwell child.",
            "Orbital: admit, **IV ceftriaxone plus metronidazole**.",
            "Add **vancomycin** for suspected MRSA or severe disease.",
            "Check vision and pupils **every 2-4 hours** at first.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Drain** an abscess if vision falls, it is large, or no response at 48-72 hours.",
            "Small medial abscess in a child under 9 may settle on antibiotics.",
            "**Lateral canthotomy** for orbital compartment syndrome.",
            "Mucormycosis: **liposomal amphotericin B** and radical debridement.",
            "Step down to oral co-amoxiclav for **2-3 weeks** in total.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Visual loss** from optic nerve compression or ischaemia.",
            "**Cavernous sinus thrombosis**: bilateral signs, cranial nerve palsies, sepsis.",
            "Meningitis, **brain abscess** and subdural empyema can kill.",
            "Mucormycosis mortality is about **30-50%**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in periorbital and orbital cellulitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Co-amoxiclav (oral)", "Adult 625 mg TDS; child 40-45 mg/kg/day in 3 doses", "7-10 days", "Diarrhoea, rash, cholestasis"],
            ["Ceftriaxone IV", "50-75 mg/kg/day; 100 mg/kg/day if CNS", "Until improving 24-48 h", "Biliary sludge; not with IV calcium in neonates"],
            ["Metronidazole IV", "7.5 mg/kg (adult 500 mg) 8-hourly", "With ceftriaxone", "Metallic taste, disulfiram reaction"],
            ["Vancomycin IV", "15 mg/kg 6-8 hourly", "MRSA or severe disease", "Nephrotoxicity; monitor levels"],
            ["Liposomal amphotericin B", "5 mg/kg/day IV (10 if CNS)", "Weeks, then azole step-down", "Kidney injury, low potassium"],
          ],
        },
        {
          heading: "Preseptal vs orbital cellulitis",
          columns: ["Feature", "Preseptal", "Orbital"],
          rows: [
            ["Vision and pupils", "Normal", "Reduced, RAPD possible"],
            ["Eye movements", "Full, painless", "Painful, restricted"],
            ["Proptosis and chemosis", "Absent", "Present"],
            ["Source", "Skin, stye, URTI", "Ethmoid sinusitis"],
            ["Treatment", "Oral antibiotics", "Admit, IV antibiotics, CT"],
          ],
        },
        {
          heading: "Chandler classification",
          columns: ["Group", "Name", "Action"],
          rows: [
            ["I", "Preseptal cellulitis", "Oral antibiotics"],
            ["II", "Orbital cellulitis", "IV antibiotics, CT"],
            ["III", "Subperiosteal abscess", "IV antibiotics; drain if needed"],
            ["IV", "Orbital abscess", "Surgical drainage"],
            ["V", "Cavernous sinus thrombosis", "ICU care"],
          ],
        },
      ],
      remember: [
        "**Septum** is the dividing line between preseptal and orbital.",
        "**Five checks**: acuity, pupils, motility, proptosis, colour vision.",
        "Cannot examine the eye? Treat as **orbital cellulitis**.",
        "**Chandler**: preseptal, orbital, subperiosteal, orbital abscess, cavernous sinus.",
        "**Lamina papyracea** and valveless veins explain the spread.",
        "**Dermoid** sits at the frontozygomatic suture.",
        "Diabetes plus steroids plus black eschar: **mucor**.",
      ],
    },
  },
};

export default revision;
