import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-hydrocele-varicocele": {
    checked: "2026-10",
    updated: [
      "NICE NG257 (March 2026): consider radiological or surgical treatment for clinical varicocele with reduced semen parameters",
      "AUA/ASRM male infertility amendment (2024) and EAU male infertility update (2025)",
      "EAU/ESPU paediatric update (2024): new hydrocele section, observation first",
      "NCVBDC revised filariasis guideline (2024): morbidity management chapter including hydrocele",
    ],
    master: {
      heading: "Master revision table - Hydrocele and varicocele",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definitions", "**Hydrocele** = serous fluid in the tunica vaginalis. **Varicocele** = dilated pampiniform plexus."],
        ["Burden", "Adult hydrocele about 1%; India 1.21 lakh filarial cases listed (2024). Varicocele **15% of men, 35-40% of primary infertility**; 90% left."],
        ["Causes - hydrocele", "Primary; secondary to infection, **tumour**, trauma, torsion, filariasis; child - patent processus vaginalis."],
        ["Causes - varicocele", "Long left vein, right-angle entry to renal vein, poor valves, nutcracker; secondary - renal tumour."],
        ["Three bedside tests", "**Get above it? Testis separate? Transilluminates?**"],
        ["Grades of varicocele", "1 Valsalva only, 2 palpable standing, 3 visible; subclinical on scan only."],
        ["Investigations", "Ultrasound if testis not felt, under 40, pain. Tumour markers if mass. Semen twice for infertility."],
        ["Child", "Watch to **12 months** or more, then **inguinal herniotomy**."],
        ["Adult hydrocele", "Watch if small. **Lord** thin, **Jaboulay** medium, **excision** thick or filarial."],
        ["Varicocele - treat if", "Infertility + palpable + **abnormal semen**; pain; adolescent testis smaller by over 2 mL or 20%."],
        ["Varicocele - how", "**Microsurgical subinguinal**: recurrence about 2%, hydrocele about 1%. Embolisation is an option."],
        ["Never do", "Tap a young man's hydrocele before ultrasound; repair a subclinical varicocele."],
        ["Programme", "Filariasis elimination target **2027**; MDA, **MMDP**, free hydrocelectomy, PM-JAY."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Painless scrotal swelling at the bedside",
        steps: [
          { label: "Can you get above it?", tone: "decision", detail: "No: inguinoscrotal hernia or infantile hydrocele" },
          { label: "Is the testis felt separately?", tone: "decision", detail: "Yes, in front: epididymal cyst. Yes, with bag of worms: varicocele" },
          { label: "Does it transilluminate?", tone: "decision", detail: "Yes: hydrocele. No: blood, pus, thick sac or tumour" },
          { label: "Ultrasound if testis not felt, under 40, pain", detail: "High-frequency probe; no needle before this" },
          { label: "Solid mass in testis", tone: "warn", detail: "AFP, beta-hCG, LDH; urgent urology; groin approach only" },
          { label: "Simple hydrocele", tone: "good", detail: "Watch if small; surgery if large or troublesome" },
        ],
      },
      {
        kind: "branch",
        heading: "Hydrocele treatment by patient and sac",
        root: "Confirmed hydrocele",
        arms: [
          { label: "Infant", tone: "good", steps: ["Watch to 12 months, often 2 years", "Then inguinal herniotomy", "Early surgery if hernia present"] },
          { label: "Adult, thin sac", steps: ["Small: watch or Lord plication", "Medium: Jaboulay eversion"] },
          { label: "Thick, large or filarial sac", steps: ["Excision of sac", "DEC 6 mg/kg/day for 12 days", "Support, watch for haematoma"] },
          { label: "Unfit for surgery", tone: "warn", steps: ["Ultrasound first", "Aspiration with sclerosant", "High recurrence"] },
        ],
      },
      {
        kind: "flow",
        heading: "Varicocele - who needs repair?",
        steps: [
          { label: "Palpable on standing or Valsalva?", tone: "decision", detail: "No: subclinical, no repair" },
          { label: "Empties on lying down?", tone: "decision", detail: "No, or new after 40: CT abdomen for renal tumour" },
          { label: "Trying for pregnancy without success?", tone: "decision", detail: "Two semen tests; assess the female partner together" },
          { label: "Abnormal semen: offer repair", tone: "good", detail: "Microsurgical subinguinal or embolisation" },
          { label: "Normal semen: no repair for fertility", detail: "Treat pain with support and short NSAID course" },
          { label: "Repeat semen at 3 months", tone: "good", detail: "Then every 3 months for a year or until pregnancy" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Hydrocele** is serous fluid in the tunica vaginalis.",
            "**Varicocele** is dilated veins of the pampiniform plexus, felt as a bag of worms.",
            "Varicocele affects **15% of men** and 35-40% of men with primary infertility.",
            "About **90% are left-sided**.",
            "India had about **1.21 lakh filarial hydrocele** cases on record in 2024.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Primary hydrocele**: poor fluid absorption in a man with a normal testis.",
            "**Secondary**: infection, tumour, trauma, torsion, filariasis, TB.",
            "**Child**: narrow patent processus vaginalis.",
            "**Left varicocele**: long vein entering the renal vein at a right angle.",
            "**Secondary varicocele**: renal tumour blocking the left renal vein.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Fluid collects when **secretion exceeds absorption** or lymphatics are blocked.",
            "Adult filarial worms in scrotal lymphatics give the **filarial dance sign**.",
            "Varicocele raises **scrotal temperature and oxidative stress**, harming both testes.",
            "Most men with varicocele **remain fertile**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Hydrocele: **vaginal, congenital, infantile, encysted of the cord**.",
            "Varicocele **grade 1** Valsalva only, **grade 2** felt standing, **grade 3** visible.",
            "**Subclinical** varicocele is seen only on ultrasound.",
            "Sac content: serum, blood (haematocele), pus (pyocele), lymph (chylocele).",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Ask three things: **get above it, testis separate, transilluminates**.",
            "Swelling bigger by evening in a child means a **communicating hydrocele**.",
            "Varicocele: dull ache on standing, **empties on lying down**.",
            "Traction on the testis pulls down an **encysted hydrocele of the cord**.",
            "Measure **both testes**; a small left testis matters.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Hernia**: cannot get above, cough impulse.",
            "**Epididymal cyst**: behind the testis, transilluminates, testis felt separately.",
            "**Tumour**: hard, heavy, painless, no light through it.",
            "**Haematocele**: after injury or tapping, tender, dark.",
            "**Torsion**: sudden pain, high testis; operate within 6 hours.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Ultrasound** if testis not felt, age under 40, pain or negative light test.",
            "**AFP, beta-hCG and LDH** if a solid mass is seen.",
            "**Semen twice**: 16 million/mL, motility 42%, normal forms 4% are WHO lower limits.",
            "**Image the abdomen** for a new, large or non-emptying varicocele.",
            "Night smear or **filarial antigen strip** in endemic areas.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Infant hydrocele**: wait to 12 months or more, then herniotomy through the groin.",
            "**Adult hydrocele**: Lord for thin, Jaboulay for medium, excision for thick sacs.",
            "**Filariasis**: DEC 6 mg/kg/day for 12 days; doxycycline 200 mg/day for 4-6 weeks.",
            "**Varicocele**: repair if infertile, palpable and semen abnormal.",
            "**Microsurgical** repair has the lowest recurrence and hydrocele rates.",
            "Aspiration with sclerosant is for the **unfit**; recurrence is high.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Haematoma** is the commonest problem after hydrocele surgery.",
            "After varicocele repair look for **hydrocele, recurrence and rarely atrophy**.",
            "**Fever with tense hydrocele** is pyocele; drain the same day.",
            "**Black or crepitant scrotum** is Fournier gangrene.",
            "**Hard testis**: urgent referral, no needle.",
          ],
        },
        {
          title: "Follow-up and latest updates",
          points: [
            "Repeat **semen at 3 months**, then every 3 months for a year.",
            "**NICE 2026** now supports considering varicocele treatment when semen is reduced.",
            "**AUA/ASRM 2024**: no repair for subclinical varicocele.",
            "Filariasis elimination target is **2027**; hydrocele surgery is free under NHM and PM-JAY.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Diethylcarbamazine", "6 mg/kg/day oral, divided, after food", "12 days", "Fever, scrotal nodules; avoid in pregnancy"],
            ["Doxycycline for filariasis", "200 mg/day oral", "4-6 weeks", "Photosensitivity; not under 8 years"],
            ["Ceftriaxone + doxycycline", "500 mg IM once + 100 mg oral twice daily", "10 days", "For sexually acquired epididymo-orchitis; treat partner"],
            ["Paracetamol", "1 g oral 3-4 times daily", "3-5 days after surgery", "Liver disease, overdose"],
            ["Ibuprofen", "400 mg oral up to three times daily", "Shortest time", "Ulcer, CKD, bleeding"],
          ],
        },
        {
          heading: "Scrotal swelling at a glance",
          columns: ["Condition", "Get above?", "Testis separate?", "Light test"],
          rows: [
            ["Vaginal hydrocele", "Yes", "No", "Positive"],
            ["Epididymal cyst", "Yes", "Yes", "Positive"],
            ["Varicocele", "Yes", "Yes", "Negative"],
            ["Hernia", "No", "Yes", "Negative; may be positive in infants"],
            ["Tumour", "Yes", "It is the testis", "Negative"],
          ],
        },
        {
          heading: "Choosing the operation",
          columns: ["Situation", "Operation", "Remember"],
          rows: [
            ["Child", "Inguinal herniotomy", "Never scrotal"],
            ["Small thin sac", "Lord plication", "Least bleeding"],
            ["Medium sac", "Jaboulay eversion", "Haematoma"],
            ["Large, thick, filarial", "Excision of sac", "Lowest recurrence"],
            ["Clinical varicocele", "Microsurgical subinguinal", "Saves artery and lymphatics"],
            ["Recurrent varicocele", "Embolisation", "No hydrocele after it"],
          ],
        },
      ],
      remember: [
        "**Above, apart, alight**: get above it, testis apart, light passes.",
        "**Lord light, Jaboulay middle, excision enormous.**",
        "**No palpable vein, no abnormal semen, no surgery.**",
        "Left varicocele that does not empty: **look at the kidney**.",
        "**Never needle** a young man's hydrocele before ultrasound.",
        "**Child = groin, adult = scrotum.**",
        "Sperm cycle is about 74 days, so **test at 3 months**.",
      ],
    },
  },
  "surgery-office-post-op-complications": {
    checked: "2026-10",
    updated: [
      "AHA/ACC acute pulmonary embolism guideline (February 2026): categories A-E, LMWH over UFH, DOAC over warfarin",
      "Surviving Sepsis Campaign 2026: antibiotic timing by certainty of sepsis; NEWS2 and others preferred to qSOFA alone",
      "SHEA/IDSA/APIC 2022 update: stop surgical prophylaxis at skin closure",
      "Indian multicentre SSI surveillance (IJMR 2024): 5.2% SSI, about two-thirds found after discharge",
    ],
    master: {
      heading: "Master revision table - Postoperative complications at home",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Departure from normal recovery. **SSI** = infection within **30 days**, or 90 days with some implants."],
        ["Burden", "India: SSI **5.2%**, about **two-thirds after discharge** (IJMR 2024)."],
        ["Fever by day", "0-2 tissue injury; 3-5 chest, urine, vein; **5-10 wound, leak, clot**; after 10 abscess, drug, C. difficile."],
        ["Fast two", "Under 48 hours: **group A streptococcus and Clostridium** - necrotising infection."],
        ["First look", "Day after surgery, vital signs, **NEWS2**, whole wound, calves, chest, lines."],
        ["SSI depth", "Superficial, deep, organ or space."],
        ["SSI treatment", "**Open and drain.** Antibiotic only if redness over 5 cm, fever over 38.5 C, pulse over 110, or high-risk patient."],
        ["Antibiotic", "Clean wound: cephalexin 500 mg four times daily. Bowel or pelvis: amoxicillin-clavulanate 625 mg three times daily. **5-7 days.**"],
        ["Burst abdomen", "**Pink soak days 5-10**; saline gauze, nil by mouth, transfer."],
        ["DVT diagnosis", "Wells **2 or more = scan**; D-dimer not useful if raised after surgery; repeat scan in 6-8 days."],
        ["DVT treatment", "**Apixaban 10 mg twice daily 7 days, then 5 mg twice daily**; or rivaroxaban 15 mg twice daily 21 days, then 20 mg. **3 months.**"],
        ["Embolism", "Ambulance, oxygen, CTPA; AHA/ACC categories A-E."],
        ["Prevention", "Single-dose antibiotic, no shaving, glucose control, early walking, **28-day LMWH after major cancer surgery** in those at risk."],
        ["Follow-up", "Call 48-72 h, visit days 7-10, 4-6 weeks; stitches out by site."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Fever after surgery - first visit",
        steps: [
          { label: "Count the day after surgery, take NEWS2", detail: "5 or more: urgent hospital; 7 or more: emergency" },
          { label: "Under 48 hours with severe wound pain?", tone: "warn", detail: "Necrotising infection: theatre and IV antibiotics" },
          { label: "Look at wound, chest, urine, lines, calves, abdomen", detail: "Add malaria, dengue and scrub typhus tests in season" },
          { label: "Wound is the source?", tone: "decision", detail: "Open, drain, wash; antibiotic if redness over 5 cm or fever over 38.5 C" },
          { label: "Leak, implant, embolism or no source found", tone: "warn", detail: "Send back to the surgical unit the same day" },
          { label: "Review in 24-48 hours", tone: "good", detail: "Redness must not cross the ink line" },
        ],
      },
      {
        kind: "flow",
        heading: "Swollen calf after surgery",
        steps: [
          { label: "Breathless, chest pain or SpO2 low?", tone: "warn", detail: "Treat as embolism: ambulance, CTPA" },
          { label: "Two-level Wells score", tone: "decision", detail: "2 or more = likely; 1 or less = unlikely, D-dimer helps only if negative" },
          { label: "Compression ultrasound within 4 hours", detail: "Delay: give anticoagulant and scan within 24 hours" },
          { label: "Positive: speak to surgeon, start DOAC", detail: "Apixaban 10 mg twice daily 7 days, then 5 mg twice daily" },
          { label: "Negative but likely: repeat in 6-8 days", tone: "decision" },
          { label: "Stop at 3 months if the cause has gone", tone: "good", detail: "Check for post-thrombotic syndrome and breathlessness" },
        ],
      },
      {
        kind: "branch",
        heading: "What is coming out of the wound?",
        root: "Wound discharge",
        arms: [
          { label: "Straw fluid", tone: "good", steps: ["Seroma", "Watch; aspirate if tense"] },
          { label: "Pus", steps: ["SSI", "Open and drain", "Antibiotic by severity"] },
          { label: "Pink watery, day 5-10", tone: "warn", steps: ["Fascial dehiscence", "Saline gauze, nil by mouth", "Transfer now"] },
          { label: "Bile, faeces or grey foul fluid", tone: "warn", steps: ["Leak or necrotising infection", "IV antibiotic", "Emergency surgery"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**SSI** is wound infection within 30 days, or 90 days with some implants.",
            "Indian SSI rate is **5.2%**; about **two-thirds** appear after discharge.",
            "**VTE** is a leading preventable death after surgery, often after going home.",
            "Always write the **day after surgery** first.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**SSI**: diabetes, obesity, smoking, malnutrition, steroid, dirty or long surgery.",
            "**VTE**: hip, knee and cancer surgery, past clot, age over 60, oestrogen, bed rest.",
            "**Caprini score of 5 or more** is high risk for clots.",
            "**Burst abdomen**: cough, malnutrition, wound infection, poor closure.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Fever on days 0-2 comes from **tissue cytokines** and settles by itself.",
            "**Atelectasis is not proved** to cause fever; keep looking.",
            "Only **streptococcus and Clostridium** infect a wound within 48 hours.",
            "Clot risk stays high for **weeks** after surgery.",
            "Wound strength reaches only **80% at 3 months**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "SSI: **superficial, deep, organ or space**.",
            "Fever: **Wind, Water, Wound, Walking, Wonder drugs**.",
            "DVT: **distal or proximal**; proximal clots embolise more.",
            "PE: **AHA/ACC categories A to E**; C to E need admission.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Take **vital signs before the wound**; NEWS2 of 5 or more is urgent.",
            "**Tachycardia** may be the first sign of a bowel leak.",
            "**Redness over 5 cm** from the edge is significant.",
            "**Calf difference over 3 cm** counts in the Wells score.",
            "Look at **cannula sites, catheter and back** too.",
            "Old people may show only **confusion**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "A small wound abscess needs **no blood test**.",
            "Fever: **CBC, glucose, creatinine, urine culture**, chest X-ray, malaria and dengue tests.",
            "**CRP rising again** after day 3 suggests leak or abscess.",
            "**Wells 2 or more**: leg ultrasound within 4 hours.",
            "**D-dimer** after surgery helps only when negative.",
            "**CT with contrast** for leak; CTPA for embolism.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Open the wound and drain pus**; leave it open and dress daily.",
            "**Cephalexin 500 mg** four times daily for 5-7 days if cellulitis or fever.",
            "**Amoxicillin-clavulanate 625 mg** three times daily for bowel or pelvic wounds.",
            "**Apixaban 10 mg** twice daily for 7 days, then 5 mg twice daily.",
            "**Rivaroxaban 15 mg** twice daily for 21 days, then 20 mg daily, with food.",
            "Treat a surgery-provoked clot for **3 months**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Burst abdomen**: saline gauze, nil by mouth, fluids, transfer; do not push bowel back.",
            "**Sepsis**: antibiotic ideally within 1 hour, 30 mL/kg fluid if perfusion is low.",
            "**Necrotising infection**: surgery first, with broad IV antibiotics.",
            "**Neck swelling after thyroidectomy**: open the wound if the airway is closing.",
            "**Fever without a spleen**: ceftriaxone 2 g IV at once.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: keep glucose about 100-180 mg/dL.",
            "**Pregnancy**: LMWH only. **Breastfeeding**: LMWH or warfarin, no DOAC.",
            "**CKD**: apixaban is easiest; reduce enoxaparin if clearance is under 30.",
            "**Implant**: refer before antibiotics if stable.",
            "**Port-site sinus after weeks**: think of mycobacteria.",
          ],
        },
        {
          title: "Referral, prevention and updates",
          points: [
            "Call at **48-72 hours**, see at days 7-10 and 4-6 weeks.",
            "Prophylactic antibiotic **stops at skin closure**.",
            "**28 days of LMWH** is considered after major abdominal cancer surgery.",
            "**Shower after 48 hours** is safe; no ash or turmeric.",
            "**AHA/ACC 2026** prefers DOAC to warfarin and LMWH to UFH.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cephalexin", "500 mg oral four times daily", "5-7 days", "Severe penicillin allergy"],
            ["Amoxicillin-clavulanate", "625 mg oral three times daily", "5-7 days", "Diarrhoea, jaundice"],
            ["Cotrimoxazole DS (MRSA)", "160/800 mg oral twice daily", "5-7 days", "Rash, high potassium"],
            ["Apixaban", "10 mg twice daily, then 5 mg twice daily", "7 days, then to 3 months", "Bleeding; not in pregnancy"],
            ["Rivaroxaban", "15 mg twice daily, then 20 mg daily with food", "21 days, then to 3 months", "Bleeding; severe CKD"],
            ["Enoxaparin treatment", "1 mg/kg SC every 12 h", "Bridge or 3 months", "Halve frequency if clearance under 30"],
            ["Enoxaparin prophylaxis", "40 mg SC once daily", "7-28 days", "Timing around spinal needle"],
          ],
        },
        {
          heading: "Fever by day after surgery",
          columns: ["Day", "Think of", "Do"],
          rows: [
            ["0-2", "Tissue injury; rarely necrotising infection", "Watch, but look at the wound"],
            ["3-5", "Pneumonia, urine, phlebitis", "X-ray, culture, remove device"],
            ["5-10", "Wound, leak, DVT", "Drain; CT; scan"],
            ["After 10", "Abscess, implant, C. difficile, drug", "Imaging, stool test, review drugs"],
            ["Any", "Malaria, dengue, scrub typhus", "Smear, NS1, serology"],
          ],
        },
        {
          heading: "Home or hospital?",
          columns: ["Finding", "Home", "Hospital today"],
          rows: [
            ["Vital signs", "Normal, NEWS2 0-4", "NEWS2 5 or more, SpO2 under 92%"],
            ["Wound", "Small abscess, redness under 5 cm", "Pink soak, crepitus, deep pus, implant"],
            ["Leg", "Stable DVT, good support", "Embolism signs, blue leg, bleeding"],
            ["Abdomen", "Soft, bowels moving", "Vomiting, distension, guarding"],
          ],
        },
      ],
      remember: [
        "**Wind, Water, Wound, Walking, Wonder drugs.**",
        "**Where there is pus, let it out.**",
        "**Pink soak on day 7** is a burst abdomen.",
        "Apixaban loads for **7** days, rivaroxaban for **21**.",
        "**Provoked clot: 3 months and stop.**",
        "**Under 48 hours: streptococcus or Clostridium.**",
        "**5-3-5**: redness 5 cm, calf 3 cm, NEWS2 of 5.",
      ],
    },
  },
};

export default revision;
