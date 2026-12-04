import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-non-healing-ulcer": {
    checked: "2026-10",
    updated: [
      "IWGDF 2023: sucrose-octasulfate dressing, oxygen therapies and leucocyte-platelet-fibrin patch as adjuncts; no antiseptic or silver dressings just to speed healing.",
      "IWGDF/IDSA 2023: clinical diagnosis of infection; 1-2 weeks antibiotics for soft tissue, about 6 weeks for unresected osteomyelitis.",
      "ESC 2024 PAD guideline: toe pressure when ABI over 1.40; rivaroxaban 2.5 mg BD plus aspirin; LDL under 55 mg/dL.",
      "ESVS 2022 venous guideline: 40 mmHg compression, early endovenous ablation (EVRA), pentoxifylline or MPFF adjuncts.",
      "IWII 2022 wound infection continuum and TIMERS (2019) framework for wound bed preparation.",
    ],
    master: {
      heading: "Non-healing ulcer and wound healing - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Break in epithelium; chronic if not progressing through healing phases in 4-6 weeks despite standard care"],
        ["Burden", "Chronic wounds 1-2% (HIC); India about 4.5 per 1000 (Gupta 2004); leg ulcers venous 60-70%, arterial 10-15%"],
        ["Healing phases", "Haemostasis, inflammation (macrophage key), proliferation (type III collagen), remodelling (type I, max 80% strength)"],
        ["Delaying factors", "Local: infection, biofilm, ischaemia, venous hypertension, pressure, slough, malignancy; systemic: DM, low albumin, steroids, smoking"],
        ["Classification", "Non-specific, specific, malignant; spreading, healing, callous; by edge; NPIAP stages 1-4"],
        ["Edges", "Sloping healing/venous; punched-out trophic/gumma; undermined TB; rolled BCC; everted SCC"],
        ["History", "Pain pattern, claudication, DVT, varicose veins, diabetes, leprosy, TB, drugs, home remedies"],
        ["Examination", "Site, size, edge, floor, base, discharge, surrounding skin, pulses, ABPI, monofilament, nodes"],
        ["Investigations", "CBC, CRP, HbA1c, albumin; ABPI (0.9 or less PAD, over 1.4 calcified); toe pressure; tissue culture; X-ray/MRI; edge biopsy"],
        ["Management", "Treat cause; TIMERS; moist dressings; antibiotics only for infection; nutrition, glucose, stop smoking"],
        ["By type", "Venous: compression 40 mmHg if ABPI 0.8 or more; arterial: revascularise; neuropathic: offload"],
        ["IPD", "Sepsis, gangrene, necrotising infection, CLTI: IV antibiotics, debridement, NPWT, graft or flap"],
        ["Complications", "Cellulitis, osteomyelitis, sepsis, Marjolin ulcer, amputation, recurrence"],
        ["Referral", "Urgent: sepsis, CLTI, malignancy, Charcot; routine: under 40-50% reduction at 4 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a non-healing leg ulcer",
        caption: "Cause first, then wound bed",
        steps: [
          { label: "Ulcer not healing after 4-6 weeks", detail: "Measure, photograph, look for sepsis", tone: "neutral" },
          { label: "Red flags: sepsis, gangrene, everted edge?", detail: "Admit or refer same day", tone: "warn" },
          { label: "Measure ABPI and test monofilament", detail: "ABPI 0.9 or less PAD; over 1.40 use toe pressure", tone: "decision" },
          { label: "Assign cause", detail: "Venous, arterial, neuropathic, pressure, specific, malignant", tone: "decision" },
          { label: "Baseline blood tests", detail: "CBC, CRP, HbA1c, albumin, renal function", tone: "neutral" },
          { label: "Treat cause plus TIMERS wound care", detail: "Compress, revascularise or offload; debride, moist dressing", tone: "good" },
          { label: "Under 40-50% smaller at 4 weeks?", detail: "Edge biopsy, duplex, specialist referral", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Venous ulcer management ladder",
        steps: [
          { label: "Confirm ABPI 0.8 or more", detail: "0.5-0.8 reduced compression; under 0.5 none", tone: "decision" },
          { label: "Multilayer compression about 40 mmHg", detail: "Leg elevation, calf exercise, simple dressing", tone: "good" },
          { label: "Add pentoxifylline or MPFF", detail: "Pentoxifylline 400 mg TDS; MPFF 1000 mg daily", tone: "neutral" },
          { label: "Early endovenous ablation", detail: "Superficial reflux on duplex (EVRA trial)", tone: "neutral" },
          { label: "Skin graft for large clean ulcers", detail: "Split-thickness graft on healthy granulation", tone: "neutral" },
          { label: "Lifelong class 2-3 stockings", detail: "Prevents recurrence", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Venous vs arterial vs neuropathic ulcer",
        columns: ["Feature", "Venous", "Arterial", "Neuropathic"],
        rows: [
          ["Site", "Gaiter area", "Toes, heel, pressure points", "Plantar metatarsal heads"],
          ["Pain", "Ache, better on elevation", "Severe, worse on elevation", "Painless"],
          ["Edge", "Sloping", "Punched-out", "Punched-out, callus rim"],
          ["Pulses / ABPI", "Present, 0.9 or more", "Absent, 0.9 or less", "Bounding, may be over 1.40"],
          ["Treatment", "Compression", "Revascularisation", "Offloading"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **ulcer** is a break in epithelium with death of surface cells.",
            "**Chronic** means not healing through normal phases in 4-6 weeks despite good care.",
            "Leg ulcers: **venous 60-70%**, arterial 10-15%, mixed 10-15%.",
            "India: diabetes (**101 million**, ICMR-INDIAB 2023) and **leprosy** drive many foot ulcers.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Healing phases: **haemostasis, inflammation, proliferation, remodelling**.",
            "**Macrophage** is the key cell; type III collagen is replaced by type I.",
            "Scar strength reaches only about **80%** of normal skin.",
            "Chronic wounds stall in inflammation due to **biofilm** and high MMP activity.",
            "Venous: **ambulatory venous hypertension**; arterial: low perfusion; neuropathic: unnoticed pressure.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Local: **infection**, ischaemia, oedema, pressure, slough, foreign body, malignancy.",
            "Systemic: **diabetes**, albumin under 3.5 g/dL, anaemia, uraemia, steroids, smoking.",
            "Social: barefoot walking, poor footwear, **non-adherence** to compression or offloading.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Non-specific, specific and malignant** ulcers.",
            "Stage: **spreading, healing, callous** ulcer.",
            "Edge: **undermined TB**, punched-out trophic, rolled BCC, everted SCC.",
            "Pressure injury: **NPIAP stages 1-4**, unstageable, deep tissue injury.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Arterial: **severe rest pain**, relieved by hanging the leg down.",
            "Venous: aching, oedema, **pigmentation and lipodermatosclerosis** in the gaiter area.",
            "Neuropathic: **painless** plantar ulcer with callus rim and lost sensation.",
            "Floor is what you **see**; base is what you **feel**.",
            "Always examine **pulses, sensation and regional nodes**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ABPI**: 0.9 or less PAD; under 0.5 severe; over 1.40 calcified.",
            "**Toe pressure under 30 mmHg** predicts poor healing.",
            "Culture deep tissue only when **clinically infected**.",
            "**X-ray or MRI** if probe-to-bone positive.",
            "**Edge biopsy** for atypical ulcers or no healing by 3 months.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Treat the cause**: compress venous, revascularise arterial, offload neuropathic.",
            "**TIMERS**: tissue, infection, moisture, edge, regeneration, social factors.",
            "Cleanse with **saline or clean tap water**; debride slough and dead tissue.",
            "Antibiotics only for infection: **amoxicillin-clavulanate 625 mg TDS** for 1-2 weeks.",
            "Correct **glucose, anaemia and nutrition**; stop smoking.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **sepsis**, wet gangrene, necrotising infection or CLTI.",
            "IV **piperacillin-tazobactam** plus urgent surgical debridement.",
            "**NPWT** at about -125 mmHg after debridement; then graft or flap.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Measure and **photograph every 1-2 weeks**.",
            "Refer if under **40-50% smaller at 4 weeks**.",
            "Urgent referral for **suspected malignancy**, CLTI or Charcot foot.",
            "Prevent recurrence: **stockings**, footwear, annual foot screen under NP-NCD.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**IWGDF 2023**: sucrose-octasulfate dressing for neuro-ischaemic ulcers; no silver just to speed healing.",
            "**ESC 2024**: toe pressure if ABI over 1.40; rivaroxaban plus aspirin in PAD.",
            "**ESVS 2022**: early ablation and pentoxifylline or MPFF for venous ulcers.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in the non-healing ulcer",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin-clavulanate", "625 mg oral TDS", "1-2 weeks", "Diarrhoea; penicillin allergy"],
            ["Clindamycin", "300-450 mg oral 6-8 hourly", "1-2 weeks", "C. difficile colitis"],
            ["Piperacillin-tazobactam", "4.5 g IV 6-8 hourly", "Until controlled", "Allergy; adjust in CKD"],
            ["Pentoxifylline", "400 mg oral TDS", "Up to 6 months", "Nausea, bleeding risk"],
            ["MPFF", "1000 mg oral daily", "6 months", "GI upset"],
            ["Aspirin / clopidogrel", "75-150 mg / 75 mg oral OD", "Lifelong in PAD", "GI bleeding"],
            ["Atorvastatin", "40-80 mg oral OD", "Lifelong", "Myalgia, liver enzymes"],
          ],
        },
        {
          heading: "Ulcer edge and cause",
          columns: ["Edge", "Cause"],
          rows: [
            ["Sloping", "Healing or venous ulcer"],
            ["Punched-out", "Trophic, gumma, arterial"],
            ["Undermined", "Tuberculous, pyoderma gangrenosum"],
            ["Rolled, beaded", "Basal cell carcinoma"],
            ["Everted", "Squamous cell carcinoma, Marjolin ulcer"],
          ],
        },
        {
          heading: "ABPI and what to do",
          columns: ["ABPI", "Meaning", "Action"],
          rows: [
            ["Over 1.40", "Calcified, non-compressible", "Toe pressure or TBI"],
            ["0.91-1.40", "Normal", "Full compression if venous"],
            ["0.8-0.9", "Mild PAD", "Full compression with care"],
            ["0.5-0.8", "Moderate PAD", "Reduced compression, vascular opinion"],
            ["Under 0.5", "Severe ischaemia", "No compression, urgent vascular referral"],
          ],
        },
      ],
      remember: [
        "**No ABPI, no compression.**",
        "**TIMERS** = Tissue, Infection, Moisture, Edge, Regeneration, Social.",
        "Edges: **U-TB, P-trophic, R-BCC, E-SCC**.",
        "**Floor seen, base felt.**",
        "Biopsy the **edge**, never the necrotic centre.",
        "**Pyoderma** worsens with debridement.",
        "Under **40-50% shrinkage at 4 weeks** predicts failure.",
      ],
    },
  },
  "surgery-office-intestinal-obstruction": {
    checked: "2026-10",
    updated: [
      "WSES Bologna 2017 update (current): 72-hour non-operative trial for adhesive SBO, water-soluble contrast diagnostic and therapeutic.",
      "ASCRS 2021: endoscopic detorsion then same-admission sigmoid colectomy; neostigmine for Ogilvie syndrome.",
      "ACR Appropriateness Criteria 2019: CT with IV contrast first-line for suspected SBO.",
      "ERAS Society 2019: opioid-sparing analgesia, early feeding and no routine NG tube to prevent postoperative ileus.",
    ],
    master: {
      heading: "Intestinal obstruction and paralytic ileus - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Block to onward passage of bowel contents; mechanical (dynamic) or functional (adynamic)"],
        ["Burden", "80% small bowel; adhesions 60-75% of SBO (West); India adds hernia, TB, sigmoid volvulus, Ascaris"],
        ["Causes", "Lumen: gallstone, bezoar, worms; wall: TB, Crohn's, cancer; outside: adhesions, hernia, volvulus; intussusception"],
        ["Pathophysiology", "Distension, third-space loss, electrolyte loss, venous then arterial compromise, strangulation, perforation"],
        ["Classification", "Dynamic vs adynamic; simple vs strangulated; acute, chronic, subacute; open vs closed loop"],
        ["Clinical", "Colic, vomiting, distension, absolute constipation; strangulation = constant pain, fever, tachycardia, tenderness"],
        ["Examination", "Dehydration, scars, hernial orifices, visible peristalsis, tinkling or silent abdomen, DRE"],
        ["X-ray", "SBO central over 3 cm, valvulae conniventes, step-ladder; LBO over 6 cm, haustra; caecum over 9 cm; coffee bean"],
        ["CT and contrast", "CT with IV contrast: transition point, strangulation; Gastrografin in colon by 24 h predicts resolution"],
        ["Drip and suck", "NBM, Ryle's tube, Ringer lactate with KCl, catheter 0.5 mL/kg/h, chart, analgesia, ondansetron"],
        ["Surgery", "Strangulation, peritonitis, obstructed hernia, closed loop, caecal volvulus, failure at 72 h"],
        ["Paralytic ileus", "Postop, peritonitis, low K+/Mg2+, opioids, sepsis; treat cause, correct electrolytes, ERAS"],
        ["Ogilvie", "Colonic pseudo-obstruction; neostigmine 2 mg IV with atropine ready; colonoscopic decompression"],
        ["Referral", "All mechanical obstruction after starting drip and suck; emergency if hernia, peritonism or shock"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected intestinal obstruction - first hours",
        steps: [
          { label: "Colic, vomiting, distension, constipation", detail: "Check vitals, hernial orifices, scars, DRE", tone: "neutral" },
          { label: "Start drip and suck", detail: "NBM, Ryle's 16-18 Fr, Ringer lactate, catheter, chart", tone: "good" },
          { label: "Bloods and erect plus supine X-ray", detail: "CBC, electrolytes, creatinine, lactate, ABG", tone: "neutral" },
          { label: "Strangulation, peritonitis or obstructed hernia?", detail: "Constant pain, fever, guarding, high lactate", tone: "decision" },
          { label: "Yes: antibiotics and emergency surgery", detail: "Ceftriaxone plus metronidazole; refer now", tone: "warn" },
          { label: "No: CT with IV contrast", detail: "Cause, transition point, closed loop", tone: "neutral" },
          { label: "Adhesive SBO: 72-hour conservative trial", detail: "Gastrografin 100 mL; colon by 24 h predicts success", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation in adhesive small bowel obstruction",
        steps: [
          { label: "Drip and suck with potassium replacement", detail: "Urine at least 0.5 mL/kg/h", tone: "good" },
          { label: "Water-soluble contrast challenge", detail: "X-ray at 4-24 hours", tone: "neutral" },
          { label: "Serial examination and lactate", detail: "Same surgeon, 4-6 hourly", tone: "decision" },
          { label: "No resolution by 72 hours", detail: "Or contrast not in colon by 24 h", tone: "warn" },
          { label: "Laparoscopy or laparotomy", detail: "Adhesiolysis, resect non-viable bowel", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Mechanical obstruction vs paralytic ileus",
        root: "Distended abdomen with vomiting",
        arms: [
          {
            label: "Mechanical",
            tone: "warn",
            steps: [
              "Colicky pain, tinkling bowel sounds",
              "Gas only above the block, transition point on CT",
              "Drip and suck; surgery if strangulated or not settling",
            ],
          },
          {
            label: "Paralytic ileus",
            tone: "neutral",
            steps: [
              "Painless, silent abdomen, after surgery or with low K+",
              "Gas throughout small and large bowel to rectum",
              "Treat cause, correct K+ and Mg2+, reduce opioids",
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
            "**Intestinal obstruction** is a block to the onward passage of bowel contents.",
            "**Mechanical** (dynamic) or **functional** (adynamic, paralytic ileus).",
            "About **80%** involve the small bowel.",
            "India: **adhesions and hernias** lead; TB, sigmoid volvulus and Ascaris are common.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Lumen**: gallstone, bezoar, worm bolus, faecal impaction.",
            "**Wall**: TB or Crohn's stricture, carcinoma, atresia.",
            "**Outside**: adhesions, obstructed hernia, volvulus.",
            "Children: **intussusception**, malrotation, Hirschsprung disease.",
            "Ileus: **postoperative**, peritonitis, low potassium, opioids, sepsis.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Gas and fluid distend the bowel; fluid is **sequestered**, causing hypovolaemia.",
            "Vomiting causes **hypokalaemic alkalosis**; strangulation causes acidosis.",
            "Pressure blocks veins then arteries: **strangulation**, gangrene, perforation.",
            "**Closed loop** cannot decompress; caecum perforates over 9-12 cm.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Cardinal four: **colic, vomiting, distension, absolute constipation**.",
            "High SBO vomits early; **LBO** distends and stops stool early.",
            "Check **all hernial orifices**, scars and do a rectal examination.",
            "Tinkling sounds in mechanical; **silent abdomen** in ileus or late strangulation.",
            "**Strangulation**: constant pain, fever, tachycardia, tenderness, raised lactate.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Bloods: **electrolytes**, creatinine, CBC, lactate, ABG, cross-match.",
            "X-ray **3-6-9 rule**: small bowel 3 cm, colon 6 cm, caecum 9 cm.",
            "**Valvulae conniventes** cross the whole width; haustra cross part.",
            "**Coffee bean** sign means sigmoid volvulus.",
            "**CT with IV contrast** is the test of choice; USG target sign for intussusception.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Drip and suck**: nil by mouth, Ryle's tube, IV Ringer lactate.",
            "Add **potassium 20-40 mmol/L** once urine flows.",
            "Catheter for urine output of at least **0.5 mL/kg/h**; keep a fluid chart.",
            "Give analgesia and **ondansetron**; avoid metoclopramide in mechanical obstruction.",
            "Adhesive SBO: **72-hour trial** with Gastrografin 100 mL.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Emergency surgery** for strangulation, peritonitis, obstructed hernia, closed loop.",
            "Sigmoid volvulus: **endoscopic detorsion**, then colectomy in the same admission.",
            "Malignant LBO: resection, stoma or **metal stent** as bridge.",
            "Ogilvie: **neostigmine 2 mg IV** with atropine ready.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Neonate** with bilious vomiting: malrotation until proved otherwise.",
            "**Elderly**: carcinoma, volvulus, femoral hernia, faecal impaction.",
            "**Pregnancy**: adhesions and volvulus; use ultrasound and MRI.",
            "Ascaris bolus: drip and suck, then **albendazole 400 mg** after resolution.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Shock, AKI** and electrolyte disturbance.",
            "**Aspiration pneumonia** from vomiting.",
            "Strangulation, **perforation** and faecal peritonitis.",
            "Short bowel syndrome after massive resection.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **every mechanical obstruction** after starting drip and suck.",
            "Emergency for **irreducible hernia**, peritonism, shock or neonatal bilious vomiting.",
            "Prevent with **elective hernia repair** and National Deworming Day albendazole.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in intestinal obstruction",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ringer lactate", "500 mL IV boluses, then maintenance plus losses", "Until oral intake", "Overload in heart failure, CKD"],
            ["Potassium chloride", "20-40 mmol/L in IV fluid", "Guided by K+ levels", "Max 10 mmol/h peripheral"],
            ["Ondansetron", "4 mg IV 8-hourly", "While vomiting", "QT prolongation"],
            ["Ceftriaxone + metronidazole", "1-2 g IV OD + 500 mg IV 8-hourly", "If strangulation or surgery", "Allergy"],
            ["Gastrografin", "100 mL via NG tube", "Single dose", "Aspiration; not if strangulation"],
            ["Neostigmine", "2 mg IV over 3-5 min", "Once, may repeat", "Bradycardia; not in mechanical block"],
          ],
        },
        {
          heading: "SBO vs LBO vs paralytic ileus",
          columns: ["Feature", "SBO", "LBO", "Paralytic ileus"],
          rows: [
            ["Pain", "Central colic", "Lower colic", "Little"],
            ["Vomiting", "Early", "Late", "Effortless"],
            ["Bowel sounds", "Tinkling", "Hyperactive", "Silent"],
            ["X-ray", "Central, valvulae, over 3 cm", "Peripheral, haustra, over 6 cm", "Gas to rectum"],
          ],
        },
        {
          heading: "Simple vs strangulated obstruction",
          columns: ["Feature", "Simple", "Strangulated"],
          rows: [
            ["Pain", "Colicky", "Constant"],
            ["Vitals", "Near normal", "Fever, tachycardia"],
            ["Abdomen", "Non-tender between colic", "Tender, guarding"],
            ["Labs", "Normal lactate", "High lactate, leucocytosis, acidosis"],
            ["Plan", "Drip and suck trial", "Urgent surgery"],
          ],
        },
      ],
      remember: [
        "**Cardinal four**: colic, vomiting, distension, constipation.",
        "**3-6-9 rule** for bowel diameters on X-ray.",
        "**Never** treat an obstructed hernia conservatively.",
        "Ileus causes **6 Ps**: postop, peritonitis, potassium, pancreatitis, pneumonia, pills.",
        "**Coffee bean** = sigmoid volvulus.",
        "**Rigler's triad** = gallstone ileus.",
        "**Gastrografin in colon by 24 hours** predicts resolution.",
      ],
    },
  },
};

export default revision;
