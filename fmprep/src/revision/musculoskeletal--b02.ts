import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-heel-foot-pain": {
    checked: "2026-10",
    updated: [
      "APTA/JOSPT Heel Pain - Plantar Fasciitis CPG revision 2023: stretching, taping, prefabricated orthoses, night splints, ESWT, dry needling, manual therapy.",
      "JOSPT Midportion Achilles Tendinopathy CPG revision 2024: progressive tendon loading is the core treatment.",
      "MHRA Drug Safety Update 2024: fluoroquinolones only when other antibiotics are inappropriate (tendon rupture risk).",
      "IWGDF diabetic foot guidelines 2023 applied to heel and forefoot pain in diabetics.",
    ],
    master: {
      heading: "Heel and foot pain - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Degenerative enthesopathy of plantar fascia origin at medial calcaneal tubercle; commonest adult heel pain; lifetime about 10%"],
        ["Anatomy", "Fascia from medial tubercle to phalanges; windlass mechanism; spur in flexor digitorum brevis; Baxter nerve; tarsal tunnel contents"],
        ["Risk factors", "Tight calf, obesity, prolonged standing, running errors, flat or cavus foot, diabetes, SpA, fluoroquinolones (Achilles)"],
        ["Pathology", "Fasciosis: micro-tears, myxoid degeneration, neovascularity; fascia over 4 mm on ultrasound"],
        ["History", "First-step morning pain, eases with walking, returns after long standing; ask back pain, uveitis, drugs"],
        ["Examination", "Medial tubercle tenderness, windlass test, squeeze test, Tinel, Thompson test, Mulder click"],
        ["Differentials", "Stress fracture, fat pad atrophy, tarsal tunnel, SpA enthesitis, Sever disease, osteomyelitis, Achilles tendinopathy"],
        ["Investigations", "Clinical; X-ray if atypical or failed 6-12 weeks; US over 4 mm; MRI for stress fracture; CRP, HLA-B27 if bilateral"],
        ["First line", "Education, plantar fascia and calf stretches, heel cups, cushioned shoes, weight loss, NSAID up to 2 weeks, night splint"],
        ["Second line", "Steroid injection (short relief, rupture risk), ESWT for over 3-6 months, PRP not routine"],
        ["Surgery", "After 6-12 months failure: partial fasciotomy under 50%, gastrocnemius recession; no spur excision alone"],
        ["Achilles", "Midportion: eccentric heel drops 3 x 15 twice daily 12 weeks; insertional: to floor level only; no steroid injection"],
        ["Forefoot", "Morton neuroma third web space, march fracture second MT neck, Freiberg second MT head; metatarsal pad, wide toe-box"],
        ["Red flags", "Achilles rupture, Charcot foot, osteomyelitis, tumour, ischaemia, bilateral heel with SpA features"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Heel pain - diagnostic work-up",
        steps: [
          { label: "Heel pain: localise site", detail: "Plantar, posterior, medial or forefoot" },
          { label: "Screen red flags", detail: "Fever, night pain, trauma, warm swollen diabetic foot, calf snap", tone: "warn" },
          { label: "First-step pain + medial tubercle tenderness?", detail: "Windlass test positive", tone: "decision" },
          { label: "Plantar fasciitis - treat clinically", detail: "No imaging in a typical case", tone: "good" },
          { label: "Atypical or failed 6-12 weeks", detail: "X-ray, ultrasound (fascia over 4 mm), MRI if stress fracture", tone: "decision" },
          { label: "Bilateral with back pain or uveitis", detail: "CRP, HLA-B27, refer rheumatology", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Plantar fasciitis - management ladder",
        steps: [
          { label: "Education, footwear, heel cup, weight loss", detail: "Avoid barefoot and flat chappals" },
          { label: "Stretches: plantar fascia and calf", detail: "10 s x 10, three times daily, before first step" },
          { label: "NSAID or paracetamol, taping, night splint", detail: "Ibuprofen 400 mg tds up to 2 weeks" },
          { label: "Steroid injection if disabling at 6-12 weeks", detail: "Methylprednisolone 40 mg; max 2-3 a year", tone: "warn" },
          { label: "ESWT for chronic over 3-6 months", detail: "Non-invasive, recommended by JOSPT 2023" },
          { label: "Surgery after 6-12 months failure", detail: "Partial fasciotomy or gastrocnemius recession", tone: "decision" },
        ],
      },
      {
        kind: "compare",
        heading: "Plantar fasciitis vs Achilles tendinopathy vs calcaneal stress fracture",
        columns: ["Feature", "Plantar fasciitis", "Achilles tendinopathy", "Calcaneal stress fracture"],
        rows: [
          ["Site", "Medial plantar heel", "Posterior heel, 2-6 cm above insertion", "Diffuse heel"],
          ["Pattern", "First-step pain, eases with walking", "Pain at start of activity, stiffness", "Worse with activity, at rest later"],
          ["Key test", "Windlass test", "Arc sign; Thompson for rupture", "Calcaneal squeeze test"],
          ["Imaging", "US fascia over 4 mm", "US thickening, neovessels", "MRI marrow oedema"],
          ["Treatment", "Stretching, heel cup", "Progressive loading 12 weeks", "Rest 4-6 weeks, boot"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Plantar fasciitis** is degeneration of the fascia origin at the **medial calcaneal tubercle**.",
            "It is the **commonest cause of adult heel pain**, peak age 40-60 years.",
            "Histology shows **fasciosis**, not inflammation, so plantar heel pain is the modern term.",
            "**80-90% settle within 12 months** with conservative care.",
            "The **windlass mechanism** tightens the fascia and raises the arch at push-off.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Tight calf** with reduced ankle dorsiflexion is the strongest modifiable risk.",
            "**Obesity** and prolonged standing at work, hence the name policeman's heel.",
            "Running errors, flat or cavus feet, **diabetes** and spondyloarthritis.",
            "**Fluoroquinolones** with steroids in the elderly cause Achilles rupture.",
            "High heels and narrow shoes cause **metatarsalgia** and Morton neuroma.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Sharp inner heel pain with the **first steps in the morning** that eases with walking.",
            "Night or rest pain points away from fasciitis, towards fracture, infection or tumour.",
            "Burning sole pain suggests **tarsal tunnel syndrome** or neuropathy.",
            "Achilles: tendon stiffness; a sudden **snap** suggests rupture.",
            "Children 8-14 years with posterior heel pain usually have **Sever disease**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Medial tubercle tenderness** is the key sign of plantar fasciitis.",
            "**Windlass test** is specific but poorly sensitive.",
            "**Squeeze test** of the calcaneus detects a stress fracture.",
            "**Thompson test**: no plantarflexion on calf squeeze means Achilles rupture.",
            "**Mulder click** in the third web space means Morton neuroma.",
            "Check monofilament sensation and pulses in every **diabetic** foot.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Plantar fasciitis is a **clinical diagnosis**; no routine imaging.",
            "X-ray if atypical or no better after **6-12 weeks**.",
            "A **spur** is found in 15-20% of pain-free adults and means little.",
            "Ultrasound fascia **over 4 mm** supports the diagnosis.",
            "MRI for stress fracture; **CRP and HLA-B27** for bilateral heel pain with back pain.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Plantar-fascia stretch** 10 seconds, 10 times, three times daily, before the first step.",
            "**Calf stretch** 30 seconds, 3-5 times, two to three times daily.",
            "Cushioned shoes, **heel cups** or prefabricated insoles; custom orthoses add little.",
            "**Ibuprofen** 400 mg three times daily up to 2 weeks, or paracetamol.",
            "Night splint, taping, weight loss and ice massage with a frozen bottle.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Steroid injection** gives relief for 1-3 months; risks rupture and fat pad atrophy.",
            "**ESWT** for chronic pain beyond 3-6 months.",
            "**Surgery** after 6-12 months: partial fasciotomy or gastrocnemius recession.",
            "Midportion Achilles: **eccentric heel drops** 3 x 15 twice daily for 12 weeks.",
            "Never inject steroid into the **Achilles tendon**.",
            "Morton neuroma: wide toe-box and **metatarsal pad**, then injection or excision.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Calf snap with gap: **Achilles rupture**, immobilise in equinus and refer.",
            "Warm swollen painless diabetic foot: **Charcot foot**, total contact cast.",
            "Fever, puncture wound, night pain: **calcaneal osteomyelitis**.",
            "Bilateral heel pain with uveitis or back pain: **spondyloarthritis**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**JOSPT 2023** heel pain CPG backs stretching, taping, orthoses, night splints and ESWT.",
            "**JOSPT 2024** Achilles CPG: progressive tendon loading is the core treatment.",
            "**MHRA 2024**: fluoroquinolones only when other antibiotics are unsuitable.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in heel and foot pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500 mg-1 g oral 6-hourly, max 4 g/day", "As needed", "Liver toxicity in overdose"],
            ["Ibuprofen", "400 mg oral three times daily with food", "Up to 2 weeks", "GI bleed, AKI; avoid in CKD, ulcer, late pregnancy"],
            ["Diclofenac gel 1%", "Topical 3-4 times daily", "2-4 weeks", "Skin irritation; safer in elderly"],
            ["Methylprednisolone acetate", "40 mg + lignocaine, medial heel injection", "Single; max 2-3 per year", "Fascia rupture, fat pad atrophy, hyperglycaemia"],
          ],
        },
        {
          heading: "Differential diagnosis of heel pain",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Plantar fasciitis", "First-step pain, medial tubercle", "Windlass test"],
            ["Calcaneal stress fracture", "Worse with activity, runner", "Squeeze test, MRI"],
            ["Fat pad atrophy", "Central heel, elderly", "Clinical"],
            ["Tarsal tunnel syndrome", "Burning sole, night pain", "Tinel behind medial malleolus"],
            ["SpA enthesitis", "Bilateral, young man, back pain", "CRP, HLA-B27"],
            ["Sever disease", "Child 8-14, posterior heel", "Squeeze apophysis"],
          ],
        },
        {
          heading: "Forefoot causes of metatarsalgia",
          columns: ["Cause", "Site", "Clue", "Treatment"],
          rows: [
            ["Morton neuroma", "Third web space", "Pebble feeling, Mulder click", "Wide shoes, pad, injection"],
            ["March fracture", "Second metatarsal neck", "New walking load, dorsal swelling", "Rest 4-6 weeks, stiff sole"],
            ["Freiberg infraction", "Second metatarsal head", "Adolescent girl", "Offload, rarely surgery"],
            ["Rheumatoid arthritis", "MTP joints", "Positive squeeze test, stiffness", "DMARD referral"],
          ],
        },
      ],
      remember: [
        "**First step, medial tubercle** - plantar fasciitis.",
        "**Spur is a bystander** - in flexor digitorum brevis, not the fascia.",
        "**Tom, Dick And Very Nervous Harry** - tarsal tunnel contents front to back.",
        "**Windlass = specific; squeeze = stress fracture; Thompson = rupture; Mulder = neuroma.**",
        "**No steroid into the Achilles**; heel steroid relief is weeks, not months.",
        "**Quinolone + steroid + old age** = Achilles rupture.",
        "**Bilateral heel pain in a young man** - look for spondyloarthritis.",
      ],
    },
  },
  "musculoskeletal-immobilisation-pop-splints": {
    checked: "2026-10",
    updated: [
      "FORCE trial (Lancet 2022): paediatric torus fractures of the distal radius need only a soft bandage, not a cast.",
      "NICE NG89 (2018, updated 2019): risk-assessed LMWH for lower-limb immobilisation; TRiP(cast) score 7 or more is high risk.",
      "ATLS 11th edition (2025): early splinting and pelvic binder as part of circulation control; limit spine-board time.",
      "NICE CG124 hip fracture (updated 2023): fascia iliaca block for analgesia at presentation.",
    ],
    master: {
      heading: "POP, splints and immobilisation - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "POP = calcium sulphate hemihydrate (CaSO4)2.H2O from heating gypsum to 120-130 degrees C"],
        ["Setting", "Hemihydrate + water gives gypsum + heat; sets in 3-9 minutes; full strength dry in 24-72 hours"],
        ["Accelerators / retarders", "Warm water, salt, alum, potassium sulphate / cold water, sugar, borax, glue"],
        ["Principles", "Joint above and below, three-point fixation, functional position, shortest effective duration"],
        ["Slab vs cast", "Slab first 48-72 hours (allows swelling), cast later or split; slab 6-8 layers arm, 10-12 leg"],
        ["Technique", "Neurovascular check, remove rings, pad bony points, lukewarm water, roll without tension, mould with palms"],
        ["Emergency splints", "Thomas splint femur, pelvic binder at trochanters, collar and spine board, sling, back slabs, improvised splints"],
        ["Regional splints", "Figure-of-eight or sling clavicle, U-slab then brace humerus, cock-up radial palsy, mallet splint, thumb spica"],
        ["Cast care", "Elevate 48-72 hours, move free joints, keep dry, nothing inside, return for pain, numbness, smell"],
        ["Complications", "Tight cast, compartment syndrome, Volkmann, pressure sore, peroneal palsy, DVT, stiffness, cast syndrome"],
        ["VTE", "Risk-assess lower-limb casts; enoxaparin 40 mg daily if high risk; none for upper-limb casts"],
        ["Synthetic casts", "Fibreglass: light, strong, water-resistant, costly, less mouldable"],
        ["Latest", "FORCE 2022 torus fracture bandage; NICE NG89 risk-based LMWH; ATLS 11e"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Applying a POP back slab - step by step",
        steps: [
          { label: "Consent, analgesia, check and record neurovascular status", detail: "Remove rings and bangles" },
          { label: "Stockinette and padding", detail: "Extra over malleoli, heel, olecranon, ulnar styloid" },
          { label: "Measure slab on good limb", detail: "6-8 layers arm, 10-12 layers leg" },
          { label: "Dip in lukewarm water till bubbles stop", detail: "About 20-25 degrees C; hot water burns", tone: "warn" },
          { label: "Apply, bandage without tension, mould with palms", detail: "Never fingertips", tone: "decision" },
          { label: "Re-check circulation, X-ray, written advice", detail: "Review within 72 hours", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Painful cast - what to do",
        steps: [
          { label: "Patient in cast with increasing pain", detail: "Pain out of proportion or on passive stretch", tone: "warn" },
          { label: "Split cast and padding to skin, full length", detail: "Bivalve; spread the edges" },
          { label: "Keep limb at heart level", detail: "Not high elevation", tone: "decision" },
          { label: "Reassess in 30-60 minutes", detail: "Pain, sensation, passive stretch, capillary refill" },
          { label: "Not relieved: compartment syndrome", detail: "Measure pressure or proceed to fasciotomy", tone: "warn" },
          { label: "Relieved: reapply padded slab, monitor hourly", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Slab vs cast vs synthetic cast",
        columns: ["Feature", "POP slab", "POP cast", "Fibreglass cast"],
        rows: [
          ["Shape", "Non-circumferential", "Circumferential", "Circumferential"],
          ["When used", "First 48-72 hours", "After swelling settles", "Definitive, lighter"],
          ["Allows swelling", "Yes", "No unless split", "No unless split"],
          ["Strength", "Least", "Good when dry", "3-5 times POP"],
          ["Water", "Softens", "Softens", "Resistant"],
          ["Cost", "Lowest", "Low", "High"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**POP** is calcium sulphate hemihydrate, made by heating gypsum to 120-130 degrees C.",
            "Water converts it back to **gypsum** with heat - an exothermic reaction.",
            "It **sets in 3-9 minutes** but reaches full strength only when dry, in 24-72 hours.",
            "**Mathijsen** introduced the plaster bandage in 1852; the name comes from Paris gypsum.",
            "**Accelerators**: warm water, salt, alum. **Retarders**: sugar, borax, glue, cold water.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Slab**: non-circumferential, allows swelling, used first.",
            "**Cast**: circumferential, stronger, applied once swelling settles or split.",
            "**Splint**: any rigid support, including improvised and transport splints.",
            "**Brace**: allows joint movement while controlling the fracture, such as the Sarmiento brace.",
            "**Synthetic casts** are lighter, stronger and water-resistant but costly.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Principles: include the **joint above and below** a shaft fracture.",
            "Use **three-point moulding** against the intact soft-tissue hinge.",
            "Hand in **safe position**: MCP flexed 70-90 degrees, IP joints straight.",
            "Ankle neutral, wrist 20-30 degrees extended, elbow 90 degrees unless swollen.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Record **neurovascular status** before and after applying any cast.",
            "Remove rings, pad bony prominences, use **lukewarm water**.",
            "Roll without tension with half overlap; **mould with palms**, not fingertips.",
            "Leave **MCP joints free** in a forearm cast and toes visible in a leg cast.",
            "Check X-ray after reduction, again at **1 and 2 weeks**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Splint before moving; **pelvic binder at the greater trochanters**.",
            "**Thomas splint** for femoral shaft; never for hip or pelvic fractures.",
            "Open fracture: dressing, splint, **IV antibiotics within 1 hour**, tetanus.",
            "Admit high-risk fractures for **hourly neurovascular checks** for 24 hours.",
            "Spine board only for extrication; remove early to avoid sores.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Tight cast: pain on **passive stretch**; split cast and padding to skin.",
            "Keep the limb at **heart level**, not high, when compartment syndrome is feared.",
            "**Burning spot** under a cast means a pressure sore; window it.",
            "Above-knee cast can compress the **common peroneal nerve** causing foot drop.",
            "Body cast with vomiting: **cast syndrome** from duodenal compression.",
            "Late: stiffness, wasting, disuse osteoporosis and **CRPS**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: anxiety, agitation, rising analgesia mean compartment syndrome.",
            "Paediatric **torus fracture** needs a soft bandage, not a cast.",
            "**Diabetics** may not feel a sore; inspect more often.",
            "Lower-limb cast: assess **VTE risk**; enoxaparin 40 mg daily if high risk.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Fracture clinic within 72 hours** of an emergency slab.",
            "Elevate 48-72 hours, move free joints, keep the cast **dry**.",
            "Return for pain, numbness, colour change, smell, discharge or a loose cast.",
            "Physiotherapy after removal; assess **osteoporosis** after fragility fracture.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**FORCE 2022**: torus fractures in children managed with a bandage.",
            "**NICE NG89**: risk-based, not universal, LMWH for leg casts.",
            "**ATLS 11e**: early splinting, binders, minimal spine-board time.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around immobilisation",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g oral or IV 6-hourly; 15 mg/kg child", "Acute phase", "Liver toxicity in overdose"],
            ["Ibuprofen", "400 mg oral three times daily; 10 mg/kg child", "3-7 days", "GI bleed, AKI"],
            ["Enoxaparin", "40 mg SC daily; 20 mg if CrCl under 30", "Duration of leg cast if high risk", "Bleeding, HIT"],
            ["Cefazolin", "2 g IV within 1 hour of open fracture", "Up to 72 hours", "Allergy"],
            ["Td vaccine", "0.5 mL IM; TIG 250 IU if tetanus-prone", "Single dose", "Local reaction"],
          ],
        },
        {
          heading: "Splints and indications",
          columns: ["Splint", "Indication", "Caution"],
          rows: [
            ["Thomas splint", "Femoral shaft fracture", "Not hip or pelvis"],
            ["Pelvic binder", "Unstable pelvis with shock", "At greater trochanters"],
            ["U-slab then functional brace", "Humeral shaft fracture", "Watch radial nerve"],
            ["Cock-up splint", "Radial nerve palsy", "Keep fingers free"],
            ["Mallet splint", "Mallet finger", "6-8 weeks continuous"],
            ["Below-elbow, thumb free", "Scaphoid fracture (older: thumb spica)", "Repeat imaging if suspected"],
          ],
        },
        {
          heading: "Cast complications and action",
          columns: ["Complication", "Clue", "Action"],
          rows: [
            ["Compartment syndrome", "Pain on passive stretch", "Split to skin, heart level, fasciotomy"],
            ["Pressure sore", "Burning spot, smell", "Window the cast"],
            ["Peroneal palsy", "Foot drop", "Relieve fibular neck pressure"],
            ["DVT", "Calf swelling", "Doppler, anticoagulate"],
            ["Cast syndrome", "Vomiting in body cast", "Remove cast, NG tube"],
          ],
        },
      ],
      remember: [
        "**(CaSO4)2.H2O + water = gypsum + heat.**",
        "**Salt and alum speed; sugar and borax slow.**",
        "**Slab first, cast later.**",
        "**Joint above and joint below** for shaft fractures.",
        "**Palms, not fingertips.**",
        "**Binder at the trochanters, Thomas ring at the ischial tuberosity.**",
        "**Painful cast = split to skin**, limb at heart level.",
      ],
    },
  },
  "musculoskeletal-compartment-syndrome-volkmann": {
    checked: "2026-10",
    updated: [
      "BOAST compartment syndrome (2016) still current: delta pressure under 30 mmHg, fasciotomy within 1 hour of decision, re-look at 48 hours.",
      "BOAST paediatric supracondylar fracture (2020): avoid hyperflexion casts; white pulseless hand needs exploration.",
      "MoHFW NAPSE 2024: no tourniquet in snakebite; fasciotomy only with proven raised pressure after correcting coagulopathy.",
      "Rhabdomyolysis: early isotonic fluids; routine bicarbonate and mannitol not supported (KDIGO AKI and recent reviews).",
    ],
    master: {
      heading: "Compartment syndrome and Volkmann contracture - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Raised pressure in a closed osteofascial compartment reduces capillary perfusion below tissue need"],
        ["Epidemiology", "3.1 per 100,000/year; young men; tibial shaft 36-40%, forearm next; supracondylar in children"],
        ["Causes", "Tight cast or bandage, fracture bleeding, crush, reperfusion, burns, snakebite, anticoagulants"],
        ["Pathophysiology", "AV gradient collapses; ischaemia-oedema vicious cycle; muscle necrosis 6-8 hours; pulse persists"],
        ["Clinical", "Pain out of proportion, pain on passive stretch (earliest), paraesthesia; 3 As in children"],
        ["5 Ps", "Pain, paraesthesia, pallor, paralysis, pulselessness - last three are late"],
        ["Diagnosis", "Clinical; pressure if unreliable; delta pressure (diastolic minus compartment) under 30 mmHg"],
        ["First action", "Split cast and padding to skin, limb at heart level, oxygen, fluids, reassess 30-60 minutes"],
        ["Fasciotomy", "Within 1 hour of decision; leg two-incision four-compartment; forearm volar Henry plus dorsal"],
        ["After fasciotomy", "Wounds open, re-look 48-72 hours, delayed closure or graft"],
        ["Crush syndrome", "Saline 1-1.5 L/hour early, urine 200-300 mL/hour, treat hyperkalaemia, dialysis if needed"],
        ["Volkmann", "FDP and FPL infarct; wrist and finger flexion; Volkmann sign; Tsuge mild, moderate, severe"],
        ["Volkmann treatment", "Splinting; infarct excision and Max Page slide; free gracilis transfer"],
        ["Prevention", "Slab first, no elbow hyperflexion, hourly neurovascular charts, patient education"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected compartment syndrome - action pathway",
        steps: [
          { label: "High-risk injury with escalating pain", detail: "Tibia, forearm, supracondylar, crush, tight cast", tone: "warn" },
          { label: "Pain on passive stretch or paraesthesia?", detail: "Pulse may be present", tone: "decision" },
          { label: "Split all dressings to skin, limb at heart level", detail: "Oxygen, IV fluids, reduce elbow flexion" },
          { label: "Reassess in 30-60 minutes", detail: "Measure pressure if patient unreliable", tone: "decision" },
          { label: "Delta pressure under 30 mmHg or signs persist", detail: "Diastolic minus compartment pressure", tone: "warn" },
          { label: "Emergency fasciotomy within 1 hour", detail: "Re-look at 48-72 hours", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Volkmann contracture - treatment by severity",
        steps: [
          { label: "Prevention: early fasciotomy", detail: "The only way to a normal hand", tone: "good" },
          { label: "Mild: splinting and physiotherapy", detail: "FDP of 2-3 fingers" },
          { label: "Mild-moderate: tendon lengthening", detail: "Selected FDP tendons" },
          { label: "Moderate: infarct excision, neurolysis, Max Page slide", detail: "Flexor-pronator origin slid distally" },
          { label: "Severe: free gracilis transfer, tendon transfers", detail: "All flexors and extensors involved", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Compartment syndrome vs arterial injury vs nerve injury",
        columns: ["Feature", "Compartment syndrome", "Arterial injury", "Nerve injury"],
        rows: [
          ["Onset", "Hours, escalating", "Immediate", "Immediate"],
          ["Pain on passive stretch", "Yes - key sign", "Variable", "No"],
          ["Pulse", "Usually present", "Absent", "Present"],
          ["Colour and warmth", "Normal until late", "Pale, cold", "Normal"],
          ["Test", "Compartment pressure", "Doppler, angiography", "Clinical, nerve conduction"],
          ["Treatment", "Fasciotomy", "Vascular repair plus fasciotomy", "Observe, explore if open"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Compartment syndrome** is raised pressure in a closed osteofascial space cutting off capillary flow.",
            "It is a **surgical emergency**; muscle dies within 6-8 hours.",
            "Commonest after **tibial shaft fractures**; anterior leg compartment most often.",
            "In children, the classic cause is a displaced **supracondylar fracture**.",
            "**Volkmann contracture** is the end result of missed forearm compartment syndrome.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Smaller compartment**: tight cast or bandage, burn eschar.",
            "**More content**: fracture bleeding, crush, reperfusion, snakebite, anticoagulants.",
            "Missed in the **unconscious**, sedated, children and after nerve blocks.",
            "Traditional **bone-setter bandaging** is a cause still seen in India.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Rising pressure collapses the **arteriovenous gradient**; capillaries stop flowing.",
            "Ischaemia causes oedema, which raises pressure further - a **vicious cycle**.",
            "Large arteries stay open, so the **pulse is usually present**.",
            "Dead muscle releases **myoglobin and potassium**, causing AKI and arrhythmia.",
            "Forearm infarct centres on **FDP and FPL**, the deep flexors.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Pain out of proportion** to injury is the earliest symptom.",
            "**Pain on passive stretch** of the compartment muscles is the earliest sign.",
            "Paraesthesia follows; **first web-space numbness** for the anterior leg.",
            "Pallor, paralysis and pulselessness are **late** signs.",
            "Children show the **3 As**: anxiety, agitation, analgesic need.",
            "**Volkmann sign**: fingers straighten only when the wrist is flexed.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; do not delay surgery for tests.",
            "Measure pressure when the patient **cannot be assessed** reliably.",
            "**Delta pressure** (diastolic minus compartment) under 30 mmHg means fasciotomy.",
            "Check **CK, potassium, creatinine** and urine for myoglobin.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Split cast and padding to skin**, full length.",
            "Keep the limb at **heart level**, not elevated.",
            "Give oxygen, correct hypotension, reassess in **30-60 minutes**.",
            "**Fasciotomy within 1 hour** of decision; leg needs two incisions for four compartments.",
            "Wounds left open; **re-look at 48-72 hours**, then closure or graft.",
            "Crush syndrome: saline early, aim **urine 200-300 mL/hour**, treat hyperkalaemia.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Mild Volkmann**: dynamic splinting and physiotherapy.",
            "**Moderate**: excise infarct, free nerves, **Max Page flexor-pronator slide**.",
            "**Severe**: free **gracilis** muscle transfer and tendon transfers.",
            "No reconstruction restores a normal hand - **prevention is the treatment**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**White pulseless hand** after supracondylar reduction needs vascular exploration.",
            "**Viper bite** swelling is rarely true compartment syndrome; give ASV first.",
            "**Unconscious patients** need continuous pressure monitoring.",
            "Correct **coagulopathy** in haemophilia or anticoagulated patients.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**BOAST 2016**: delta pressure under 30 mmHg, fasciotomy within 1 hour of decision.",
            "**BOAST 2020**: no hyperflexion casts in supracondylar fractures.",
            "**NAPSE 2024**: no tourniquet; fasciotomy only for proven high pressure.",
            "Routine **bicarbonate and mannitol** are not supported in rhabdomyolysis.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and fluids",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["0.9% saline", "1-1.5 L/hour IV early in crush", "Until myoglobinuria clears", "Overload in oliguric AKI"],
            ["Calcium gluconate 10%", "30 mL IV over 10 minutes", "Repeat if ECG changes", "Extravasation necrosis"],
            ["Insulin with dextrose", "10 units in 50 mL 50% dextrose IV", "Recheck K in 1 hour", "Hypoglycaemia"],
            ["Morphine", "2.5-5 mg IV titrated", "As needed", "Masks pain, respiratory depression"],
            ["Cefazolin", "2 g IV within 1 hour (open fracture)", "Up to 72 hours", "Allergy"],
          ],
        },
        {
          heading: "Leg compartments",
          columns: ["Compartment", "Nerve", "Early sensory clue"],
          rows: [
            ["Anterior", "Deep peroneal", "First web space"],
            ["Lateral", "Superficial peroneal", "Dorsum of foot"],
            ["Superficial posterior", "Sural", "Lateral foot"],
            ["Deep posterior", "Tibial", "Sole of foot"],
          ],
        },
        {
          heading: "Tsuge classification of Volkmann contracture",
          columns: ["Type", "Involvement", "Treatment"],
          rows: [
            ["Mild", "FDP of 2-3 fingers", "Splinting, physiotherapy"],
            ["Moderate", "All FDP and FPL, nerve deficit", "Infarct excision, Max Page slide"],
            ["Severe", "All flexors and extensors", "Free gracilis transfer"],
          ],
        },
      ],
      remember: [
        "**Passive stretch pain first; pulse goes last.**",
        "**Split to skin, heart level, reassess, cut.**",
        "**Delta under 30 = fasciotomy.**",
        "**Anterior leg compartment** commonest; first web-space numbness.",
        "**FDP and FPL die first** in the forearm.",
        "**Volkmann sign**: fingers extend only with the wrist flexed.",
        "**3 As in children**: anxiety, agitation, analgesia.",
      ],
    },
  },
  "musculoskeletal-upper-limb-fractures": {
    checked: "2026-10",
    updated: [
      "BOAST paediatric supracondylar fracture (2020): lateral-entry pins preferred, emergency surgery for white pulseless hand, no hyperflexion casts.",
      "NICE NG38 (2016, re-confirmed on surveillance): sling for clavicle fractures and early fracture clinic review.",
      "FISH trial (JAMA 2020) and meta-analyses to 2024: functional bracing remains acceptable first line for humeral shaft; about 30% need surgery for non-union.",
      "Displaced midshaft clavicle: ORIF lowers non-union but long-term function similar - shared decision-making.",
    ],
    master: {
      heading: "Upper limb fractures and non-union - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Clavicle - facts", "2.6-4% of adult fractures; fall on shoulder; middle third 80% (Allman I)"],
        ["Clavicle - displacement", "Medial fragment up (sternocleidomastoid); lateral down and forward (arm weight, pectoralis)"],
        ["Clavicle - treatment", "Broad arm sling 2-6 weeks; ORIF if open, tenting, neurovascular, shortening over 2 cm, floating shoulder"],
        ["Lateral clavicle", "Neer type II unstable - fixation"],
        ["Humeral shaft - facts", "1-3% of fractures; radial nerve palsy about 12%; Holstein-Lewis distal-third spiral"],
        ["Humeral shaft - treatment", "U-slab 1-2 weeks then Sarmiento brace; accept 20 degrees anterior, 30 varus, 3 cm short"],
        ["Radial nerve palsy", "Neurapraxia; cock-up splint; EMG at 6 weeks; explore if no recovery by 4-6 months or open"],
        ["Supracondylar - facts", "Commonest child elbow fracture, 5-7 years, 95-98% extension type, FOOSH"],
        ["Gartland", "I undisplaced; II posterior cortex intact (A, B); III displaced; IV multidirectional"],
        ["Supracondylar - treatment", "I slab at 90 degrees 3 weeks; IIB and III CRPP with lateral pins; pins out 3-4 weeks"],
        ["Pulseless hand", "Pink: reduce, observe 48 hours; white: emergency exploration"],
        ["Supracondylar complications", "AIN commonest nerve; ulnar iatrogenic; Volkmann; cubitus varus commonest late"],
        ["Non-union", "9 months, no progress for 3 months; hypertrophic needs stability, atrophic needs biology"],
        ["Non-union treatment", "Correct causes; compression plate; excise and bone graft; infected - debride, Ilizarov"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Supracondylar fracture in a child - management flow",
        steps: [
          { label: "Painful swollen elbow after fall on outstretched hand", detail: "Age 5-7 years" },
          { label: "Neurovascular check and X-ray", detail: "Pulse, refill, AIN OK sign, radial, ulnar; fat pad sign", tone: "decision" },
          { label: "White pulseless hand or compartment signs", detail: "Emergency reduction and exploration", tone: "warn" },
          { label: "Gartland I", detail: "Above-elbow slab at 90 degrees, 3 weeks", tone: "good" },
          { label: "Gartland IIB or III", detail: "CRPP with 2-3 lateral K-wires, next list", tone: "decision" },
          { label: "Pins out at 3-4 weeks", detail: "Watch for cubitus varus", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Non-union - type decides treatment",
        root: "Non-union: no healing progress for 3 months",
        arms: [
          { label: "Hypertrophic", tone: "decision", steps: ["Abundant callus, elephant foot", "Biology good, stability poor", "Rigid compression plating or exchange nail"] },
          { label: "Atrophic", tone: "warn", steps: ["No callus, tapered ends", "Biology poor", "Excise, stabilise, iliac crest bone graft"] },
          { label: "Infected", tone: "warn", steps: ["Sinus, raised CRP", "Debridement, culture-guided antibiotics", "Ilizarov, bone transport or Masquelet"] },
        ],
      },
      {
        kind: "compare",
        heading: "Clavicle vs humeral shaft vs supracondylar fracture",
        columns: ["Feature", "Clavicle", "Humeral shaft", "Supracondylar"],
        rows: [
          ["Typical patient", "Young man, fall on shoulder", "Young man or elderly woman", "Child 5-7 years"],
          ["Classification", "Allman, Neer", "AO/OTA 12", "Gartland"],
          ["Nerve at risk", "Brachial plexus (rare)", "Radial nerve", "AIN, radial, ulnar"],
          ["First-line treatment", "Broad arm sling", "U-slab then functional brace", "Slab (I) or CRPP (II-III)"],
          ["Key complication", "Malunion, non-union", "Radial palsy, non-union", "Volkmann, cubitus varus"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Clavicle fracture**: 80% in the middle third, usually from a fall on the shoulder.",
            "**Humeral shaft fracture**: radial nerve palsy in about 12%.",
            "**Supracondylar fracture**: commonest child elbow fracture, peak 5-7 years.",
            "95-98% of supracondylar fractures are **extension type** from a fall on the outstretched hand.",
            "**Non-union**: 9 months from injury with no progress for 3 months.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Allman**: I middle third, II lateral, III medial clavicle.",
            "**Neer type II** lateral clavicle is unstable and needs fixation.",
            "**Gartland**: I undisplaced, II posterior cortex intact, III completely displaced.",
            "**Non-union**: hypertrophic, oligotrophic, atrophic and infected.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Clavicle: step, tenderness; check **skin tenting**, pulses and breath sounds.",
            "Humerus: test **wrist extension** and first dorsal web space before any manipulation.",
            "Supracondylar: swelling, puckered skin, **three-point relationship preserved**.",
            "Test the **OK sign** for anterior interosseous nerve injury.",
            "**Pink pulseless** hand is perfused; **white pulseless** hand is ischaemic.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Clavicle: AP plus **cephalic tilt** view; shortening over 2 cm matters.",
            "Humerus: full-length views including shoulder and elbow.",
            "Elbow: **posterior fat pad** sign means a fracture.",
            "**Anterior humeral line** should cross the middle third of the capitellum.",
            "Non-union: CT, **CRP and ESR** for infection, vitamin D and HbA1c.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Clavicle: **broad arm sling** 2-6 weeks; figure-of-eight adds nothing.",
            "Humerus: **U-slab** 1-2 weeks, then **Sarmiento functional brace**.",
            "Radial palsy: **cock-up splint** and observe; most recover in 3-4 months.",
            "Gartland I: above-elbow slab at 90 degrees for **3 weeks**.",
            "Gartland IIB and III: **closed reduction and lateral K-wire pinning**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Clavicle ORIF: open, tenting, neurovascular injury, **shortening over 2 cm**.",
            "Humerus surgery: open, floating elbow, polytrauma, pathological, failed brace.",
            "Explore radial nerve if **no recovery by 4-6 months**.",
            "**Hypertrophic non-union**: rigid compression fixation.",
            "**Atrophic non-union**: excise, stabilise and add iliac crest graft.",
            "Infected non-union: debride, antibiotics, **Ilizarov**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**White pulseless hand**: emergency exploration.",
            "Pain on passive finger stretch: **compartment syndrome**.",
            "**Cubitus varus** is the commonest late supracondylar complication.",
            "Medial pins risk **iatrogenic ulnar nerve** injury.",
            "Forced passive elbow stretching causes **myositis ossificans**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Birth fracture clavicle** heals in 2 weeks; mimics Erb palsy.",
            "Suspect **non-accidental injury** with spiral humeral fracture in a non-walking infant.",
            "**Smoking** roughly doubles non-union risk.",
            "Low-energy humeral fracture in the elderly: check **bone health**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**BOAST 2020**: lateral pins, no hyperflexion casts, explore white pulseless hand.",
            "**FISH 2020**: bracing acceptable; about 30% later need surgery.",
            "**NICE NG38**: sling for clavicle fractures.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in upper limb fractures",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g oral 6-hourly; 15 mg/kg child", "1-2 weeks", "Liver toxicity in overdose"],
            ["Ibuprofen", "400 mg oral three times daily; 10 mg/kg child", "Up to 1 week", "GI bleed; avoid long use in non-union"],
            ["Intranasal fentanyl", "1.5 microgram/kg in children", "Single emergency dose", "Respiratory depression"],
            ["Cefazolin", "2 g IV within 1 hour (open fracture)", "Up to 72 hours", "Allergy"],
            ["Cholecalciferol", "60,000 IU oral weekly for 8 weeks", "Then monthly", "Hypercalcaemia if excess"],
          ],
        },
        {
          heading: "Classifications",
          columns: ["Fracture", "System", "Key types"],
          rows: [
            ["Clavicle", "Allman", "I middle 80%, II lateral 15%, III medial 5%"],
            ["Lateral clavicle", "Neer", "Type II unstable"],
            ["Supracondylar", "Gartland", "I, IIA, IIB, III, IV"],
            ["Non-union", "Weber-Cech", "Hypertrophic, oligotrophic, atrophic"],
          ],
        },
        {
          heading: "Nerve injuries in upper limb fractures",
          columns: ["Fracture", "Nerve", "Test", "Outcome"],
          rows: [
            ["Humeral shaft (distal third)", "Radial", "Wrist and finger extension", "70-90% recover"],
            ["Supracondylar posterolateral", "Anterior interosseous (median)", "OK sign", "Recovers in 6-12 weeks"],
            ["Supracondylar posteromedial", "Radial", "Thumb extension", "Usually recovers"],
            ["Medial K-wire", "Ulnar (iatrogenic)", "Finger abduction", "Remove pin, usually recovers"],
          ],
        },
      ],
      remember: [
        "**Clavicle: sling beats figure-of-eight.**",
        "**Holstein-Lewis = distal-third spiral humerus + radial palsy.**",
        "**Gartland II = posterior cortex intact.**",
        "**AIN commonest, ulnar iatrogenic** in supracondylar fracture.",
        "**Pink pulseless: watch; white pulseless: explore.**",
        "**Gunstock deformity** = cubitus varus, commonest late complication.",
        "**Hypertrophic needs stability; atrophic needs biology.**",
      ],
    },
  },
};

export default revision;
