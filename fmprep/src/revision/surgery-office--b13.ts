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
            "**CA-125 of 35 IU/mL or more** needs a pelvic ultrasound.",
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
};

export default revision;
