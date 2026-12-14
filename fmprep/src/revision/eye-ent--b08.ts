import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-dental-problems": {
    checked: "2026-10",
    updated: [
      "ADA/JADA acute dental pain guideline 2024: NSAID plus paracetamol first line, avoid opioids",
      "ADA antibiotic guideline 2019 (current): no antibiotics for pulpitis; amoxicillin 3-7 days for spreading infection",
      "ESC 2023 endocarditis guideline and AHA 2021: amoxicillin 2 g for high-risk only; clindamycin dropped",
      "SDCEP 2022 anticoagulant guidance: continue warfarin if INR below 4; DOAC morning-dose rules",
      "AAOMS 2022 MRONJ position paper risk figures",
      "WHO Global Oral Health Action Plan 2023-2030 and Bangkok Declaration 2024",
    ],
    master: {
      heading: "Master revision table - Common dental problems in primary care",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition and burden", "Oral diseases affect **3.5 billion**; untreated permanent caries **2 billion** - commonest condition on earth (WHO 2022). India: caries in about half of children; high oral cancer burden from smokeless tobacco."],
        ["Causes", "Caries = tooth + **S. mutans** + sugar + time (Keyes). Periodontitis = plaque + host; **smoking and diabetes** major risks. Xerostomia, drug gingival overgrowth (phenytoin, ciclosporin, nifedipine)."],
        ["Pathophysiology", "Acid below **pH 5.5** dissolves enamel; hydrodynamic dentine pain; pulp in rigid chamber becomes necrotic; apical spread makes tooth **tender to percussion**; lower molar roots below mylohyoid seed the neck."],
        ["Classification", "AAE pulpal: reversible, irreversible, necrosis; periapical: apical periodontitis, acute/chronic abscess. Periodontitis **Stage I-IV, Grade A-C** (AAP/EFP 2017). G V Black caries classes I-VI."],
        ["History", "Brief provoked pain = **reversible**; spontaneous, night, over 30 s = **irreversible**; constant localised biting pain with swelling = **abscess**. Ask trismus, dysphagia, voice, comorbidities, anticoagulants, bisphosphonates."],
        ["Examination", "Face swelling, trismus, nodes, **floor of mouth**, caries, percussion, parulis, gums, whole mucosa for cancer, vital signs."],
        ["Differential", "Sinusitis, TMD, trigeminal neuralgia, **angina (jaw pain on exertion)**, zoster, GCA, otitis."],
        ["Investigations", "Clinical diagnosis; IOPA, bitewing, OPG, pulp tests at dentist; **CECT neck** for deep infection; HbA1c; INR on warfarin."],
        ["OPD treatment", "**Ibuprofen 400 mg + paracetamol 1 g 6-hourly**; no antibiotic for pulpitis or dry socket; spreading infection: **amoxicillin 500 mg TDS 3-7 d**, add metronidazole 400 mg TDS; allergy: azithromycin."],
        ["IPD / emergency", "**Ludwig angina**: airway first, IV amoxicillin-clavulanate 1.2 g 8-hourly or ceftriaxone + metronidazole, drainage, extract tooth. Bleeding: pressure, tranexamic acid 5% mouthwash."],
        ["Special groups", "Pregnancy: safe, best in 2nd trimester. Children: no benzocaine under 2, no codeine under 12. Warfarin INR below 4 proceed. **IE prophylaxis amoxicillin 2 g** high-risk only. Dental check before bisphosphonate/denosumab."],
        ["Trauma", "Avulsed permanent tooth: **replant now** or store in **milk**, dentist within 60 min; never replant primary tooth; tetanus."],
        ["Prevention and programme", "Fluoride toothpaste **1000-1500 ppm twice daily, spit don't rinse**; smear under 3, pea-size 3-6; varnish 2-4/year; sugar below 10%; NOHP, Ayushman Arogya Mandir oral health package, NP-NCD oral screening 30+."],
        ["Latest updates", "ADA 2024 pain (no opioids), ESC 2023 IE, SDCEP 2022 anticoagulants, AAOMS 2022 MRONJ, WHO EML 2021 adds fluoride toothpaste and SDF."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Toothache in the OPD - sorting the cause",
        caption: "Pain pattern and percussion sort most cases; any airway sign overrides everything.",
        steps: [
          { label: "Any airway sign, trismus with dysphagia, toxic?", detail: "Floor-of-mouth swelling, drooling, voice change: emergency referral", tone: "warn" },
          { label: "Facial swelling or fever?", detail: "Spreading infection: antibiotic plus urgent dental drainage", tone: "decision" },
          { label: "Tender to percussion, localised constant pain?", detail: "Apical periodontitis or abscess: dentist within 24 h", tone: "decision" },
          { label: "Spontaneous, night pain, lingers over 30 s?", detail: "Irreversible pulpitis: analgesia, root canal or extraction, no antibiotic" },
          { label: "Brief pain only on cold or sweet?", detail: "Reversible pulpitis or hypersensitivity: routine filling, desensitising paste" },
          { label: "Normal teeth?", detail: "Think sinusitis, TMD, trigeminal neuralgia, angina", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for dental pain and infection",
        caption: "Each step adds to the one below; definitive dental treatment is always the end point.",
        steps: [
          { label: "Ibuprofen plus paracetamol", detail: "400 mg + 1 g every 6 h; paracetamol alone if NSAID contraindicated", tone: "good" },
          { label: "Definitive dental care", detail: "Filling, root canal treatment, drainage or extraction" },
          { label: "Oral amoxicillin if spreading", detail: "500 mg TDS for 3-7 days; azithromycin if allergic", tone: "decision" },
          { label: "Add metronidazole or switch to co-amoxiclav", detail: "Metronidazole 400 mg TDS if no response at 2-3 days" },
          { label: "Admit: IV antibiotics and drainage", detail: "Co-amoxiclav 1.2 g IV 8-hourly; airway control in Ludwig angina", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Reversible vs irreversible pulpitis vs apical abscess",
        columns: ["Feature", "Reversible pulpitis", "Irreversible pulpitis", "Acute apical abscess"],
        rows: [
          ["Trigger", "Cold, sweet", "Spontaneous", "Biting"],
          ["Duration after stimulus", "Seconds", "Over 30 seconds", "Constant"],
          ["Night pain", "No", "Yes", "Yes"],
          ["Localisation", "Fair", "Poor, referred", "Precise"],
          ["Percussion", "Not tender", "Usually not tender", "Tender"],
          ["Swelling / fever", "No", "No", "Often"],
          ["Treatment", "Filling", "Root canal or extraction", "Drainage plus RCT or extraction"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Oral diseases affect about **3.5 billion people**; untreated caries is the commonest condition worldwide.",
            "India has a heavy **oral cancer** burden driven by smokeless tobacco and areca nut.",
            "There are **20 primary** and **32 permanent** teeth; first permanent molar erupts at 6 years.",
            "Teeth are named by the **FDI two-digit** system: quadrant then tooth number.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Caries needs tooth, **Streptococcus mutans**, sugar and time together.",
            "**Sugar frequency** matters more than amount; keep free sugars below 10% of energy.",
            "Night bottle feeds cause **early childhood caries**.",
            "**Smoking and diabetes** are the key modifiable risks for periodontitis.",
            "Phenytoin, ciclosporin and nifedipine cause **gingival enlargement**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Plaque acid below **pH 5.5** dissolves enamel; fluoride helps remineralise.",
            "The pulp sits in a **rigid chamber**, so swelling causes ischaemia and necrosis.",
            "Once infection leaves the apex, the tooth becomes **tender to percussion**.",
            "Lower molar roots lie **below the mylohyoid**, so infection spreads into the neck.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Reversible pulpitis**: brief pain on cold or sweet, stops within seconds.",
            "**Irreversible pulpitis**: spontaneous, night pain lasting over 30 seconds, poorly localised.",
            "**Apical abscess**: constant localised pain, pain on biting, swelling, fever.",
            "**Pericoronitis**: swollen gum over a part-erupted lower wisdom tooth with trismus.",
            "**Dry socket**: severe pain 2-4 days after extraction with exposed bone.",
            "Always check **floor of mouth, trismus and swallowing** in any swelling.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Sinusitis** aches several upper teeth and is worse bending forward.",
            "**Trigeminal neuralgia** gives seconds-long electric shocks with trigger zones.",
            "**Jaw pain on exertion** is angina until proved otherwise.",
            "TMD, zoster and giant cell arteritis can mimic toothache.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Most toothache is a **clinical diagnosis**.",
            "Dentist uses **IOPA, bitewing and OPG** radiographs and pulp tests.",
            "**CECT neck** is needed for suspected deep neck infection.",
            "Check **HbA1c** in recurrent abscess and **INR** before extraction on warfarin.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Give **ibuprofen 400 mg plus paracetamol 1 g** every 6 hours; avoid opioids.",
            "**No antibiotics** for pulpitis, localised abscess with drainage, or dry socket.",
            "Spreading infection: **amoxicillin 500 mg three times daily** for 3-7 days.",
            "Add **metronidazole 400 mg** three times daily if not better in 2-3 days.",
            "Penicillin allergy: **azithromycin** 500 mg then 250 mg for 4 days.",
            "Definitive cure is **drainage, root canal or extraction** by a dentist.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Ludwig angina**: bilateral submandibular, sublingual and submental cellulitis.",
            "**Airway first**: sit up, no sedation, call anaesthesia and ENT.",
            "IV **co-amoxiclav 1.2 g** 8-hourly or ceftriaxone plus metronidazole, then drainage.",
            "**Avulsed permanent tooth**: replant now or carry in milk, dentist within 60 minutes.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: dental care is safe; second trimester is most comfortable.",
            "Children: no **benzocaine gel under 2**, no codeine or tramadol under 12.",
            "**Warfarin**: extract without stopping if INR is below 4.",
            "**High-risk heart patients**: amoxicillin 2 g 30-60 minutes before dental work.",
            "Dental check before starting **bisphosphonate or denosumab** to prevent jaw osteonecrosis.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Emergency**: airway signs, floor-of-mouth swelling, periorbital swelling, toxicity.",
            "**Within 24 hours**: abscess, avulsion, pulp exposure, uncontrolled pain.",
            "Brush **twice daily with 1000-1500 ppm fluoride** paste; spit, don't rinse.",
            "Children: **smear under 3**, pea-size 3-6; fluoride varnish 2-4 times a year.",
            "Link to **NOHP**, Ayushman Arogya Mandir oral health package and NP-NCD oral screening.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in dental problems",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ibuprofen", "400 mg oral 6-8 hourly", "3-5 days", "GI bleed, AKI; avoid in ulcer, CKD, late pregnancy"],
            ["Paracetamol", "1 g oral 6-hourly", "3-5 days; max 4 g/day", "Liver toxicity in overdose"],
            ["Amoxicillin", "500 mg oral 8-hourly", "3-7 days", "Rash, diarrhoea; penicillin allergy"],
            ["Metronidazole", "400 mg oral 8-hourly", "3-5 days", "No alcohol; warfarin interaction"],
            ["Azithromycin", "500 mg day 1, then 250 mg daily", "5 days total", "QT prolongation"],
            ["Co-amoxiclav IV", "1.2 g IV 8-hourly", "Until afebrile, then oral", "Diarrhoea, cholestasis"],
            ["Chlorhexidine 0.2%", "10 mL rinse twice daily", "Up to 2 weeks", "Tooth staining, taste change"],
            ["Amoxicillin (IE prophylaxis)", "2 g oral once", "30-60 min before procedure", "High-risk cardiac only"],
          ],
        },
        {
          heading: "Differential of toothache",
          columns: ["Condition", "Key feature", "Action"],
          rows: [
            ["Reversible pulpitis", "Brief provoked pain", "Routine filling"],
            ["Irreversible pulpitis", "Spontaneous, lingering, night pain", "Analgesia, urgent dentist"],
            ["Apical abscess", "Tender to tap, swelling", "Drainage; antibiotic if spreading"],
            ["Pericoronitis", "Swollen operculum, trismus", "Rinses, metronidazole if systemic"],
            ["Dry socket", "Day 2-4 after extraction", "Dressing, no antibiotic"],
            ["Angina", "Jaw pain on exertion", "ECG"],
          ],
        },
        {
          heading: "Periodontitis staging and grading (2017)",
          columns: ["Category", "Meaning", "Marker"],
          rows: [
            ["Stage I-II", "Mild to moderate", "Attachment loss up to 4 mm, no tooth loss"],
            ["Stage III-IV", "Severe", "Attachment loss 5 mm or more, teeth lost"],
            ["Grade A", "Slow", "No bone loss over 5 years"],
            ["Grade B", "Moderate", "Under 2 mm over 5 years"],
            ["Grade C", "Rapid", "Smoking 10/day or more, HbA1c 7% or more"],
          ],
        },
      ],
      remember: [
        "**Seconds = reversible, over 30 seconds = irreversible** pulpitis.",
        "**Tender to tap** means infection has passed the apex.",
        "**Drain, don't drug** - antibiotics only for spreading infection.",
        "**Ibuprofen plus paracetamol** beats opioids for toothache.",
        "**Avulsed tooth: milk, not water**; never replant a milk tooth.",
        "**Spit, don't rinse** after brushing.",
        "Lower molar plus floor-of-mouth swelling = **Ludwig angina, airway first**.",
      ],
    },
  },
};

export default revision;
