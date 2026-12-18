import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-shoulder-dislocation": {
    checked: "2026-10",
    updated: [
      "BESS/BOA traumatic anterior instability pathway 2015 remains the reference pathway (no new major guideline 2023-2026)",
      "Systematic reviews 2017-2023: low-force reduction (FARES, scapular manipulation, external rotation) preferred over Kocher/Hippocratic",
      "Intra-articular lignocaine as alternative to procedural sedation (Cochrane 2011, now standard ED practice)",
      "POCUS accepted to confirm dislocation and reduction (meta-analysis 2017)",
      "Subcritical glenoid bone loss (13.5-17%) and glenoid track concept now guide Bankart vs Latarjet vs remplissage",
      "External-rotation bracing abandoned; short sling 1-3 weeks with early rehabilitation",
    ],
    master: {
      heading: "Master revision table - Shoulder dislocation",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Complete loss of glenohumeral contact; shoulder is the **commonest large joint to dislocate** (about 45-50% of major dislocations)."],
        ["Types", "**Anterior about 95%** (subcoracoid commonest), **posterior 2-4%** (seizure, shock), **luxatio erecta under 1%**."],
        ["Pathoanatomy", "**Bankart** (anteroinferior labrum + IGHL avulsion) in young; **Hill-Sachs** posterolateral head impaction; reverse lesions in posterior; cuff tear in elderly."],
        ["Classification", "Direction; acute/chronic (over 3 weeks)/recurrent; **TUBS vs AMBRI**; **Stanmore polar I-III**."],
        ["Clinical", "**Squared shoulder**, arm abducted + externally rotated, head in deltopectoral groove; **Dugas, Hamilton ruler, Bryant, Callaway**; posterior: cannot externally rotate."],
        ["Nerve check", "**Axillary nerve**: regimental badge sensation + deltoid contraction, documented **before and after** reduction."],
        ["X-ray", "**AP + scapular Y or axillary** before and after; posterior: **light bulb, rim sign over 6 mm, trough line**; CT bone loss, MRI labrum/cuff."],
        ["Analgesia", "IV morphine 0.1 mg/kg or fentanyl 1 microgram/kg, Entonox, **intra-articular lignocaine 1% 10-20 mL**, or ketamine/propofol sedation."],
        ["Reduction", "Low-force: **external rotation, scapular manipulation, FARES, Cunningham, Milch, Stimson**; avoid forceful Kocher/Hippocratic."],
        ["After-care", "Sling **1-3 weeks**, early movement in elderly, avoid abduction-external rotation 6 weeks, cuff/scapular rehab; sport at about 3 months."],
        ["Surgery", "**Arthroscopic Bankart** (recurrence 50%+ to 10-15%); **Latarjet** for bone loss over 20% or **ISIS over 6**; remplissage for off-track Hill-Sachs."],
        ["Complications", "**Recurrence (commonest)**, axillary nerve 5-35% (neurapraxia), cuff tear (elderly), greater tuberosity fracture 15-30%, artery injury, stiffness, arthropathy."],
        ["Referral", "Same day: fracture-dislocation, neurovascular deficit, irreducible, posterior; fast-track: first dislocation under 25, bony Bankart, cuff tear over 40."],
        ["Exam one-liners", "Young recur, old tear the cuff; bilateral posterior = fit or shock; always X-ray before and after."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute shoulder dislocation: assessment to after-care",
        steps: [
          { label: "Painful shoulder after fall, sport or seizure", detail: "Arm supported, squared shoulder or locked internal rotation" },
          { label: "Document axillary nerve, pulse, distal nerves", detail: "Regimental badge sensation and deltoid contraction" },
          { label: "Analgesia, then X-ray AP + Y or axillary view", detail: "Morphine 0.1 mg/kg IV or Entonox" },
          { label: "Fracture-dislocation, deficit or posterior?", tone: "decision" },
          { label: "Yes - orthopaedics; reduce under anaesthesia", detail: "Avoid manipulation of neck fractures in clinic", tone: "warn" },
          { label: "No - IAL or sedation, low-force reduction", detail: "Lignocaine 1% 10-20 mL; FARES, scapular, ER" },
          { label: "Re-check nerves and X-ray after reduction" },
          { label: "Sling 1-3 weeks, physiotherapy, review 1-2 weeks", detail: "Over 40 unable to lift arm at 3 weeks - image cuff", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for instability",
        steps: [
          { label: "Older first-time dislocator", detail: "Short sling, early movement, screen for cuff tear" },
          { label: "Atraumatic or muscle-patterning (AMBRI)", detail: "Rehabilitation at least 6 months" },
          { label: "Young first-time traumatic (TUBS)", detail: "Rehab vs early arthroscopic Bankart - shared decision", tone: "decision" },
          { label: "Recurrent with minimal bone loss", detail: "Arthroscopic Bankart repair, remplissage if off-track" },
          { label: "Glenoid loss over 20% or ISIS over 6", detail: "Latarjet coracoid transfer", tone: "warn" },
          { label: "Chronic locked or arthropathy", detail: "Open reduction or arthroplasty", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Anterior vs posterior dislocation",
        columns: ["Feature", "Anterior", "Posterior"],
        rows: [
          ["Frequency", "About 95%", "2-4%"],
          ["Mechanism", "Abduction + external rotation", "Seizure, electric shock"],
          ["Arm position", "Abducted, externally rotated", "Adducted, locked internal rotation"],
          ["Key sign", "Squared shoulder, Dugas positive", "Cannot externally rotate"],
          ["X-ray", "Head below coracoid", "Light bulb, rim sign, trough line"],
          ["Lesions", "Bankart, Hill-Sachs", "Reverse Bankart, reverse Hill-Sachs"],
          ["Pitfall", "Missed fracture before reduction", "Missed diagnosis in about half"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Shoulder** is the commonest large joint to dislocate, about half of all major dislocations.",
            "**Anterior** about 95%, posterior 2-4%, luxatio erecta under 1%.",
            "Peaks in **young men** (sport, crashes) and **older women** (falls).",
            "In India, **neglected dislocations** after bone-setter treatment still present late.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Bankart lesion**: anteroinferior labrum torn off the glenoid; the essential lesion in the young.",
            "**Hill-Sachs lesion**: dent in the posterolateral humeral head from the glenoid rim.",
            "**Axillary nerve** runs under the capsule round the surgical neck, so it is stretched.",
            "Older patients tear the **rotator cuff** instead of the labrum.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Anterior**: subcoracoid, subglenoid, subclavicular, intrathoracic.",
            "**TUBS**: traumatic, unidirectional, Bankart, surgery.",
            "**AMBRI**: atraumatic, multidirectional, bilateral, rehabilitation, inferior capsular shift.",
            "**Chronic** dislocation means unreduced for more than about 3 weeks.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "**Squared-off shoulder**, prominent acromion, arm held abducted and externally rotated.",
            "**Dugas test**: cannot touch opposite shoulder with elbow on chest.",
            "**Hamilton ruler**: ruler touches acromion and lateral epicondyle together.",
            "**Posterior**: arm locked in internal rotation, cannot externally rotate.",
            "Check **regimental badge** sensation and deltoid contraction before and after reduction.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**AP plus Y or axillary view** before and after reduction.",
            "Posterior signs: **light bulb**, rim sign over 6 mm, trough line.",
            "**CT** for glenoid bone loss; **MRI** for labrum and cuff.",
            "**POCUS** confirms dislocation and reduction when X-ray is delayed.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Analgesia** first: IV morphine or fentanyl, or Entonox.",
            "**Intra-articular lignocaine** 1% 10-20 mL works as well as sedation.",
            "Use gentle methods: **external rotation, scapular manipulation, FARES**.",
            "Avoid forceful **Kocher or Hippocratic** methods, especially in the elderly.",
            "**Sling 1-3 weeks**, then cuff and scapular physiotherapy.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Young athletes: **arthroscopic Bankart repair** cuts recurrence to about 10-15%.",
            "**Latarjet** if glenoid bone loss over 20% or ISIS over 6.",
            "**Remplissage** for an off-track Hill-Sachs lesion.",
            "Atraumatic instability: **rehabilitation** for at least 6 months before surgery.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Over 40** unable to lift arm at 3 weeks: image for cuff tear.",
            "**Epilepsy**: control seizures before any stabilisation surgery.",
            "**Pregnancy**: prefer intra-articular lignocaine; avoid deep sedation.",
            "**PHC**: confirm clinically, use no-sedation techniques, then refer for X-ray.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Recurrence** is commonest: 70-90% under 20, 10-15% over 40.",
            "**Axillary nerve** injury 5-35%, usually recovers by 3-6 months.",
            "**Greater tuberosity fracture** 15-30%; iatrogenic neck fracture with force.",
            "**Cold pale hand** or axillary swelling means arterial injury: refer now.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: fracture-dislocation, deficit, irreducible, posterior, open.",
            "**Fast-track**: first dislocation under 25, bony Bankart, suspected cuff tear.",
            "Review at **1-2 weeks**, 6 weeks and 3 months; sport at about 3 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used for reduction",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% intra-articular", "10-20 mL, max 3 mg/kg", "Single; wait 10-15 min", "LA toxicity; avoid infected skin"],
            ["Morphine", "0.1 mg/kg IV titrated", "Repeat to effect", "Respiratory depression, vomiting"],
            ["Fentanyl", "1 microgram/kg IV", "Repeat 0.5 microgram/kg", "Apnoea, chest-wall rigidity"],
            ["Ketamine", "1-1.5 mg/kg IV", "0.5 mg/kg top-up", "Emergence reactions, laryngospasm"],
            ["Propofol", "0.5-1 mg/kg IV", "Small boluses", "Apnoea, hypotension"],
            ["Ibuprofen after reduction", "400 mg TDS oral", "5-7 days", "GI bleed, AKI; avoid in CKD"],
          ],
        },
        {
          heading: "TUBS vs AMBRI",
          columns: ["Feature", "TUBS", "AMBRI"],
          rows: [
            ["Onset", "Traumatic", "Atraumatic"],
            ["Direction", "Unidirectional (anterior)", "Multidirectional"],
            ["Side", "Unilateral", "Often bilateral"],
            ["Lesion", "Bankart", "Lax capsule, no Bankart"],
            ["Treatment", "Surgery often needed", "Rehabilitation; inferior capsular shift if fails"],
          ],
        },
        {
          heading: "Differential of a painful deformed shoulder",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Anterior dislocation", "Squared shoulder, Dugas positive", "AP + Y view"],
            ["Posterior dislocation", "No external rotation, after fit", "Axillary view or CT"],
            ["Proximal humerus fracture", "Elderly, bruising, contour kept", "AP + Y view"],
            ["AC joint dislocation", "Step at AC joint", "Zanca view"],
            ["Rotator cuff tear", "Weak active, full passive", "Ultrasound or MRI"],
          ],
        },
      ],
      remember: [
        "Anterior 95%; posterior after fits and shocks.",
        "Young recur (Bankart), old tear the cuff.",
        "Axillary nerve: regimental badge plus deltoid, before and after.",
        "One AP view misses posterior dislocation; light bulb sign.",
        "IAL 10-20 mL of 1% lignocaine equals sedation.",
        "Gentle methods first; Kocher risks neck fracture.",
        "ISIS over 6 or bone loss over 20%: Latarjet.",
      ],
    },
  },
  "musculoskeletal-osteoarthritis-hip-hand": {
    checked: "2026-10",
    updated: [
      "EULAR 2023 classification criteria for hand OA (Ann Rheum Dis 2024)",
      "METHODS trial (Lancet 2023): methotrexate for hand OA with synovitis - specialist option",
      "GBD 2021 OA analysis (Lancet Rheumatol 2023): 595 million with OA, near 1 billion by 2050",
      "NICE NG226 2022: clinical diagnosis, no routine paracetamol/weak opioids, referral for replacement without scoring tools or BMI/age cut-offs",
      "AAOS hip OA CPG 2023 update: NSAIDs, physiotherapy, IA steroid; against hyaluronic acid",
      "AGS Beers 2023: avoid chronic oral NSAIDs in older adults unless no alternative and with PPI",
    ],
    master: {
      heading: "Master revision table - Osteoarthritis of hip and hand",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Whole-joint disease** of cartilage, bone, synovium; clinical diagnosis if **45+, activity pain, stiffness 30 min or less** (NICE NG226)."],
        ["Epidemiology", "**595 million** with OA (GBD 2021); hand second, hip third; primary hip OA **less common in Indians** - think AVN and TB."],
        ["Risk factors", "Age, female, genetics, obesity (also hand - metabolic), farming; hip: **DDH, FAI, Perthes, SCFE, AVN**."],
        ["Pathology", "MMP-13, ADAMTS-5, IL-1 synovitis, sclerosis, cysts, osteophytes (TGF-beta); pain from synovium and bone, central sensitisation."],
        ["Hand features", "**Heberden's (DIP), Bouchard's (PIP)**, thumb-base squaring, grind test positive; erosive OA = gull-wing."],
        ["Hip features", "Groin pain to knee; **painful loss of internal rotation first**; Trendelenburg; FFD (Thomas test); socks and squatting difficult."],
        ["Criteria", "Hand: **ACR 1990**, **EULAR 2023**; Hip: **ACR 1991** (pain + 2 of ESR under 20, osteophytes, JSN); KL 0-4, Tonnis, Eaton-Littler."],
        ["Investigations", "None if typical; X-ray **LOSS**; ESR/CRP, RF/anti-CCP only to exclude; MRI for AVN/TB; US-guided hip injection."],
        ["Core treatment", "**Education, exercise, weight loss 5-10%**; walking stick opposite hand; **thumb-base splint**."],
        ["Drugs", "**Topical diclofenac** first (hand); oral NSAID + PPI; duloxetine 60 mg; short tramadol; no routine paracetamol (NICE)."],
        ["Injection", "Hip: **image-guided triamcinolone 40 mg**; hand: IP/CMC selected; not within 3 months of arthroplasty."],
        ["Not recommended", "Glucosamine, hyaluronic acid (hip), **hydroxychloroquine** (hand), bisphosphonates, strong opioids."],
        ["Surgery", "**THA** when QoL substantially affected; no age/BMI/smoking exclusion; **trapeziectomy** for thumb; DIP fusion."],
        ["Red flags", "Hot joint, night pain and weight loss, rapid collapse, young with steroids/alcohol (AVN), TB features."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing hip or hand OA in the clinic",
        steps: [
          { label: "Joint pain in a person aged 45 or over" },
          { label: "Activity-related, stiffness 30 min or less?", tone: "decision" },
          { label: "Yes and typical signs - clinical OA diagnosis", detail: "Hip: painful IR loss; hand: Heberden's, Bouchard's, CMC", tone: "good" },
          { label: "Atypical: young, long stiffness, hot joint, night pain", tone: "warn" },
          { label: "Then X-ray, ESR/CRP, RF/anti-CCP, aspiration", detail: "MRI for AVN, TB, fracture, tumour" },
          { label: "Assess function, mood, drug use, comorbidity", detail: "Oxford Hip Score, grip, falls" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for hip and hand OA",
        steps: [
          { label: "Education, exercise, weight loss", detail: "For every patient, at every stage", tone: "good" },
          { label: "Aids: stick, raised seat, thumb-base splint", detail: "Joint protection" },
          { label: "Topical NSAID", detail: "Diclofenac 1% gel QID - first for hand" },
          { label: "Oral NSAID + PPI, or duloxetine", detail: "Ibuprofen 400 mg TDS; duloxetine 30 then 60 mg" },
          { label: "Intra-articular steroid", detail: "Hip image-guided 40 mg TA; thumb CMC 10 mg", tone: "decision" },
          { label: "Surgery: THA, trapeziectomy, DIP fusion", detail: "When QoL substantially affected", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Hand OA vs rheumatoid arthritis",
        columns: ["Feature", "Hand OA", "Rheumatoid arthritis"],
        rows: [
          ["Joints", "DIP, PIP, thumb CMC", "MCP, PIP, wrist"],
          ["Swelling", "Hard bony", "Soft, boggy"],
          ["Stiffness", "Under 30 min", "Over 60 min"],
          ["X-ray", "Osteophytes, central erosions", "Osteopenia, marginal erosions"],
          ["Serology", "Negative", "RF, anti-CCP positive"],
          ["Treatment", "Exercise, splint, topical NSAID", "Methotrexate early"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**OA** is a whole-joint disease, not simple wear and tear.",
            "Diagnose clinically: **45 or over**, activity pain, stiffness 30 minutes or less.",
            "About **595 million** people have OA worldwide (GBD 2021).",
            "**Primary hip OA** is less common in Indians; think AVN and TB in the young.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Risks: **age, female sex, genes, obesity**, farming, previous injury.",
            "Hip secondary causes: **DDH, FAI, Perthes, SCFE, AVN, TB**.",
            "Enzymes **MMP-13 and ADAMTS-5** break down cartilage.",
            "Pain comes from **synovium and subchondral bone**, so X-ray and pain disagree.",
            "**Obesity** raises hand OA too, showing a metabolic effect.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Hip pain in **groin and thigh**, often referred to the knee.",
            "**Painful loss of internal rotation** is the earliest hip sign.",
            "Late hip deformity: **flexion, adduction, external rotation**.",
            "**Heberden's** nodes at DIP, **Bouchard's** at PIP.",
            "Thumb base: **squaring** and positive grind test.",
            "**Erosive OA**: sudden red swollen IP joints, gull-wing X-ray.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**ACR 1990** hand criteria; **EULAR 2023** hand classification criteria.",
            "**ACR 1991** hip: pain plus two of ESR under 20, osteophytes, joint-space narrowing.",
            "**Kellgren-Lawrence** 0-4; grade 2 or more is radiographic OA.",
            "**Eaton-Littler** I-IV stages thumb-base OA.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "No tests needed when presentation is **typical**.",
            "X-ray signs: **LOSS** - loss of space, osteophytes, sclerosis, cysts.",
            "**RF and anti-CCP** only if MCP or wrist synovitis.",
            "**MRI** if AVN, TB, fracture or tumour is suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Education, exercise, weight loss** for every patient.",
            "**Walking stick** in the opposite hand for hip OA.",
            "**Thumb-base splint** for first CMC OA.",
            "**Topical diclofenac** gel is the first drug for hand OA.",
            "Oral NSAID at lowest dose, shortest time, **with a PPI**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Duloxetine** 60 mg daily for widespread or sensitised pain.",
            "Hip steroid injection must be **image-guided**.",
            "No **glucosamine, hyaluronic acid or hydroxychloroquine**.",
            "Specialist inflammatory hand OA: **prednisolone or methotrexate** trials positive.",
            "**THA** when quality of life is substantially affected.",
            "Thumb base: **trapeziectomy**; DIP: fusion.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: topical NSAIDs; avoid chronic oral NSAIDs (Beers 2023).",
            "**CKD**: avoid oral NSAIDs if eGFR under 30.",
            "**Heart disease**: naproxen safest NSAID; avoid coxibs.",
            "**Diabetes**: steroid injection raises glucose for 2-5 days.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Urgent: **hot joint**, night pain, weight loss, rapid hip collapse.",
            "Refer for THA without age, BMI or smoking **cut-offs** (NICE NG226).",
            "On NSAIDs check **BP, eGFR and Hb** at least yearly.",
            "Avoid steroid injection within **3 months** of planned replacement.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for hip and hand OA",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Diclofenac 1% gel", "2-4 g topical QID", "2-4 weeks, then as needed", "Local rash; safest NSAID route"],
            ["Ibuprofen", "400 mg TDS oral", "Short, with PPI", "GI bleed, AKI, raised BP"],
            ["Naproxen", "250-500 mg BD oral", "Short, with PPI", "GI bleed; best CV profile"],
            ["Etoricoxib", "30-60 mg OD oral", "Short", "CV risk, oedema; avoid in IHD"],
            ["Duloxetine", "30 mg OD then 60 mg OD", "Review 8-12 weeks", "Nausea, hyponatraemia"],
            ["Tramadol", "50-100 mg 6-8 hourly oral", "Short term only", "Seizures, serotonin syndrome, falls"],
            ["Triamcinolone acetonide", "Hip 40 mg IA image-guided", "Not more than every 3 months", "Flare, infection, hyperglycaemia"],
          ],
        },
        {
          heading: "Differential diagnosis of hip pain",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Hip OA", "Groin pain, painful IR loss", "AP pelvis X-ray"],
            ["Trochanteric pain syndrome", "Lateral pain, full rotation", "Clinical"],
            ["Lumbar stenosis", "Buttock pain, claudication", "MRI spine"],
            ["Avascular necrosis", "Young, steroid or alcohol", "MRI"],
            ["TB hip", "Night cries, high ESR, osteopenia", "X-ray, MRI, biopsy"],
            ["Occult NOF fracture", "Fall, cannot bear weight", "X-ray then MRI"],
          ],
        },
        {
          heading: "Grading systems",
          columns: ["System", "Joint", "Key point"],
          rows: [
            ["Kellgren-Lawrence 0-4", "Any", "2 = definite osteophyte; 4 = severe JSN"],
            ["Tonnis 0-3", "Hip", "3 = large cysts, head deformity"],
            ["Eaton-Littler I-IV", "Thumb CMC", "IV = scaphotrapezial OA"],
            ["ACR 1991", "Hip", "Pain + 2 of ESR under 20, osteophytes, JSN"],
          ],
        },
      ],
      remember: [
        "LOSS: loss of joint space, osteophytes, subchondral sclerosis, subchondral cysts.",
        "H is higher: Heberden's DIP; B is below: Bouchard's PIP.",
        "Hip OA: internal rotation goes first.",
        "Core triad: educate, exercise, lose weight.",
        "Gull-wing = erosive OA; pencil-in-cup = psoriatic.",
        "Refer for THA on quality of life, not X-ray, age or BMI.",
        "Young Indian with stiff hip: AVN or TB until proved otherwise.",
      ],
    },
  },
  "musculoskeletal-joint-injection": {
    checked: "2026-10",
    updated: [
      "EULAR recommendations for intra-articular therapies 2021: asepsis, image guidance, anticoagulants usually continued, diabetic warning, acceptable in pregnancy",
      "NICE NG226 2022: IA steroid for short-term relief alongside exercise; no hyaluronic acid",
      "ACR/AF 2019 (current): IA steroid strongly recommended knee and hip; strongly against PRP and stem cells",
      "AAOS knee OA CPG 2021: IA steroid for short-term relief",
      "Safety signal 2019-2024: rapidly progressive OA and insufficiency fracture after IA steroid",
      "ACR gout 2020: IA steroid first-line option for a flare in one or two large joints",
    ],
    master: {
      heading: "Master revision table - Joint and soft-tissue injection",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Depot **corticosteroid ± local anaesthetic** into joint, bursa or sheath; **bridge to rehabilitation**, short-term relief."],
        ["Indications", "Knee OA flare, inflammatory monoarthritis, gout/CPPD, **frozen shoulder**, subacromial pain, **de Quervain's**, trigger finger, carpal tunnel, trochanteric pain."],
        ["Absolute CI", "**Septic joint**, overlying skin infection, bacteraemia, allergy; prosthetic joint (orthopaedics only)."],
        ["Relative CI", "Poor diabetic control, high INR, within **3 months of arthroplasty**, repeated injections, tendon (never inject into), **ritonavir/cobicistat**."],
        ["Drugs", "**MPA**: large 40-80 mg, medium 20-40, small 10-20; **TA** 40/20/10 mg; **hexacetonide for JIA**; hydrocortisone superficial; lignocaine 1%."],
        ["Frequency", "About **3-4 per joint per year, at least 3 months apart**; repeated knee TA caused cartilage loss (McAlindon 2017)."],
        ["Technique", "Consent, mark, **chlorhexidine-alcohol, no-touch**, **aspirate first**, inject without resistance, plaster, observe, rest 24-48 h, document."],
        ["Knee", "**Superolateral**: 1 cm above and lateral to superolateral patella, under the patella; 21 G."],
        ["Shoulder", "Glenohumeral posterior: 2-3 cm below, 1-2 cm medial to posterolateral acromion, aim at coracoid; subacromial under acromion."],
        ["Hand/wrist", "Carpal tunnel ulnar to palmaris longus; de Quervain first extensor sheath; trigger finger A1 pulley; thumb CMC avoid radial artery."],
        ["Synovial fluid", "Normal under 200; non-inflammatory 200-2000; inflammatory 2000-50 000; **septic over 50 000**; urate negative, CPPD positive birefringence."],
        ["Complications", "**Post-injection flare** (6-24 h), sepsis (rare, 2-7 days), atrophy, depigmentation, tendon rupture, **hyperglycaemia up to 5 days**, flushing."],
        ["Evidence", "EULAR IAT 2021; NICE NG226; ACR 2019 strongly against PRP; **tennis elbow steroid worse at 1 year**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Safe joint injection: step by step",
        steps: [
          { label: "Confirm indication and exclude infection", detail: "Fever, hot joint, skin breach, prosthesis - do not inject", tone: "decision" },
          { label: "Consent, check drug, mark landmarks" },
          { label: "Chlorhexidine-alcohol, let dry, no-touch technique" },
          { label: "Aspirate any effusion first", detail: "Cloudy fluid - cell count, Gram, culture, crystals; stop", tone: "warn" },
          { label: "Inject steroid + LA without resistance", detail: "MPA 40-80 mg large, 20-40 medium, 10-20 small" },
          { label: "Observe 15-30 min, rest 24-48 h, safety-net", detail: "Diabetics: glucose up to 5 days" },
          { label: "Review 4-6 weeks with exercise programme", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing agent and route by site",
        root: "Site to inject",
        arms: [
          { label: "Large joint (knee, shoulder)", steps: ["MPA 40-80 mg or TA 40 mg", "Lignocaine 1% 2-5 mL", "Knee superolateral"] },
          { label: "Hip", tone: "warn", steps: ["Image-guided only", "TA 40 mg", "Not within 3 months of THA"] },
          { label: "Small joints and sheaths", steps: ["MPA 10-20 mg, small volume", "25 G needle", "Beside, not into, tendon"] },
          { label: "Superficial sites", steps: ["Hydrocortisone to limit atrophy", "Warn about depigmentation"] },
          { label: "Child with JIA", tone: "good", steps: ["Triamcinolone hexacetonide", "Sedation often needed"] },
        ],
      },
      {
        kind: "compare",
        heading: "Post-injection flare vs septic arthritis",
        columns: ["Feature", "Flare", "Septic arthritis"],
        rows: [
          ["Onset", "6-24 hours", "2-7 days"],
          ["Course", "Settles in 1-3 days", "Worsens"],
          ["Fever", "Absent", "Often present"],
          ["Cause", "Steroid crystals", "Bacteria"],
          ["Action", "Rest, ice, analgesia", "Aspirate, culture, IV antibiotics"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Depot **corticosteroid** with local anaesthetic into a joint, bursa or sheath.",
            "Gives **short-term relief** so exercise and rehabilitation can start.",
            "**Blind injection** is often inaccurate at shoulder, small joints and hip.",
            "In India, repeated **unregistered pain injections** cause sepsis and Cushing's.",
          ],
        },
        {
          title: "Indications and contraindications",
          points: [
            "Use for **knee OA flare**, frozen shoulder, de Quervain's, trigger finger, carpal tunnel.",
            "Never inject a **possibly infected** joint or through infected skin.",
            "**Prosthetic joints** are for the orthopaedic team only.",
            "Avoid within **3 months** of planned joint replacement.",
            "Never inject **into a tendon**, Achilles or patellar tendon.",
            "**Ritonavir** with triamcinolone causes iatrogenic Cushing's.",
          ],
        },
        {
          title: "Pharmacology",
          points: [
            "Steroids switch off **NF-kappaB**, cutting cytokines and synovitis.",
            "**Hexacetonide** lasts longest; preferred in JIA.",
            "**Hydrocortisone** causes least atrophy at superficial sites.",
            "**Lignocaine 1%** gives instant relief and confirms placement.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Large joint: **MPA 40-80 mg** or TA 40 mg.",
            "Medium joint: **MPA 20-40 mg**; small joint: 10-20 mg.",
            "Limit to about **3-4 injections** per joint per year, 3 months apart.",
            "**Aspirate first**; cloudy fluid goes to the lab, not a steroid.",
            "Clean with **chlorhexidine-alcohol** and use a no-touch technique.",
          ],
        },
        {
          title: "Techniques by site",
          points: [
            "**Knee**: 1 cm above and lateral to superolateral patella.",
            "**Glenohumeral**: posterior, below acromion corner, aim at coracoid.",
            "**Carpal tunnel**: ulnar to palmaris longus; stop if paraesthesia.",
            "**Trigger finger**: A1 pulley at the distal palmar crease.",
            "**Hip**: ultrasound or fluoroscopic guidance only.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Send aspirate for **cell count, Gram stain, culture, crystals**.",
            "WBC over **50 000** suggests sepsis, but lower counts do not exclude it.",
            "**Urate** crystals: needles, negative birefringence.",
            "**CPPD** crystals: rhomboid, weakly positive birefringence.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: glucose rises for up to 5 days; monitor.",
            "**Anticoagulants**: usually continue if INR in range or on DOAC.",
            "**Pregnancy**: IA steroid acceptable when clearly needed.",
            "**Children**: triamcinolone hexacetonide for JIA.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Post-injection flare** starts within hours and settles in 3 days.",
            "**Septic arthritis** starts after 2-7 days and worsens with fever.",
            "**Skin atrophy and depigmentation**, very visible on darker skin.",
            "Repeated knee injections may **speed cartilage loss**.",
          ],
        },
        {
          title: "Referral and latest updates",
          points: [
            "Review at **4-6 weeks**; refer after two failed injections.",
            "**EULAR 2021** intra-articular therapy recommendations are the current reference.",
            "ACR 2019 is **strongly against PRP** and stem-cell injections.",
            "**Tennis elbow** steroid helps at 6 weeks, harms at 1 year.",
          ],
        },
      ],
      tables: [
        {
          heading: "Injection drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methylprednisolone acetate", "IA 40-80 mg large, 20-40 medium, 10-20 small", "Repeat not before 3 months", "Flare, atrophy, hyperglycaemia"],
            ["Triamcinolone acetonide", "IA 40 mg large, 10-20 medium, 5-10 small", "Repeat not before 3 months", "Atrophy; ritonavir interaction"],
            ["Triamcinolone hexacetonide", "IA about 1 mg/kg large joints in JIA", "Longest-acting", "Atrophy if leaked"],
            ["Hydrocortisone acetate", "25-50 mg superficial sites", "Short-acting", "Least atrophy"],
            ["Lignocaine 1%", "0.5-5 mL with steroid", "1-2 hours", "Toxicity if intravascular"],
          ],
        },
        {
          heading: "Synovial fluid categories",
          columns: ["Type", "WBC per microlitre", "Causes"],
          rows: [
            ["Normal", "Under 200", "-"],
            ["Non-inflammatory", "200-2000", "OA, trauma"],
            ["Inflammatory", "2000-50 000", "RA, gout, CPPD"],
            ["Septic", "Usually over 50 000", "Staph aureus, strep, gonococcus"],
            ["Haemorrhagic", "Variable", "Trauma, haemophilia, anticoagulants"],
          ],
        },
        {
          heading: "Contraindications",
          columns: ["Type", "Examples"],
          rows: [
            ["Absolute", "Septic joint, skin infection, bacteraemia, allergy"],
            ["Specialist only", "Prosthetic joint, hip (image-guided)"],
            ["Relative", "Poor diabetes control, high INR, within 3 months of arthroplasty"],
            ["Never", "Injection into tendon substance"],
          ],
        },
      ],
      remember: [
        "Aspirate first, inject second.",
        "3-3-3: three a year, three months apart, not within three months of replacement.",
        "Large 40-80, medium 20-40, small 10-20 mg methylprednisolone.",
        "Flare early and settles; infection late and worsens.",
        "Hexacetonide for JIA; hydrocortisone for superficial sites.",
        "Ritonavir plus triamcinolone: Cushing's.",
        "Knee: superolateral, under the patella.",
      ],
    },
  },
};

export default revision;
