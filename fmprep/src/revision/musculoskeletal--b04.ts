import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-chronic-pain-management": {
    checked: "2026-10",
    updated: [
      "IASP 2020 revised definition of pain (pain resembling tissue damage counts).",
      "ICD-11 (effective 2022): chronic primary pain versus six chronic secondary pain categories.",
      "NICE NG193 2021: exercise, CBT/ACT and antidepressants for chronic primary pain; do not start opioids, NSAIDs, paracetamol or gabapentinoids.",
      "CDC 2022 opioid guideline: no hard ceiling, careful review above 50 MME/day, avoid abrupt tapering, offer naloxone.",
      "WHO 2023 chronic primary low back pain guideline: education, exercise, psychological therapy; against routine opioids.",
      "NeuPSIG 2025: TCAs, SNRIs and gabapentinoids remain first line for neuropathic pain.",
      "AGS Beers 2023: avoid amitriptyline in older adults.",
    ],
    master: {
      heading: "Master revision table - Chronic pain in primary care",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pain **persisting or recurring over 3 months**; IASP 2020 pain definition includes pain 'resembling' tissue damage."],
        ["Epidemiology", "About **20% of adults** worldwide; **India 19.3%** (Dureja survey 2014), knee and back commonest; depression in 30-50%."],
        ["Classification", "ICD-11: **chronic primary pain** (fibromyalgia, CRPS, chronic primary LBP, IBS) vs **six secondary** (cancer, post-surgical, neuropathic, headache/orofacial, visceral, musculoskeletal)."],
        ["Mechanism", "**Nociceptive, neuropathic, nociplastic**; central sensitisation (NMDA wind-up), loss of descending 5-HT/NA inhibition, Nav channels and alpha-2-delta in nerve injury."],
        ["Causes of aches", "OA, back pain, RA, SpA, **PMR**, vitamin D deficiency, hypothyroid, statins, chikungunya, neuropathy, **myeloma/metastases/TB**, depression, fibromyalgia."],
        ["Inflammatory vs not", "Inflammatory: **stiffness over 30-60 min**, synovitis, systemic features, **raised ESR/CRP**; fibromyalgia: tenderness without swelling, normal markers."],
        ["Fibromyalgia criteria", "**ACR 2016**: WPI 7 + SSS 5, or WPI 4-6 + SSS 9; pain in 4 of 5 regions; 3 months; not a diagnosis of exclusion."],
        ["Assessment", "Pain map, **PEG scale**, DN4 (4/10), PHQ-9, GAD-7, sleep, yellow flags, red flags, opioid risk."],
        ["Investigations", "CBC, ESR, CRP, TSH, Ca, PO4, ALP, 25(OH)D, creatinine, HbA1c, CK if statin; RF/anti-CCP only with synovitis; SPEP if over 50; **no screening ANA**."],
        ["Non-drug care", "**Graded exercise** 8-12 weeks, **CBT/ACT**, pacing, sleep hygiene, weight loss, education ('hurt is not harm')."],
        ["Drugs", "**Amitriptyline 10-50 mg** nocte, **duloxetine 60 mg** OD, **pregabalin 150-300 mg/day**, gabapentin; topical NSAID for focal OA; opioids last and short."],
        ["Special groups", "Elderly: avoid amitriptyline (Beers 2023); CKD: no NSAIDs, cut gabapentinoids; pregnancy: paracetamol, no NSAIDs from 20 weeks."],
        ["Referral", "Rheumatology for synovitis/PMR; pain clinic if refractory 3-6 months; psychiatry for suicidality; review every 4-8 weeks."],
        ["Latest", "NICE NG193 2021, CDC 2022, WHO 2023 LBP, NeuPSIG 2025, ICD-11 2022, Beers 2023."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Chronic aches and pains: OPD work-up",
        steps: [
          { label: "Pain over 3 months - history, pain map, PEG score", detail: "Mechanism: nociceptive, neuropathic, nociplastic" },
          { label: "Red flags?", detail: "Over 50 new pain, weight loss, fever, night pain, cancer, TB, neuro deficit", tone: "decision" },
          { label: "Yes - urgent work-up or referral", detail: "ESR, CRP, SPEP, imaging; PMR/GCA, myeloma, metastases, TB", tone: "warn" },
          { label: "Synovitis or stiffness over 30-60 minutes?", tone: "decision" },
          { label: "Inflammatory arthritis - RF, anti-CCP, HLA-B27; rheumatology", tone: "warn" },
          { label: "Baseline panel", detail: "CBC, ESR, CRP, TSH, Ca, ALP, 25(OH)D, HbA1c, CK if statin" },
          { label: "Normal tests - fibromyalgia or chronic primary pain", detail: "Apply ACR 2016 criteria; screen PHQ-9", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Chronic primary pain: multimodal management ladder",
        steps: [
          { label: "Explain, validate, set functional goals", detail: "Hurt is not harm; pacing; sleep hygiene" },
          { label: "Graded exercise programme", detail: "2-3 sessions/week for 8-12 weeks; yoga, tai chi, walking" },
          { label: "Psychological therapy", detail: "CBT or ACT; treat depression and anxiety" },
          { label: "Antidepressant", detail: "Amitriptyline 10 mg nocte to 25-50 mg or duloxetine 30 then 60 mg OD; review 8 weeks" },
          { label: "Neuropathic component: gabapentinoid", detail: "Pregabalin 75 mg BD to 150 mg BD; reduce in CKD" },
          { label: "Avoid: long-term NSAIDs, opioids, benzodiazepines", detail: "NICE NG193 2021; CDC 2022", tone: "warn" },
          { label: "Multidisciplinary pain clinic", detail: "Refractory after 3-6 months of good primary care", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Nociceptive vs neuropathic vs nociplastic pain",
        columns: ["Feature", "Nociceptive", "Neuropathic", "Nociplastic"],
        rows: [
          ["Cause", "Tissue damage or inflammation", "Lesion of somatosensory system", "Altered central processing"],
          ["Descriptors", "Aching, localised, mechanical", "Burning, shooting, electric, numb", "Widespread, with fatigue and poor sleep"],
          ["Examples", "OA, RA flare, fracture", "Diabetic neuropathy, PHN, sciatica", "Fibromyalgia, IBS, chronic primary LBP"],
          ["Screening", "Examination, ESR/CRP", "DN4 4 or more of 10", "ACR 2016 WPI and SSS"],
          ["Works", "NSAIDs, exercise, treat cause", "TCA, SNRI, gabapentinoid", "Exercise, CBT, amitriptyline, duloxetine"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chronic pain** is pain that persists or recurs for **more than 3 months**.",
            "IASP 2020 says pain can **resemble** tissue damage without any visible lesion.",
            "About **20% of adults** have chronic pain; the Indian Dureja survey found **19.3%**.",
            "Depression coexists in **30-50%**, and chronic pain roughly doubles **suicide** risk.",
            "**Fibromyalgia** affects 2-4% of adults, more often women.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Mechanical**: knee OA, chronic back and neck pain, soft-tissue rheumatism.",
            "**Inflammatory**: RA, spondyloarthritis, SLE, and **polymyalgia rheumatica** over 50.",
            "**Metabolic**: vitamin D deficiency, osteomalacia, hypothyroidism, hyperparathyroidism, diabetes.",
            "**Drugs**: statins, aromatase inhibitors, fluoroquinolones; **post-chikungunya** arthralgia is common in India.",
            "**Masquerades**: myeloma, bone metastases and tuberculosis.",
            "**Yellow flags**: fear-avoidance, catastrophising, low mood, poor sleep, litigation.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Peripheral sensitisation**: PGE2, bradykinin and NGF lower nociceptor thresholds; NSAIDs block PGE2.",
            "**Central sensitisation**: NMDA wind-up causes **allodynia** and hyperalgesia.",
            "Loss of **descending serotonin and noradrenaline** inhibition explains why TCAs and SNRIs help.",
            "Injured nerves gain **sodium channels** and **alpha-2-delta** calcium channel subunits; gabapentinoids target the latter.",
            "**Nociplastic pain** is altered central processing with normal tissues.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "ICD-11: **chronic primary pain** is a disease in itself (fibromyalgia, CRPS, IBS, primary LBP).",
            "Six **secondary** groups: cancer, post-surgical, neuropathic, headache/orofacial, visceral, musculoskeletal.",
            "Mechanism: **nociceptive, neuropathic, nociplastic**, or mixed.",
            "**ACR 2016 fibromyalgia**: WPI 7 with SSS 5, or WPI 4-6 with SSS 9, for 3 months.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Inflammatory** pattern: stiffness over 30-60 minutes, swelling, better with activity.",
            "**Mechanical** pattern: worse with use, stiffness under 30 minutes.",
            "**Neuropathic** words: burning, shooting, electric shocks, numbness, pain on light touch.",
            "**Nociplastic**: widespread pain, fatigue, unrefreshing sleep, fibro fog, IBS.",
            "Examine for **synovitis**, proximal weakness, bone tenderness, neuropathy and Beighton score.",
            "Record function with the **PEG scale**; a 30% fall is meaningful.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Baseline**: CBC, ESR, CRP, TSH, calcium, ALP, phosphate, 25(OH)D, creatinine, HbA1c.",
            "**CK** if on a statin or weak; **SPEP** if over 50 with bone pain.",
            "RF and **anti-CCP only with synovitis**; never screen with ANA.",
            "**DN4 score 4 or more** of 10 suggests neuropathic pain.",
            "Avoid routine **imaging** for non-specific chronic pain.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Explain and validate**; set functional goals, not a pain-free target.",
            "**Graded exercise** 2-3 times weekly for at least 8-12 weeks.",
            "**CBT or ACT** for distress and disability.",
            "**Amitriptyline** 10 mg at night, titrate to 25-50 mg, or **duloxetine** 60 mg daily.",
            "NICE NG193: **do not start** NSAIDs, paracetamol, opioids or gabapentinoids for chronic primary pain.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Neuropathic pain: **TCA, SNRI or gabapentinoid**; switch before combining.",
            "**Pregabalin** 75 mg twice daily, then 150 mg twice daily; reduce in CKD.",
            "Focal OA: **topical diclofenac** first, short oral NSAID with PPI next.",
            "**Opioids** last: immediate-release, lowest dose, review within 1-4 weeks, offer naloxone.",
            "Refractory after 3-6 months: **multidisciplinary pain clinic**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: avoid amitriptyline (Beers 2023); prefer topical NSAIDs and exercise.",
            "**CKD**: no NSAIDs; lower pregabalin and gabapentin doses.",
            "**Pregnancy**: paracetamol; avoid NSAIDs from 20 weeks.",
            "**Diabetes**: screen for painful neuropathy; gabapentinoid, SNRI or TCA first line.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **rheumatology** for synovitis, PMR or suspected SpA.",
            "Refer **psychiatry** for suicidality or substance use disorder.",
            "Review every **4-8 weeks**: PEG, PHQ-9, side effects; stop drugs without benefit at 8 weeks.",
            "On opioids, review **every 3 months** and taper about 10% per month.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for chronic pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amitriptyline", "10 mg orally at night, up to 25-50 mg", "Trial 6-8 weeks", "Sedation, dry mouth, QT, falls; avoid in elderly"],
            ["Duloxetine", "30 mg OD for 1 week, then 60 mg OD", "Trial 8 weeks; taper off", "Nausea, hyponatraemia, raised BP; avoid in liver disease"],
            ["Pregabalin", "75 mg BD, then 150 mg BD (max 600 mg/day)", "Trial 4-8 weeks", "Dizziness, oedema, misuse; reduce in CKD"],
            ["Gabapentin", "300 mg OD, BD, TDS over 3 days; up to 1800-3600 mg/day", "Trial 6-8 weeks", "Sedation, ataxia; reduce in CKD"],
            ["Topical diclofenac 1%", "2-4 g locally 3-4 times daily", "2-4 weeks then review", "Skin irritation only"],
            ["Tramadol", "50 mg BD-QID, max 400 mg/day", "Shortest time; review 1-4 weeks", "Seizures, serotonin syndrome, dependence"],
          ],
        },
        {
          heading: "Inflammatory vs non-inflammatory pain",
          columns: ["Feature", "Inflammatory arthritis", "Fibromyalgia", "Mechanical"],
          rows: [
            ["Morning stiffness", "Over 30-60 minutes", "Variable", "Under 30 minutes"],
            ["Swelling", "Synovial", "None objective", "Bony"],
            ["ESR / CRP", "Raised", "Normal", "Normal"],
            ["Best treatment", "DMARDs, steroids", "Exercise, CBT, amitriptyline", "Exercise, weight loss, topical NSAID"],
          ],
        },
        {
          heading: "ICD-11 chronic pain classification",
          columns: ["Group", "Examples"],
          rows: [
            ["Chronic primary pain", "Fibromyalgia, CRPS, chronic primary LBP, IBS"],
            ["Cancer-related", "Bone metastasis, chemotherapy neuropathy"],
            ["Post-surgical / post-traumatic", "Post-mastectomy, post-hernia repair pain"],
            ["Neuropathic", "Diabetic neuropathy, post-herpetic neuralgia"],
            ["Secondary musculoskeletal", "OA, RA, spondyloarthritis"],
          ],
        },
      ],
      remember: [
        "Chronic = **over 3 months**; ICD-11 = primary versus secondary.",
        "First OPD question: **inflammatory or not** - stiffness, swelling, ESR/CRP.",
        "Fibromyalgia **WPI 7 + SSS 5**; tender points were dropped in 2010.",
        "Neuropathic first line **'TSG'**: TCA, SNRI, Gabapentinoid.",
        "**Exercise** has the best evidence for chronic primary pain.",
        "Never screen widespread pain with **ANA**.",
        "Track **function (PEG)**, not just the pain score.",
      ],
    },
  },
  "musculoskeletal-pathological-fracture": {
    checked: "2026-10",
    updated: [
      "NICE NG234 2023 (spinal metastases and MSCC): whole-spine MRI within 24 hours, dexamethasone 16 mg, SINS-guided referral.",
      "ASTRO 2024 bone metastasis radiotherapy: 8 Gy single fraction for painful lesions; post-operative radiotherapy after fixation.",
      "IMWG 2019 imaging: whole-body low-dose CT replaces skeletal survey in myeloma.",
      "FDA boxed warning 2024: severe hypocalcaemia with denosumab in advanced CKD.",
      "ESMO 2020 bone health in cancer: bone-modifying agents with prior dental review.",
      "NOGG 2022: anabolic-first for very high fracture risk; treat after hip or vertebral fragility fracture without DXA.",
    ],
    master: {
      heading: "Master revision table - Pathological fractures",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Fracture through **abnormal bone** from trauma insufficient to break normal bone; fragility = fall from standing height or less."],
        ["Epidemiology", "**Osteoporosis** commonest overall (61 million Indians); bone is 3rd commonest metastatic site; fracture in **10-30%** with bone metastases."],
        ["Causes - generalised", "Osteoporosis, osteomalacia, hyperparathyroidism, renal osteodystrophy, **Paget**, OI, osteopetrosis, **myeloma**."],
        ["Causes - local", "Benign: **simple bone cyst**, ABC, NOF, enchondroma, fibrous dysplasia, GCT; malignant: osteosarcoma, Ewing, chondrosarcoma, **metastases (PB KTL)**; infection, radiation, AFF."],
        ["Pathophysiology", "**RANKL-driven osteolysis** and vicious cycle (PTHrP, TGF-beta); blastic via endothelin-1; myeloma suppresses osteoblasts (**DKK1**) so cold bone scan; cortical defect = stress riser."],
        ["Scores", "**Mirels' 9 or more** = prophylactic fixation (33% risk); Harrington criteria; **SINS** 0-6 stable, 7-12 indeterminate, 13-18 unstable."],
        ["History and exam", "Trivial trauma, **prodromal night pain**, known primary, weight loss, CRAB features; examine breast, thyroid, chest, abdomen, prostate, neurology."],
        ["Investigations", "X-ray whole bone; Ca, ALP, PO4, PTH, 25(OH)D, creatinine; **SPEP + free light chains**; PSA; CT staging, bone scan/PET; **WBLDCT** in myeloma; **biopsy before fixation**."],
        ["Emergency care", "Splint, analgesia; **hypercalcaemia**: saline then zoledronic acid 4 mg IV; **MSCC**: dexamethasone 16 mg, MRI within 24 h, surgery and/or RT."],
        ["Surgery", "Shaft: **IM nail protecting whole bone**; neck/head: **cemented arthroplasty**; embolise **renal and thyroid** metastases; post-op RT 20 Gy/5 or 30 Gy/10."],
        ["Systemic", "Treat primary; **zoledronic acid 4 mg IV** 4-12 weekly or **denosumab 120 mg SC** 4-weekly; dental review first."],
        ["Fragility fracture", "Calcium, vitamin D, **alendronate 70 mg weekly** or zoledronic acid 5 mg yearly; anabolic first if very high risk; falls prevention; FLS."],
        ["Prognosis", "Union: myeloma 67%, renal 44%, breast 37%, **lung near 0%**; hip fragility fracture 1-year mortality 20-30%."],
        ["Viva rule", "**Solitary bone lesion in an adult = primary sarcoma until proven otherwise**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected pathological fracture: work-up",
        steps: [
          { label: "Low-energy fracture or prodromal night pain", detail: "Splint, analgesia, same-day orthopaedic referral" },
          { label: "X-ray whole bone, chest X-ray, bloods", detail: "Ca, ALP, PO4, PTH, 25(OH)D, creatinine, CBC, SPEP, FLC, PSA" },
          { label: "Hypercalcaemia or cord compression?", tone: "decision" },
          { label: "Treat emergency first", detail: "Saline + zoledronic acid 4 mg; dexamethasone 16 mg + MRI within 24 h", tone: "warn" },
          { label: "Generalised bone disease (osteoporosis, osteomalacia)?", tone: "decision" },
          { label: "Fix, then osteoporosis pathway and FLS", tone: "good" },
          { label: "Focal lesion: stage (CT, bone scan/PET, WBLDCT)", detail: "Solitary or unknown primary: biopsy at tumour centre before fixation", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Metastatic long-bone lesion: treatment by risk",
        root: "Lytic or blastic long-bone metastasis",
        arms: [
          { label: "Mirels' 7 or less", tone: "good", steps: ["Radiotherapy 8 Gy single fraction for pain", "Bone-modifying agent", "Review and re-image if pain changes"] },
          { label: "Mirels' 8 (borderline)", tone: "decision", steps: ["Consider CT axial cortical involvement", "MDT decision", "Protected weight-bearing"] },
          { label: "Mirels' 9 or more / established fracture", tone: "warn", steps: ["IM nail protecting whole bone or arthroplasty", "Embolise renal/thyroid first", "Post-op radiotherapy 20 Gy/5 or 30 Gy/10"] },
        ],
      },
      {
        kind: "compare",
        heading: "Vertebral collapse: osteoporosis vs metastasis vs myeloma vs TB",
        columns: ["Feature", "Osteoporosis", "Metastasis", "Myeloma", "TB"],
        rows: [
          ["Pedicle", "Intact", "Destroyed", "Often involved", "Spared"],
          ["Disc", "Preserved", "Preserved", "Preserved", "Destroyed"],
          ["Soft tissue", "None", "Epidural mass", "Plasmacytoma", "Cold abscess"],
          ["Bone scan", "Hot", "Hot, multiple", "Cold", "Hot"],
          ["Key test", "DXA", "Staging CT, biopsy", "SPEP, FLC, WBLDCT", "Biopsy for CBNAAT"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pathological fracture**: a break through diseased bone from trauma too small to break normal bone.",
            "**Fragility fracture**: from a fall from standing height or less, usually osteoporotic.",
            "**Osteoporosis** is the commonest cause; India has about 61 million people with osteoporosis.",
            "Bone is the **third commonest site** of metastasis after lung and liver.",
            "Fracture occurs in **10-30%** of patients with bone metastases, most often breast cancer.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Generalised**: osteoporosis, osteomalacia, hyperparathyroidism, renal osteodystrophy, Paget, OI, myeloma.",
            "**Local benign**: simple bone cyst, aneurysmal bone cyst, non-ossifying fibroma, enchondroma, fibrous dysplasia.",
            "**Primary malignant**: osteosarcoma, Ewing sarcoma, chondrosarcoma.",
            "**Metastases 'PB KTL'**: prostate, breast, kidney, thyroid, lung.",
            "**Others**: osteomyelitis, TB, radiation necrosis, biopsy holes, atypical femoral fracture.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Tumour PTHrP raises **RANKL**, activating osteoclasts; released TGF-beta feeds the tumour (vicious cycle).",
            "Prostate metastases are **blastic** via endothelin-1, but the woven bone is still weak.",
            "Myeloma suppresses osteoblasts (**DKK1**), so lesions are lytic and **cold on bone scan**.",
            "A cortical hole acts as a **stress riser** and sharply lowers torsional strength.",
            "Metastatic fractures **heal poorly**; lung cancer fractures almost never unite.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Mirels' score**: site, pain, lesion type, size, 1-3 points each.",
            "Mirels' **9 or more** means prophylactic fixation; 7 or less means radiotherapy.",
            "**Harrington**: cortical loss over 50%, femoral lesion 2.5 cm or more, lesser trochanter avulsion.",
            "**SINS**: 0-6 stable, 7-12 indeterminate, 13-18 unstable spine.",
            "Lesions are **lytic, blastic or mixed** depending on the primary.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Fracture after **trivial trauma** such as turning in bed or rising from a chair.",
            "**Prodromal night or rest pain** for weeks before the break.",
            "Look for the primary: **breast, thyroid, chest, abdomen, prostate**, lymph nodes.",
            "**CRAB** features suggest myeloma: calcium high, renal failure, anaemia, bone lesions.",
            "Always do a **neurological exam** with spinal lesions; check saddle sensation.",
            "Thigh pain on long-term bisphosphonate suggests **atypical femoral fracture**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**X-ray the whole bone** in two planes, including joints above and below.",
            "Bloods: **calcium, ALP, phosphate, PTH, vitamin D**, creatinine, CBC, PSA.",
            "Myeloma: **SPEP, immunofixation and serum free light chains** together.",
            "Staging: CT chest-abdomen-pelvis, bone scan or PET-CT; **whole-body low-dose CT** for myeloma.",
            "**Biopsy before fixation** of any solitary lesion without a known primary.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Splint and analgesia**; refer the same day to orthopaedics.",
            "**Hypercalcaemia**: IV saline 3-4 L/day, then zoledronic acid 4 mg IV.",
            "**Cord compression**: dexamethasone 16 mg daily, whole-spine MRI within 24 hours.",
            "Femoral shaft: **intramedullary nail protecting the whole bone**.",
            "Femoral neck or head: **cemented arthroplasty**, since union is unlikely.",
            "**Embolise** renal and thyroid metastases before surgery.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Post-operative radiotherapy** to the whole implant, 20 Gy in 5 or 30 Gy in 10.",
            "Painful lesion without fracture: **8 Gy single fraction**.",
            "**Zoledronic acid** 4 mg IV or **denosumab** 120 mg SC with calcium and vitamin D.",
            "Fragility fracture: **alendronate 70 mg weekly**; anabolic first if very high risk.",
            "Enrol fragility fractures in a **Fracture Liaison Service**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children**: simple bone cyst (fallen fragment sign), OI, rickets; exclude non-accidental injury.",
            "**CKD**: avoid bisphosphonates under eGFR 30-35; **denosumab** risks severe hypocalcaemia.",
            "**Paget's disease**: banana fractures; zoledronic acid 5 mg IV once.",
            "**Elderly hip fracture**: surgery on the day of or after admission, orthogeriatric care.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Non-union and implant failure**, especially in lung cancer and irradiated bone.",
            "**Hypercalcaemia**, VTE, pressure sores, pneumonia and delirium.",
            "**Spinal cord compression**; outcome depends on walking ability at diagnosis.",
            "Bone agents cause **osteonecrosis of the jaw**, hypocalcaemia and atypical femoral fracture.",
            "Monitor **calcium and creatinine** before each bone-agent dose; dental review every 6-12 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in pathological fracture care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Zoledronic acid (metastases)", "4 mg IV over 15 minutes", "Every 4-12 weeks", "AKI, hypocalcaemia, ONJ; adjust for CrCl"],
            ["Denosumab (metastases)", "120 mg SC", "Every 4 weeks with calcium and vitamin D", "Severe hypocalcaemia in CKD, ONJ, rebound fractures"],
            ["Alendronate", "70 mg orally weekly, fasting, upright", "5 years then reassess", "Oesophagitis, AFF; avoid if eGFR under 35"],
            ["Teriparatide", "20 mcg SC daily", "Up to 24 months", "Hypercalcaemia; avoid with bone metastases"],
            ["Dexamethasone (MSCC)", "16 mg daily orally or IV with PPI", "Until definitive treatment, then taper", "Hyperglycaemia, psychosis, infection"],
            ["0.9% saline (hypercalcaemia)", "3-4 L IV over 24 hours", "Until calcium falling", "Fluid overload"],
          ],
        },
        {
          heading: "Mirels' score",
          columns: ["Variable", "1", "2", "3"],
          rows: [
            ["Site", "Upper limb", "Lower limb", "Peritrochanteric"],
            ["Pain", "Mild", "Moderate", "Functional"],
            ["Lesion", "Blastic", "Mixed", "Lytic"],
            ["Size", "Under 1/3 cortex", "1/3 to 2/3", "Over 2/3"],
          ],
        },
        {
          heading: "Causes by group",
          columns: ["Group", "Examples", "Clue"],
          rows: [
            ["Generalised", "Osteoporosis, osteomalacia, hyperparathyroidism, Paget, OI", "Abnormal Ca, ALP, PTH, vitamin D or DXA"],
            ["Benign local", "Simple bone cyst, ABC, NOF, enchondroma", "Young patient, well-defined lesion"],
            ["Primary malignant", "Osteosarcoma, Ewing, chondrosarcoma", "Permeative lesion, periosteal reaction"],
            ["Metastatic", "Breast, prostate, lung, kidney, thyroid", "Over 40, multiple lesions, known primary"],
            ["Myeloma", "Plasma cell disorder", "CRAB, M-protein, cold bone scan"],
          ],
        },
      ],
      remember: [
        "Pathological fracture = **abnormal bone + inadequate trauma**.",
        "Metastases: **'PB KTL'** - prostate, breast, kidney, thyroid, lung.",
        "**Solitary lesion = sarcoma until proven otherwise** - biopsy before nailing.",
        "**Mirels' 9** = fix; **SINS 7** = spinal surgeon.",
        "Myeloma: **cold bone scan, normal ALP** - whole-body low-dose CT.",
        "Fix the **whole bone**, outlast the patient; arthroplasty for the neck.",
        "Embolise **kidney and thyroid** metastases before surgery.",
      ],
    },
  },
};

export default revision;
