import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-hoarseness": {
    checked: "2026-10",
    updated: [
      "AAO-HNSF Hoarseness (Dysphonia) CPG Update 2018: laryngoscopy at 4 weeks; no routine antibiotics, steroids, PPIs or imaging before it.",
      "IFOS Dubai consensus 2024: LPR diagnosed objectively by HEMII-pH, not by symptoms alone.",
      "NCCN Head and Neck Cancers 2025: RT or transoral laser for early glottic cancer; cisplatin chemoradiation for larynx preservation.",
      "US FDA 2025: perioperative pembrolizumab (KEYNOTE-689) for resectable locally advanced head and neck SCC with CPS 1 or more.",
      "US FDA 2025: zopapogene imadenovec approved for adult recurrent respiratory papillomatosis.",
      "WHO Head and Neck Tumours 5th edition 2022: two-tier (low/high-grade) laryngeal dysplasia.",
      "Tata Memorial trials (JCO 2018, JCO 2023): 3-weekly cisplatin beats weekly; low-dose nivolumab improves palliative survival.",
    ],
    master: {
      heading: "Master revision table - Hoarseness of voice",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Dysphonia**: altered quality, pitch, loudness or effort impairing communication. Lifetime prevalence about **30%**; about 1% seek care at any time; teachers at highest risk."],
        ["Burden", "Laryngeal cancer about **1.9 lakh cases and 1 lakh deaths a year** worldwide (GLOBOCAN 2022); India about one-fifth; among top 10 male cancers (ICMR-NCRP); tobacco use 28.6% (GATS-2). Supraglottic relatively commoner in India."],
        ["Causes", "Inflammatory (acute laryngitis, LPR, TB, candida), benign (nodules, polyp, Reinke's, granuloma, papilloma), malignant (SCC), neurological (**RLN palsy**, spasmodic dysphonia), systemic (hypothyroidism), drugs (inhaled steroids, anticoagulants), functional."],
        ["Pathophysiology", "Body-cover mucosal wave; **nodules at anterior 1/3-posterior 2/3 junction** (maximal collision); glottic cancer early hoarseness, scanty lymphatics; left RLN longer (aortic arch); Arnold's nerve gives referred otalgia."],
        ["Classification", "Acute (under 3 weeks) vs chronic; organic structural, neurogenic, inflammatory, functional. Cord positions: median 0, paramedian 1.5, cadaveric 3.5 mm. **Semon's law**. AJCC 8th T staging; cord fixation = **T3**."],
        ["History", "Duration and progression, voice use, **pack-years**, reflux, surgery or intubation, drugs; red flags: **stridor, haemoptysis, dysphagia, otalgia, neck lump, weight loss**."],
        ["Examination", "Airway first; **GRBAS** 0-3; MPT over 15 s normal, under 10 s glottic gap; **indirect/flexible laryngoscopy**; nodes, laryngeal crepitus, thyroid, chest, IX-XII, mitral stenosis."],
        ["Investigations", "Laryngoscopy **before imaging**; stroboscopy (mucosal wave); palsy: CECT skull base to aortic arch; cancer: microlaryngoscopy biopsy, CECT/MRI neck, CT chest, PET-CT stage III-IV; TB: CXR, CBNAAT."],
        ["OPD treatment", "Acute laryngitis: voice rest, steam, fluids, **paracetamol 500-1000 mg 6-hourly**, **no antibiotics**. Nodules: **voice therapy 6-12 weeks**. LPR with signs: **pantoprazole 40 mg BD 8-12 weeks** + alginate. ICS: spacer, rinse."],
        ["Specialist treatment", "Polyp: microlaryngeal excision. T1-T2 glottic: **RT or transoral laser** (T1 control 85-95%). T3: **cisplatin 100 mg/m2 3-weekly + RT 70 Gy**. T4a: total laryngectomy; TEP voice prosthesis. Spasmodic dysphonia: botulinum toxin."],
        ["Cord palsy", "Unilateral: breathy voice; wait 6-12 months, injection laryngoplasty or **type I thyroplasty**. Bilateral abductor: good voice, stridor; **tracheostomy**, then cordotomy or arytenoidectomy."],
        ["Special groups", "Children: nodules, croup, **papillomatosis** (HPV 6, 11; no tracheostomy). Elderly: presbylarynx only after excluding cancer. Pregnancy: alginate, omeprazole. Anticoagulants: haemorrhage."],
        ["Referral", "Same day: stridor, haemoptysis, cannot swallow. **2-week cancer pathway: 45 or over with persistent unexplained hoarseness** (NICE NG12). Any hoarseness over 4 weeks: laryngoscopy. Post-thyroidectomy: document cords."],
        ["Prevention", "Tobacco cessation (**quitline 1800-11-2356**, NRT on NLEM), COTPA, vocal hygiene for teachers, HPV vaccine (Cervavac), NP-NCD screening at Ayushman Arogya Mandir."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Hoarseness in the OPD",
        caption: "See the larynx before you treat a persistent hoarse voice.",
        steps: [
          { label: "Hoarse voice", detail: "Duration, voice use, smoking, surgery, drugs" },
          { label: "Stridor, haemoptysis, cannot swallow?", detail: "Admit, upright, humidified oxygen, ENT and anaesthesia now", tone: "warn" },
          { label: "Under 3-4 weeks, clear cause, no red flag", detail: "Voice rest, steam, fluids, paracetamol; no antibiotics", tone: "good" },
          { label: "Over 4 weeks, or smoker 45+, or after neck surgery", detail: "Laryngoscopy (indirect or flexible) before any imaging or drugs", tone: "decision" },
          { label: "Benign lesion or normal cords", detail: "Voice therapy, reflux treatment if signs, surgery for polyp" },
          { label: "Immobile cord", detail: "CECT skull base to aortic arch, thyroid tests", tone: "decision" },
          { label: "Suspicious mass or leukoplakia", detail: "2-week ENT referral; biopsy under GA, staging scans", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Glottic cancer treatment by stage",
        steps: [
          { label: "Leukoplakia / dysplasia", detail: "Excision biopsy; surveillance every 3 months in year 1" },
          { label: "T1-T2 N0", detail: "RT alone or transoral laser microsurgery; T1 control 85-95%", tone: "good" },
          { label: "T3 (cord fixed)", detail: "Concurrent cisplatin 100 mg/m2 3-weekly + RT 70 Gy/35 fractions", tone: "decision" },
          { label: "T4a (outer cortex breached)", detail: "Total laryngectomy + neck dissection + adjuvant (chemo)RT", tone: "warn" },
          { label: "Recurrent or metastatic", detail: "Pembrolizumab if CPS 1+, chemotherapy; low-dose nivolumab regimen in India", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Unilateral versus bilateral recurrent laryngeal nerve palsy",
        columns: ["Feature", "Unilateral RLN palsy", "Bilateral RLN (abductor) palsy"],
        rows: [
          ["Cord position", "Paramedian on one side", "Both median or paramedian"],
          ["Voice", "Weak, breathy, may compensate", "Near normal"],
          ["Airway", "Adequate", "Stridor, obstruction"],
          ["Commonest cause", "Thyroid surgery, lung cancer (left side)", "Total thyroidectomy"],
          ["Treatment", "Wait 6-12 months; injection or type I thyroplasty", "Tracheostomy; later cordotomy or arytenoidectomy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dysphonia** is altered voice quality, pitch, loudness or effort that impairs communication.",
            "Lifetime prevalence is about **30%**; teachers and singers are at highest risk.",
            "Most acute hoarseness is **viral laryngitis** and settles within 2-3 weeks.",
            "Laryngeal cancer: about **1.9 lakh cases a year** worldwide; India carries about one-fifth.",
            "**Supraglottic cancer** is relatively commoner in India, so many present late with nodes.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Inflammatory**: acute laryngitis, reflux, TB, candida from inhaled steroids.",
            "**Benign**: nodules, polyp, **Reinke's oedema**, contact granuloma, papilloma.",
            "**Neurological**: recurrent laryngeal nerve palsy, spasmodic dysphonia, Parkinson disease.",
            "**Systemic and drugs**: hypothyroidism, anticoagulants, androgens, ACE inhibitors.",
            "**Smoking plus alcohol** multiplies laryngeal cancer risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "The cord vibrates as a **mucosal wave** of cover over the vocalis muscle.",
            "**Nodules** form at the anterior one-third and posterior two-thirds junction, where collision is greatest.",
            "**Glottic cancer** causes early hoarseness and rarely spreads to nodes: scanty lymphatics.",
            "The **left RLN** loops under the aortic arch, so left palsy is commoner.",
            "**Ortner's syndrome**: a big left atrium in mitral stenosis compresses the left RLN.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Acute** under 3 weeks; **persistent** over 3-4 weeks needs laryngoscopy.",
            "Cord positions: median 0, paramedian 1.5, **cadaveric 3.5 mm** from midline.",
            "**Semon's law**: abductor fibres fail before adductor fibres in progressive nerve lesions.",
            "Glottic T1a one cord, T1b both cords; **cord fixation makes it T3**.",
            "WHO 2022 grades laryngeal dysplasia as **low-grade or high-grade**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Red flags: **stridor, haemoptysis, dysphagia, referred otalgia, neck lump, weight loss**.",
            "**Breathy** voice suggests palsy; **rough** suggests a mass; **low gruff** suggests Reinke's oedema.",
            "**Hot potato voice** means supraglottic swelling such as quinsy or epiglottitis.",
            "Whisper with a **normal cough** means psychogenic aphonia.",
            "Measure **maximum phonation time**: under 10 seconds means a glottic gap.",
            "TB affects the **posterior larynx**; leprosy affects the anterior larynx.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Laryngoscopy** if hoarseness lasts beyond 4 weeks, or at once with red flags.",
            "**No CT or MRI** before the larynx has been seen.",
            "Cord palsy: **CECT skull base to aortic arch**, plus thyroid tests.",
            "Suspected cancer: **biopsy under GA**, CECT or MRI neck, CT chest.",
            "**RSI over 13** and **RFS over 7** support laryngopharyngeal reflux.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Acute laryngitis: **voice rest**, steam, fluids, paracetamol; antibiotics do not help.",
            "No **oral steroids** for hoarseness before laryngoscopy.",
            "PPI only with reflux signs: **pantoprazole 40 mg twice daily** for 8-12 weeks.",
            "Nodules and muscle tension dysphonia: **voice therapy** for 6-12 weeks.",
            "Inhaled steroid users: **spacer and mouth rinse** after each dose.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Polyp or failed nodules: **microlaryngeal surgery**.",
            "Early glottic cancer: **radiotherapy or transoral laser**, with T1 control 85-95%.",
            "T3 cancer: **cisplatin chemoradiation** for larynx preservation; T4a needs total laryngectomy.",
            "Best voice after laryngectomy: **tracheo-oesophageal puncture** with a voice prosthesis.",
            "Bilateral abductor palsy: **tracheostomy**, then cordotomy or arytenoidectomy.",
            "Spasmodic dysphonia: **botulinum toxin** into thyroarytenoid every 3-4 months.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: **screamer's nodules** are commonest; progressive hoarseness with stridor suggests **papillomatosis**.",
            "Avoid **tracheostomy** in papillomatosis because it seeds the trachea.",
            "Elderly: diagnose **presbylarynx** only after excluding cancer and palsy.",
            "Pregnancy: alginate first, then **omeprazole** if needed.",
            "On anticoagulants: sudden hoarseness may be **cord haemorrhage**; strict voice rest.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: stridor, haemoptysis or inability to swallow.",
            "**Within 2 weeks**: age 45 or over with persistent unexplained hoarseness (NICE NG12).",
            "After cancer treatment: **TSH every 6-12 months** after neck radiation; watch for second primaries.",
            "Prevent with **tobacco cessation**: quitline 1800-11-2356, NRT, COTPA enforcement.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in hoarseness",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500-1000 mg orally 6-hourly, max 4 g/day", "3-5 days", "Liver toxicity in overdose"],
            ["Pantoprazole", "40 mg orally twice daily before meals", "8-12 weeks", "B12 and magnesium deficiency long term"],
            ["Sodium alginate", "10 mL after meals and at bedtime", "With PPI course", "Sodium load in heart failure"],
            ["Fluconazole", "150-200 mg day 1, then 100 mg daily orally", "7-14 days", "QT prolongation, drug interactions"],
            ["Dexamethasone (airway oedema)", "8 mg IV adult; 0.15-0.6 mg/kg child", "Single dose", "Not a blind trial before laryngoscopy"],
            ["Botulinum toxin A", "About 1-2.5 units each thyroarytenoid", "Every 3-4 months", "Transient breathiness, aspiration"],
            ["Cisplatin with RT", "100 mg/m2 IV 3-weekly with RT 70 Gy", "2-3 cycles", "Kidney, hearing, nerve damage; emesis"],
          ],
        },
        {
          heading: "Differential diagnosis of persistent hoarseness",
          columns: ["Condition", "Who", "Laryngoscopy", "First step"],
          rows: [
            ["Vocal nodules", "Teacher, singer, child", "Bilateral symmetrical, anterior 1/3-posterior 2/3 junction", "Voice therapy"],
            ["Vocal polyp", "After shouting, anticoagulant", "Unilateral, pedunculated, haemorrhagic", "Microlaryngeal excision"],
            ["Reinke's oedema", "Woman smoker", "Bilateral translucent fusiform swelling", "Stop smoking; decortication"],
            ["Glottic carcinoma", "Smoker over 45", "Irregular unilateral lesion, lost mucosal wave", "Biopsy under GA"],
            ["RLN palsy", "After thyroidectomy, lung cancer", "Immobile paramedian cord", "CECT skull base to arch"],
            ["Laryngeal TB", "Pulmonary TB", "Posterior mammillated mass, mouse-nibbled cord", "CXR, CBNAAT, biopsy"],
          ],
        },
        {
          heading: "Glottic cancer T staging (AJCC 8th)",
          columns: ["Stage", "Definition", "Treatment"],
          rows: [
            ["T1a / T1b", "One cord / both cords, normal mobility", "RT or transoral laser"],
            ["T2", "Spread to supra- or subglottis, or impaired mobility", "RT or partial laryngectomy"],
            ["T3", "Cord fixation, paraglottic space, inner thyroid cartilage", "Chemoradiation or total laryngectomy"],
            ["T4a", "Through outer cortex or beyond larynx", "Total laryngectomy and adjuvant therapy"],
            ["T4b", "Prevertebral space, carotid, mediastinum", "Chemoradiation or palliation"],
          ],
        },
      ],
      remember: [
        "Hoarse over 3-4 weeks: **see the larynx** before scans, steroids, antibiotics or PPIs.",
        "**Good voice, bad airway** = bilateral abductor palsy; bad voice, good airway = unilateral palsy.",
        "Nodules are **bilateral and symmetrical**; polyps are unilateral; cancer is irregular and unilateral.",
        "**GRBAS**: Grade, Roughness, Breathiness, Asthenia, Strain.",
        "**Cord fixation = T3** in any laryngeal cancer.",
        "Left RLN is longer, so **left palsy is commoner**; think lung cancer and Ortner's.",
        "**TB posterior, leprosy anterior** in the larynx.",
        "Normal cough with whispered voice: **psychogenic aphonia**.",
      ],
    },
  },
};

export default revision;
