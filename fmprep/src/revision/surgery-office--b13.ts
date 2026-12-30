import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-abdominal-mass": {
    checked: "2026-10",
    updated: [
      "ESC 2024 and ESVS 2024: AAA repair at 55 mm in men and 50 mm in women; ultrasound decides the size",
      "NICE NG12 (2023 update): FIT 10 microgram Hb/g or more guides urgent colorectal referral, including an abdominal mass",
      "WSES 2025: interval appendicectomy after an abscess in adults aged 35 or more",
    ],
    master: {
      heading: "Abdominal mass in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Swelling from abdominal wall, intraperitoneal organ, retroperitoneum or pelvis; first exclude bladder, pregnancy, faeces"],
        ["Four questions", "Parietal or inside; intra- or retroperitoneal; which organ; which pathology"],
        ["Regions", "Nine regions by midclavicular, transpyloric (L1) and intertubercular (L5) planes"],
        ["RIF mass", "Appendicular mass, ileocaecal TB, carcinoma caecum, Crohn, amoeboma, ovary, psoas abscess"],
        ["Epigastric mass", "Stomach cancer, pancreas pseudocyst or cancer, left liver lobe, nodes, AAA"],
        ["History", "Duration, growth, pain, fever, weight loss, bowel, urine, periods, TB contact, dogs"],
        ["Examination", "Empty bladder; head raising; knee-elbow; breathing; ballottement; pulsation; percussion; hernias, genitalia, rectal"],
        ["First tests", "Pregnancy test, CBC, CRP, LFT, creatinine, urine, chest X-ray, ultrasound"],
        ["Next tests", "Contrast CT, MRI, endoscopy or colonoscopy with biopsy, core biopsy"],
        ["Do not needle", "Hydatid outside PAIR, aneurysm, phaeochromocytoma, operable ovarian cyst, childhood renal mass"],
        ["Appendicular mass", "Ochsner-Sherren, ceftriaxone 2 g daily plus metronidazole 500 mg 8-hourly; colonoscopy and CT if over about 40"],
        ["AAA", "30 mm or more; repair 55 mm men, 50 mm women, fast growth or symptoms; rupture needs immediate team call"],
        ["Refer", "Same day: tender pulsatile, peritonitis, obstruction, sepsis. Child: 48 hours. Hard or growing: 2 weeks"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of an abdominal mass",
        steps: [
          { label: "Is the patient stable?", detail: "Shock, peritonitis, tender pulsatile mass or obstruction: emergency pathway", tone: "warn" },
          { label: "Remove false masses", detail: "Void or catheterise, pregnancy test, treat faecal loading" },
          { label: "Parietal or intra-abdominal?", detail: "Raise the head: parietal stays, inside fades", tone: "decision" },
          { label: "Front or back?", detail: "Knee-elbow position: intraperitoneal falls forward", tone: "decision" },
          { label: "Which organ?", detail: "Region, breathing, upper border, percussion, ballottement, rectal" },
          { label: "Ultrasound", detail: "Solid or cystic, organ, ascites, aorta, kidneys" },
          { label: "Contrast CT or MRI", detail: "Extent and stage; care if eGFR is under 30" },
          { label: "Tissue when safe", detail: "Endoscopic or core biopsy, then cause-specific treatment", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Right iliac fossa mass",
        root: "How long has it been there?",
        arms: [
          { label: "3-5 days, fever, tender", tone: "warn", steps: ["Appendicular mass or abscess", "Ultrasound or CT", "Conservative regimen; drain an abscess", "Over about 40: colonoscopy and CT"] },
          { label: "Months, evening fever, young", steps: ["Ileocaecal tuberculosis or Crohn", "Colonoscopy, histology, CBNAAT", "TB: 2HRZE then 4HRE", "No steroids before tissue"] },
          { label: "Over 50, anaemia, hard mass", tone: "warn", steps: ["Carcinoma caecum", "Colonoscopy and biopsy", "Staging CT", "Right hemicolectomy"] },
        ],
      },
      {
        kind: "compare",
        heading: "Spleen or left kidney?",
        columns: ["Sign", "Spleen", "Left kidney"],
        rows: [
          ["Get above it", "No", "Yes"],
          ["Edge", "Notch", "Smooth, rounded"],
          ["Movement", "Down and medially", "Slight, downwards"],
          ["Percussion", "Dull", "Resonant band in front"],
          ["Ballotable", "No", "Yes"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **abdominal mass** is a swelling of the wall, an organ, the retroperitoneum or the pelvis.",
            "First exclude the **full bladder, pregnancy and faeces**.",
            "Think congenital in children, infection and ovary in young adults, **cancer or aneurysm after 50**.",
            "In India always add **tuberculosis, amoebic abscess and hydatid**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Right upper**: liver, gallbladder, hepatic flexure, kidney.",
            "**Epigastrium**: stomach, pancreas, left liver lobe, nodes, aorta.",
            "**Left upper**: spleen, kidney, splenic flexure, tail of pancreas.",
            "**Right iliac fossa**: appendix, ileocaecal TB, caecal cancer, Crohn, ovary, psoas.",
            "**Left iliac fossa**: sigmoid cancer, diverticular mass, faeces, ovary.",
            "**Lower midline**: bladder, uterus, ovary.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask duration, growth, pain, fever and weight loss.",
            "Bleeding, altered habit or iron deficiency means **possible bowel cancer**.",
            "Bloating, early fullness and pelvic pain in a woman means **think ovary**.",
            "Epigastric mass 4 weeks after pancreatitis is a **pseudocyst**.",
            "Back pain and collapse with a mass is a **ruptured aneurysm**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "**Head raising**: parietal mass stays, intra-abdominal mass fades.",
            "**Knee-elbow**: intraperitoneal mass falls forward, retroperitoneal stays back.",
            "**Expansile pulsation** pushes two fingers apart; transmitted pulsation only lifts them.",
            "Kidney is **ballotable** and you can get above it.",
            "Mesenteric cyst moves at right angles to the root: **Tillaux sign**.",
            "Always check hernial sites, genitalia, supraclavicular node and **rectum**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "Appendix mass: **days**. Tuberculosis: **months with fever**. Caecal cancer: **older with anaemia**.",
            "Ovarian cyst: dull centre, resonant flanks. **Ascites is the reverse**.",
            "Palpable gallbladder with painless jaundice suggests **tumour, not stones** (Courvoisier).",
            "Wall mass on an anticoagulant after coughing is a **rectus sheath haematoma**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Pregnancy test** before X-ray or CT in women of reproductive age.",
            "**Ultrasound first**, contrast CT second.",
            "CBC, CRP, liver and renal function, urine and chest X-ray.",
            "**CA-125 at or above the age cut-off** (35 IU/mL at 40-49, lower from 50) needs a pelvic ultrasound.",
            "Take core biopsy after imaging; **never needle a hydatid or aneurysm**.",
            "Send ileocaecal tissue for histology **and CBNAAT**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Treat the cause; do not give steroids or blind TB drugs.",
            "Amoebic abscess: **metronidazole 750 mg three times daily**, then diloxanide.",
            "Appendicular mass: rest, fluids, **ceftriaxone plus metronidazole**, mark the lump.",
            "Abdominal tuberculosis: **2HRZE then 4HRE**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Leaking aneurysm: call vascular team, crossmatch, **systolic 70-90 mmHg if conscious**.",
            "Operate or drain if fever, pulse or mass size rises.",
            "Retention: catheterise and watch for **post-obstructive diuresis**.",
            "Obstructing tumour: nil by mouth, tube, fluids, CT.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Newborn**: most masses are renal, so scan the kidneys.",
            "**Child with a solid mass**: specialist within 48 hours; do not keep palpating.",
            "**Pregnancy**: ultrasound, then MRI without gadolinium.",
            "**CKD**: contrast concern starts at eGFR under 30.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: tender pulsatile mass, peritonitis, obstruction, sepsis, torsion.",
            "**Two weeks**: hard, growing or with weight loss, jaundice or ascites.",
            "Review an appendicular mass at **6-8 weeks**; colonoscopy and CT if over about 40.",
            "Small aneurysm: ultrasound surveillance, **stop smoking**, treat pressure and lipids.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ceftriaxone", "2 g IV daily", "Until settled, then oral", "Allergy, biliary sludge"],
            ["Metronidazole", "500 mg IV 8-hourly or 750 mg oral three times daily", "7-10 days in amoebic abscess", "Metallic taste, neuropathy"],
            ["Diloxanide furoate", "500 mg oral three times daily", "10 days", "Flatulence; avoid in pregnancy"],
            ["Albendazole", "400 mg oral twice daily with fatty food", "Months, by cyst stage", "Liver enzymes, low counts"],
            ["HRZE then HRE", "Weight-band daily tablets", "2 months then 4 months", "Hepatitis, optic neuritis"],
            ["Morphine", "2.5-5 mg slow IV", "Titrate to pain", "Respiratory depression"],
          ],
        },
        {
          heading: "Right iliac fossa trio",
          columns: ["Feature", "Appendicular mass", "Ileocaecal TB", "Carcinoma caecum"],
          rows: [
            ["Duration", "3-5 days", "Months", "Weeks to months"],
            ["Age", "Young", "20-40", "Over 50"],
            ["Mass", "Tender", "Firm, high", "Hard, not tender"],
            ["Key clue", "Shifting pain", "Evening fever, colic", "Anaemia"],
            ["Treatment", "Conservative first", "Six months of drugs", "Right hemicolectomy"],
          ],
        },
        {
          heading: "Wilms tumour or neuroblastoma",
          columns: ["Feature", "Wilms tumour", "Neuroblastoma"],
          rows: [
            ["Age", "3-4 years", "Usually younger"],
            ["Child", "Well", "Ill, bone pain"],
            ["Mass", "Smooth, one side", "Irregular, crosses midline"],
            ["Clues", "Haematuria, hypertension", "Raccoon eyes, calcification"],
            ["Test", "Ultrasound, CT", "Urine VMA and HVA, imaging"],
          ],
        },
      ],
      remember: [
        "**Six Fs**: fat, fluid, flatus, faeces, fetus, fatal growth.",
        "**Head up**: wall mass stays up.",
        "**On all fours**: front falls, back stays.",
        "**Aneurysm numbers**: 30 to diagnose, 50 in women and 55 in men to repair.",
        "A normal examination does **not** exclude an aneurysm.",
        "**Smooth and well is Wilms; irregular and ill is neuroblastoma**.",
        "**Biopsy last**, after imaging and after asking whether it is safe.",
      ],
    },
  },
  "surgery-office-foreign-body-soft-tissue": {
    checked: "2026-10",
    updated: [
      "Davis 2015 meta-analysis: ultrasound sensitivity 72% and specificity 92%, so a negative scan does not exclude an object",
      "Adrenaline in digital block now accepted in healthy fingers; plain lignocaine if circulation is poor",
      "No newer national guideline on fish-hook removal found; the AAFP 2001 technique review is still the source",
    ],
    master: {
      heading: "Soft-tissue foreign body in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Outside material retained in soft tissue after penetrating injury; wood, glass and metal commonest"],
        ["Suspect when", "Breakage, puncture, wound base not seen, non-healing wound, recurrent abscess, sinus"],
        ["Reactive or inert", "Wood, thorn, soil, cloth react; clean glass, metal, plastic are mostly inert"],
        ["Before anaesthetic", "Test nerve, tendon and circulation"],
        ["X-ray", "Two views with marker; shows metal and glass of about 2 mm or more; misses most wood"],
        ["Ultrasound", "Linear probe; bright line, shadow, dark halo; sensitivity 72%, specificity 92%"],
        ["Remove", "Reactive, dirty, painful, infected, hand or foot, near joint, tendon, nerve, vessel"],
        ["Leave", "Small, inert, deep, painless; explain and document"],
        ["Technique", "Block, tourniquet, cut along the splinter, lift out whole, irrigate, stop at 15-30 minutes"],
        ["Fish hook", "Retrograde, string-yank, needle cover, advance and cut"],
        ["Aftercare", "Tetanus cover; antibiotics only if high risk; leave dirty wounds open; review at 48 hours"],
        ["Emergency", "Eye, high-pressure injection, joint, sheath, ischaemia, impaled object"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Finding a retained foreign body",
        steps: [
          { label: "Puncture or breakage wound", detail: "Or a wound that will not heal", tone: "neutral" },
          { label: "Test nerve, tendon, circulation", detail: "Any deficit: refer", tone: "warn" },
          { label: "Two-view X-ray with skin marker", detail: "Glass of about 2 mm or more, metal, gravel" },
          { label: "Seen on X-ray?", detail: "No, and wood or thorn possible: ultrasound", tone: "decision" },
          { label: "Linear ultrasound, two planes", detail: "Mark skin and depth" },
          { label: "Still suspected but not seen?", detail: "CT; MRI only if no magnetic metal", tone: "decision" },
          { label: "Remove, refer or leave", detail: "By reaction, depth, symptoms and nearby structures", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Fish hook: least to most invasive",
        steps: [
          { label: "Prepare", detail: "Goggles, tape other points, clean, lignocaine" },
          { label: "Retrograde", detail: "Shank down, back out; barbless or shallow" },
          { label: "String-yank", detail: "Loop on bend, shank flat, quick pull; not ear lobe" },
          { label: "Needle cover", detail: "18 G needle opening over the barb" },
          { label: "Advance and cut", detail: "Push out, cut barb, back out; almost always works", tone: "good" },
          { label: "Eye, vessel or tendon near", detail: "Do not pull; shield or pad and refer", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Wood or glass?",
        columns: ["Feature", "Wood or thorn", "Glass"],
        rows: [
          ["X-ray", "Usually missed", "Seen if about 2 mm or more"],
          ["Best test", "Ultrasound", "X-ray"],
          ["Reaction", "Strong, early infection", "Little"],
          ["Removal", "Early and complete", "If accessible or symptomatic"],
          ["Late problem", "Abscess, fungus, synovitis", "Pain, nerve or tendon cut"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Outside material retained in soft tissue after a penetrating injury.",
            "**Wood, glass and metal** are commonest; hand and foot are the usual sites.",
            "About **38%** were missed at the first visit in a classic hand series.",
            "Suspect one in every puncture, breakage or **non-healing wound**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Organic objects** carry microbes and cause early infection.",
            "**Inert objects** may be walled off and stay silent.",
            "**Biofilm** makes infection return when antibiotics stop.",
            "Giant cells form a **granuloma**, felt as a lump or sinus.",
            "Needles **migrate**, so repeat the image on the day of removal.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask what broke and whether it came out whole.",
            "Take the feeling of **something still there** seriously.",
            "Late clues: recurrent abscess, sinus, nodule, one tender point.",
            "**Grease or paint gun injury** looks trivial early.",
            "Nodules in a line after a thorn prick suggest **sporotrichosis**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Test nerve, tendon and circulation **before anaesthetic**.",
            "Explore with light, block and a bloodless field through full movement.",
            "Never sweep a wound with a finger.",
            "Look for **Kanavel signs**, joint effusion, crepitus and bruit.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**X-ray, two views, with marker**: glass of 2 mm or more and metal.",
            "X-ray finds only about **15% of wood**.",
            "**Ultrasound**: bright line, shadow, dark halo; use a water bath for digits.",
            "Sensitivity **72%**, specificity **92%**; a negative scan does not exclude.",
            "CT for doubt; **no MRI with possible magnetic metal**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Remove reactive, painful, infected or dangerous objects.",
            "Lignocaine: **3 mg/kg plain, 7 mg/kg with adrenaline**.",
            "**Cut along a horizontal splinter** and lift it out whole.",
            "Subungual splinter: cut a **V window** in the nail.",
            "Stop after **15-30 minutes** and refer.",
            "Irrigate, repeat the X-ray for glass or metal, leave dirty wounds open.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Retrograde**: press shank down and back out.",
            "**String-yank**: loop, press, quick pull; fixed skin only.",
            "**Needle cover**: 18 G needle over the barb.",
            "**Advance and cut**: push out, cut barb, withdraw.",
            "Antibiotics are **not routine** after clean removal.",
            "Give **Td**, and add TIG if under 3 or unknown doses.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**High-pressure injection**: urgent debridement; about 30% lose the digit.",
            "For solvents, surgery **within 6 hours** is linked to fewer amputations.",
            "**Eye**: shield, no pulling, urgent ophthalmology.",
            "Joint or sheath: theatre washout and IV antibiotics.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Child**: one planned attempt, or sedation by a trained team.",
            "**Diabetic foot**: painless objects, so inspect feet and shoes.",
            "**Pregnancy**: ultrasound first; avoid doxycycline and fluoroquinolones.",
            "**Liver disease and sea water**: fear Vibrio vulnificus.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer deep, joint, sheath, face, eye, nerve or vessel cases.",
            "Review at **48 hours**; late swelling means look again.",
            "Record what was seen, removed or left behind.",
            "Assault and gunshot need an **MLC entry**; seal and hand over a bullet.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1%", "3 mg/kg plain; 7 mg/kg with adrenaline", "Single procedure", "Toxicity: tinnitus, fits, arrhythmia"],
            ["Td", "0.5 mL IM", "Single, then complete course", "Sore arm"],
            ["TIG", "250 IU IM, other site", "Single", "500 IU if over 24 h, heavily contaminated or burns"],
            ["Amoxicillin-clavulanate", "625 mg oral three times daily", "3-5 days if high risk", "Diarrhoea, rash"],
            ["Doxycycline", "100 mg oral twice daily with a cephalosporin", "Sea-water infection", "Avoid in pregnancy"],
            ["Itraconazole", "200 mg oral daily", "3-6 months in sporotrichosis", "Hepatitis, heart failure"],
          ],
        },
        {
          heading: "Fish-hook techniques",
          columns: ["Technique", "Best for", "Caution"],
          rows: [
            ["Retrograde", "Barbless, shallow", "Often fails"],
            ["String-yank", "Small, fixed skin", "Hook flies; not ear lobe"],
            ["Needle cover", "Larger, superficial", "Needs practice"],
            ["Advance and cut", "Point near surface", "Second wound"],
          ],
        },
        {
          heading: "Leave or remove",
          columns: ["Remove", "Leave"],
          rows: [
            ["Wood, thorn, soil, cloth", "Clean metal or glass"],
            ["Painful or infected", "Painless"],
            ["Joint, tendon, nerve, vessel nearby", "Deep in muscle, away from vital structures"],
            ["Hand, foot, pressure area", "Search would do more harm"],
          ],
        },
      ],
      remember: [
        "**Glass shows, wood hides**.",
        "**Down before out** for every hook.",
        "Hook parts: **eye, shank, bend, barb, point**.",
        "**Never close a wound over a fragment**.",
        "**Small hole, big trouble**: high-pressure injection.",
        "**Fresh water Aeromonas, sea water Vibrio, shoe Pseudomonas**.",
        "Recurrent abscess at one site means **look for the object**.",
      ],
    },
  },
  "surgery-office-nail-bed-injuries": {
    checked: "2026-10",
    updated: [
      "NINJA trial 2023: in children, discarding the nail plate after repair is as good as replacing it, and cheaper",
      "Kiely 2022 meta-analysis: antibiotic within 24 hours lowers infection in Seymour fracture (relative risk 0.21)",
      "Haematoma over 50% is no longer a reason by itself to remove an intact nail plate",
    ],
    master: {
      heading: "Nail bed injury in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Damage to germinal or sterile matrix under the plate; haematoma is blood trapped beneath it"],
        ["Cause", "Door crush in children; hammer, press or machine in adults; about half have a fracture"],
        ["Anatomy", "Germinal matrix makes about 90% of the nail; sterile matrix holds it down; bed lies on bone"],
        ["Classification", "Haematoma, simple, stellate, crush, avulsion; add matrix zone and fracture"],
        ["Examine", "Sensation, perfusion, DIP movement, plate, margins, nail root position"],
        ["X-ray", "Two views with a true lateral; look for tuft, shaft or Seymour fracture"],
        ["Intact plate and margins", "Trephine if painful, any size, best within 24-48 hours"],
        ["Broken or avulsed plate", "Digital block, tourniquet, lift plate, irrigate, 6-0 or 7-0 absorbable suture or glue"],
        ["Nail plate", "Discard in children (NINJA); practice varies in adults"],
        ["Seymour fracture", "Open physeal fracture: antibiotic, washout, reduce, repair, splint or wire"],
        ["Antibiotic", "Not routine; give for contamination, bite, open displaced fracture, poor immunity"],
        ["Follow-up", "2-5 days, 2-3 weeks, 3-6 months; fingernail regrows in about 6 months"],
        ["Mimic", "Melanoma: no injury, widening band, pigment on the fold"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Crushed fingertip: what to do",
        steps: [
          { label: "Check sensation, perfusion, DIP movement", detail: "Before the digital block" },
          { label: "Two-view X-ray with true lateral", detail: "Tuft, shaft or physeal fracture" },
          { label: "Tip lost, bone bare, dusky or Seymour?", detail: "Yes: antibiotic if open fracture, same-day hand surgery", tone: "warn" },
          { label: "Plate and margins intact?", detail: "The key question, not haematoma size", tone: "decision" },
          { label: "Intact and painful: trephine", detail: "18 G needle or cautery, away from lunula", tone: "good" },
          { label: "Torn or avulsed: lift plate and repair", detail: "6-0 or 7-0 absorbable suture or glue" },
          { label: "Dress, splint, tetanus, review", detail: "Non-stick dressing; review at 2-5 days" },
        ],
      },
      {
        kind: "flow",
        heading: "Trephination steps",
        steps: [
          { label: "Confirm injury, intact plate and margins", detail: "No injury: think melanoma", tone: "decision" },
          { label: "Povidone-iodine, let it dry", detail: "No spirit or acrylic nail with heat", tone: "warn" },
          { label: "Choose the centre of the haematoma", detail: "Stay off the lunula" },
          { label: "Twirl 18 G needle or touch with cautery", detail: "Stop as soon as blood appears" },
          { label: "Hole of about 2-4 mm", detail: "Two holes if it may seal" },
          { label: "Gauze, elevation, splint if fractured", detail: "No soaking for 2 days; no antibiotic", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Seymour fracture or mallet finger?",
        columns: ["Feature", "Seymour fracture", "Mallet finger"],
        rows: [
          ["Age", "Child, open physis", "Usually adult"],
          ["Skin and nail", "Blood at cuticle, root outside the fold", "Closed, nail normal"],
          ["Lesion", "Open physeal fracture with bed tear", "Extensor tendon or its bony attachment"],
          ["Treatment", "Washout, reduce, repair, antibiotic", "DIP extension splint about 6-8 weeks"],
          ["If missed", "Osteomyelitis, growth arrest", "Persistent droop"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Injury to the **matrix under the nail plate**, usually from crush.",
            "Subungual haematoma is **blood trapped under pressure**.",
            "Door injury is the main cause in children; hammer and machines in adults.",
            "About **half** have a distal phalanx fracture.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Germinal matrix** makes about 90% of the nail.",
            "**Sterile matrix** holds the plate down.",
            "The bed lies on bone, so a tear over a fracture is an **open fracture**.",
            "Finger nails grow about **3 mm a month**; full regrowth takes about 6 months.",
            "Growth pauses for about 3 weeks after injury.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Haematoma, simple laceration, stellate laceration, crush, avulsion.",
            "Add the zone: **germinal or sterile**.",
            "Add the fracture: **tuft, shaft or Seymour**.",
            "**Allen I to IV** grades fingertip amputation from pulp to lunula.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check sensation, colour and **DIP movement** before the block.",
            "Are the **plate and margins intact**? This decides treatment.",
            "Flexed tip with blood at the cuticle in a child means **Seymour fracture**.",
            "No injury and pigment on the fold means **melanoma**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Two-view X-ray with a true lateral** of the single finger.",
            "Seymour fracture is easily missed on the front view.",
            "Bloods only for infection, diabetes or warfarin use.",
            "Matrix biopsy for a streak that does not grow out.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Trephine** a painful haematoma with intact plate and margins, **any size**.",
            "Best within **24-48 hours**, before the blood clots.",
            "Twirl an **18 G needle** or use cautery, away from the lunula.",
            "**No spirit, no acrylic nail** with heat.",
            "Small painless haematoma: leave it.",
            "No antibiotic after simple trephination.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Torn or avulsed plate: **lift it, irrigate and repair the bed**.",
            "Use **6-0 or 7-0 absorbable suture**; trim almost nothing.",
            "**Glue** gives similar nails in less time.",
            "In children the plate can be **discarded** (NINJA 2023).",
            "Use a non-stick dressing, never dry gauze on a raw bed.",
            "Tuft fracture: splint **2-3 weeks** with the PIP joint free.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Seymour fracture**: antibiotic early, washout, free trapped tissue, reduce and repair.",
            "Amputated tip: damp gauze, sealed bag, **bag on ice and water**.",
            "Bare bone, tissue loss or a dusky tip: same-day hand surgery.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Split, ridged, loose or **hook nail**.",
            "Missed Seymour fracture: **osteomyelitis and growth arrest**.",
            "Cold sensitivity and tender pulp are common for months.",
            "Pus, fever, dusky or drooping tip: return at once.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer germinal injury, displaced fracture, tissue loss and tendon or nerve injury.",
            "Review at **2-5 days**, 2-3 weeks and 3-6 months.",
            "Wait **6-12 months** before correcting a nail deformity.",
            "Prevent with door guards and machine guards.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1-2% plain", "2-3 mL each side; maximum 3 mg/kg", "Wait 5-10 min", "Toxicity; less volume in children"],
            ["Bupivacaine 0.25-0.5%", "Digital block; maximum 2 mg/kg", "4-8 hours", "Heart toxicity"],
            ["Paracetamol", "1 g oral 6-hourly; child 15 mg/kg", "2-3 days", "Liver injury in overdose"],
            ["Cefalexin", "500 mg oral four times daily; child 25-50 mg/kg/day", "3-5 days if high risk", "Allergy"],
            ["Amoxicillin-clavulanate", "625 mg oral three times daily", "3-5 days for bite or soil", "Diarrhoea, rash"],
            ["Td, with TIG if needed", "Td 0.5 mL IM; TIG 250 IU IM", "By vaccine history", "Separate sites"],
          ],
        },
        {
          heading: "Hole or repair?",
          columns: ["Finding", "Trephine", "Lift plate and repair"],
          rows: [
            ["Plate", "Intact", "Broken, loose or avulsed"],
            ["Margins", "Intact", "Torn"],
            ["Fracture", "None or undisplaced tuft", "Displaced or Seymour"],
            ["Haematoma size", "Any", "Not a reason by itself"],
            ["Anaesthetic", "Usually none", "Block, sedation or GA"],
          ],
        },
        {
          heading: "Haematoma or melanoma?",
          columns: ["Feature", "Haematoma", "Melanoma"],
          rows: [
            ["Injury", "Yes", "None clear"],
            ["Pain", "Throbbing early", "Usually none"],
            ["Nail fold", "Clear", "Pigmented"],
            ["With time", "Grows out", "Stays or widens"],
            ["Action", "Trephine if painful", "Matrix biopsy"],
          ],
        },
      ],
      remember: [
        "**Intact: hole. Broken: repair**.",
        "**Germinal grows, sterile sticks**.",
        "**NINJA: bin the nail** in children.",
        "**Seymour: open growth-plate fracture, not a mallet**.",
        "**Off the lunula, no spirit, no acrylic**.",
        "**3 mm a month, 6 months a nail**.",
        "Every crushed fingertip gets a **lateral X-ray**.",
      ],
    },
  },
};

export default revision;
