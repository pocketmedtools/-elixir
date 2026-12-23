import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "surgery-office-abdominal-mass",
  title: "Approach to an Abdominal Mass",
  oneLiner:
    "An **abdominal mass** is any abnormal swelling felt in the abdomen; the approach is to decide in order whether it is **parietal or intra-abdominal, intraperitoneal or retroperitoneal, which organ it comes from and what the pathology is**, with **ultrasound first and contrast CT next**, while never missing a **pulsatile aneurysm, a full bladder, a pregnancy or a childhood tumour**.",
  frequency: "common",
  keywords: [
    "abdominal lump", "abdominal swelling", "intra-abdominal mass", "Carnett sign", "knee-elbow position", "ballotable kidney",
    "appendicular mass", "ileocaecal tuberculosis", "carcinoma caecum", "Courvoisier law", "Sister Mary Joseph nodule",
    "Troisier sign", "Tillaux sign", "mesenteric cyst", "abdominal aortic aneurysm", "retroperitoneal sarcoma",
    "Wilms tumour", "neuroblastoma", "ovarian cyst", "pancreatic pseudocyst",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "An **abdominal mass** is a localised swelling arising from the abdominal wall, an intraperitoneal organ, the retroperitoneum or the pelvis; it may be a true mass, an enlarged organ or simply a **full bladder, faeces or a gravid uterus**. [Bailey and Love 28e]",
        "The working list differs by age: **congenital and embryonal lesions in children, inflammatory and gynaecological masses in young adults, and cancer or aneurysm after 50**. [Bailey and Love 28e]",
        "In **India infective masses still matter**: appendicular lump, ileocaecal tuberculosis, amoebic liver abscess, hydatid cyst and psoas abscess compete with cancer. [SRB 6e]",
        "In a prospective series of 100 right iliac fossa masses from **Imphal, appendicular mass or abscess made up 64%**; this is one hospital and one region of the abdomen, so do not apply it to all lumps. [RIMS Imphal series]",
        "**Gallbladder cancer** is unusually common along the **Gangetic belt and the North-East**, so a hard right hypochondrial mass there is cancer until shown otherwise. [ICMR-NCRP]",
        "**Abdominal aortic aneurysm (AAA)** affects about **1-2% of men over 65** in screened Western populations; India has no national screening programme. [ESC 2024 Aorta]",
        "A mass that a patient can feel is often advanced, so **a palpable lump is never watched without a diagnosis**. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "Causes by region of the abdomen",
      points: [
        "The abdomen is divided into **9 regions** by the two midclavicular lines, the **transpyloric plane (L1)** and the **intertubercular plane (L5)**; naming the region is the first half of the diagnosis. [Bailey and Love 28e]",
        "**Right hypochondrium**: liver (hepatitis, abscess, hydatid, hepatocellular carcinoma, metastases), gallbladder (mucocele, empyema, carcinoma), hepatic flexure cancer and right kidney. [Bailey and Love 28e]",
        "**Epigastrium**: carcinoma stomach, left lobe of liver, **pancreatic pseudocyst or cancer**, transverse colon, para-aortic nodes and AAA. [Bailey and Love 28e]",
        "**Left hypochondrium**: spleen, left kidney, splenic flexure, stomach and tail of pancreas; see the Splenomegaly and Hepatomegaly topic for the splenic work-up. [Bailey and Love 28e]",
        "**Right iliac fossa**: appendicular mass, **ileocaecal tuberculosis, carcinoma caecum**, Crohn disease, amoeboma, ovarian mass, psoas abscess, iliac nodes, and an ectopic or transplanted kidney. [Bailey and Love 28e]",
        "**Left iliac fossa**: carcinoma sigmoid, diverticular mass, loaded sigmoid colon (it **indents on pressure**), ovarian mass and iliac nodes. [Bailey and Love 28e]",
        "**Umbilical region**: mesenteric cyst, small-bowel or nodal mass (tuberculosis, lymphoma), AAA, transverse colon and paraumbilical hernia. [Bailey and Love 28e]",
        "**Hypogastrium**: full bladder, pregnancy, fibroid, ovarian cyst, bladder tumour and urachal cyst. Remember **the six Fs of distension: fat, fluid, flatus, faeces, fetus and frightening (fatal) growth**. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "Mechanism: why each mass behaves as it does",
      points: [
        "**Movement with breathing** needs contact with the diaphragm: liver, gallbladder, spleen, stomach and, to a lesser extent, kidney move down on inspiration; retroperitoneal and fixed masses do not. [Bailey and Love 28e]",
        "**A mesentery gives mobility**: small bowel, sigmoid, transverse colon and ovarian masses can be pushed about until tumour or inflammation fixes them. [Bailey and Love 28e]",
        "**Mesenteric cyst** moves freely at **right angles to the line of the mesentery** (left of L2 to the right sacroiliac joint) but little along it, because the root is fixed - **Tillaux sign**. [Bailey and Love 28e]",
        "**Retroperitoneal masses** have loose space to grow into, so they are **large, deep, fixed and late**; they present with back pain, leg oedema or ureteric obstruction rather than bowel symptoms. [Bailey and Love 28e]",
        "**Inflammatory masses** form when omentum and bowel wrap an inflamed organ; that is why an **appendicular lump appears about day 3-5**, is tender, and shrinks with treatment. [Bailey and Love 28e]",
        "**Courvoisier law**: in painless jaundice a **palpable, non-tender gallbladder is unlikely to be due to stones**, because stones leave a fibrosed wall that cannot stretch; think of periampullary or pancreatic head cancer. [Bailey and Love 28e]",
        "**Expansile pulsation** means the wall itself is stretching in all directions (aneurysm); **transmitted pulsation** only lifts the fingers, as with a gastric or pancreatic mass lying on the aorta. [Bailey and Love 28e]",
        "**AAA wall tension rises with radius (Laplace law)**, so growth speeds up and the risk of rupture climbs steeply above 55 mm. [Harrison 22e]",
      ],
    },
    {
      heading: "Classification: the four questions",
      points: [
        "**Question 1 - parietal or intra-abdominal?** Ask the patient to lift the head and shoulders: a parietal swelling stays or stands out, an intra-abdominal one becomes less distinct or disappears. [SRB 6e]",
        "**Question 2 - intraperitoneal or retroperitoneal?** In the **knee-elbow position** an intraperitoneal mass falls forward; a retroperitoneal one stays back. [SRB 6e]",
        "**Question 3 - which organ?** Use the region, movement with breathing, upper border, percussion note, ballottement and relation to bowel. [SRB 6e]",
        "**Question 4 - what pathology?** Sort as **congenital, traumatic, inflammatory, neoplastic, vascular, obstructive or functional**. [Bailey and Love 28e]",
        "**By consistency**: soft or cystic (hydronephrosis, ovarian, mesenteric or hydatid cyst, pseudocyst), firm (tuberculosis, lymphoma, inflammatory), hard and nodular (cancer), putty-like (faeces). [SRB 6e]",
        "**By time course**: days suggests abscess, haematoma or retention; weeks suggests inflammatory or aggressive tumour; years suggests a cyst, fibroid or benign swelling. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "Clinical features: history",
      points: [
        "Ask **when it was noticed, whether it has grown, and whether it comes and goes**: a lump that disappears suggests a hernia, intermittent hydronephrosis, bladder or faeces. [Bailey and Love 28e]",
        "**Pain** pattern helps: pain that began at the umbilicus and moved to the right iliac fossa (appendix), colic with vomiting (obstruction), back pain (pancreas, retroperitoneum, AAA). [Bailey and Love 28e]",
        "**Bowel clues**: altered habit, bleeding, tenesmus, iron-deficiency anaemia (colorectal cancer); evening fever, weight loss and subacute obstruction (**ileocaecal tuberculosis**). [Bailey and Love 28e]",
        "**Upper gut clues**: early satiety, anorexia, vomiting of old food (gastric cancer or outlet obstruction); jaundice with itching and pale stool (obstructive jaundice). [Bailey and Love 28e]",
        "**Urinary clues**: haematuria (renal tumour), poor stream and dribbling (retention), stone history (hydronephrosis). [Campbell-Walsh 12e]",
        "**Women**: last period, contraception, menorrhagia (fibroid) and **persistent bloating, early satiety, pelvic pain or urinary frequency** (ovarian cancer). [NICE CG122]",
        "**Past and social history**: acute pancreatitis (pseudocyst **after 4 weeks**), tuberculosis contact, dogs and sheep (hydatid), alcohol, hepatitis B or C, smoking and family cancer. [Harrison 22e]",
        "**Quiet presentations**: older people may have only weight loss or anaemia, and an AAA may present as **back or loin pain mistaken for ureteric colic**. [Harrison 22e]",
      ],
    },
    {
      heading: "Examination: a fixed bedside sequence",
      points: [
        "**Before you start**: empty the bladder, lay the patient flat with hips flexed, expose from nipples to mid-thigh with a chaperone, warm your hands, and begin away from the pain. [Bailey and Love 28e]",
        "**General signs**: wasting, pallor, jaundice, oedema, **left supraclavicular node (Troisier sign)** and **Sister Mary Joseph umbilical nodule** - the last two mean disseminated cancer. [Bailey and Love 28e]",
        "**Inspect** for visible peristalsis (left to right in gastric outlet obstruction), dilated veins, scars and hernial sites; ask the patient to cough. [Bailey and Love 28e]",
        "**Palpate and describe** site, size in cm, shape, surface, edge, consistency, tenderness, mobility, movement with breathing, pulsation and whether you can **get above or below it**. [Bailey and Love 28e]",
        "**Kidney**: bimanually palpable and **ballotable**, fills the loin, you can get above it, and is resonant in front from overlying colon. [Bailey and Love 28e]",
        "**Pulsatile mass**: place a finger on each side; if they move **apart** it is expansile. If pulsation goes in the knee-elbow position it was transmitted. [SRB 6e]",
        "**Percuss**: an **ovarian cyst is dull in the centre with resonant flanks**; ascites is resonant in the centre with dull flanks and shifting dullness. [Bailey and Love 28e]",
        "**Auscultate**: bruit over a hepatocellular carcinoma or aneurysm, high-pitched sounds in obstruction, succussion splash over 4 hours after food in outlet obstruction. [Bailey and Love 28e]",
        "**Never finish without** hernial orifices, external genitalia (testicular tumour causing para-aortic nodes), **rectal examination** and, where indicated, vaginal examination. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "How far to trust your hands",
      points: [
        "Pooled sensitivity of palpation for AAA is only **29% at 3.0-3.9 cm, 50% at 4.0-4.9 cm and 76% at 5 cm or more**, so a normal examination does not exclude an aneurysm. [Lederle and Simel JAMA 1999]",
        "**Obesity, guarding, ascites and distension** hide masses; scan if the history is worrying even when nothing is felt. [Bailey and Love 28e]",
        "**Normal structures felt as a mass**: the aorta in a thin person, the sigmoid colon, the caecum, the lower pole of the right kidney, a Riedel lobe of the liver and the sacral promontory. [Bailey and Love 28e]",
        "**Re-examine after emptying**: catheterise or ask to void for a midline suprapubic dull swelling, and repeat after a bowel movement if it indents. [Bailey and Love 28e]",
        "**Carnett sign**: tenderness that stays or worsens on tensing the abdominal wall points to a parietal cause such as rectus sheath haematoma or nerve entrapment. [Bailey and Love 28e]",
        "**Do not keep palpating a child's flank mass**: a Wilms tumour may rupture; one gentle examination is enough. [Nelson 22e]",
      ],
    },
    {
      heading: "Differential diagnosis: the exam pairs",
      points: [
        "**Appendicular mass versus ileocaecal tuberculosis versus carcinoma caecum** is the classic trio: days, months with fever, and older age with anaemia. [Bailey and Love 28e]",
        "**Spleen versus left kidney**: the spleen has a notch, is dull, moves down and medially and you cannot get above it; the kidney is ballotable with a resonant band in front. [Harrison 22e]",
        "**Mobile lower abdominal cyst**: an ovarian cyst comes out of the pelvis so you cannot get below it; a mesenteric cyst lies near the umbilicus with resonance all around. [Bailey and Love 28e]",
        "**Epigastric mass after pancreatitis** is a pseudocyst or walled-off necrosis; without pancreatitis consider a **cystic tumour** before draining it. [Harrison 22e]",
        "**Abdominal wall masses**: lipoma, incisional or epigastric hernia, **rectus sheath haematoma** (older adult on an anticoagulant, after coughing), **desmoid tumour** (young woman, often after pregnancy or surgery), scar endometriosis and sarcoma. [Bailey and Love 28e]",
        "**Psoas abscess**: tender iliac fossa mass with a **flexed hip and pain on extension**; look for spinal tuberculosis. [Bailey and Love 28e]",
        "**Child with a flank mass**: hydronephrosis, Wilms tumour and neuroblastoma; Wilms is smooth in a well child, neuroblastoma irregular, often crossing the midline in an ill one. [Nelson 22e]",
      ],
    },
    {
      heading: "Investigations: OPD and district hospital",
      points: [
        "**Urine pregnancy test** in every woman of reproductive age before X-ray, CT or any procedure. [Bailey and Love 28e]",
        "**Abdominal ultrasound is the first test**: it shows the organ, solid or cystic nature, ascites, hydronephrosis, aortic diameter and liver deposits, and can guide a needle. [Bailey and Love 28e]",
        "**Baseline blood**: CBC (anaemia, leucocytosis), ESR or CRP, liver and kidney function, glucose, albumin, **hepatitis B, hepatitis C and HIV** where relevant. [Harrison 22e]",
        "**Urine microscopy** for haematuria and infection; **stool occult blood or FIT** and ferritin where bowel cancer is possible. [Bailey and Love 28e]",
        "**Chest X-ray** for tuberculosis, metastases, effusion and a raised diaphragm; **erect abdominal film** only for suspected obstruction or perforation. [Bailey and Love 28e]",
        "**CA-125 of 35 IU/mL or more** in a woman with suggestive symptoms leads to pelvic ultrasound; the level can be normal in early cancer and raised in endometriosis or tuberculosis. [NICE CG122]",
        "**Alpha-fetoprotein, CEA and CA 19-9 are not screening tests**; use them after imaging, to support a diagnosis or follow treatment. [Harrison 22e]",
      ],
    },
    {
      heading: "Investigations: advanced and tissue diagnosis",
      points: [
        "**Contrast-enhanced CT of abdomen and pelvis** is the key second test: both **CT with IV contrast and ultrasound are rated usually appropriate** for a palpable mass with suspected tumour. [ACR 2019]",
        "**MRI** is best for liver lesions, pelvic masses, soft-tissue spread and when radiation is unwelcome (pregnancy, children). [ACR 2019]",
        "**Contrast safety**: the main concern is an **eGFR under 30 mL/min/1.73 m2 or acute kidney injury**; give saline prophylaxis, and stop **metformin** at the scan for 48 hours in these patients. [ACR Manual on Contrast Media]",
        "**Endoscopy with biopsy** for a suspected gastric or colonic mass; **colonoscopy with ileoscopy** for a right iliac fossa mass of unclear cause. [Bailey and Love 28e]",
        "**Image-guided core biopsy** is preferred to fine-needle aspiration for a solid mass, lymphoma or sarcoma, after imaging and team discussion. [Harrison 22e]",
        "**Do not put a needle into** a suspected **hydatid cyst** (outside PAIR with cover), **a phaeochromocytoma, an aneurysm, an operable ovarian cyst or a localised testicular or childhood renal mass**. [Bailey and Love 28e]",
        "**Adrenal or para-aortic mass**: send **plasma free or 24-hour urinary fractionated metanephrines** before biopsy or anaesthesia. [Harrison 22e]",
        "**Right iliac fossa tissue in India** goes for histology **and** CBNAAT and culture, because tuberculosis and Crohn disease look alike. [NTEP 2021]",
      ],
    },
    {
      heading: "Management in OPD and primary care",
      points: [
        "**Step 1 - safety check**: pulse, blood pressure, temperature, oxygen saturation, peritonism, obstruction and pulsation. Any abnormality goes to the emergency pathway. [Bailey and Love 28e]",
        "**Step 2 - remove the false masses**: empty the bladder, test for pregnancy, treat faecal loading with **polyethylene glycol 17 g daily or lactulose 15-30 mL once or twice daily** (not if obstructed) and re-examine. [BNF]",
        "**Step 3 - ultrasound within days**, and refer in parallel if it is hard, fixed, growing or with weight loss, jaundice or bleeding. [NICE NG12]",
        "**Step 4 - treat what primary care can treat**: amoebic liver abscess in a stable patient with **metronidazole 750 mg orally three times daily for 7-10 days, then diloxanide furoate 500 mg three times daily for 10 days**. [Harrison 22e]",
        "**Abdominal tuberculosis**: daily weight-band **2 months HRZE then 4 months HRE** after tissue or microbiological confirmation where possible, with NTEP notification. [NTEP 2021]",
        "**Do not start steroids or empirical anti-tuberculosis drugs for an undiagnosed mass**; both can hide lymphoma and delay cancer care. [Harrison 22e]",
        "**Pain relief**: paracetamol 1 g up to four times daily (less if under 50 kg); analgesia does not hide the diagnosis. [Bailey and Love 28e]",
        "**Explain honestly**: say what is known, what the next test is and the date of the result, and give written warning signs. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "Management in IPD and emergency",
      points: [
        "**Admit** for shock, peritonitis, obstruction, sepsis, suspected leaking aneurysm, twisted ovarian cyst, uncontrolled pain, jaundice with fever, or a child with a suspected tumour. [Bailey and Love 28e]",
        "**Suspected ruptured AAA (pain, collapse, pulsatile mass)**: call the vascular team at once, two large cannulae, crossmatch, bedside ultrasound, and **limit fluid if conscious, accepting a systolic of about 70-90 mmHg**. [ESVS 2024]",
        "**AAA repair threshold**: **55 mm in men, 50 mm in women**, growth of 10 mm or more a year, or symptoms. [ESC 2024 Aorta]",
        "**Appendicular mass without peritonitis**: Ochsner-Sherren regimen - rest the gut, IV fluid, **ceftriaxone 2 g IV daily plus metronidazole 500 mg IV 8-hourly**, mark the lump, chart pulse and temperature; see the Appendicitis topic. [WSES 2025]",
        "**Stop conservative care and operate or drain** if pulse or fever rises, the mass enlarges, vomiting continues or peritonitis appears. [Bailey and Love 28e]",
        "**Retention with overflow**: catheterise and record the volume; watch for **post-obstructive diuresis (over 200 mL per hour for 2 hours)** and replace part of the loss. [Campbell-Walsh 12e]",
        "**Obstructing tumour**: nil by mouth, nasogastric tube, fluids and electrolytes, CT, then resection, stent or stoma as decided by the team. [Bailey and Love 28e]",
        "**Retroperitoneal sarcoma**: core biopsy through the back or flank, then complete en-bloc resection in a sarcoma centre; the first operation decides survival. [ESMO Sarcoma 2021]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Newborn**: over half of masses are renal - **hydronephrosis and multicystic dysplastic kidney**; do an ultrasound and check for a palpable bladder in boys (posterior urethral valves). [Nelson 22e]",
        "**Infant**: **olive-shaped epigastric mass with non-bilious projectile vomiting** is pyloric stenosis; correct the alkalosis and potassium before surgery. A **sausage-shaped mass with red-currant stool** is intussusception. [Nelson 22e]",
        "**Child with an unexplained abdominal mass or enlarged organ**: specialist review within **48 hours** for neuroblastoma or Wilms tumour. [NICE NG12]",
        "**Pregnancy**: ultrasound first, then MRI without gadolinium; most simple ovarian cysts resolve, while torsion needs surgery at any gestation. [Bailey and Love 28e]",
        "**Elderly**: cancer, AAA, retention and faecal loading lead the list; judge **frailty and wishes** before invasive tests. [Harrison 22e]",
        "**CKD**: bilateral large kidneys suggest **autosomal dominant polycystic kidney disease**; choose ultrasound or MRI, and discuss contrast. [Harrison 22e]",
        "**HIV**: nodal mass means tuberculosis or **lymphoma** until tissue proves which. [NACO 2021]",
        "**Limited resources**: a good examination, a pregnancy test, haemoglobin and a point-of-care ultrasound sort most patients; send with a clear letter rather than repeat tests. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Pressure effects**: bowel obstruction, hydronephrosis, obstructive jaundice, leg oedema and deep vein thrombosis from venous compression. [Bailey and Love 28e]",
        "**Acute events**: rupture (AAA, hepatocellular carcinoma, spleen, hydatid), torsion (ovarian cyst), haemorrhage and infection. [Bailey and Love 28e]",
        "**Ruptured AAA carries over 80% overall mortality**, which is why elective repair at the threshold matters. [ESC 2024 Aorta]",
        "**Hydatid rupture** can cause anaphylaxis and peritoneal seeding. [WHO-IWGE 2010]",
        "**Wilms tumour** has survival around **90%** when localised and treated in a specialist unit; delay is the preventable cause of poor outcome. [Nelson 22e]",
        "**A fixed abdominal cancer with ascites or an umbilical nodule** is usually incurable, but obstruction, pain and nutrition can still be treated well. [Bailey and Love 28e]",
      ],
    },
    {
      heading: "Referral, follow-up and counselling",
      points: [
        "**Same day**: pulsatile tender mass, peritonitis, obstruction, sepsis, torsion or a child's solid mass. [Bailey and Love 28e]",
        "**Within 2 weeks**: hard or growing mass, upper abdominal mass with weight loss, enlarged gallbladder or liver, or a pelvic mass with ascites. [NICE NG12]",
        "**After a conservatively treated appendicular mass**: review at 6-8 weeks, and arrange **colonoscopy and CT in those over about 40** (age cut-off differs between guidelines). [WSES 2025]",
        "**Small AAA surveillance by ultrasound**: about every 3 years at 30-39 mm, yearly from 40 mm, and 6-monthly near the repair size, with **smoking stopped and blood pressure and lipids treated**. [ESC 2024 Aorta]",
        "**Referral letter** should carry site, size, mobility, duration, weight change, ultrasound result, haemoglobin, renal function, anticoagulants and pregnancy status. [Bailey and Love 28e]",
        "**Prevention**: hepatitis B vaccine, alcohol and tobacco advice, deworming dogs and hand washing (hydatid), colorectal screening for those at risk. [Park 28e]",
        "**Cost cover**: cancer and major surgery packages are available through **Ayushman Bharat PM-JAY** for eligible families. [NHA PM-JAY]",
      ],
    },
    {
      heading: "Latest updates and exam angle",
      points: [
        "**ESC 2024 and ESVS 2024** keep repair at 55 mm in men and 50 mm in women, stress ultrasound for the size decision, and allow surveillance to stop in people who would never benefit from repair. [ESC 2024 Aorta; ESVS 2024]",
        "**NICE NG12 (2023 update)** uses a **FIT result of 10 microgram of haemoglobin per gram or more** to select patients for urgent colorectal referral, including adults with an abdominal mass; a rectal mass is referred without FIT. [NICE NG12 2023]",
        "**WSES 2025** advises interval appendicectomy after an abscess in adults aged **35 or more**, because of hidden tumours. [WSES 2025]",
        "**Long-case order**: region, plane, organ, pathology, then one sentence of diagnosis with two alternatives. [Bailey and Love 28e]",
        "**Common mistakes**: not emptying the bladder, forgetting rectal and genital examination, missing the hernial sites, and calling an umbilical lump a hernia without checking for cancer. [Bailey and Love 28e]",
        "**Viva favourites**: spleen versus kidney, knee-elbow test, Courvoisier law, causes of a right iliac fossa mass, and which masses must not be biopsied. [Bailey and Love 28e]",
      ],
    },
  ],
  tables: [
    {
      heading: "Bedside tests that place the mass",
      columns: ["Test", "How to do it", "Finding", "Meaning"],
      rows: [
        ["Head-raising test", "Lift head and shoulders off the bed", "Lump stays or stands out / fades", "Parietal / intra-abdominal"],
        ["Knee-elbow position", "Palpate from below on all fours", "Falls forward / stays back", "Intraperitoneal / retroperitoneal"],
        ["Two-finger pulsation", "One finger on each side", "Fingers move apart / only lift", "Aneurysm / transmitted from aorta"],
        ["Ballottement", "One hand in loin, one in front", "Mass bounces between hands", "Kidney or retroperitoneal mass"],
        ["Mobility across mesentery", "Push in both diagonals", "Free only at right angles to the root", "Mesenteric cyst (Tillaux sign)"],
        ["Indentation", "Firm pressure for a few seconds", "Mass pits like putty", "Faecal loading"],
        ["Percussion", "Centre and flanks, then shift", "Dull centre, resonant flanks", "Ovarian cyst rather than ascites"],
      ],
    },
    {
      heading: "Right iliac fossa mass: discriminating features",
      columns: ["Feature", "Appendicular mass", "Ileocaecal tuberculosis", "Carcinoma caecum", "Crohn disease"],
      rows: [
        ["Age", "Child or young adult", "20-40 years", "Usually over 50", "Young adult"],
        ["Duration", "3-5 days", "Months", "Weeks to months", "Months to years, relapsing"],
        ["Main symptoms", "Shifting pain, fever, vomiting", "Evening fever, weight loss, subacute obstruction", "Anaemia, weakness, weight loss", "Diarrhoea, pain, perianal disease"],
        ["Mass", "Tender, ill-defined", "Firm, high in the fossa, slightly tender", "Hard, irregular, not tender", "Tender, sausage-like loop"],
        ["Best tests", "Ultrasound or CT", "Colonoscopy, histology, CBNAAT", "Colonoscopy and biopsy, staging CT", "Ileocolonoscopy, MR enterography"],
        ["Treatment", "Conservative regimen first", "2HRZE and 4HRE", "Right hemicolectomy", "Medical, surgery for complications"],
      ],
    },
    {
      heading: "Spleen, left kidney and other upper abdominal masses",
      columns: ["Feature", "Spleen", "Left kidney", "Liver", "Stomach cancer"],
      rows: [
        ["Get above it", "No", "Yes", "No", "Often yes"],
        ["Movement with breathing", "Down and medially, marked", "Down, slight", "Down, marked", "Down, unless fixed"],
        ["Edge", "Notch on medial border", "Rounded, no notch", "Sharp or nodular edge", "Irregular"],
        ["Percussion", "Dull", "Resonant band in front", "Dull, continuous with chest", "Impaired resonance"],
        ["Ballotable", "No", "Yes", "No", "No"],
        ["Next test", "CBC, smear, ultrasound", "Ultrasound, CT urogram", "LFT, ultrasound, AFP if solid", "Endoscopy and biopsy"],
      ],
    },
    {
      heading: "Drugs used while a mass is being treated",
      columns: ["Drug", "Dose and route", "Duration / titration", "Key adverse effects / contraindications"],
      rows: [
        ["Paracetamol", "1 g oral or IV 6-hourly (15 mg/kg if under 50 kg)", "Maximum 4 g a day; less in liver disease or low weight", "Liver injury in overdose"],
        ["Morphine", "2.5-5 mg slow IV, repeated by response", "Titrate every few minutes in acute pain", "Respiratory depression, vomiting; caution in renal failure"],
        ["Ceftriaxone", "2 g IV once daily", "Until settled, then oral switch", "Allergy, biliary sludge; not with IV calcium in neonates"],
        ["Metronidazole", "500 mg IV 8-hourly; 750 mg oral three times daily in amoebic abscess", "7-10 days for amoebic abscess", "Metallic taste, neuropathy; avoid alcohol"],
        ["Diloxanide furoate", "500 mg oral three times daily", "10 days, after metronidazole", "Flatulence; avoid in pregnancy"],
        ["Albendazole", "400 mg oral twice daily with a fatty meal", "Months, by cyst stage, under a specialist", "Liver enzymes, low white count; contraindicated in early pregnancy"],
        ["HRZE then HRE", "Daily fixed-dose combination by weight band", "2 months, then 4 months", "Hepatitis, optic neuritis (ethambutol), neuropathy"],
        ["Polyethylene glycol 3350", "17 g oral daily in water", "Adjust to one soft stool a day", "Bloating; contraindicated in obstruction"],
      ],
    },
    {
      heading: "Investigations and cut-offs worth quoting",
      columns: ["Test", "Cut-off", "Meaning", "Action"],
      rows: [
        ["Aortic diameter", "30 mm or more", "AAA", "Surveillance and risk factor control"],
        ["Aortic diameter", "55 mm (men), 50 mm (women)", "Repair threshold", "Vascular referral"],
        ["CA-125", "35 IU/mL or more", "Possible ovarian cancer", "Pelvic ultrasound"],
        ["Risk of malignancy index", "250 or more", "High risk ovarian mass", "Gynaecological cancer team"],
        ["FIT", "10 microgram Hb/g or more", "Possible colorectal cancer", "Urgent colonoscopy"],
        ["Spleen length on ultrasound", "Over about 12-13 cm", "Splenomegaly", "See the Splenomegaly topic"],
        ["eGFR before contrast", "Under 30 mL/min/1.73 m2", "Higher kidney risk", "Hydrate, hold metformin, consider other imaging"],
      ],
    },
    {
      heading: "Abdominal mass in a child",
      columns: ["Condition", "Usual age", "Features", "First step"],
      rows: [
        ["Hydronephrosis", "Newborn and infant", "Smooth cystic flank mass", "Ultrasound, then paediatric urology"],
        ["Wilms tumour", "3-4 years", "Smooth flank mass in a well child, haematuria, hypertension", "Ultrasound and CT; no biopsy outside a specialist plan"],
        ["Neuroblastoma", "Under 5 years", "Irregular, crosses midline, bone pain, raccoon eyes, calcification", "Urinary catecholamines (VMA, HVA), imaging"],
        ["Pyloric stenosis", "3-6 weeks", "Olive mass, projectile non-bilious vomiting", "Correct fluid and potassium, ultrasound"],
        ["Intussusception", "6 months to 2 years", "Colic, sausage mass, red-currant stool", "Ultrasound target sign, enema reduction"],
        ["Burkitt or other lymphoma", "School age", "Rapid growth, ascites", "Urgent oncology; watch for tumour lysis"],
      ],
    },
  ],
  redFlags: [
    "**Pulsatile, expansile or tender epigastric mass** with back pain, syncope or low blood pressure - treat as a leaking aneurysm.",
    "**Peritonitis, rigid abdomen or shock** with any mass.",
    "**Vomiting, distension and absolute constipation** - obstructing mass.",
    "**Fever with rigors and jaundice** or an enlarging tender mass despite antibiotics - cholangitis or abscess.",
    "**Solid abdominal mass in a child** - specialist review within 48 hours.",
    "**Hard, fixed mass with weight loss, jaundice, gastrointestinal bleeding or new ascites**.",
    "**Sudden severe pain in a woman with a pelvic mass** - torsion, rupture or ectopic pregnancy.",
    "**Anuria, rising creatinine or a tense suprapubic swelling** - obstructed urinary tract.",
  ],
  pearls: [
    "**Empty the bladder before you diagnose a suprapubic mass**.",
    "Four questions: **wall or inside, front or back, which organ, what disease**.",
    "**Can get above it: kidney. Cannot get above it: spleen or liver. Cannot get below it: pelvic**.",
    "**Knee-elbow position**: intraperitoneal falls, retroperitoneal stays, transmitted pulsation goes.",
    "**Courvoisier**: painless jaundice with a palpable gallbladder is not stones until proved.",
    "**Ovarian cyst: dull centre, resonant flanks; ascites is the reverse**.",
    "**Right iliac fossa trio**: days is appendix, months with fever is tuberculosis, older with anaemia is caecal cancer.",
    "**Wilms: well child, smooth, one side. Neuroblastoma: ill child, irregular, crosses the midline**.",
    "**Do not needle**: hydatid, aneurysm, phaeochromocytoma, operable ovarian cyst.",
  ],
  mcqs: [
    {
      id: "surgery-office-abdominal-mass-q1",
      stem: "A 45-year-old man has a 7 cm swelling in the epigastrium. It becomes less distinct when he lifts his head and shoulders off the bed, and it does not fall forward in the knee-elbow position. Where does it most likely lie?",
      options: ["In the abdominal wall", "In the small bowel mesentery", "In the retroperitoneum", "In the greater omentum"],
      answer: 2,
      explanation:
        "Fading when the abdominal muscles tense shows that it lies deep to the wall, and failure to fall forward on all fours shows that it is retroperitoneal, as with a pancreatic mass. A parietal swelling would stand out on tensing. Mesenteric and omental masses are intraperitoneal and fall forward.",
      difficulty: "easy",
    },
    {
      id: "surgery-office-abdominal-mass-q2",
      stem: "A 68-year-old smoker has 3 hours of severe left loin and back pain and one faint. Pulse is 112/min, BP 92/60 mmHg, and he is alert with a tender pulsatile epigastric mass. What is the best next step?",
      options: [
        "Bedside ultrasound, crossmatch and immediate vascular team call with restricted fluids",
        "Two litres of rapid saline to bring systolic pressure to 130 mmHg before any call",
        "Ketorolac and an outpatient CT for ureteric stone",
        "Upper GI endoscopy for a posterior ulcer",
      ],
      answer: 0,
      explanation:
        "Pain, collapse and a tender pulsatile mass mean a ruptured aneurysm until disproved, so he needs immediate vascular care with permissive low pressure while he is conscious. Raising the pressure with large volumes of saline can dislodge the clot and worsen bleeding. Ureteric colic is the classic wrong label, and endoscopy wastes time.",
      difficulty: "moderate",
    },
    {
      id: "surgery-office-abdominal-mass-q3",
      stem: "A 26-year-old woman has 5 months of evening fever, weight loss and colicky pain. A firm, slightly tender mass is felt high in the right iliac fossa. Which plan is best?",
      options: [
        "Emergency appendicectomy tonight",
        "Colonoscopy with ileal biopsy for histology and CBNAAT",
        "Prednisolone 40 mg daily for presumed Crohn disease",
        "Reassure and repeat ultrasound in 6 months",
      ],
      answer: 1,
      explanation:
        "Months of fever, weight loss and partial obstruction suggest ileocaecal tuberculosis, and tissue with molecular testing separates it from Crohn disease and lymphoma. Steroids without tissue can spread tuberculosis. An appendicular mass has a history of days, and waiting 6 months risks obstruction or perforation.",
      difficulty: "moderate",
    },
    {
      id: "surgery-office-abdominal-mass-q4",
      stem: "A mother notices a lump while bathing her otherwise well 3-year-old. There is a smooth, firm left flank mass that does not cross the midline, and BP is above the 95th centile. What should the family physician do?",
      options: [
        "Treat for constipation and review in 4 weeks",
        "Arrange fine-needle aspiration at the local laboratory",
        "Palpate again daily to chart its size",
        "Avoid repeated palpation, arrange urgent ultrasound and refer to paediatric oncology within 48 hours",
      ],
      answer: 3,
      explanation:
        "A smooth unilateral flank mass with hypertension in a well child of this age is Wilms tumour until excluded. Rough or repeated palpation and needling outside a specialist plan may rupture or spread it, and a laxative trial delays a highly curable cancer.",
      difficulty: "moderate",
    },
    {
      id: "surgery-office-abdominal-mass-q5",
      stem: "A 58-year-old woman has painless progressive jaundice, itching and a smooth, non-tender, palpable gallbladder. Which statement is the best interpretation?",
      options: [
        "Gallstones in the common bile duct are the most likely cause",
        "Acute cholecystitis is the most likely cause",
        "Obstruction by a periampullary or pancreatic head tumour is likely, so arrange contrast CT",
        "The finding is normal in obstructive jaundice and needs no imaging",
      ],
      answer: 2,
      explanation:
        "By Courvoisier law, a palpable non-tender gallbladder with jaundice is unlikely to be due to stones, since long-standing stone disease leaves a shrunken fibrosed gallbladder. Malignant obstruction low in the duct distends a healthy gallbladder. Acute cholecystitis would be painful and tender.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "surgery-office-abdominal-mass-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "A 55-year-old man presents to a family physician with a lump in the right iliac fossa for 2 months. (a) List the causes of a right iliac fossa mass. (b) Describe the clinical approach. (c) Outline investigations and management. [2+4+4]",
      openingLines: [
        "A right iliac fossa mass is a palpable swelling arising from the abdominal wall, ileocaecal region, appendix, retroperitoneum, or pelvic organs.",
        "At 55 years with a 2-month history, carcinoma caecum must be excluded first, with ileocaecal tuberculosis as the main Indian alternative.",
      ],
      answer: [
        {
          heading: "Causes",
          points: [
            "**Bowel**: appendicular mass or abscess, ileocaecal tuberculosis, carcinoma caecum, Crohn disease, amoeboma, lymphoma.",
            "**Retroperitoneal**: psoas abscess, iliac nodes, ectopic kidney, sarcoma, iliac artery aneurysm.",
            "**Pelvic and parietal**: ovarian cyst or tumour, pedunculated fibroid, undescended testis tumour, hernia, wall haematoma or desmoid.",
          ],
        },
        {
          heading: "History",
          points: [
            "Duration, growth, pain and its migration, fever, weight loss.",
            "Bowel habit, bleeding, symptoms of anaemia, obstruction.",
            "Tuberculosis contact, family history of bowel cancer, urinary symptoms.",
          ],
        },
        {
          heading: "Examination",
          points: [
            "Pallor, nodes, oedema, supraclavicular node.",
            "Site, size, surface, tenderness, mobility; head-raising test and knee-elbow position.",
            "Psoas spasm, hernial sites, testes, liver, ascites and rectal examination.",
          ],
        },
        {
          heading: "Investigations",
          points: [
            "CBC, ferritin, ESR or CRP, liver and renal function, chest X-ray.",
            "Ultrasound first, then **contrast CT**.",
            "**Colonoscopy with biopsy** for histology, CBNAAT and culture; CEA after diagnosis; staging CT of the chest.",
          ],
        },
        {
          heading: "Management by cause",
          points: [
            "**Carcinoma caecum**: right hemicolectomy with nodes, then adjuvant treatment by stage.",
            "**Tuberculosis**: 2HRZE and 4HRE with NTEP notification; surgery for obstruction or perforation.",
            "**Appendicular mass**: Ochsner-Sherren regimen, then colonoscopy and CT at this age.",
          ],
        },
        {
          heading: "Family physician's role",
          points: [
            "Refer within 2 weeks; same day for obstruction, peritonitis or sepsis.",
            "Correct anaemia, support nutrition, explain PM-JAY cover and follow up results.",
          ],
        },
      ],
      mustDraw: ["Table comparing appendicular mass, ileocaecal tuberculosis and carcinoma caecum", "Flow chart: examination, ultrasound, CT, colonoscopy, treatment"],
      markSplit: [
        { part: "Causes", marks: 2 },
        { part: "Clinical approach", marks: 4 },
        { part: "Investigations and management", marks: 4 },
      ],
      keywords: ["right iliac fossa mass", "carcinoma caecum", "ileocaecal tuberculosis", "appendicular mass", "colonoscopy"],
    },
    {
      id: "surgery-office-abdominal-mass-t2",
      paper: "II",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Differentiate between (a) a parietal and an intra-abdominal swelling and (b) an enlarged spleen and an enlarged left kidney. [2+3]",
      openingLines: [
        "Placing a mass by layer and organ depends on simple bedside tests of muscle tensing, movement, percussion and palpation.",
        "Ultrasound confirms the organ within minutes when signs are unclear.",
      ],
      answer: [
        {
          heading: "Parietal versus intra-abdominal",
          points: [
            "**Head raising**: parietal swelling stays or stands out; intra-abdominal swelling fades.",
            "**Breathing**: parietal swelling moves only with the wall; liver, spleen and stomach masses move down.",
            "Examples: lipoma, hernia, rectus haematoma against liver, bowel and ovarian masses.",
          ],
        },
        {
          heading: "Spleen versus left kidney",
          points: [
            "**Upper border**: cannot get above the spleen; can get above the kidney.",
            "**Edge and movement**: spleen has a notch and moves down and medially; kidney is rounded and moves little.",
            "**Percussion and ballottement**: spleen is dull and not ballotable; kidney has a resonant band in front and is ballotable.",
          ],
        },
        {
          heading: "Confirm",
          points: ["Ultrasound for origin and size; CBC and smear for spleen; urine and renal function for kidney."],
        },
      ],
      mustDraw: ["Two comparison tables", "Outline of the abdomen showing direction of splenic and renal enlargement"],
      markSplit: [
        { part: "Parietal versus intra-abdominal", marks: 2 },
        { part: "Spleen versus kidney", marks: 3 },
      ],
      keywords: ["head-raising test", "splenic notch", "ballotable", "resonant band", "get above"],
    },
  ],
  references: [
    "Bailey and Love's Short Practice of Surgery, 28th edition, 2023",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "SRB's Manual of Surgery, 6th edition, 2019",
    "ACR Appropriateness Criteria: Palpable Abdominal Mass - Suspected Neoplasm, 2019",
    "2024 ESC Guidelines for the management of peripheral arterial and aortic diseases; ESVS 2024 Guidelines on abdominal aorto-iliac artery aneurysms",
    "NICE NG12: Suspected cancer - recognition and referral (2023 FIT update); NICE CG122: Ovarian cancer",
    "WSES Jerusalem guidelines on acute appendicitis, 2025 update; Lederle FA, Simel DL. Does this patient have abdominal aortic aneurysm? JAMA 1999",
    "Nelson Textbook of Pediatrics, 22nd edition; NTEP guidelines for programmatic management of tuberculosis, 2021",
  ],
});

export default topics;
