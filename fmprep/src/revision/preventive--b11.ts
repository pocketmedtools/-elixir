import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-food-safety-adulteration": {
    checked: "2026-12",
    updated: [
      "Jan Vishwas Act 2026: FSS Act changes in force from 1 October 2026 - section 62 omitted, section 60 term reduced.",
      "FSSAI Licensing Amendment Regulations 2026: registration up to Rs 1.5 crore turnover from 1 April 2026.",
      "FSSAI advisory of 16 April 2026: stricter inspection against calcium carbide ripening.",
    ],
    master: {
      heading: "Food safety and adulteration on one page",
      columns: ["Heading", "What to write"],
      rows: [
        [
          "Definition",
          "Adulterant = anything making food unsafe, sub-standard, misbranded or with extraneous matter",
        ],
        ["Law", "FSS Act 2006 (replaced PFA 1954); FSSAI; rules from 5 August 2011; amended 2023 and 2026"],
        ["Officers", "Commissioner of Food Safety, Designated Officer, Food Safety Officer, Food Analyst (14 days)"],
        [
          "Key sections",
          "35 notification; 40 purchaser's test; 51 sub-standard; 52 misbranded; 59 unsafe; 65 compensation",
        ],
        ["Types", "Intentional, incidental, metallic; plus natural toxicants"],
        [
          "Key tests",
          "Iodine blue = starch; HCl magenta = metanil yellow; nitric acid orange-red = argemone; Baudouin crimson = vanaspati",
        ],
        ["Epidemic dropsy", "Argemone oil, sanguinarine: leg oedema, erythema, diarrhoea, heart failure, glaucoma"],
        ["Lathyrism", "Khesari dal, BOAA: irreversible spastic paraparesis, normal sensation"],
        ["Other toxins", "Lead chromate, TOCP neuropathy, aflatoxin and HCC, pyrrolizidine VOD"],
        ["Treatment", "Stop the food, ORS, treat the toxidrome, tonometry in dropsy, chelate high lead"],
        [
          "Outbreak",
          "Case definition, epidemic curve, food-specific attack rates, samples, notify IDSP and food officer",
        ],
        ["Prevention", "WHO five keys; HACCP seven principles; danger zone 5-60 degrees C; labelled food"],
        ["India data", "2023-24: 33,808 of 170,513 samples (19.8%) non-conforming"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From suspicion to action: illness after shared food",
        steps: [
          {
            label: "Two or more people ill after one food",
            detail: "Ask food, place, time, onset, who else ate",
            tone: "neutral",
          },
          {
            label: "Time of onset?",
            detail: "1-6 h toxin; 6-72 h infection; minutes chemical; weeks argemone or lead",
            tone: "decision",
          },
          {
            label: "Look for a toxidrome or danger sign",
            detail: "Miosis, cyanosis, paralysis, shock, heart failure: admit",
            tone: "warn",
          },
          {
            label: "Stop the food and seal a sample",
            detail: "Keep label, batch number and bill",
            tone: "neutral",
          },
          {
            label: "Send stool, vomitus, blood and food",
            detail: "Before antibiotics; keep cold",
            tone: "neutral",
          },
          {
            label: "Notify",
            detail: "District surveillance unit and Designated Officer",
            tone: "neutral",
          },
          {
            label: "Food-specific attack rates, recall, health education",
            detail: "Highest risk ratio names the vehicle",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing epidemic dropsy",
        steps: [
          {
            label: "Stop the oil for the whole household",
            detail: "Send the oil for the nitric acid test and chromatography",
            tone: "warn",
          },
          {
            label: "Rest, protein-rich diet, vitamins",
            detail: "No specific antidote exists",
            tone: "neutral",
          },
          {
            label: "Treat oedema and heart failure",
            detail: "Furosemide 20-40 mg; watch potassium",
            tone: "neutral",
          },
          {
            label: "Tonometry in every patient",
            detail: "Glaucoma is open-angle and often painless",
            tone: "warn",
          },
          {
            label: "Lower eye pressure",
            detail: "Timolol 0.5% twice daily; acetazolamide 250 mg up to four times daily",
            tone: "neutral",
          },
          {
            label: "Surgery if pressure stays high; follow vision",
            detail: "Refer to ophthalmology early",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Non-compliant food under the FSS Act",
        root: "Food sample fails the standard",
        arms: [
          {
            label: "Sub-standard",
            tone: "neutral",
            steps: ["Below the standard, not harmful", "Penalty up to Rs 5 lakh", "Adjudicating Officer"],
          },
          {
            label: "Misbranded",
            tone: "neutral",
            steps: ["False or misleading label", "Penalty up to Rs 3 lakh", "Adjudicating Officer"],
          },
          {
            label: "Unsafe",
            tone: "warn",
            steps: ["Injurious to health", "Section 59: prison and fine, up to life if death", "Court"],
          },
          {
            label: "Extraneous matter",
            tone: "neutral",
            steps: ["Stones, husk, straw", "Penalty up to Rs 1 lakh"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Adulterant**: material that makes food unsafe, sub-standard, misbranded or containing extraneous matter.",
            "**Law**: Food Safety and Standards Act 2006; it replaced the PFA Act 1954.",
            "**FSSAI** sets standards; state Commissioners of Food Safety enforce them.",
            "In 2023-24, **19.8%** of tested Indian samples were non-conforming.",
            "Non-conforming does not mean poisonous; it includes sub-standard and misbranded food.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Economic gain** is the main reason for adulteration.",
            "**Intentional**: water, starch, dyes, vanaspati, brick powder.",
            "**Incidental**: pesticides, larvae, rodent droppings.",
            "**Metallic**: lead, arsenic, mercury, tin.",
            "Loose, unlabelled food and festival demand raise the risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Sanguinarine** blocks sodium-potassium ATPase and makes capillaries leak.",
            "**BOAA** is a glutamate analogue that kills corticospinal neurons.",
            "**Lead** blocks haem synthesis and harms the child's brain.",
            "**TOCP** causes a delayed neuropathy after 1-3 weeks.",
            "**Aflatoxin** acts with hepatitis B to cause liver cancer.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Sub-standard**: below standard but not harmful; fine up to Rs 5 lakh.",
            "**Misbranded**: false label; fine up to Rs 3 lakh.",
            "**Unsafe**: injurious; section 59, up to life imprisonment if a consumer dies.",
            "**Section 40** lets a buyer have food analysed.",
            "**Section 65** gives at least Rs 5 lakh compensation for death.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Epidemic dropsy**: family cluster, swollen red legs, diarrhoea, breathlessness, glaucoma.",
            "**Lathyrism**: stiff scissoring gait with normal sensation and sphincters.",
            "**Lead**: colic, constipation, anaemia, poor school performance, wrist drop.",
            "**Dhatura**: dilated pupils, dry skin, delirium.",
            "**Organophosphate**: small pupils, secretions, fasciculation.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Iodine** blue means starch.",
            "**Hydrochloric acid** magenta means metanil yellow.",
            "**Nitric acid** orange-red means argemone oil; chromatography confirms.",
            "**Baudouin test** crimson means vanaspati.",
            "Home tests raise suspicion; an accredited laboratory gives legal proof.",
            "Check **eye pressure** in every dropsy patient.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop the food** for everyone and seal a sample with its label.",
            "Give **ORS**; add zinc for 14 days in children.",
            "Treat dropsy with rest, protein, cautious furosemide and glaucoma drugs.",
            "Lathyrism has **no cure**: physiotherapy, antispastic drugs and aids.",
            "Give **atropine** for cholinergic signs and **methylene blue** for symptomatic methaemoglobinaemia.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Admit shock, paralysis, cyanosis, heart failure, encephalopathy or bloody stool with fever.",
            "**Notify** the surveillance unit and the Designated Officer for any cluster.",
            "Repeat eye pressure and vision checks after dropsy.",
            "Recheck blood lead after removing the source.",
          ],
        },
        {
          title: "Prevention",
          points: [
            "**WHO five keys**: clean, separate, cook, safe temperature, safe water and raw materials.",
            "Danger zone is **5-60 degrees C**; cook to 70 degrees C.",
            "**HACCP** controls hazards during production, in seven steps.",
            "Buy sealed, labelled food with an FSSAI number.",
            "**Ethylene up to 100 ppm** is allowed for ripening; calcium carbide is banned.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**1 October 2026**: section 62 omitted; section 60 maximum term cut to three months.",
            "**1 April 2026**: registration now covers turnover up to Rs 1.5 crore.",
            "**April 2026**: FSSAI ordered stricter action on calcium carbide.",
            "**Trans fat** limit is 2% since January 2022.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["ORS", "200-400 mL oral after each stool (adult)", "Until diarrhoea stops", "Not in shock or ileus"],
            ["Zinc", "20 mg oral daily (10 mg at 2-6 months)", "14 days", "Vomiting"],
            ["Furosemide", "20-40 mg oral or IV", "By oedema", "Hypokalaemia"],
            ["Timolol 0.5%", "1 drop twice daily", "Until pressure controlled", "Asthma, heart block"],
            ["Acetazolamide", "250 mg oral up to four times daily", "Short term", "Sulfa allergy, stones"],
            ["Atropine", "1-3 mg IV, double every 5 minutes", "Until chest clear", "Delirium, ileus"],
            ["Methylene blue", "1-2 mg/kg IV over 5 minutes", "Repeat once if needed", "G6PD deficiency, SSRIs"],
            ["Succimer", "10 mg/kg oral 8-hourly, then 12-hourly", "5 days, then 14 days", "Neutropenia, rash"],
          ],
        },
        {
          heading: "Adulterant and test",
          columns: ["Food", "Adulterant", "Test"],
          rows: [
            ["Milk, paneer", "Starch", "Iodine blue"],
            ["Dal, turmeric", "Metanil yellow", "HCl magenta"],
            ["Mustard oil", "Argemone oil", "Nitric acid orange-red"],
            ["Ghee", "Vanaspati", "Baudouin crimson"],
            ["Turmeric", "Lead chromate", "Yellow streaks in water; laboratory lead test"],
            ["Vegetables", "Malachite green", "Green stain on paraffin cotton"],
          ],
        },
        {
          heading: "Dropsy versus its mimics",
          columns: ["Feature", "Epidemic dropsy", "Wet beriberi", "Nephrotic syndrome"],
          rows: [
            ["Cause", "Argemone oil", "Thiamine deficiency", "Glomerular disease"],
            ["Cluster", "Household", "Shared poor diet", "None"],
            ["Skin", "Red, warm, tender", "Warm", "Pale"],
            ["Eye", "Glaucoma", "Normal", "Normal"],
            ["Key test", "Oil test, tonometry", "Response to thiamine", "Heavy proteinuria"],
          ],
        },
      ],
      remember: [
        "**Mustard oil + swollen legs + glaucoma** = argemone.",
        "**Dal + stiff legs + normal sensation** = lathyrism.",
        "Sections **35-40-59-65**: notify, test, punish, compensate.",
        "Iodine for starch, HCl for metanil yellow, nitric acid for argemone.",
        "First act in a cluster: **stop the food, seal the sample, notify**.",
        "HACCP prevents; sampling only detects.",
        "PFA 1954 is history; write **FSS Act 2006**.",
      ],
    },
  },
  "preventive-noise-radiation": {
    checked: "2026-12",
    updated: [
      "SHANTI Act 2025: Atomic Energy Act 1962 repealed; AERB gains statutory status; draft rules issued in 2026.",
      "OSH (Central) Rules 2026 notified on 8 May 2026: free yearly medical check for listed workers over 40.",
      "WHO 2022 venue standard: maximum average sound level 100 dB.",
    ],
    master: {
      heading: "Noise and radiation hazards on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Noise definition", "Unwanted sound; dB is logarithmic, 3 dB doubles the energy"],
        ["Auditory effects", "Temporary shift, permanent sensorineural loss, acoustic trauma, tinnitus"],
        ["Audiogram", "Bilateral notch at 4 kHz, recovery at 8 kHz"],
        ["Non-auditory effects", "Annoyance, poor sleep, raised BP, heart disease, accidents"],
        ["Noise limits", "Residential 55/45, silence 50/40, commercial 65/55, industrial 75/70 dB(A) day/night"],
        ["Noise control", "Source, enclosure, rotation, ear protection, yearly audiometry"],
        ["Radiation types", "Ionising: X, gamma, alpha, beta, neutron; non-ionising: UV, infrared, radiofrequency"],
        ["Units", "Gray = absorbed dose; sievert = harm-weighted dose; becquerel = activity"],
        ["Effects", "Tissue reactions have a threshold; stochastic effects do not"],
        ["ARS", "Marrow 0.7-10 Gy; gut over 10 Gy; CNS over 50 Gy"],
        ["Protection", "Justify, optimise, limit; time, distance, shielding"],
        ["AERB limits", "Worker 20 mSv average and 30 mSv maximum a year; public 1 mSv"],
        ["Accident care", "Save life, remove clothes, wash, lymphocyte counts, G-CSF, notify AERB"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hearing loss in a noise-exposed worker",
        steps: [
          {
            label: "Ask exposure, protection, tinnitus, drugs",
            detail: "Must he shout at arm's length?",
            tone: "neutral",
          },
          {
            label: "Otoscopy, Rinne and Weber",
            detail: "Drum normal; Rinne positive both sides",
            tone: "neutral",
          },
          {
            label: "Audiometry after 12 h (NIOSH) or 14 h (OSHA) of quiet",
            detail: "Compare with the baseline record",
            tone: "neutral",
          },
          {
            label: "Notch at 4 kHz, both ears equal?",
            detail: "Yes: noise loss. No: find another cause",
            tone: "decision",
          },
          {
            label: "One-sided or sudden loss",
            detail: "Urgent ENT; steroids and MRI as indicated",
            tone: "warn",
          },
          {
            label: "Control noise at source; add ear protection",
            detail: "Repeat audiometry yearly",
            tone: "neutral",
          },
          {
            label: "Hearing aid, counselling, notification",
            detail: "Loss stops progressing when exposure stops",
            tone: "good",
          },
        ],
      },
      {
        kind: "flow",
        heading: "Person exposed in a radiation accident",
        steps: [
          {
            label: "Treat airway, bleeding and shock first",
            detail: "Do not delay care for decontamination",
            tone: "warn",
          },
          {
            label: "Remove clothes, wash, survey again",
            detail: "Removing clothes clears up to about 90%",
            tone: "neutral",
          },
          {
            label: "Record time of first vomiting",
            detail: "Under 2 hours suggests a high dose",
            tone: "neutral",
          },
          {
            label: "Serial lymphocyte count for 48 hours",
            detail: "Below 1000 per microlitre: severe exposure",
            tone: "decision",
          },
          {
            label: "Give G-CSF and supportive care",
            detail: "Irradiated blood, antibiotics, antiemetics, fluids",
            tone: "neutral",
          },
          {
            label: "Specific agent only for its isotope",
            detail: "Iodine: KI; caesium: Prussian blue; plutonium: DTPA",
            tone: "neutral",
          },
          {
            label: "Transfer, notify AERB, long-term cancer follow-up",
            detail: "Cordon the source; never touch it",
            tone: "good",
          },
        ],
      },
      {
        kind: "compare",
        heading: "Tissue reaction versus stochastic effect",
        columns: ["Point", "Tissue reaction", "Stochastic effect"],
        rows: [
          ["Threshold", "Yes", "No"],
          ["Rises with dose", "Severity", "Probability"],
          ["Example", "Burn, cataract", "Leukaemia, cancer"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Noise** is unwanted sound; a **3 dB** rise doubles its energy.",
            "**Radiation** is ionising when it can remove electrons from atoms.",
            "**Gray** measures absorbed dose; **sievert** measures dose weighted for harm.",
            "Natural background radiation averages about **2.4 mSv a year**.",
            "**Mayapuri 2010**: cobalt-60 in a scrap shop; seven injured, one died.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Occupational noise**: looms, forging, drills, tractors, engines.",
            "**Community noise**: traffic, horns, firecrackers, loudspeakers, earphones.",
            "Age, smoking, diabetes and **ototoxic drugs** increase noise damage.",
            "**Radiation**: imaging, radiotherapy, industrial sources, radon.",
            "**Non-ionising**: sunlight, welding arc, laser, radiofrequency.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Loud sound kills **outer hair cells** in the basal turn; they never regrow.",
            "**Temporary shift** recovers after rest; permanent shift does not.",
            "Radiation breaks **DNA** directly and through free radicals.",
            "**Fast-dividing cells** suffer most: marrow, gut, gonads, lens, fetus.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Tissue reactions** have a threshold; severity rises with dose.",
            "**Stochastic effects** have no assumed threshold; chance rises with dose.",
            "Noise zones day/night: **residential 55/45**, silence 50/40, commercial 65/55, industrial 75/70 dB(A).",
            "Exposure may be **irradiation, external contamination or internal contamination**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Noise: **tinnitus**, muffled hearing after work, poor speech in crowds.",
            "Otoscopy is normal; **Rinne positive** on both sides.",
            "Radiation: **early vomiting**, quiet phase, then infection, bleeding and hair loss.",
            "Painless burn in a scrap worker suggests a **radioactive source**.",
            "**Arc eye**: painful gritty eyes 6-12 hours after welding.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Audiometry** after at least 12 hours (NIOSH) or 14 hours (OSHA) of quiet: 4 kHz notch, recovery at 8 kHz.",
            "**Sound level meter** checks the area; a dosimeter checks the worker.",
            "**Lymphocyte count** every 6-12 hours for 48 hours estimates radiation severity.",
            "**Dicentric assay** is the reference test for biological dose.",
            "**TLD badge** is read every three months.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Noise loss cannot be reversed: **remove exposure**, fit a hearing aid, counsel for tinnitus.",
            "Acute acoustic trauma: early ENT review; **prednisolone** may be tried.",
            "Arc eye: lubricant, antibiotic drops, oral analgesic; no take-home anaesthetic.",
            "Radiation accident: **save life first**, remove clothes, wash, survey.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Marrow syndrome** 0.7-10 Gy: G-CSF, antibiotics, irradiated blood.",
            "**Gut syndrome** over about 10 Gy; **CNS syndrome** over about 50 Gy.",
            "**Potassium iodide** protects only the thyroid, only from radioiodine.",
            "**Prussian blue** for caesium; **DTPA** for plutonium.",
            "Inform **AERB** and the district authority.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: under 50-100 mGy there is no proven malformation risk; do not terminate.",
            "**8-15 weeks** is the period of highest risk for intellectual disability.",
            "**Children** are more radiosensitive; prefer ultrasound or MRI.",
            "Pregnant staff should **declare early** and avoid fluoroscopy.",
          ],
        },
        {
          title: "Prevention and latest updates",
          points: [
            "Noise: control the **source first**; ear plugs come last.",
            "Radiation: **justify, optimise, limit**; use time, distance, shielding.",
            "AERB: worker **20 mSv average, 30 mSv maximum** a year; public 1 mSv.",
            "**SHANTI Act 2025** gives AERB statutory status.",
            "**WHO 2022**: venues should not exceed an average of 100 dB.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone", "1 mg/kg oral daily, maximum 60 mg", "7-14 days, taper", "Hyperglycaemia; weak evidence"],
            [
              "Potassium iodide",
              "Adult 130 mg; child 65 or 32 mg; neonate 16 mg oral",
              "Single dose; repeat on official advice",
              "Thyroid dysfunction",
            ],
            ["Filgrastim", "10 micrograms/kg SC daily", "Until neutrophils recover", "Bone pain"],
            ["Prussian blue", "3 g oral three times daily", "30 days or more", "Constipation"],
            ["DTPA", "1 g IV daily", "By body counting", "Zinc loss"],
            ["Ondansetron", "8 mg oral or IV", "While vomiting", "QT prolongation"],
          ],
        },
        {
          heading: "High-tone hearing loss: differential",
          columns: ["Condition", "Audiogram", "Clue"],
          rows: [
            ["Noise", "4 kHz notch", "Years of exposure"],
            ["Presbycusis", "Smooth slope", "Old age"],
            ["Ototoxicity", "Highest tones first", "Drug history"],
            ["Schwannoma", "One-sided", "Poor speech score"],
          ],
        },
        {
          heading: "Dose limits and ARS",
          columns: ["Item", "Value"],
          rows: [
            ["Worker", "20 mSv a year average; 30 mSv maximum"],
            ["Public", "1 mSv a year"],
            ["Marrow syndrome", "0.7-10 Gy"],
            ["Gut syndrome", "Over about 10 Gy"],
            ["CNS syndrome", "Over about 50 Gy"],
          ],
        },
      ],
      remember: [
        "**85 dB for 8 hours**; halve the time for each 3 dB.",
        "Noise notch **4 kHz**; otosclerosis notch **2 kHz**.",
        "**Time, distance, shielding**: double the distance, quarter the dose.",
        "**Threshold for burns, chance for cancer.**",
        "**Lymphocyte count** is the poor man's dosimeter.",
        "Irradiated patients are **not radioactive**.",
        "KI: **one organ, one element**.",
      ],
    },
  },
  "preventive-elderly-programme": {
    checked: "2026-12",
    updated: [
      "WHO ICOPE handbook, second edition (2025): updated primary-care pathways for intrinsic capacity.",
      "Ayushman Vay Vandana: two years completed on 29 October 2026; cover for all aged 70 and above.",
      "Elderly care delivered through Ayushman Arogya Mandirs with CBAC, mobility grouping and CGA.",
    ],
    master: {
      heading: "NPHCE on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "National programme (2010-11) for health care of people aged 60 and above"],
        ["Legal root", "Section 20, MWPSC Act 2007; National Policy on Older Persons 1999"],
        ["Need", "149 million (10.5%) in 2022; 347 million (20.8%) by 2050"],
        ["Objectives", "Access, early detection, capacity building, referral, convergence"],
        ["Home and sub-centre", "Education, home visits, callipers and aids, caregiver training"],
        ["Ayushman Arogya Mandir", "CBAC, mobility groups, CGA by CHO, Sanjeevini groups"],
        ["PHC", "Weekly clinic by trained Medical Officer"],
        ["CHC", "Twice-weekly clinic, physiotherapy, first referral unit"],
        ["District hospital", "Regular OPD, 10-bed ward"],
        ["Regional Geriatric Centre", "OPD, 30-bed ward, training, research"],
        ["National Centre for Ageing", "AIIMS Delhi and Madras Medical College"],
        ["Linked schemes", "PM-JAY Vay Vandana 70+, Elderline 14567, Rashtriya Vayoshri Yojana"],
        ["Family physician", "CGA, deprescribing, vaccines, caregiver support, coordination"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From the doorstep to the geriatric ward",
        steps: [
          {
            label: "ASHA completes the checklist at home",
            detail: "All residents aged 60 and above",
            tone: "neutral",
          },
          {
            label: "How mobile is the person?",
            detail: "Bed-bound first, then restricted, then mobile",
            tone: "decision",
          },
          {
            label: "CHO does the geriatric assessment",
            detail: "Function, cognition, mood, nutrition, senses",
            tone: "neutral",
          },
          {
            label: "PHC doctor writes the care plan",
            detail: "Weekly geriatric clinic",
            tone: "neutral",
          },
          {
            label: "CHC clinic and physiotherapy",
            detail: "Twice a week; first referral unit",
            tone: "neutral",
          },
          {
            label: "District hospital, 10-bed ward",
            detail: "Delirium, sepsis, fracture, uncontrolled disease",
            tone: "warn",
          },
          {
            label: "Regional Geriatric Centre, then back home",
            detail: "30-bed ward; return with a written plan",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Levels of service under NPHCE",
        steps: [
          {
            label: "Home and sub-centre",
            detail: "Education, visits, aids, support group",
            tone: "neutral",
          },
          {
            label: "PHC",
            detail: "Weekly clinic",
            tone: "neutral",
          },
          {
            label: "CHC",
            detail: "Twice-weekly clinic and rehabilitation",
            tone: "neutral",
          },
          {
            label: "District hospital",
            detail: "Regular OPD and 10 beds",
            tone: "neutral",
          },
          {
            label: "Regional Geriatric Centre",
            detail: "30 beds, training and research",
            tone: "neutral",
          },
          {
            label: "National Centre for Ageing",
            detail: "AIIMS Delhi, Madras Medical College",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Service by mobility",
        root: "Elderly person aged 60 or above",
        arms: [
          {
            label: "Mobile",
            tone: "good",
            steps: ["Clinic visit", "Yearly assessment", "Sanjeevini group and exercise"],
          },
          {
            label: "Restricted mobility",
            tone: "decision",
            steps: ["Home assessment", "Walking aid and physiotherapy", "Home safety"],
          },
          {
            label: "Bed-bound",
            tone: "warn",
            steps: ["Visit first", "Skin care, feeding, turning 2-hourly", "Train and support the caregiver"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**NPHCE** began in 2010-11 for people aged **60 and above**.",
            "Aim: accessible, affordable care and healthy ageing, \"**a society for all ages**\".",
            "Legal root: **section 20, MWPSC Act 2007**.",
            "India had **149 million** elderly in 2022; the share will be 20.8% by 2050.",
            "About **one in four** has difficulty in daily activities in LASI analysis.",
          ],
        },
        {
          title: "Objectives and organisation",
          points: [
            "Give **promotive, preventive, curative and rehabilitative** care near home.",
            "Train health workers and **family caregivers**.",
            "Run with NP-NCD through state and district **NCD cells**.",
            "Tertiary part is **RVJSY**: regional and national centres.",
            "Two **National Centres for Ageing**: AIIMS Delhi and Madras Medical College.",
          ],
        },
        {
          title: "Services at home and sub-centre",
          points: [
            "**ASHA** fills the checklist for every elder.",
            "Visit **bed-bound first**, then restricted, then mobile.",
            "Give health education, **callipers and aids**, and caregiver training.",
            "**CHO** does the Comprehensive Geriatric Assessment.",
            "**Sanjeevini** groups give peer support.",
          ],
        },
        {
          title: "Services at PHC, CHC and above",
          points: [
            "**PHC**: weekly clinic by a trained Medical Officer.",
            "**CHC**: clinic twice a week plus physiotherapy; first referral unit.",
            "**District hospital**: regular OPD and **10-bed** ward.",
            "**Regional Geriatric Centre**: OPD, **30-bed** ward, training and research.",
          ],
        },
        {
          title: "Clinical features to look for",
          points: [
            "Ask about **falls, memory, mood, incontinence, pain, sleep and appetite**.",
            "Illness may show only as **confusion, a fall or not eating**.",
            "**Delirium** comes in hours; dementia in years.",
            "\"Old age\" is never a diagnosis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Timed Up and Go**: 12 seconds or more means fall risk.",
            "**GDS-15**: 5 or more suggests depression; **Mini-Cog** under 3 suggests cognitive loss.",
            "Check **postural BP**, vision, hearing, weight and haemoglobin.",
            "Calculate **eGFR** before renally cleared drugs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Review drugs** at every visit; stop what is not needed.",
            "**Exercise** 150 minutes a week with balance and strength work.",
            "**Protein** 1-1.2 g/kg/day unless advanced CKD.",
            "Provide spectacles, hearing aid, stick, dentures and **vaccines**.",
            "Turn bed-bound patients **every 2 hours**; teach the caregiver.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Admit **delirium, sepsis, stroke, heart attack, hip fracture, unsafe home**.",
            "Avoid restraints and **benzodiazepines**; mobilise early.",
            "Start **discharge planning** on day 1.",
            "Look for **elder abuse** when the story and injury do not match.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Stable: every 3 months; frail: monthly; all: **yearly full assessment**.",
            "Indicators: elders assessed, clinic days, home visits, aids given, staff trained.",
            "Gaps: **vacant posts**, few physiotherapists, weak back-referral.",
            "Family physician keeps **one record and one plan**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Vay Vandana**: PM-JAY cover up to Rs 5 lakh for everyone aged 70 and above.",
            "**WHO ICOPE second edition (2025)** guides primary-care assessment.",
            "Care now runs through **Ayushman Arogya Mandirs**.",
            "Helpline: **Elderline 14567**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg oral 6-8 hourly, maximum 3 g/day if frail", "As needed", "Liver injury"],
            ["Amlodipine", "2.5-5 mg oral daily", "Long term", "Ankle oedema"],
            ["Metformin", "500 mg oral daily, raise slowly", "Long term", "Avoid if eGFR under 30"],
            ["Escitalopram", "5-10 mg oral daily", "At least 6-12 months", "Hyponatraemia, QT"],
            ["Donepezil", "5 mg at night, then 10 mg", "Review benefit", "Bradycardia"],
            ["Tamsulosin", "0.4 mg oral at night", "Review at 4-6 weeks", "Postural fall"],
            ["Lactulose", "15 mL oral once or twice daily", "To soft stool", "Bloating"],
          ],
        },
        {
          heading: "Services by level",
          columns: ["Level", "Clinic", "Beds and extras"],
          rows: [
            ["Sub-centre", "Home visits", "Aids, education"],
            ["PHC", "Weekly", "Camps, medicines"],
            ["CHC", "Twice weekly", "Physiotherapy"],
            ["District hospital", "Regular OPD", "10 beds"],
            ["Regional Geriatric Centre", "Specialist OPD", "30 beds, training"],
          ],
        },
        {
          heading: "Delirium, dementia, depression",
          columns: ["Feature", "Delirium", "Dementia", "Depression"],
          rows: [
            ["Onset", "Hours to days", "Months to years", "Weeks"],
            ["Attention", "Poor", "Good until late", "Mildly low"],
            ["Action", "Admit, find cause", "Memory work-up", "GDS-15, treat"],
          ],
        },
      ],
      remember: [
        "**1-2-10-30**: PHC weekly, CHC twice weekly, district 10 beds, regional 30 beds.",
        "**60** for NPHCE, **70** for Vay Vandana.",
        "Visit order: **bed-bound, restricted, mobile**.",
        "Six capacities: **think, move, eat, see, hear, feel**.",
        "**Start low, go slow** and stop what is not needed.",
        "Write the answer **level by level**.",
        "NPHCE gives **services, not pensions**.",
      ],
    },
  },
};

export default revision;
