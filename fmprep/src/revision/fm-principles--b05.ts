import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-home-visits": {
    checked: "2026-10",
    updated: [
      "Registration of Births and Deaths (Amendment) Act 2023 (in force 1 October 2023): digital death registration; MCCD Form 4A for home deaths unchanged.",
      "BNSS 2023 (in force 1 July 2024): inquest into unnatural death now section 194, replacing CrPC 174.",
      "AGS Beers Criteria 2023 and STOPP/START version 3 (2023) used for the home medicine review.",
      "WHO ICOPE handbook, second edition (2024) for intrinsic capacity screening at home.",
      "NICE NG240 (2024): pre-transfer benzylpenicillin doses for suspected meningococcal disease.",
      "Ayushman Arogya Mandir rename (2023) and Ayushman Vay Vandana PM-JAY cover for all aged 70 and above (October 2024).",
    ],
    master: {
      heading: "Master revision table - home visits in family practice",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Consultation by the family physician or team **in the patient's home** when the patient cannot attend or **the home must be seen**; McWhinney's principle: **see patients in their homes**."],
        ["Epidemiology", "US house calls **40% of encounters (1930s) to under 1% (1980)**; India 104 million aged 60+ (Census 2011); **LASI: 75% chronic disease, 40% disability, 20% mental health problem**."],
        ["Rationale", "Real function, environment, caregiver, diet, medicines; detects **abuse, neglect, non-adherence**; continuity; **death at home**; reaches non-attenders."],
        ["Types", "Acute, assessment, chronic or continuing, **post-discharge within 7 days**, palliative, death visit, programme visits (HBNC, HBYC, TB), **hospital at home**."],
        ["Indications", "Housebound, bedbound, terminally ill, disabled, frail after discharge, falls, suspected neglect; **not convenience**; chest pain, stroke, collapse need **108**, not a visit."],
        ["Assessment", "**INHOMESSS**: Immobility, Nutrition, Home, Other people, Medications (brown bag), Examination, Safety, Spiritual health, Services."],
        ["Doctor's bag", "Stethoscope, BP cuffs, thermometer, **pulse oximeter, glucometer**, torch, otoscope; consumables; drugs: **adrenaline, aspirin, GTN, salbutamol, glucagon, midazolam, benzylpenicillin, furosemide, naloxone**; MCCD Form 4A."],
        ["Bag technique", "Newspaper on a **clean hard surface**, **wash hands before opening**, clean and used items apart, **never return used items**."],
        ["Emergencies", "ABC, glucose, NEWS2 (**7 or more = emergency**); anaphylaxis **adrenaline 0.5 mg IM**; ACS aspirin 300 mg; meningococcal **benzylpenicillin 1.2 g**; call 108."],
        ["Death at home", "Verify over **5 minutes**; natural expected death: **MCCD Form 4A**; register in **21 days**; unnatural death: police under **BNSS s.194**."],
        ["Documentation", "Request and visit times, who present, consent, INHOMESSS, NEWS2, **reconciled medicines**, plan, safety net, next visit; EMR same day; NDPS register; records **3 years**."],
        ["Programme links", "Arogya Mandir **elderly and palliative packages**, NPHCE, NPPC under NP-NCD, HBNC, HBYC, Ni-kshay, **Vay Vandana PM-JAY 70+**."],
        ["Limitations", "Time (3-4 clinic slots), limited equipment, **personal safety**, infection control (BMW Rules 2016), boundaries; preventive visits help only with **multidimensional assessment and follow-up**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Handling a request for a home visit",
        steps: [
          { label: "Request received", detail: "Record time, caller, address, reason" },
          { label: "Telephone triage for red flags", detail: "Chest pain, stroke, collapse, severe breathlessness, seizure", tone: "decision" },
          { label: "Red flag present: call 108 now", detail: "Give first-aid advice; do not delay transfer for a visit", tone: "warn" },
          { label: "No red flag: choose setting", detail: "Urgent visit, planned visit, teleconsult or clinic", tone: "decision" },
          { label: "Visit with checked bag", detail: "Share itinerary; review record first" },
          { label: "INHOMESSS assessment and NEWS2", detail: "NEWS2 7 or more: emergency transfer", tone: "decision" },
          { label: "Plan, safety net, document, follow up", detail: "EMR same day; ASHA or CHO informed", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation of care for a housebound patient",
        steps: [
          { label: "Telephone or teleconsultation", detail: "Stable, no examination needed", tone: "good" },
          { label: "ASHA or nurse home visit", detail: "Vitals, adherence, dressing, feedback to doctor" },
          { label: "Family physician home visit", detail: "INHOMESSS, brown bag review, treatment plan" },
          { label: "Hospital at home", detail: "Daily review, IV therapy, oxygen where a service exists", tone: "decision" },
          { label: "Hospital admission by 108", detail: "NEWS2 7 or more, SpO2 below 90%, caregiver collapse", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Clinic, teleconsultation and home visit",
        columns: ["Feature", "Clinic", "Teleconsultation", "Home visit"],
        rows: [
          ["Best for", "Ambulant patients", "Follow-up, results", "Housebound, palliative, post-discharge"],
          ["Examination", "Full, good light and couch", "None", "Limited but sees the environment"],
          ["Context seen", "Little", "Little", "Home, caregiver, medicines"],
          ["Time cost", "Lowest", "Low", "3-4 clinic slots"],
          ["Prescribing limit", "None", "No narcotics or Schedule X", "Controlled drugs under NDPS"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **home visit** is a consultation in the patient's home by the doctor or primary care team.",
            "McWhinney: the family physician should **see patients in their homes**.",
            "US house calls fell from **40% of encounters to under 1%** between the 1930s and 1980.",
            "**LASI**: 75% of older Indians have chronic disease, 40% disability, 20% mental health problems.",
            "Home care in India is shared with **ASHA, ANM and the Arogya Mandir CHO**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Acute** visit: decide home care versus transfer.",
            "**Assessment** visit: full review of a new frail or housebound patient.",
            "**Chronic** visit: planned review of bedbound stroke, dementia or heart failure patients.",
            "**Post-discharge** visit within 7 days to reconcile medicines.",
            "**Palliative** and **death** visits; programme visits such as HBNC and HBYC; **hospital at home**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Indications: **housebound, bedbound, terminally ill, disabled**, frail after discharge.",
            "Also visit when **the home is the question**: falls, neglect, unexplained non-adherence.",
            "Convenience alone is **not an indication**; offer teleconsult or clinic.",
            "**Triage by phone** first and record the call time.",
            "Chest pain, stroke or collapse need **108 transfer**, not a home visit.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Use **INHOMESSS**: Immobility, Nutrition, Home, Other people, Medications, Examination, Safety, Spiritual health, Services.",
            "**Timed Up and Go** of 12 seconds or more means high falls risk.",
            "**Brown bag review**: check every medicine against Beers 2023 and STOPP/START v3.",
            "Check **pressure areas**, hydration, cognition with Mini-Cog and mood with PHQ-2.",
            "**Zarit Burden Interview** measures caregiver strain.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Bag kit: **pulse oximeter, glucometer**, thermometer, BP cuffs, otoscope and torch.",
            "Point-of-care: urine dipstick, Hb meter, rapid malaria and dengue tests.",
            "**NEWS2** 5-6 or a single score of 3 needs urgent review.",
            "NEWS2 **7 or more** needs emergency transfer.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Bag technique**: newspaper on a clean hard surface, wash hands before opening it.",
            "Never return a **used item** to the bag.",
            "Explain the plan, demonstrate care tasks and leave a **safety net with a phone number**.",
            "Restock the bag and check **expiry dates monthly**.",
            "Carry morphine only under **NDPS rules** through a Recognised Medical Institution.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Stabilise **ABC and glucose**, then call 108 with a written note.",
            "Anaphylaxis: **adrenaline 0.5 mg IM** of 1 mg/mL into the thigh.",
            "Suspected meningococcal rash: **benzylpenicillin 1.2 g** before transfer if 10 years or older.",
            "Natural expected death: **MCCD Form 4A**, registered within 21 days.",
            "Unnatural or suspicious death: inform police under **BNSS section 194**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: WHO ICOPE screen of cognition, mobility, nutrition, vision, hearing and mood.",
            "**Newborn**: HBNC visits on days 3, 7, 14, 21, 28 and 42.",
            "**Young child**: HBYC visits at 3, 6, 9, 12 and 15 months.",
            "**Palliative**: leave anticipatory medicines for pain, agitation and secretions.",
            "**TB**: adherence, side effects and household contact screening in Ni-kshay.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Document **request time, visit time, who was present** and consent.",
            "Record the **reconciled medicine list**, plan, safety net and next visit.",
            "Enter the note in the **EMR the same day**; leave a patient-held record.",
            "Link to **NPHCE, NPPC and Arogya Mandir** elderly and palliative packages.",
            "**Vay Vandana** extends PM-JAY to everyone aged 70 and above.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**RBD Amendment Act 2023**: digital birth and death registration from October 2023.",
            "**BNSS 2023** section 194 replaces CrPC 174 for inquests.",
            "**Beers 2023** and **STOPP/START v3** for medicine review.",
            "**WHO ICOPE 2024** second edition for older people.",
            "Preventive visits help only with **multidimensional assessment and follow-up** (Stuck 2002).",
          ],
        },
      ],
      tables: [
        {
          heading: "Emergency and palliative drugs in the home visit bag",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline 1 mg/mL", "0.5 mg IM thigh (child 6-12 y 0.3 mg; 6 m-6 y 0.15 mg)", "Repeat at 5 min", "Never IV bolus of 1 mg/mL"],
            ["Aspirin", "300 mg chewed", "Single dose", "Bleeding, true allergy"],
            ["GTN spray", "400 mcg sublingual", "Every 5 min, up to 3 doses", "Avoid if SBP under 90 or PDE-5 inhibitor"],
            ["Salbutamol MDI + spacer", "4-10 puffs", "Every 10-20 min", "Tremor, tachycardia, low potassium"],
            ["Glucagon", "1 mg IM (0.5 mg if under 25 kg)", "Recheck glucose at 15 min", "Fails in starvation or alcohol excess"],
            ["Midazolam buccal", "10 mg (adult)", "Repeat once at 10 min", "Respiratory depression"],
            ["Benzylpenicillin", "1.2 g IM/IV (600 mg 1-9 y; 300 mg under 1 y)", "Single pre-transfer dose", "Penicillin anaphylaxis: use ceftriaxone"],
            ["Naloxone", "400 mcg IM/IV", "Repeat every 2-3 min", "Short-acting; withdrawal"],
            ["Morphine", "Naive adult 2.5-5 mg SC; frail or elderly 1-2.5 mg", "Every 2-4 h as needed", "Respiratory depression; NDPS register"],
          ],
        },
        {
          heading: "Types of home visit",
          columns: ["Type", "Patient", "Purpose", "Timing"],
          rows: [
            ["Acute", "New illness, cannot travel", "Home care versus transfer", "Same day"],
            ["Assessment", "New frail or housebound", "INHOMESSS, goals of care", "Planned"],
            ["Chronic", "Stroke, dementia, HF, COPD", "Monitoring, caregiver support", "Monthly"],
            ["Post-discharge", "Frail after admission", "Medicine reconciliation", "Within 7 days"],
            ["Palliative", "Advanced illness", "Symptoms, anticipatory drugs", "Weekly or more"],
            ["Death visit", "Expected death", "Verify, MCCD Form 4A", "When informed"],
          ],
        },
        {
          heading: "INHOMESSS criteria",
          columns: ["Letter", "Domain", "Check"],
          rows: [
            ["I", "Immobility", "ADLs, gait, Timed Up and Go"],
            ["N", "Nutrition", "Weight, food, MNA"],
            ["H", "Home environment", "Stairs, rugs, light, toilet"],
            ["O", "Other people", "Caregiver, Zarit burden"],
            ["M", "Medications", "Brown bag review"],
            ["E", "Examination", "Vitals, SpO2, pressure areas"],
            ["S", "Safety", "Falls, fire, abuse"],
            ["S", "Spiritual health", "Meaning, faith, wishes"],
            ["S", "Services", "Pension, PM-JAY, ASHA, palliative team"],
          ],
        },
      ],
      remember: [
        "**INHOMESSS**: Immobility, Nutrition, Home, Other people, Medications, Examination, Safety, Spiritual health, Services.",
        "Bag technique: **newspaper, wash hands, never return used items**.",
        "Death at home: **Form 4A**; in hospital: **Form 4**; unnatural: police.",
        "Post-discharge visit **within 7 days**.",
        "Never let a home visit **delay a 108 ambulance**.",
        "Adrenaline **0.5 mg IM** for adult anaphylaxis.",
        "McWhinney: the family physician **sees patients in their homes**.",
      ],
    },
  },
};

export default revision;
