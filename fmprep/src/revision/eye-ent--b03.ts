import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-oral-ulcers-leukoplakia": {
    checked: "2026-10",
    updated: [
      "WHO Collaborating Centre OPMD workshop 2020 (published 2021): new leukoplakia definition, oral lichenoid lesion and GVHD added.",
      "WHO Classification of Head and Neck Tumours 5th edition 2022: binary low/high-grade dysplasia endorsed; PVL distinct.",
      "NP-NCD 2023 operational guidelines: oral visual examination for all aged 30 and above every 5 years.",
      "MoHFW intensified NCD screening campaign February-March 2025 included oral cancer.",
      "NCCN Head and Neck 2025: elective neck dissection when depth of invasion exceeds 3 mm.",
    ],
    master: {
      heading: "Master revision table - Oral ulcers, leukoplakia and halitosis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Oral ulcer = full-thickness epithelial loss. **Leukoplakia (WHO 2020)** = predominantly white plaque of questionable risk after excluding other diseases. **OPMD** = mucosal abnormality with increased oral cancer risk."],
        ["Epidemiology", "RAS in about **20%**; OPMD about 4.5% globally; India about **1.4 lakh oral cancers/year** (GLOBOCAN 2022), commonest cancer in Indian men; GATS-2 smokeless tobacco **21.4%**."],
        ["Causes of ulcers", "Traumatic, **aphthous**, infective (HSV, Coxsackie, TB, syphilis, candida, NUG), systemic (Behcet, Crohn, coeliac, SLE, neutropenia, PFAPA), vesiculobullous, drugs (nicorandil, methotrexate), **malignant**."],
        ["RAS types", "**Minor** 80% under 1 cm, 7-14 days, no scar; **major** over 1 cm, 2-6 weeks, scars; **herpetiform** 10-100 tiny ulcers."],
        ["OPMD", "Leukoplakia (homogeneous/non-homogeneous), **PVL**, **erythroplakia** (highest risk), **OSMF** (areca, trismus), lichen planus, lichenoid lesion, actinic cheilitis, reverse-smoker palate."],
        ["Staging", "OLEP: L1 under 2 cm, L2 2-4, L3 over 4; P0/P1. OSMF Khanna-Andrade: I over 35 mm, II 26-35, III 15-26, IV under 15. Cancer: AJCC 8 with depth of invasion."],
        ["Examination", "Whole mouth in good light, palpate; malignant ulcer = **rolled edge, induration, fixity, nodes**; leukoplakia does not wipe off; OSMF blanching and bands."],
        ["Investigations", "RAS: CBC, ferritin, B12, folate, **tTG-IgA**. Persistent lesion over 3 weeks: **incisional biopsy** (toluidine blue guides site). Halitosis: organoleptic test, Halimeter."],
        ["OPD treatment", "**Triamcinolone 0.1% paste** 2-4x/day; chlorhexidine 0.2% 10 mL BD; aciclovir for herpes; nystatin/fluconazole for candida; metronidazole 400 mg TDS 3 days for NUG."],
        ["Leukoplakia", "Stop tobacco and areca, remove irritants, treat candida, biopsy; dysplasia = excision (scalpel or CO2 laser); **lifelong follow-up** 3-6 monthly."],
        ["Halitosis", "80-90% oral (VSCs from anaerobes); tongue scraping, interdental cleaning, mouthwash, dental care; ENT/physician for extraoral; pseudo-halitosis and halitophobia need counselling."],
        ["Red flags", "Ulcer or patch over **3 weeks**, induration, red patch, neck node, loose teeth, numb lip, referred otalgia, Behcet with eye signs, cannot drink."],
        ["Programme", "**NP-NCD**: oral visual examination for all 30+ every 5 years at Ayushman Arogya Mandir; NTCP quitline **1800-11-2356**; COTPA 2003; gutkha bans."],
        ["Exam one-liners", "Erythroplakia highest risk; buccal mucosa commonest site in India; adjuncts never replace biopsy; Trivandrum RCT one-third mortality fall in users."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Oral ulcer or white/red patch in the OPD",
        caption: "The 3-week rule decides the biopsy.",
        steps: [
          { label: "History: duration, recurrence, tobacco and areca", detail: "Recurrent and healing in 1-2 weeks suggests aphthae" },
          { label: "Examine whole mouth and neck", detail: "Induration, rolled edge, red or speckled patch, nodes", tone: "decision" },
          { label: "Remove cause, treat candida, stop tobacco", detail: "Smooth sharp tooth, adjust denture, antifungal if indicated" },
          { label: "Review at 2-3 weeks", detail: "Healed: reassure and counsel", tone: "decision" },
          { label: "Persists beyond 3 weeks: biopsy or urgent referral", detail: "Incisional biopsy from the most suspicious area", tone: "warn" },
          { label: "Grade and follow up lifelong", detail: "Dysplasia: excise; no dysplasia: 6-12 monthly review", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Recurrent aphthous stomatitis - treatment ladder",
        steps: [
          { label: "Avoid triggers, SLS-free toothpaste, correct deficiency", detail: "Iron, folic acid 5 mg, B12 as tests show" },
          { label: "Topical triamcinolone 0.1% paste + chlorhexidine", detail: "Paste 2-4 times daily; chlorhexidine 0.2% 10 mL twice daily" },
          { label: "Betamethasone soluble mouthwash or clobetasol gel", detail: "Betamethasone 500 microgram in 20 mL water four times daily" },
          { label: "Colchicine or apremilast", detail: "Colchicine 0.5 mg BD-TDS; apremilast 30 mg BD for Behcet", tone: "decision" },
          { label: "Systemic steroid, thalidomide (specialist)", detail: "Severe major aphthae, HIV; thalidomide never in pregnancy", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Halitosis - where does the smell come from?",
        root: "Compare breath from mouth and nose",
        arms: [
          { label: "Mouth only", tone: "good", steps: ["Tongue coating", "Periodontitis, caries", "Tonsilloliths, dry mouth", "Oral hygiene and dental referral"] },
          { label: "Nose only", tone: "decision", steps: ["Sinusitis, atrophic rhinitis", "Unilateral nasal foreign body in child", "ENT referral"] },
          { label: "Both mouth and nose", tone: "warn", steps: ["Systemic: liver, kidney, DKA", "Trimethylaminuria", "LFT, RFT, glucose, physician review"] },
          { label: "No odour detected", steps: ["Pseudo-halitosis", "Halitophobia if persists", "Explain, counsel, psychology referral"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "An **oral ulcer** is full-thickness loss of oral epithelium.",
            "**Leukoplakia** is a white plaque of questionable risk after excluding other causes.",
            "**OPMD** means a mucosal disorder with increased risk of oral cancer.",
            "India has about **1.4 lakh** oral cancers a year; commonest cancer in men.",
            "**Halitosis** is oral in origin in 80-90% of patients.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Ulcers: **traumatic, aphthous**, infective, systemic, drug-induced and malignant.",
            "Aphthae triggers: stress, trauma, deficiency of **iron, folate, B12**, SLS toothpaste.",
            "OPMD driven by **smokeless tobacco and areca nut**, both IARC Group 1.",
            "**OSMF** is caused by areca nut, now seen in teenagers.",
            "Halitosis: **tongue coating**, gum disease, dry mouth, sinus, tonsil, systemic disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Aphthae are a **T-cell and TNF-alpha** mediated attack on non-keratinised mucosa.",
            "Leukoplakia is white from **thick keratin**; erythroplakia is red from thin dysplastic epithelium.",
            "Arecoline drives **collagen synthesis** and blocks breakdown, causing OSMF and trismus.",
            "Anaerobes make **volatile sulphur compounds** from cysteine and methionine.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Aphthae: **minor** (80%), **major** (scar), **herpetiform** (many tiny ulcers).",
            "Leukoplakia: **homogeneous** versus non-homogeneous (speckled, nodular, verrucous).",
            "OLEP staging uses size (L1-L3) and dysplasia (P0, P1).",
            "OSMF grade by mouth opening: **under 15 mm** is Group IV.",
            "Halitosis: genuine, **pseudo-halitosis** and halitophobia.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Aphthae: prodromal tingling, round painful ulcers, heal in **1-2 weeks**.",
            "Cancer: **rolled edge, induration**, fixity, bleeding and hard neck nodes.",
            "Leukoplakia does **not wipe off**; candida does.",
            "OSMF: burning with spicy food, **blanching, bands**, trismus.",
            "Recurrent oral plus genital ulcers and red eye suggest **Behcet**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Simple minor aphthae need **no tests**.",
            "Recurrent severe aphthae: CBC, **ferritin, B12, folate**, tTG-IgA.",
            "Any lesion over **3 weeks**: incisional biopsy from the worst area.",
            "Toluidine blue and brush cytology **guide** the biopsy, never replace it.",
            "Halitosis: **organoleptic test** is the gold standard.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Aphthae: **triamcinolone 0.1% paste** 2-4 times daily and chlorhexidine 0.2% rinse.",
            "Herpes in children: **aciclovir 15 mg/kg** five times daily for 7 days.",
            "Candida: **nystatin** 1 mL four times daily or fluconazole 50-100 mg daily.",
            "Leukoplakia: **stop tobacco and areca**, remove irritants, biopsy if persistent.",
            "Halitosis: **tongue scraping**, flossing, mouthwash and dental scaling.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Severe aphthae: **betamethasone soluble mouthwash** or clobetasol gel.",
            "Behcet: **colchicine**, then apremilast 30 mg twice daily for oral ulcers.",
            "Dysplastic leukoplakia: **surgical or laser excision** and lifelong follow-up.",
            "OSMF: intralesional **dexamethasone with hyaluronidase** weekly plus mouth-opening exercises.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Leukoplakia transforms about **1-2% per year**; erythroplakia far more.",
            "PVL transforms in **over 60%**; OSMF in about 4-6%.",
            "Refer urgently: ulcer or patch **over 3 weeks**, induration, neck node, numb lip.",
            "In India about **two-thirds** of oral cancers present at stage III-IV.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**NP-NCD** screens everyone 30 and above by oral examination every 5 years.",
            "Dysplasia: review every **3 months** in the first year.",
            "Quitline **1800-11-2356** and tobacco cessation centres help users quit.",
            "Halitosis: ENT if nasal source; physician if **both mouth and nose** smell.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for oral ulcers and related conditions",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Triamcinolone 0.1% oral paste", "Thin layer 2-4 times daily", "Up to 5 days", "Candida; avoid on chronic undiagnosed ulcer"],
            ["Chlorhexidine 0.2% mouthwash", "10 mL rinse twice daily", "1-2 weeks", "Tooth staining, taste change"],
            ["Betamethasone soluble 500 microgram", "In 20 mL water, rinse four times daily", "Short course", "Oral candidiasis"],
            ["Colchicine", "0.5 mg orally two or three times daily", "Long term (Behcet)", "Diarrhoea; reduce in CKD"],
            ["Aciclovir", "Child 15 mg/kg five times daily; adult 400 mg TDS", "7 days", "Reduce in CKD; hydrate"],
            ["Fluconazole", "50-100 mg orally once daily", "7-14 days", "QT prolongation, drug interactions"],
            ["Metronidazole", "400 mg orally three times daily", "3 days (NUG)", "No alcohol; metallic taste"],
          ],
        },
        {
          heading: "Oral potentially malignant disorders",
          columns: ["Disorder", "Clue", "Cause", "Risk"],
          rows: [
            ["Homogeneous leukoplakia", "Flat uniform white plaque", "Tobacco", "About 1% per year"],
            ["Non-homogeneous leukoplakia", "Speckled, nodular, verrucous", "Tobacco, candida", "Higher"],
            ["Erythroplakia", "Velvety red patch", "Tobacco, alcohol", "Highest"],
            ["OSMF", "Blanching, bands, trismus", "Areca nut", "4-6%"],
            ["Lichen planus", "Bilateral Wickham striae", "Immune", "About 1%"],
          ],
        },
        {
          heading: "Benign versus malignant oral ulcer",
          columns: ["Feature", "Aphthous / traumatic", "Malignant"],
          rows: [
            ["Duration", "Heals in 1-2 weeks", "Over 3 weeks, growing"],
            ["Edge", "Flat with red halo", "Rolled, everted"],
            ["Base", "Soft, yellow-grey", "Indurated, bleeds"],
            ["Pain", "Very painful", "Often painless early"],
            ["Nodes", "None or tender", "Hard, fixed"],
          ],
        },
      ],
      remember: [
        "**3-week rule**: biopsy any ulcer or patch that persists.",
        "**Red is riskier than white**: erythroplakia is the most dangerous OPMD.",
        "Aphthae on **loose** mucosa; recurrent herpes on **bound** mucosa.",
        "OSMF = **areca + blanching + trismus**.",
        "India's oral cancer sits in the **gingivobuccal sulcus** where the quid is kept.",
        "Halitosis: **mouth only** oral, **nose only** nasal, **both** systemic.",
        "Screen **30 plus every 5 years** under NP-NCD.",
      ],
    },
  },
  "eye-ent-nasal-polyps": {
    checked: "2026-10",
    updated: [
      "EPOS 2020: CRS classified primary/secondary, localised/diffuse, type 2/non-type 2; appropriate medical treatment before surgery.",
      "EPOS/EUFOREA 2023: biologic criteria 3 of 5 after surgery, 4 of 5 without; blood eosinophil marker 150; response at 16 weeks and 1 year.",
      "Tezepelumab (anti-TSLP) approved for CRSwNP in 2025 after the WAYPOINT trial.",
      "GINA 2025: comorbid CRSwNP guides biologic choice in type 2 asthma.",
    ],
    master: {
      heading: "Master revision table - Nasal polyps and nasal obstruction",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Benign oedematous prolapse of sinonasal mucosa. **CRS (EPOS 2020)**: 2+ symptoms for 12 weeks, one being blockage or discharge, plus endoscopy or CT evidence."],
        ["Epidemiology", "CRSwNP in **2-4%** of adults, men 2:1, after 20; asthma in 30-50%, **AERD about 10%**; antrochoanal 4-6% overall, up to one-third in children; AFRS common in India."],
        ["Pathophysiology", "Barrier failure, alarmins (TSLP, IL-33), **IL-4, IL-5, IL-13**, eosinophils, oedema and fibrin; prolapse from **middle meatus**. AERD: COX-1 block shunts to leukotrienes."],
        ["Classification", "EPOS: primary/secondary, localised/diffuse, **type 2/non-type 2**. Nasal polyp score 0-8; Lund-Mackay 0-24; SNOT-22 0-110."],
        ["Ethmoidal vs antrochoanal", "Adult, multiple, bilateral, allergic, grows forwards **vs** child, single, unilateral, infective, maxillary origin, grows **backwards** to choana, trilobed."],
        ["History", "Bilateral blockage, **anosmia**, discharge, hyponasal voice; ask asthma, NSAID reactions, steroid courses. Red flags: bloody discharge, facial numbness, orbital signs."],
        ["Examination", "Pale, glistening, **insensitive, non-bleeding, does not shrink** with decongestant; posterior rhinoscopy for antrochoanal; endoscopy is key."],
        ["Differentials", "Turbinate hypertrophy, **inverted papilloma**, malignancy, angiofibroma, encephalocele, AFRS, rhinosporidiosis, GPA."],
        ["Investigations", "Endoscopy; **CT PNS** if failing medical therapy or unilateral; MRI for tumour; histology for unilateral; eosinophils, IgE; sweat chloride in child."],
        ["Medical treatment", "Saline; **mometasone 2 sprays each nostril twice daily** 8-12 weeks; prednisolone 0.5 mg/kg 5-14 days, max 1-2 courses/year; montelukast in AERD."],
        ["Surgery", "**FESS** after failed appropriate medical therapy, then lifelong INCS. Antrochoanal: endoscopic removal with antral part; no Caldwell-Luc in children."],
        ["Biologics", "Dupilumab 300 mg 2-weekly, omalizumab, mepolizumab 100 mg 4-weekly, tezepelumab 210 mg 4-weekly; **3 of 5 criteria** after surgery."],
        ["Referral", "Urgent: **unilateral polyp**, bloody discharge, orbital/neuro signs, child with polyps. Routine: uncontrolled after 8-12 weeks INCS."],
        ["Exam one-liners", "Unilateral polyp in adult = biopsy; child with bilateral polyps = CF; never biopsy angiofibroma or encephalocele in OPD."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Nasal obstruction with a mass - OPD work-up",
        steps: [
          { label: "History: side, smell, bleeding, asthma, NSAIDs", detail: "Unilateral fixed blockage suggests septum or mass" },
          { label: "Anterior rhinoscopy with decongestant", detail: "Shrinks = turbinate; pale insensitive non-shrinking = polyp", tone: "decision" },
          { label: "Bilateral typical polyps, no red flags", detail: "Saline + INCS for 8-12 weeks", tone: "good" },
          { label: "Unilateral, bleeding or child", detail: "Endoscopy, CT/MRI, histology; image before biopsy in a child", tone: "warn" },
          { label: "Failure of medical therapy", detail: "CT PNS and ENT referral for FESS", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "CRSwNP treatment ladder (EPOS 2020 / EUFOREA 2023)",
        steps: [
          { label: "Saline irrigation and correct spray technique", detail: "150-250 mL per side daily" },
          { label: "Intranasal steroid spray or drops", detail: "Mometasone 200 microgram each nostril twice daily, 8-12 weeks" },
          { label: "Short oral steroid course", detail: "Prednisolone 0.5 mg/kg for 5-14 days; max 1-2 per year", tone: "decision" },
          { label: "Endoscopic sinus surgery (FESS)", detail: "Then lifelong INCS" },
          { label: "Biologic for severe uncontrolled type 2 disease", detail: "Dupilumab, omalizumab, mepolizumab, tezepelumab; review 16 weeks", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Ethmoidal versus antrochoanal polyp",
        columns: ["Feature", "Ethmoidal", "Antrochoanal"],
        rows: [
          ["Age", "Adult", "Child, young adult"],
          ["Number, side", "Multiple, bilateral", "Single, unilateral"],
          ["Cause", "Type 2 inflammation, allergy", "Maxillary sinus infection"],
          ["Growth", "Forwards", "Backwards to choana"],
          ["Recurrence", "Common", "Rare if antral part removed"],
          ["Treatment", "Steroids, FESS, biologics", "Endoscopic removal"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **nasal polyp** is benign oedematous sinonasal mucosa prolapsing into the nose.",
            "Bilateral polyps in adults usually mean **CRS with nasal polyps**.",
            "CRS needs **12 weeks** of blockage or discharge plus endoscopy or CT signs.",
            "CRSwNP affects **2-4%** of adults; asthma coexists in up to half.",
            "**Samter triad**: polyps, asthma and aspirin sensitivity.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Ethmoidal polyps: **type 2 inflammation**, asthma, AERD, AFRS, Staph aureus toxins.",
            "Antrochoanal polyp: maxillary sinus infection with a cyst through the **accessory ostium**.",
            "Polyps in a child suggest **cystic fibrosis**.",
            "Obstruction also from **septal deviation**, turbinates, adenoids and decongestant overuse.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Barrier damage releases **alarmins** that drive IL-4, IL-5 and IL-13.",
            "**Eosinophils** and fibrin hold water, so the mucosa swells and prolapses.",
            "Polyps have no erectile tissue, so they **do not shrink** with decongestant.",
            "In AERD, COX-1 block diverts arachidonic acid to **leukotrienes**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "EPOS: primary or secondary, localised or diffuse, **type 2** or non-type 2.",
            "**Nasal polyp score** 0-4 each side; Lund-Mackay CT score 0-24.",
            "**SNOT-22** of 40 or more supports biologic therapy.",
            "Ethmoidal versus **antrochoanal**: the classic comparison.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Bilateral blockage, **loss of smell**, discharge and a blocked voice.",
            "Antrochoanal: **unilateral blockage** in a child; mass in choana or behind soft palate.",
            "Polyps are pale, glistening, **insensitive and non-bleeding**.",
            "Red flags: **bloody discharge**, facial numbness, proptosis, loose teeth.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Turbinate**: pink, sensitive, bleeds and shrinks with decongestant.",
            "**Inverted papilloma**: unilateral fleshy mass; may harbour cancer.",
            "**Angiofibroma**: adolescent boy with epistaxis; never biopsy.",
            "**Encephalocele**: child, pulsatile, grows on crying; image first.",
            "**Rhinosporidiosis**: strawberry-like bleeding mass with white dots.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Typical bilateral polyps need **no imaging** at first.",
            "**CT PNS** when medicines fail, before surgery or in unilateral disease.",
            "**MRI** for suspected tumour or intracranial spread.",
            "Every unilateral polyp goes for **histology**.",
            "Blood eosinophils and IgE help decide **type 2** disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Saline irrigation** once or twice daily.",
            "**Mometasone** 2 sprays each nostril twice daily for 8-12 weeks.",
            "Spray **away from the septum**; drops in head-down position for big polyps.",
            "**Prednisolone** 0.5 mg/kg for 5-14 days, at most twice a year.",
            "AERD: avoid NSAIDs; use **paracetamol or a COX-2 inhibitor**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**FESS** after failed medical therapy, then lifelong steroid spray.",
            "Antrochoanal polyp: **endoscopic removal** including the antral part.",
            "Biologics for severe disease: **dupilumab**, mepolizumab, omalizumab, tezepelumab.",
            "Biologic criteria: **3 of 5** after surgery, 4 of 5 without.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer urgently any **unilateral polyp** or polyp in a child.",
            "Refer if uncontrolled after **8-12 weeks** of correct spray use.",
            "Review SNOT-22, smell and **steroid courses** every 3-6 months.",
            "Recurrence after FESS is common; **keep the spray going**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for nasal polyps",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mometasone nasal spray", "2 sprays (100 microgram) each nostril twice daily", "8-12 weeks, then maintenance", "Epistaxis, dryness"],
            ["Fluticasone propionate", "100-200 microgram each nostril daily", "8-12 weeks", "Epistaxis; ritonavir interaction"],
            ["Prednisolone", "0.5 mg/kg (30-40 mg) orally once daily", "5-14 days, 1-2 courses a year", "Glucose rise, bone and eye toxicity"],
            ["Montelukast", "10 mg orally at night", "Long term if helpful", "Mood and sleep changes"],
            ["Doxycycline", "200 mg day 1 then 100 mg daily", "20 days", "Photosensitivity; not in pregnancy"],
            ["Dupilumab", "300 mg SC every 2 weeks", "Review at 16 weeks", "Conjunctivitis, eosinophilia"],
            ["Mepolizumab", "100 mg SC every 4 weeks", "Review at 16 weeks", "Headache, injection reaction"],
          ],
        },
        {
          heading: "Ethmoidal versus antrochoanal polyp",
          columns: ["Feature", "Ethmoidal", "Antrochoanal"],
          rows: [
            ["Age", "Adults", "Children, young adults"],
            ["Number and side", "Multiple, bilateral", "Single, unilateral"],
            ["Cause", "Type 2 inflammation", "Infection"],
            ["Origin", "Ethmoid, middle meatus", "Maxillary sinus"],
            ["Growth", "Forwards", "Backwards to choana"],
            ["Recurrence", "Common", "Rare if fully removed"],
          ],
        },
        {
          heading: "Nasal mass - what else could it be",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Turbinate hypertrophy", "Pink, shrinks with decongestant", "Treat rhinitis"],
            ["Inverted papilloma", "Unilateral, fleshy, middle-aged man", "Biopsy, excision"],
            ["Malignancy", "Bloody discharge, pain, numbness", "Urgent imaging and biopsy"],
            ["Angiofibroma", "Adolescent boy, epistaxis", "Imaging; never biopsy"],
            ["Encephalocele", "Child, pulsatile", "MRI; never biopsy"],
          ],
        },
      ],
      remember: [
        "Polyp: **pale, painless to probe, no bleeding, no shrinking**.",
        "**Antrochoanal goes back**; ethmoidal comes forward.",
        "Unilateral polyp in adult = **histology**.",
        "Child with bilateral polyps = **sweat test**.",
        "Samter triad: **polyps, asthma, aspirin**.",
        "No **Caldwell-Luc** in children: tooth buds.",
        "Biologic: **3 of 5** after surgery.",
      ],
    },
  },
  "eye-ent-nasal-fracture": {
    checked: "2026-10",
    updated: [
      "NICE NG232 Head injury 2023: revised CT head and CT cervical spine criteria used in facial trauma.",
      "ATLS 11th edition 2025: x-ABCDE with catastrophic haemorrhage control first.",
      "Bharatiya Nyaya Sanhita 2023 (from July 2024): bone fracture is grievous hurt under Section 116 (was IPC 320).",
      "MoRTH Cashless Treatment of Road Accident Victims Scheme 2025 (PM RAHAT since February 2026): up to Rs 1.5 lakh for 7 days.",
    ],
    master: {
      heading: "Master revision table - Nasal bone fracture and facial trauma",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Fracture of nasal bones with or without septum; **commonest facial fracture** (40-50%); young men; assault, sport, falls, road crashes (leading cause of maxillofacial trauma in India)."],
        ["Pathophysiology", "Septal cartilage is **avascular**, fed by mucoperichondrium; haematoma strips it, necrosis in **48-72 h**, abscess, **saddle nose**; bones unite by about 3 weeks."],
        ["Classification", "**Stranc-Robertson** plane I (tip), II (nasal bones and septum), III (NOE). Le Fort I palate, II pyramidal, III craniofacial dysjunction; zygoma, blowout, mandible."],
        ["History", "Mechanism, LOC, vomiting, epistaxis, blockage, **clear watery discharge**, diplopia, malocclusion, numbness, old photo, anticoagulants, tetanus, MLC."],
        ["Examination", "ATLS first; deformity, crepitus; **rhinoscopy for septal haematoma**; eyes, intercanthal distance, midface mobility, occlusion, sublingual haematoma."],
        ["Investigations", "**No nasal X-ray** for isolated fracture; CT face for NOE, orbit, zygoma, Le Fort, mandible; CT head per NICE NG232; beta-2 transferrin for CSF."],
        ["Septal haematoma", "Bilateral boggy fluctuant septal swelling, does not shrink; **same-day drainage**, packs or quilting, co-amoxiclav 5-7 days, review 24 h."],
        ["First aid", "Lean forward, pinch 10-15 min, ice, paracetamol 1 g 6-hourly, no nose blowing, head up; ENT review at **5-7 days**."],
        ["Timing of reduction", "Within **3 h** or at **5-10 days**; adults by **14 days**, children by **7 days**; after 3 weeks, septorhinoplasty at **6 months**."],
        ["Technique", "Closed reduction under LA or GA; **Walsham** forceps (bones), **Asch** forceps (septum); external splint 7 days; no contact sport 6 weeks."],
        ["Admit / emergency", "Airway threat, uncontrolled epistaxis (TXA 1 g), CSF leak, NOE/Le Fort/orbit/mandible fracture, head injury, retrobulbar haemorrhage (canthotomy)."],
        ["Complications", "Deformity, saddle nose, obstruction, perforation, synechiae, anosmia, CSF leak, meningitis, cavernous sinus thrombosis, telecanthus, epiphora."],
        ["Medico-legal", "Register MLC; fracture = **grievous hurt (BNS 116)**; document verbatim history and photographs."],
        ["Exam one-liners", "Always look inside the nose; X-ray does not change management; white-eyed blowout in child = urgent surgery; sublingual haematoma = mandible fracture."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Nasal injury - assessment in the emergency room",
        steps: [
          { label: "ATLS x-ABCDE with C-spine protection", detail: "Airway, bleeding, GCS; head injury per NICE NG232", tone: "warn" },
          { label: "Control epistaxis", detail: "Pinch 10-15 minutes, lean forward, ice; pack if persistent" },
          { label: "Look inside: septal haematoma?", detail: "Bilateral boggy fluctuant swelling, does not shrink", tone: "decision" },
          { label: "Check eyes, CSF leak, midface, occlusion", detail: "Any positive: CT face and maxillofacial referral", tone: "decision" },
          { label: "Isolated nasal fracture: no X-ray", detail: "Analgesia, MLC documentation, ENT review at 5-7 days", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Timing of nasal fracture reduction",
        steps: [
          { label: "Immediate reduction", detail: "Within about 3 hours, before swelling" },
          { label: "Reassess at 5-7 days", detail: "Swelling settled, deformity visible", tone: "decision" },
          { label: "Closed reduction at 5-10 days", detail: "Adults before 14 days; children before 7 days", tone: "good" },
          { label: "Missed window over 3 weeks", detail: "Bones united; do not manipulate", tone: "warn" },
          { label: "Septorhinoplasty at about 6 months", detail: "For residual deformity or obstruction" },
        ],
      },
      {
        kind: "branch",
        heading: "Which facial fracture? Sign to site",
        root: "Facial injury findings",
        arms: [
          { label: "Nose", steps: ["Deviation, crepitus, epistaxis", "Septal haematoma check", "Closed reduction at 5-10 days"] },
          { label: "NOE", tone: "warn", steps: ["Telecanthus over 35 mm", "Flat bridge, CSF leak", "CT and maxillofacial repair"] },
          { label: "Orbit or zygoma", tone: "decision", steps: ["Diplopia on upgaze, enophthalmos", "Infraorbital numbness, cheek flattening", "CT; urgent if entrapment"] },
          { label: "Maxilla or mandible", tone: "warn", steps: ["Malocclusion, mobile midface", "Sublingual haematoma", "Airway watch, CT, fixation"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Nasal fracture is the **commonest facial fracture**.",
            "Most are from **assault, sport, falls** and road crashes.",
            "In India, **road crashes** lead maxillofacial trauma; helmets prevent most.",
            "**Septal haematoma** is the emergency that must never be missed.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Septal cartilage has **no blood supply** of its own; it relies on perichondrium.",
            "Blood under the perichondrium starves cartilage; necrosis begins in **48-72 hours**.",
            "Infected haematoma becomes an **abscess** and collapses the septum: saddle nose.",
            "Nasal bones unite by about **3 weeks**, so reduction is time-limited.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Stranc-Robertson** plane I tip, plane II nasal bones and septum, plane III NOE.",
            "**Le Fort I** palate floats; **II** pyramid with nose; **III** whole face off skull.",
            "**Zygoma**: cheek flattening, trismus, infraorbital numbness.",
            "**Blowout**: restricted upgaze, enophthalmos, inferior rectus trapped.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Pain, swelling, **epistaxis**, blockage and a bent nose.",
            "**Clear watery drip** on leaning forward suggests CSF leak.",
            "Double vision, numb cheek or bite change means **another facial fracture**.",
            "Fever and rising blockage at **2-3 days** suggest septal abscess.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Primary survey first: **airway, C-spine, bleeding, GCS**.",
            "Look at the nose from the front and **from above**.",
            "**Rhinoscopy in every case**: bilateral boggy septal swelling is haematoma.",
            "Check eyes, intercanthal distance, **midface mobility** and occlusion.",
            "**Sublingual haematoma** means mandibular fracture.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No nasal X-ray** for an isolated nasal fracture.",
            "**CT face** if NOE, orbit, zygoma, Le Fort or mandible fracture suspected.",
            "**CT head** by NICE NG232 criteria in head injury.",
            "**Beta-2 transferrin** confirms CSF; glucose strips are unreliable.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Pinch the nose **10-15 minutes**, lean forward, ice packs.",
            "**Paracetamol 1 g** six-hourly; NSAIDs only after bleeding stops.",
            "Drain a septal haematoma **the same day**; give co-amoxiclav 5-7 days.",
            "No nose blowing; **ENT review at 5-7 days**.",
            "Td vaccine for open wounds if not up to date.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Reduce within **3 hours** or at **5-10 days**.",
            "Adults by **14 days**; children by **7 days**.",
            "**Walsham** forceps for bones, **Asch** for septum; splint 7 days.",
            "Missed window: **septorhinoplasty at 6 months**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit for **airway risk**, heavy bleeding, CSF leak or complex fractures.",
            "Heavy bleeding: packs and **tranexamic acid 1 g IV** within 3 hours.",
            "Retrobulbar haemorrhage: **lateral canthotomy** within 90 minutes.",
            "Child with trapped muscle and bradycardia: **surgery within 24-48 hours**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same-day ENT for **septal haematoma**, compound fracture, CSF leak.",
            "No contact sport for **6 weeks** after reduction.",
            "Register an **MLC**; fracture is grievous hurt under BNS Section 116.",
            "Review at 3 months for shape and **nasal airway**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in nasal and facial trauma",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "1 g orally every 6 hours (child 15 mg/kg)", "3-5 days", "Maximum 4 g/day; liver disease"],
            ["Ibuprofen", "400 mg orally three times daily", "3-5 days after bleeding stops", "Avoid in bleeding, anticoagulation, CKD"],
            ["Lidocaine 2% with adrenaline", "Local infiltration", "Single procedure", "Maximum 7 mg/kg; toxicity"],
            ["Amoxicillin-clavulanate", "625 mg orally three times daily", "5-7 days", "Diarrhoea; penicillin allergy"],
            ["Xylometazoline 0.1%", "2 drops each nostril up to three times daily", "Maximum 5 days", "Rebound congestion"],
            ["Tranexamic acid", "1 g IV over 10 min, then 1 g over 8 h", "Start within 3 hours", "Thrombosis risk"],
          ],
        },
        {
          heading: "Facial fractures at a glance",
          columns: ["Fracture", "Key sign", "Action"],
          rows: [
            ["Nasal", "Deviation, crepitus, epistaxis", "Review 5-7 days, reduce by 14 days"],
            ["NOE", "Telecanthus, CSF leak", "CT, maxillofacial repair"],
            ["Le Fort I/II/III", "Mobile palate, nose-maxilla or whole midface", "Airway, CT, fixation"],
            ["Zygoma", "Flat cheek, trismus, numb cheek", "CT, elevation and fixation"],
            ["Orbital blowout", "Restricted upgaze, enophthalmos", "CT; urgent if entrapment"],
            ["Mandible", "Malocclusion, sublingual haematoma", "OPG or CT, fixation"],
          ],
        },
        {
          heading: "Swelling inside the nose after injury",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Mucosal oedema", "Shrinks with decongestant", "Review 5-7 days"],
            ["Septal haematoma", "Bilateral, boggy, fluctuant, does not shrink", "Same-day drainage"],
            ["Septal abscess", "Haematoma plus fever and tip tenderness", "Urgent drainage, IV antibiotics"],
            ["Septal deviation", "Unilateral firm bend", "Reduction or later septoplasty"],
          ],
        },
      ],
      remember: [
        "**Look inside every broken nose** for septal haematoma.",
        "**X-ray does not change management** of an isolated nasal fracture.",
        "**3 hours or 5-10 days**; adults 14, children 7.",
        "**3 weeks** united; **6 months** septorhinoplasty.",
        "**Walsham** bones, **Asch** septum.",
        "Le Fort: **I palate, II pyramid, III whole face**.",
        "Fracture from assault is **grievous hurt** (BNS 116).",
      ],
    },
  },
  "eye-ent-quinsy-tonsillectomy": {
    checked: "2026-10",
    updated: [
      "NATTINA RCT (Lancet 2023): tonsillectomy cut sore throat days by about 47% in adults with recurrent tonsillitis.",
      "AAO-HNS Tonsillectomy in Children CPG 2019 update remains current: 7-5-3 watchful waiting, dexamethasone, no routine antibiotics.",
      "FDA 2017 / MHRA 2013: codeine and tramadol contraindicated after paediatric tonsillectomy (still in force).",
      "WHO 2024 guideline on rheumatic fever and RHD: treat streptococcal pharyngitis and continue secondary prophylaxis.",
    ],
    master: {
      heading: "Master revision table - Peritonsillar abscess and tonsillectomy",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Pus between **tonsillar capsule and superior constrictor**, usually upper pole; cellulitis = no pus. Commonest deep neck infection in adults, age 15-30."],
        ["Aetiology", "Spread of tonsillitis or **Weber gland** infection; polymicrobial - **S. pyogenes, S. anginosus, Fusobacterium necrophorum**, anaerobes; smoking, diabetes."],
        ["Applied anatomy", "Trismus = **medial pterygoid**; otalgia = **glossopharyngeal (Jacobson)**; internal carotid **2.5 cm posterolateral**; tonsillar branch of facial artery; paratonsillar vein."],
        ["Clinical features", "Severe unilateral sore throat, drooling, **trismus, hot potato voice**, otalgia, fever; supratonsillar bulge, **uvula to opposite side**, jugulodigastric node."],
        ["Differentials", "Tonsillitis, IM, parapharyngeal and retropharyngeal abscess, diphtheria, epiglottitis, **tonsillar malignancy**, carotid aneurysm (pulsatile - never incise)."],
        ["Investigations", "Clinical; **needle aspiration** diagnostic and therapeutic; CBC, CRP, glucose, monospot; contrast CT if trismus, deep spread or child."],
        ["Antibiotics", "**Benzylpenicillin 1.2 g IV 6-hourly + metronidazole 500 mg IV 8-hourly** (or co-amoxiclav 1.2 g; clindamycin 600 mg if allergic); oral to complete 10 days."],
        ["Drainage", "**Guarded 18-19 G needle**, 1 cm protrusion, medially; incision at junction of uvula-base and anterior pillar lines or maximal bulge; Hilton method; dexamethasone 8-10 mg IV."],
        ["Tonsillectomy timing", "**Quinsy (hot) tonsillectomy** if drainage fails or child under GA; **interval tonsillectomy 6-8 weeks** for recurrent quinsy or recurrent tonsillitis."],
        ["Indications", "**7-5-3** (Paradise/SIGN 117); OSA with hypertrophy; 2+ quinsies; unilateral enlargement (malignancy); PFAPA; diphtheria carrier; UPPP, Eagle syndrome."],
        ["Contraindications", "Hb under 10 g/dL, acute URI, bleeding disorder, uncontrolled systemic disease, **submucous cleft palate**, age under 3 (relative)."],
        ["Complications of quinsy", "Airway obstruction, parapharyngeal/retropharyngeal abscess, mediastinitis, **Lemierre syndrome**, carotid erosion, aspiration, rheumatic fever, PSGN."],
        ["Complications of tonsillectomy", "**Primary haemorrhage** under 24 h (slipped tie); **secondary 5-10 days** (infection); pain, otalgia, VPI, Grisel syndrome; overall bleed 3-5%."],
        ["Post-op care", "Paracetamol + ibuprofen; **no codeine** in children; no routine antibiotics; white slough is normal; return for any bleeding."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Quinsy - from OPD to discharge",
        steps: [
          { label: "Airway first: stridor, drooling, posture, SpO2", detail: "Stridor or neck swelling: emergency referral", tone: "warn" },
          { label: "Unilateral bulge, uvula deviated, trismus?", detail: "Yes: same-day ENT; cellulitis only: oral antibiotics and review 24-48 h", tone: "decision" },
          { label: "IV fluids, analgesia, IV antibiotics", detail: "Benzylpenicillin 1.2 g 6-hourly + metronidazole 500 mg 8-hourly; dexamethasone 8-10 mg" },
          { label: "Needle aspiration or incision and drainage", detail: "Guarded needle, 1 cm, directed medially; CT if dry tap with high suspicion", tone: "decision" },
          { label: "Oral antibiotics to complete 10 days", detail: "Penicillin V + metronidazole or co-amoxiclav", tone: "good" },
          { label: "Interval tonsillectomy if recurrent", detail: "Second quinsy or recurrent tonsillitis: at 6-8 weeks" },
        ],
      },
      {
        kind: "branch",
        heading: "Tonsillectomy - who qualifies?",
        root: "Child or adult with tonsil problems",
        arms: [
          { label: "Recurrent tonsillitis", tone: "decision", steps: ["7 in 1 year", "5 per year for 2 years", "3 per year for 3 years", "Below this: watchful waiting"] },
          { label: "Obstruction", tone: "good", steps: ["OSA with tonsillar hypertrophy", "Polysomnography if high-risk child", "Adenotonsillectomy first-line"] },
          { label: "Quinsy", steps: ["Two or more episodes", "One with recurrent tonsillitis", "Hot tonsillectomy if drainage fails"] },
          { label: "Suspected malignancy", tone: "warn", steps: ["Unilateral enlargement in adult", "Ulcer or firm node", "Excision biopsy tonsillectomy"] },
        ],
      },
      {
        kind: "compare",
        heading: "Primary versus secondary post-tonsillectomy haemorrhage",
        columns: ["Feature", "Primary", "Secondary"],
        rows: [
          ["Timing", "Within 24 hours", "Days 5-10"],
          ["Cause", "Slipped tie, unsecured vessel", "Infection, slough separation"],
          ["Frequency", "About 0.5-1%", "About 2-4%"],
          ["Treatment", "Return to theatre", "Admit, IV antibiotics, tranexamic acid, theatre if persistent"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Quinsy** is pus between the tonsil capsule and the superior constrictor.",
            "**Peritonsillar cellulitis** is the same area inflamed without pus.",
            "Commonest deep neck abscess in **young adults** aged 15-30.",
            "Recurs in 10-15%, more with **recurrent tonsillitis**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Spread from tonsillitis or blocked **Weber glands** above the tonsil.",
            "Mixed bacteria: **Strep pyogenes**, Strep anginosus, Fusobacterium and anaerobes.",
            "**Smoking**, diabetes and recurrent tonsillitis raise the risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Pus pushes the palate forward and the **uvula to the other side**.",
            "Irritated **medial pterygoid** causes trismus.",
            "**Glossopharyngeal nerve** refers pain to the ear.",
            "**Internal carotid** lies 2.5 cm behind and outside the tonsil.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Severe **one-sided sore throat**, drooling and painful swallowing.",
            "**Hot potato voice**, trismus, ear pain and fever.",
            "Bulge above the tonsil with the **uvula pushed away**.",
            "Stridor, neck swelling or chest pain are **danger signs**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Tonsillitis**: both sides, no bulge, no trismus.",
            "**Parapharyngeal abscess**: swelling below the jaw angle.",
            "**Retropharyngeal abscess**: child under 5, back-wall bulge.",
            "**Tonsil cancer or lymphoma**: one big tonsil in an adult without fever.",
            "**Pulsatile swelling** may be an aneurysm; never incise.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; aspiration confirms pus.",
            "CBC, CRP, **glucose** and monospot if glandular fever suspected.",
            "**Contrast CT neck** if trismus blocks the view or deep spread suspected.",
            "Before tonsillectomy: **haemoglobin at least 10 g/dL**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Same-day referral; IV fluids and **analgesia**.",
            "**Benzylpenicillin 1.2 g IV** 6-hourly plus metronidazole 500 mg 8-hourly.",
            "**Dexamethasone 8-10 mg IV** once eases pain and trismus.",
            "**Guarded-needle aspiration** or incision at the point of maximal bulge.",
            "Complete **10 days** of oral antibiotics.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Hot tonsillectomy** if drainage fails or GA needed.",
            "**Interval tonsillectomy** at 6-8 weeks for recurrent quinsy.",
            "Tonsillectomy for tonsillitis needs **7-5-3** episodes.",
            "Children with **OSA** and big tonsils: adenotonsillectomy.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Quinsy: **airway block**, deep neck spread, mediastinitis, Lemierre syndrome.",
            "Tonsillectomy bleed: **primary** within 24 hours, **secondary** at 5-10 days.",
            "Children hide blood loss by **swallowing it**; tachycardia comes before hypotension.",
            "**Submucous cleft** risks nasal speech after surgery.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Emergency: **stridor**, drooling, neck swelling, chest pain.",
            "After tonsillectomy: **paracetamol plus ibuprofen**; never codeine in children.",
            "No routine antibiotics; **white slough** in the fossa is normal.",
            "Return at once for **any bleeding** after tonsillectomy.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for quinsy and after tonsillectomy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Benzylpenicillin + metronidazole", "1.2 g IV 6-hourly + 500 mg IV 8-hourly", "Until swallowing, total 10 days", "Penicillin allergy; no alcohol"],
            ["Amoxicillin-clavulanate", "1.2 g IV 8-hourly, then 625 mg orally TDS", "Total 10 days", "Rash with EBV, diarrhoea"],
            ["Clindamycin", "600 mg IV 6-hourly or 300-450 mg orally QID", "Total 10 days", "C. difficile colitis"],
            ["Dexamethasone", "8-10 mg IV once (child 0.6 mg/kg)", "Single dose", "Raises glucose"],
            ["Paracetamol", "1 g 6-hourly (child 15 mg/kg)", "7-10 days post-op", "Maximum 4 g/day"],
            ["Ibuprofen", "400 mg 8-hourly (child 10 mg/kg)", "7-10 days post-op", "Avoid in NSAID asthma, CKD"],
            ["Tranexamic acid", "1 g IV 8-hourly (15 mg/kg)", "During haemorrhage", "Thrombosis"],
          ],
        },
        {
          heading: "Tonsillectomy indications and contraindications",
          columns: ["Indications", "Contraindications"],
          rows: [
            ["Recurrent tonsillitis 7-5-3", "Haemoglobin under 10 g/dL"],
            ["OSA with tonsillar hypertrophy", "Acute upper respiratory infection"],
            ["Two or more quinsies", "Bleeding disorder or anticoagulation"],
            ["Unilateral enlargement (malignancy)", "Cleft or submucous cleft palate"],
            ["PFAPA, diphtheria carrier", "Uncontrolled systemic disease"],
          ],
        },
        {
          heading: "Unilateral throat swelling - tell them apart",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Quinsy", "Supratonsillar bulge, uvula pushed away, trismus", "Drain, IV antibiotics"],
            ["Parapharyngeal abscess", "Swelling below jaw angle", "CT, external drainage"],
            ["Retropharyngeal abscess", "Child under 5, posterior wall bulge", "CT, drainage"],
            ["Tonsil malignancy", "Adult, firm, no acute infection", "Biopsy"],
            ["Carotid aneurysm", "Pulsatile", "Never incise; vascular imaging"],
          ],
        },
      ],
      remember: [
        "Quinsy: **uvula points away** from the pus.",
        "**Guarded needle, medial, 1 cm** - spare the carotid.",
        "**Penicillin plus metronidazole** - cover Fusobacterium.",
        "**7-5-3** for tonsillectomy.",
        "Bleed **within 24 hours** = technical; **5-10 days** = infection.",
        "**No codeine** for children after tonsillectomy.",
        "Bifid uvula = look for **submucous cleft**.",
      ],
    },
  },
};

export default revision;
