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
};

export default revision;
