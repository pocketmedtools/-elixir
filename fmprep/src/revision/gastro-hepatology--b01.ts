import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-dysphagia-approach": {
    checked: "2026-10",
    updated: [
      "Chicago classification v4.0 (2021): upright plus supine swallows, provocative tests, EGJOO needs supportive TBE or FLIP",
      "ACG eosinophilic oesophagitis guideline (2025): biopsy normal-looking oesophagus in dysphagia, 6 biopsies from 2 levels",
      "Lyon consensus 2.0 (2024): AET above 6% and LA B-D conclusive GERD for peptic stricture work-up",
      "ESSD/ESPEN dysphagia guidance (2022-2023): early VFSS or FEES and IDDSI texture modification",
    ],
    master: {
      heading: "Dysphagia - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Difficulty moving a bolus mouth to stomach; odynophagia = painful swallow (mucosal injury); globus = lump between meals"],
        ["Step 1: where", "Oropharyngeal (immediate, cough, nasal regurgitation) vs oesophageal (retrosternal, seconds later)"],
        ["Step 2: bolus", "Solids only = mechanical; solids and liquids from onset = motility"],
        ["Step 3: course", "Intermittent = ring, web, EoE, spasm; progressive = stricture, cancer, achalasia, scleroderma"],
        ["Indian context", "Squamous cancer belts (North-East, Kashmir), corrosive strictures, achalasia commonest motility disorder"],
        ["Examination", "Weight, pallor, koilonychia, Virchow node, thrush, bulbar signs, sclerodactyly, water swallow test"],
        ["First test", "Endoscopy with biopsy (6 from 2 levels even if normal); barium first for Zenker"],
        ["Oropharyngeal test", "VFSS or FEES with speech therapist; MRI brain, CK, AChR antibody as needed"],
        ["Motility test", "HRM Chicago 4.0: IRP above 15 mmHg, DCI above 8000, DL under 4.5 s; TBE, FLIP"],
        ["OPD treatment", "Dilatation plus PPI for stricture; fluconazole for Candida; iron for Plummer-Vinson; speech therapy"],
        ["Emergency", "Bolus with drooling: endoscopy within 6 h; stroke nil by mouth until screened; PEG if feeding over 4 weeks"],
        ["Referral", "Any dysphagia: suspected cancer referral, endoscopy within 2 weeks (NICE NG12 2025); same day for obstruction, perforation, aspiration"],
        ["Prevention", "Tobacco and alcohol cessation, avoid very hot drinks, pill hygiene, safe storage of acids"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnostic flow for dysphagia",
        steps: [
          { label: "Dysphagia: take the three-question history", detail: "Where, what bolus, what course; weight loss?", tone: "neutral" },
          { label: "Oropharyngeal or oesophageal?", detail: "Immediate cough and nasal regurgitation vs retrosternal sticking", tone: "decision" },
          { label: "Oropharyngeal: VFSS or FEES, neuro work-up", detail: "Speech therapy, IDDSI texture, treat cause", tone: "neutral" },
          { label: "Oesophageal: upper GI endoscopy with biopsies", detail: "Within 2 weeks; 6 biopsies from 2 levels if normal", tone: "warn" },
          { label: "Lesion found: treat", detail: "Dilate stricture plus PPI; stage cancer; treat EoE or infection", tone: "good" },
          { label: "Normal endoscopy: barium and HRM", detail: "Chicago 4.0; TBE or FLIP if inconclusive", tone: "decision" },
          { label: "Motility diagnosis or functional dysphagia", detail: "Achalasia, spasm, IEM; Rome IV if all normal", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Oesophageal dysphagia: bolus and course",
        root: "Oesophageal dysphagia",
        arms: [
          { label: "Solids only - intermittent", tone: "neutral", steps: ["Schatzki ring", "Oesophageal web", "Eosinophilic oesophagitis"] },
          { label: "Solids only - progressive", tone: "warn", steps: ["Peptic stricture (heartburn)", "Carcinoma (weight loss, short history)"] },
          { label: "Solids and liquids - intermittent", tone: "neutral", steps: ["Distal oesophageal spasm", "Hypercontractile oesophagus"] },
          { label: "Solids and liquids - progressive", tone: "decision", steps: ["Achalasia (regurgitation)", "Scleroderma (heartburn, Raynaud)"] },
        ],
      },
      {
        kind: "ladder",
        heading: "Feeding ladder in dysphagia",
        steps: [
          { label: "Normal diet with swallow strategies", detail: "Upright, small bolus, chin tuck, slow rate", tone: "good" },
          { label: "IDDSI texture-modified diet", detail: "Thickened fluids level 1-4, minced or puree foods", tone: "neutral" },
          { label: "Oral nutritional supplements", detail: "Energy-dense, weigh every visit", tone: "neutral" },
          { label: "Nasogastric tube feeding", detail: "Short term, under 4 weeks", tone: "decision" },
          { label: "PEG gastrostomy", detail: "If over 4 weeks expected; not in advanced dementia", tone: "warn" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dysphagia** is difficulty moving a bolus from mouth to stomach.",
            "**Odynophagia** is pain on swallowing and means mucosal injury.",
            "**Globus** is a painless lump in the throat between meals with normal swallowing.",
            "In India, new progressive dysphagia in a smoker is **squamous cancer** until proved otherwise.",
            "**Corrosive strictures** and **achalasia** are relatively common in Indian practice.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Oropharyngeal**: stroke, Parkinson, MND, myasthenia, myositis, Zenker, head and neck cancer.",
            "**Mechanical oesophageal**: cancer, peptic stricture, Schatzki ring, web, EoE, corrosive stricture.",
            "**Extrinsic**: mediastinal nodes, left atrium in mitral stenosis, aortic aneurysm, aberrant subclavian.",
            "**Motility**: achalasia, distal spasm, jackhammer oesophagus, scleroderma, opioids.",
            "**Odynophagia**: Candida, CMV, HSV, pill injury, caustics, radiation.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Pharyngeal phase is a brainstem reflex via cranial nerves **V, VII, IX, X, XII**.",
            "**Mechanical** narrowing blocks solids first; under **13 mm** almost always symptomatic.",
            "**Motility** failure blocks solids and liquids from the start.",
            "Achalasia loses inhibitory neurons; scleroderma loses smooth muscle and causes severe reflux.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask **where, what bolus, what course** - three questions.",
            "Regurgitation of undigested food, halitosis, neck gurgling suggests **Zenker diverticulum**.",
            "Long heartburn that improves as dysphagia starts suggests **peptic stricture**.",
            "Food impaction in a young atopic man suggests **eosinophilic oesophagitis**.",
            "**EAT-10 score of 3 or more** flags swallowing risk in elderly and stroke.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Weigh the patient; over 5% weight loss is an alarm feature.",
            "**Koilonychia and pallor** with dysphagia suggest **Plummer-Vinson** web.",
            "**Virchow node**, hepatomegaly, hoarseness mean advanced cancer.",
            "Check bulbar signs, fatigable ptosis, tongue fasciculations, sclerodactyly.",
            "**Water swallow test**: cough or wet voice means nil by mouth and formal assessment.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Endoscopy first** for oesophageal dysphagia, with biopsy and option to dilate.",
            "Take **6 biopsies from 2 levels** even if the oesophagus looks normal.",
            "**Barium first** if Zenker is suspected; endoscopy may perforate the pouch.",
            "**VFSS or FEES** for oropharyngeal dysphagia; detects silent aspiration.",
            "**HRM (Chicago 4.0)** after normal endoscopy: IRP above 15 mmHg, DCI above 8000, DL under 4.5 s.",
            "**TBE**: barium above 5 cm at 1 minute supports achalasia.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Peptic stricture: **dilatation plus long-term PPI**.",
            "Candida: **fluconazole 200-400 mg daily for 14-21 days**.",
            "Pill injury: stop drug, water and upright 30 minutes, PPI and sucralfate.",
            "Oropharyngeal: **speech therapy**, chin tuck, small boluses, IDDSI textures.",
            "Never give a long empirical PPI trial instead of endoscopy.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Bolus with drooling**: endoscopy within 6 hours; biopsy afterwards for EoE.",
            "**Stroke**: nil by mouth until a swallow screen is passed.",
            "**PEG** if feeding needed beyond 4 weeks; not in advanced dementia.",
            "Malignant dysphagia unfit for cure: **metal stent** or brachytherapy.",
            "Chest pain and surgical emphysema after dilatation: suspect **perforation**, CT with water-soluble contrast.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Any dysphagia**: suspected cancer referral, endoscopy within 2 weeks (NICE NG12 2025).",
            "Same day: complete obstruction, perforation, aspiration, unable to drink.",
            "Refer neurology for bulbar signs; ENT for hoarseness or neck mass.",
            "Review 2-4 weeks after dilatation; record weight and diet texture.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Chicago 4.0 (2021)**: EGJ outflow obstruction needs symptoms plus TBE or FLIP support.",
            "**ACG EoE 2025**: biopsy normal mucosa in dysphagia; no mandatory PPI trial.",
            "**Lyon 2.0 (2024)**: AET above 6% is conclusive reflux.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in dysphagia and odynophagia",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pantoprazole", "40 mg oral once or twice daily", "Long term after stricture dilatation", "C. difficile, low magnesium, B12 deficiency"],
            ["Fluconazole", "200-400 mg oral daily", "14-21 days", "QT prolongation, liver injury, interactions"],
            ["Sucralfate", "1 g oral four times daily", "1-2 weeks", "Constipation, aluminium in CKD"],
            ["Ganciclovir", "5 mg/kg IV twice daily", "3-6 weeks", "Cytopenias, renal dosing"],
            ["Aciclovir", "400 mg oral five times daily", "7-10 days (14-21 if immunocompromised)", "Renal impairment"],
            ["Pyridostigmine", "30-60 mg oral before meals", "Titrate", "Diarrhoea, salivation, bronchospasm"],
          ],
        },
        {
          heading: "Oropharyngeal vs oesophageal",
          columns: ["Feature", "Oropharyngeal", "Oesophageal"],
          rows: [
            ["Timing", "Immediate", "Seconds after swallow"],
            ["Symptoms", "Cough, nasal regurgitation, wet voice", "Retrosternal sticking, regurgitation"],
            ["Causes", "Stroke, Parkinson, myasthenia, Zenker", "Cancer, stricture, EoE, achalasia"],
            ["First test", "VFSS or FEES", "Endoscopy with biopsy"],
          ],
        },
        {
          heading: "Chicago 4.0 key cut-offs",
          columns: ["Metric", "Abnormal value", "Meaning"],
          rows: [
            ["Supine IRP", "Above 15 mmHg", "Impaired EGJ relaxation"],
            ["DCI", "Under 100", "Failed swallow"],
            ["DCI", "100-450", "Weak swallow"],
            ["DCI", "Above 8000", "Hypercontractile swallow"],
            ["Distal latency", "Under 4.5 s", "Premature (spastic) swallow"],
          ],
        },
      ],
      remember: [
        "**Where, what, how**: site, bolus, course.",
        "**Solids then liquids** = mechanical; **both from day one** = motility.",
        "**Endoscopy before manometry**; **barium before scope for Zenker**.",
        "**Biopsy the normal oesophagus**: 6 from 2 levels.",
        "**Odynophagia** = Candida, CMV, HSV, pills.",
        "**Drooling bolus** = endoscopy within 6 hours.",
        "**No PEG in advanced dementia**.",
      ],
    },
  },
  "gastro-hepatology-achalasia-motility": {
    checked: "2026-10",
    updated: [
      "Chicago classification v4.0 (2021): achalasia types I-III, clinically relevant EGJOO needs TBE or FLIP, fragmented merged into IEM",
      "ACG achalasia guideline (2020) and ESNM/UEG (2020): POEM, Heller and PD all first line; POEM preferred for type III",
      "Lyon consensus 2.0 (2024): reflux thresholds used to judge post-POEM reflux",
    ],
    master: {
      heading: "Achalasia and motility disorders - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Primary motility disorder: failed LOS relaxation (raised IRP) plus absent peristalsis"],
        ["Cause", "Loss of inhibitory NO/VIP myenteric neurons; viral trigger, autoimmune; Chagas abroad"],
        ["Pseudoachalasia", "Cardia cancer: age above 55, history under 1 year, weight loss above 10 kg"],
        ["Symptoms", "Dysphagia to solids and liquids, night regurgitation, chest pain (type III), aspiration"],
        ["First tests", "Endoscopy (exclude cancer), CXR no gastric bubble, barium bird-beak, TBE"],
        ["Gold standard", "HRM Chicago 4.0: supine IRP above 15 mmHg plus 100% failed peristalsis"],
        ["Subtypes", "I no pressurisation; II pan-pressurisation (best); III spastic (POEM)"],
        ["Other disorders", "DES (DL under 4.5 s), jackhammer (DCI above 8000), IEM, absent contractility"],
        ["Bridge", "Nifedipine 10-20 mg SL or ISDN 5 mg SL before meals; botulinum toxin 100 units"],
        ["Definitive", "PD 30-35-40 mm; Heller myotomy plus Dor; POEM"],
        ["Evidence", "POEM vs PD 92% vs 54%; POEM vs Heller 83% vs 81%, reflux 44% vs 29%"],
        ["Follow-up", "Eckardt score above 3 = failure; TBE 1-3 months; PPI and pH study after POEM"],
        ["Complications", "Aspiration, squamous cancer, perforation, post-POEM reflux, sigmoid oesophagus"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing achalasia",
        steps: [
          { label: "Dysphagia to solids and liquids, night regurgitation", tone: "neutral" },
          { label: "Upper GI endoscopy with retroflexion", detail: "Exclude cardia cancer; biopsy for EoE", tone: "warn" },
          { label: "Barium swallow and timed barium oesophagram", detail: "Bird-beak; column above 5 cm at 1 min", tone: "neutral" },
          { label: "High-resolution manometry (Chicago 4.0)", detail: "Supine IRP above 15 mmHg, 100% failed peristalsis", tone: "decision" },
          { label: "Inconclusive HRM: FLIP", detail: "Distensibility index under 2 mm2/mmHg", tone: "neutral" },
          { label: "Red flags of pseudoachalasia: CT or EUS", detail: "Age above 55, short history, big weight loss", tone: "warn" },
          { label: "Subtype I, II or III and treat", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment choice by subtype and fitness",
        root: "Confirmed achalasia",
        arms: [
          { label: "Type I or II, fit", tone: "good", steps: ["POEM", "Heller myotomy plus Dor", "Pneumatic dilatation 30-35-40 mm"] },
          { label: "Type III", tone: "decision", steps: ["POEM with long tailored myotomy"] },
          { label: "Frail or unfit", tone: "warn", steps: ["Botulinum toxin 100 units", "Sublingual nifedipine or nitrate", "Diet measures"] },
          { label: "End-stage sigmoid oesophagus", tone: "warn", steps: ["POEM in expert centre", "Oesophagectomy if fails"] },
        ],
      },
      {
        kind: "compare",
        heading: "Achalasia versus scleroderma oesophagus",
        columns: ["Feature", "Achalasia", "Scleroderma"],
        rows: [
          ["Lesion", "Inhibitory neuron loss", "Smooth muscle atrophy and fibrosis"],
          ["LOS", "Tight, fails to relax (IRP high)", "Weak, hypotensive"],
          ["Body", "Aperistaltic or spastic", "Aperistaltic distal two-thirds"],
          ["Main problem", "Obstruction, regurgitation", "Severe reflux, stricture, Barrett"],
          ["Treatment", "POEM, Heller, PD", "High-dose PPI, avoid full wrap"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Achalasia** is failed LOS relaxation plus absent peristalsis without mechanical obstruction.",
            "Incidence about **1-2 per 100,000** a year; men and women equal; peaks 30-60 years.",
            "It is the commonest primary motility disorder in Indian manometry series.",
            "Treatment palliates the LOS; **peristalsis never returns**.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Loss of **inhibitory NO and VIP neurons** leaves cholinergic tone unopposed.",
            "Likely viral trigger with **autoimmune ganglionitis**.",
            "**Pseudoachalasia**: cardia cancer, anti-Hu paraneoplastic, tight fundoplication.",
            "**Allgrove syndrome**: achalasia, alacrima, adrenal insufficiency.",
            "**Scleroderma** destroys smooth muscle: weak LOS and severe reflux.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Chicago 4.0 needs **supine IRP above 15 mmHg** for all EGJ outflow disorders.",
            "**Type I**: 100% failed peristalsis, no pressurisation.",
            "**Type II**: pan-pressurisation in 20% or more; best outcome.",
            "**Type III**: premature contractions in 20% or more; choose POEM.",
            "**Jackhammer** DCI above 8000; **spasm** distal latency under 4.5 s.",
            "**Eckardt score above 3** after treatment means failure.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Dysphagia to **solids and liquids** from onset, slowly progressive.",
            "**Night regurgitation**, wet pillow, cough, aspiration pneumonia.",
            "Uses manoeuvres: drinking water, raising arms, standing.",
            "Heartburn from food fermentation; often misdiagnosed as GERD for years.",
            "Short history, older age, big weight loss means **pseudoachalasia**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Endoscopy first** with retroflexed view of the cardia.",
            "CXR: **absent gastric bubble**, mediastinal air-fluid level.",
            "Barium: **bird-beak**; sigmoid oesophagus in end-stage disease.",
            "**TBE**: column above 5 cm at 1 minute or 2 cm at 5 minutes.",
            "**HRM is the gold standard** and gives the subtype.",
            "CT or EUS if pseudoachalasia is suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**POEM, Heller myotomy with Dor, or pneumatic dilatation** are all first-line.",
            "**POEM preferred for type III**; type II responds best to anything.",
            "PD graded **30, 35, 40 mm**; perforation about 2%.",
            "POEM beat PD **92% vs 54%** at 2 years.",
            "POEM equal to Heller but more reflux, **44% vs 29%**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Botulinum toxin 100 units** for frail patients; lasts 6-12 months.",
            "Avoid repeated botox in surgical candidates; it causes fibrosis.",
            "**Nifedipine 10-20 mg** or **ISDN 5 mg** sublingual before meals as a bridge.",
            "Spasm and jackhammer: exclude angina, PPI, nitrates, low-dose amitriptyline, POEM if refractory.",
            "Scleroderma: **high-dose PPI**, head-end elevation, avoid full fundoplication.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Aspiration pneumonia** and lung abscess.",
            "Raised **squamous cancer** risk after 10-15 years of disease.",
            "**Post-POEM reflux** oesophagitis needs PPI and surveillance.",
            "Chest pain or emphysema after PD or POEM means **perforation**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer suspected achalasia to a centre with **HRM and POEM**.",
            "Eckardt score and TBE at **1-3 months** after treatment.",
            "Endoscopy or pH study about a year after POEM.",
            "Low threshold for endoscopy in long-standing disease.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Chicago 4.0 (2021)**: upright and provocative swallows; EGJOO needs TBE or FLIP support.",
            "**ACG 2020 and ESNM/UEG 2020**: POEM, Heller and PD are first-line; POEM for type III.",
            "**Lyon 2.0 (2024)**: AET above 6% defines post-POEM reflux.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in achalasia and spasm",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nifedipine", "10-20 mg sublingual before meals", "Bridge only", "Headache, hypotension, oedema"],
            ["Isosorbide dinitrate", "5 mg sublingual before meals", "Bridge only", "Headache; never with sildenafil"],
            ["Botulinum toxin A", "100 units into LOS endoscopically", "6-12 months; repeat", "Fibrosis hampers later myotomy"],
            ["Pantoprazole", "40 mg oral once or twice daily", "Long term after POEM or in scleroderma", "C. difficile, low magnesium"],
            ["Amitriptyline", "10-25 mg oral at night", "Titrate", "Sedation, anticholinergic, QT"],
          ],
        },
        {
          heading: "Chicago 4.0 subtypes",
          columns: ["Type", "IRP", "Body", "Best treatment"],
          rows: [
            ["I", "Raised", "100% failed, no pressurisation", "POEM, Heller or PD"],
            ["II", "Raised", "Pan-pressurisation 20% or more", "Any; best response"],
            ["III", "Raised", "Premature contractions 20% or more", "POEM"],
            ["EGJOO", "Raised", "Some peristalsis", "Confirm with TBE or FLIP first"],
          ],
        },
        {
          heading: "POEM vs Heller vs PD",
          columns: ["Feature", "POEM", "Heller plus Dor", "Pneumatic dilatation"],
          rows: [
            ["Success", "90-95% at 2 years", "About 90%", "About 90% at 1 year, often repeated"],
            ["Reflux", "Highest", "Low", "Low"],
            ["Main risk", "Reflux oesophagitis", "Mucosal perforation", "Perforation about 2%"],
            ["Best for", "Type III, failures", "Type I and II", "Type II, older, low cost"],
          ],
        },
      ],
      remember: [
        "**Achalasia = no NO**: inhibitory neuron loss.",
        "**Endoscopy before manometry**; think pseudoachalasia if old, quick and thin.",
        "**Types: I empty, II pressurised (best), III spastic (POEM)**.",
        "**Bird-beak, no gastric bubble, air-fluid level**.",
        "**POEM 92 vs PD 54**; **POEM reflux 44 vs Heller 29**.",
        "**Botox for the frail**, not for future surgical candidates.",
        "**Triple A**: achalasia, alacrima, adrenal insufficiency.",
      ],
    },
  },
  "gastro-hepatology-eosinophilic-oesophagitis": {
    checked: "2026-10",
    updated: [
      "ACG eosinophilic oesophagitis guideline (2025): PPI, topical steroid, dupilumab and diet all first line; step-up elimination; maintenance",
      "Dupilumab FDA approval extended to children aged 1-11 years weighing 15 kg or more (2024)",
      "Budesonide oral suspension FDA approval for EoE (2024)",
      "SOFEED trial (2023): one-food milk elimination similar to six-food elimination in adults",
      "AGREE consensus (2018): PPI trial no longer required for diagnosis",
    ],
    master: {
      heading: "EoE and pill/infective oesophagitis - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Oesophageal dysfunction plus 15 or more eos/hpf, other causes excluded (AGREE 2018)"],
        ["Who", "Young atopic male; commonest cause of food impaction in young adults"],
        ["Mechanism", "Barrier defect, TSLP, Th2, IL-4, IL-5, IL-13, eotaxin-3; fibrosis if untreated"],
        ["Symptoms", "Intermittent solid dysphagia, impaction, IMPACT eating habits; children vomit and refuse feeds"],
        ["Endoscopy", "EREFS: oedema, rings, exudates, furrows, stricture; may be normal"],
        ["Biopsy", "6 or more from 2 levels; stomach and duodenum if other symptoms"],
        ["Drugs", "Omeprazole 20 mg BD; budesonide 1 mg BD or fluticasone 880 mcg BD swallowed; dupilumab 300 mg SC weekly"],
        ["Diet and dilatation", "Milk or two-food elimination first; dilate strictures; repeat biopsy at 8-12 weeks"],
        ["Candida", "Plaques; fluconazole 200-400 mg daily 14-21 days; empirical in HIV with thrush"],
        ["HSV", "Small volcano ulcers; biopsy edge; aciclovir 400 mg five times daily"],
        ["CMV", "Large deep linear ulcers; biopsy base; ganciclovir 5 mg/kg BD, 3-6 weeks"],
        ["Pill injury", "Doxycycline, KCl, NSAID, alendronate; stop drug, sucralfate, PPI; 200 mL water, upright 30 min"],
        ["Red flags", "Impaction with drooling, unable to drink, bleeding, perforation, immunocompromised"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diagnosing eosinophilic oesophagitis",
        steps: [
          { label: "Dysphagia or food impaction, often atopic", tone: "neutral" },
          { label: "Endoscopy with EREFS scoring", detail: "Rings, furrows, exudates, oedema, stricture", tone: "neutral" },
          { label: "6 or more biopsies from 2 levels", detail: "Even if mucosa looks normal", tone: "warn" },
          { label: "15 or more eosinophils per hpf?", tone: "decision" },
          { label: "Exclude other causes of eosinophilia", detail: "GERD, eosinophilic gastroenteritis, HES, Crohn, drugs", tone: "decision" },
          { label: "EoE confirmed: choose drug, diet or dilatation", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "EoE treatment ladder",
        steps: [
          { label: "PPI", detail: "Omeprazole 20 mg twice daily for 8-12 weeks", tone: "neutral" },
          { label: "Swallowed topical steroid", detail: "Budesonide 1 mg BD or fluticasone 880 mcg BD", tone: "neutral" },
          { label: "Diet: milk or two-food elimination", detail: "Biopsy after each change", tone: "neutral" },
          { label: "Dupilumab", detail: "300 mg SC weekly; refractory or atopic multimorbidity", tone: "decision" },
          { label: "Dilatation for strictures", detail: "Always combined with anti-inflammatory therapy", tone: "warn" },
          { label: "Maintenance and biopsy at 8-12 weeks", detail: "Relapse is the rule if stopped", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Candida vs HSV vs CMV oesophagitis",
        columns: ["Feature", "Candida", "HSV", "CMV"],
        rows: [
          ["Host", "HIV, diabetes, steroids", "Immunocompromised or healthy", "CD4 below 50, transplant"],
          ["Endoscopy", "White adherent plaques", "Small volcano ulcers", "Large deep linear ulcers"],
          ["Biopsy", "Brushings for hyphae", "Ulcer edge", "Ulcer base"],
          ["Histology", "Hyphae and yeast", "Giant cells, Cowdry A", "Owl's-eye inclusions"],
          ["Treatment", "Fluconazole 14-21 days", "Aciclovir 7-21 days", "Ganciclovir 3-6 weeks"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**EoE** = oesophageal symptoms plus **15 or more eosinophils per hpf**, other causes excluded.",
            "A failed **PPI trial is no longer required** (AGREE 2018).",
            "Commonest cause of **food impaction in young adults**; males 3 times more.",
            "Under-diagnosed in India because normal-looking oesophagus is not biopsied.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Food antigens: **milk, wheat, egg, soy, nuts, seafood**.",
            "Barrier defect and **Th2 cytokines IL-4, IL-5, IL-13** recruit eosinophils.",
            "Untreated inflammation leads to **fibrosis, rings and strictures**.",
            "Pills lodge at the **aortic arch** level and burn the mucosa.",
            "**HSV** infects squamous cells; **CMV** infects endothelium in the ulcer base.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Adults: **intermittent solid dysphagia** and food impaction.",
            "Children: feeding refusal, vomiting, pain, poor growth.",
            "**IMPACT** habits: fluids with meals, small bites, long meals, avoid hard foods.",
            "Infective or pill oesophagitis: **sudden odynophagia** and retrosternal pain.",
            "Doxycycline at bedtime with little water is the classic pill story.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Endoscopy: **EREFS**; normal-looking in 10-20% of active EoE.",
            "Take **6 or more biopsies from 2 levels**.",
            "**Skin-prick and IgE tests do not guide** EoE diets.",
            "Odynophagia: check **HIV, CD4, blood sugar**.",
            "Biopsy **HSV at edge, CMV at base**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Omeprazole 20 mg twice daily** for 8-12 weeks; 40-50% respond.",
            "**Budesonide 1 mg twice daily** or **fluticasone 880 mcg twice daily**, swallowed not inhaled.",
            "Diet: start with **milk elimination**, then two-food if needed.",
            "Repeat endoscopy with biopsy **8-12 weeks** after any change.",
            "Candida: **fluconazole 200-400 mg daily for 14-21 days**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Dupilumab 300 mg SC weekly** for refractory EoE; from age 1 since 2024.",
            "**Dilatation** for strictures, always with anti-inflammatory therapy.",
            "Maintenance therapy for most; **relapse is the rule** if stopped.",
            "CMV: **ganciclovir then valganciclovir** for 3-6 weeks.",
            "HSV: **aciclovir 400 mg five times daily**; IV if unable to swallow.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Impaction with drooling: **endoscopy within 6 hours**, biopsy at the same sitting.",
            "Admit if odynophagia prevents fluids; IV antivirals or antifungals.",
            "Chest pain with emphysema after impaction or vomiting: **perforation**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Children: weight-based PPI and steroid; dietician-led diets; monitor growth.",
            "Inhaled steroid users: **rinse and spacer** to prevent candidiasis.",
            "Elderly on alendronate or KCl: high pill-injury risk; consider liquid forms.",
            "Adjust antivirals and fluconazole for kidney function.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer young atopic patients with dysphagia for **endoscopy with biopsies**.",
            "Refer odynophagia not better after **72 hours** of fluconazole.",
            "Pill oesophagitis: endoscopy if symptoms last beyond 2 weeks.",
            "Teach **200 mL water, upright 30 minutes** for every tablet.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACG EoE 2025**: PPI, steroids, dupilumab and diet are all first-line.",
            "**SOFEED 2023**: milk-only elimination works as well as six-food in adults.",
            "**Budesonide oral suspension** approved by FDA in 2024.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in EoE and infective oesophagitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Omeprazole", "20 mg oral twice daily", "8-12 weeks, then lowest maintenance", "C. difficile, low magnesium"],
            ["Budesonide orodispersible", "1 mg twice daily", "6-12 weeks, then maintenance", "Oesophageal candidiasis"],
            ["Fluticasone swallowed", "440-880 mcg twice daily", "8-12 weeks", "Candidiasis; do not inhale"],
            ["Dupilumab", "300 mg SC weekly", "Long term", "Conjunctivitis, injection reactions"],
            ["Fluconazole", "200-400 mg oral daily", "14-21 days", "QT, liver injury, interactions"],
            ["Ganciclovir", "5 mg/kg IV twice daily", "3-6 weeks", "Cytopenias, renal dosing"],
            ["Aciclovir", "400 mg oral five times daily", "7-10 days (14-21 if immunocompromised)", "Renal impairment"],
          ],
        },
        {
          heading: "Causes of oesophageal eosinophilia",
          columns: ["Condition", "Clue"],
          rows: [
            ["EoE", "Proximal and distal, rings, furrows, atopy"],
            ["GERD", "Distal only, erosions, abnormal pH"],
            ["Eosinophilic gastroenteritis", "Gastric or duodenal eosinophils"],
            ["Hypereosinophilic syndrome", "Blood eosinophils above 1500 with organ damage"],
            ["Drug hypersensitivity", "Resolves on stopping drug"],
          ],
        },
        {
          heading: "Pill oesophagitis culprits",
          columns: ["Drug", "Mechanism", "Prevention"],
          rows: [
            ["Doxycycline, tetracycline", "Acidic local injury", "Water 200 mL, upright, not at bedtime"],
            ["Potassium chloride", "Hyperosmolar, causes stricture", "Use liquid or food-based potassium"],
            ["NSAIDs, aspirin", "Local and prostaglandin loss", "Lowest dose, PPI cover"],
            ["Alendronate", "Alkaline local injury", "Fasting, upright 30 minutes, full glass of water"],
            ["Ferrous sulphate", "Local caustic injury", "Take with water, upright"],
          ],
        },
      ],
      remember: [
        "**EoE = 15** eosinophils per hpf.",
        "**Six from two**: 6 biopsies from 2 levels.",
        "**3 Ds**: drugs, diet, dilatation.",
        "**Swallow, don't inhale** the steroid.",
        "**HSV edge, CMV centre**.",
        "**Doxycycline at bedtime** = pill oesophagitis.",
        "**Thrush plus odynophagia in HIV**: fluconazole first, scope if no response in 72 hours.",
      ],
    },
  },
  "gastro-hepatology-barrett-oesophageal-cancer": {
    checked: "2026-10",
    updated: [
      "ACG Barrett guideline (2022): screen chronic GERD with 3 or more risk factors; capsule-sponge accepted; surveillance 5 or 3 years; EET for LGD",
      "ESGE Barrett guideline (2023): no surveillance for irregular Z-line under 1 cm; 10 cm or more at expert centre",
      "ESOPEC trial (NEJM 2025): perioperative FLOT superior to CROSS for resectable adenocarcinoma",
      "NCCN oesophageal cancer (2025): PD-1 inhibitors with chemotherapy first line, use focused on PD-L1-positive tumours; zolbetuximab for claudin 18.2",
      "CheckMate 577 (2021): adjuvant nivolumab for residual disease after CROSS and surgery",
    ],
    master: {
      heading: "Barrett oesophagus and oesophageal cancer - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Barrett definition", "1 cm or more columnar mucosa above GEJ with intestinal metaplasia (ACG); BSG needs no goblet cells"],
        ["Barrett risk", "Chronic GERD, male, over 50, white, obesity, smoking, family history"],
        ["Describe and sample", "Prague C and M; Seattle: targeted, then 4-quadrant every 2 cm (1 cm if dysplasia)"],
        ["Barrett surveillance", "NDBE under 3 cm every 5 years, 3 cm or more every 3 years; PPI once daily for all"],
        ["Dysplasia", "Second pathologist; LGD: EET preferred; HGD or T1a: EMR/ESD plus RFA"],
        ["Cancer in India", "Squamous, mid-oesophagus; North-East and Kashmir belts; tobacco, alcohol, betel, hot drinks"],
        ["Symptoms", "Progressive solid then liquid dysphagia, weight loss, hoarseness, TEF cough, Virchow node"],
        ["Staging tests", "Endoscopy and biopsy, CECT, PET-CT, EUS, bronchoscopy, laparoscopy; HER2, PD-L1, MMR"],
        ["AJCC 8th", "T1a mucosa, T1b submucosa, T2 muscularis propria, T3 adventitia, T4a/b; N1 1-2, N2 3-6, N3 7+"],
        ["Early cancer", "T1a: endoscopic resection; ESD for squamous"],
        ["Locally advanced", "SCC: CROSS plus surgery or definitive CRT; adeno: perioperative FLOT (ESOPEC)"],
        ["After surgery", "Residual disease after CROSS: nivolumab for 1 year"],
        ["Metastatic", "Platinum-fluoropyrimidine plus PD-1 inhibitor; trastuzumab if HER2+; stent, brachytherapy, palliative care"],
        ["Prevention", "Tobacco and alcohol cessation, avoid very hot drinks, NTCP quitline, NP-NCD counselling"],
      ],
    },
    flows: [
      {
        kind: "ladder",
        heading: "Barrett management by histology",
        steps: [
          { label: "Irregular Z-line under 1 cm", detail: "Not Barrett; no surveillance", tone: "good" },
          { label: "Non-dysplastic Barrett", detail: "PPI daily; scope every 5 years (under 3 cm) or 3 years (3 cm+)", tone: "neutral" },
          { label: "Indefinite for dysplasia", detail: "Optimise PPI, repeat in 6 months", tone: "decision" },
          { label: "Confirmed low-grade dysplasia", detail: "EET preferred, or scope 6, 12 months then yearly", tone: "decision" },
          { label: "High-grade dysplasia or T1a cancer", detail: "EMR or ESD of lesions, then RFA of remaining Barrett", tone: "warn" },
          { label: "T1b deep or beyond", detail: "Oesophagectomy or oncological pathway", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "Oesophageal cancer work-up and treatment",
        steps: [
          { label: "Progressive dysphagia with weight loss", detail: "Endoscopy within 2 weeks", tone: "warn" },
          { label: "Endoscopy and biopsy", detail: "SCC or adenocarcinoma; HER2, PD-L1, MMR", tone: "neutral" },
          { label: "CECT chest and abdomen, then PET-CT", detail: "Metastases?", tone: "decision" },
          { label: "No metastases: EUS for T and N", detail: "Bronchoscopy if at carina; laparoscopy for GEJ", tone: "neutral" },
          { label: "T1a: endoscopic resection", tone: "good" },
          { label: "Locally advanced: CROSS (SCC) or FLOT (adeno) plus surgery", detail: "Definitive CRT for cervical or unfit", tone: "good" },
          { label: "Metastatic: chemo plus PD-1 inhibitor and palliation", detail: "Stent, brachytherapy, nutrition, palliative care", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Squamous cell carcinoma vs adenocarcinoma",
        columns: ["Feature", "Squamous", "Adenocarcinoma"],
        rows: [
          ["Share in India", "Large majority", "Minority"],
          ["Site", "Mid and upper third", "Distal and GEJ"],
          ["Precursor", "Squamous dysplasia", "Barrett oesophagus"],
          ["Risk", "Tobacco, alcohol, betel, hot drinks, achalasia, corrosive", "GERD, obesity, male, smoking"],
          ["Neoadjuvant", "CROSS chemoradiation", "Perioperative FLOT"],
          ["Early lesion", "ESD", "EMR or ESD plus ablation"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Barrett** = 1 cm or more columnar mucosa above the GEJ with **intestinal metaplasia** (ACG).",
            "**Irregular Z-line under 1 cm** is not Barrett; no surveillance.",
            "NDBE progresses to cancer at only **0.2-0.5% per year**.",
            "India: oesophageal cancer is mostly **squamous**, in North-East and Kashmir belts.",
            "Overall **5-year survival about 20%**, as most present late.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Barrett: **chronic GERD, male, over 50, obesity, smoking**, family history.",
            "Squamous: **tobacco, alcohol, betel, very hot drinks**, smoked foods, salted tea.",
            "Premalignant: **achalasia, corrosive stricture, Plummer-Vinson, tylosis**.",
            "H. pylori is inversely linked to adenocarcinoma.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Prague C and M**: circumferential and maximum extent in cm.",
            "Long segment 3 cm or more; short segment under 3 cm.",
            "**AJCC 8th**: T1a mucosa, T1b submucosa, T2 muscle, T3 adventitia, T4a/b.",
            "Nodes: **N1 1-2, N2 3-6, N3 7 or more**.",
            "**Siewert**: I above GEJ, II at cardia, III below; III treated as gastric.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Barrett is silent; up to 40% of adenocarcinoma patients had no heartburn.",
            "Cancer: **progressive solid then liquid dysphagia** with weight loss.",
            "Hoarseness means recurrent laryngeal nerve invasion.",
            "Cough on swallowing means **tracheo-oesophageal fistula**.",
            "Virchow node and hepatomegaly mean spread.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Screen chronic GERD with **3 or more risk factors** once; capsule-sponge acceptable.",
            "**Seattle**: targeted biopsies, then 4 quadrants every 2 cm.",
            "Do not grade dysplasia during active oesophagitis; give PPI first.",
            "Cancer staging: **CECT, PET-CT, EUS**, bronchoscopy, laparoscopy.",
            "Test **HER2, PD-L1, MMR** for systemic therapy choice.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**PPI once daily** for every Barrett patient.",
            "No aspirin purely for chemoprevention; surgery not for cancer prevention.",
            "Surveillance NDBE: **5 years if under 3 cm, 3 years if 3 cm or more**.",
            "LGD: **endoscopic eradication** preferred.",
            "HGD or T1a: **resect visible lesions, ablate the rest**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Locally advanced SCC: **CROSS** (carboplatin, paclitaxel, 41.4 Gy) then surgery, or definitive CRT.",
            "Locally advanced adenocarcinoma: **perioperative FLOT**, preferred after ESOPEC.",
            "Residual disease after CROSS and surgery: **nivolumab for 1 year**.",
            "Metastatic: **chemo plus PD-1 inhibitor**; trastuzumab if HER2 positive.",
            "Palliation: **metal stent**, brachytherapy, radiotherapy, nutrition.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Complete dysphagia, TEF, bleeding, hypercalcaemia.",
            "Post-oesophagectomy: **anastomotic leak**, chylothorax, nerve palsy, pneumonia.",
            "After ablation: stricture about 5%; recurrence needs surveillance.",
            "Start feeds slowly with **thiamine** to avoid refeeding syndrome.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Any dysphagia: **endoscopy within 2 weeks**.",
            "Any dysplasia or nodule: refer to an **expert Barrett centre**.",
            "All cancers to a **tumour board**.",
            "After eradication of HGD: scope at **3, 6, 12 months, then yearly**.",
            "Tobacco quitline **1800-11-2356**; early palliative care.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ACG 2022**: capsule-sponge screening; EET for confirmed LGD.",
            "**ESGE 2023**: 10 cm or longer Barrett at expert centres.",
            "**ESOPEC**: FLOT beat CROSS for adenocarcinoma, 3-year survival 57% vs 51%.",
            "PD-1 inhibitor use now focused on **PD-L1-positive** tumours.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and regimens",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pantoprazole or esomeprazole", "40 mg oral once daily", "Lifelong in Barrett", "Low magnesium, C. difficile"],
            ["CROSS", "Carboplatin AUC 2 plus paclitaxel 50 mg/m2 IV weekly with 41.4 Gy", "5 weeks before surgery", "Neutropenia, oesophagitis, neuropathy"],
            ["FLOT", "5-FU, leucovorin, oxaliplatin 85 mg/m2, docetaxel 50 mg/m2 IV every 2 weeks", "4 cycles before and 4 after surgery", "Neutropenia, diarrhoea, neuropathy"],
            ["Nivolumab", "240 mg IV every 2 weeks or 480 mg every 4 weeks", "1 year adjuvant", "Immune colitis, pneumonitis, thyroiditis"],
            ["Trastuzumab", "8 mg/kg IV load, then 6 mg/kg every 3 weeks", "Until progression", "Cardiotoxicity; echo monitoring"],
          ],
        },
        {
          heading: "Barrett surveillance intervals",
          columns: ["Histology", "Action"],
          rows: [
            ["NDBE under 3 cm", "Endoscopy every 5 years"],
            ["NDBE 3 cm or more", "Endoscopy every 3 years"],
            ["Indefinite for dysplasia", "Optimise PPI, repeat in 6 months"],
            ["Confirmed LGD", "EET, or 6 months, 12 months, then yearly"],
            ["HGD or T1a", "EMR or ESD plus ablation"],
          ],
        },
        {
          heading: "AJCC 8th T stage",
          columns: ["T", "Depth", "Treatment"],
          rows: [
            ["T1a", "Lamina propria or muscularis mucosae", "Endoscopic resection"],
            ["T1b", "Submucosa", "Surgery unless low-risk sm1"],
            ["T2-T3", "Muscularis propria or adventitia", "Neoadjuvant therapy plus surgery"],
            ["T4a", "Pleura, pericardium, azygos, diaphragm", "Resectable after neoadjuvant therapy"],
            ["T4b", "Aorta, vertebra, trachea", "Definitive chemoradiation"],
          ],
        },
      ],
      remember: [
        "**Barrett = 1 cm plus goblet cells**.",
        "**Prague describes, Seattle samples**: 4 quadrants every 2 cm.",
        "**Surveillance 5-3**: under 3 cm every 5 years, 3 cm or more every 3 years.",
        "**Resect the bump, burn the flat**.",
        "**India squamous mid-third; West adeno distal**.",
        "**CROSS for squamous, FLOT for adeno**.",
        "**N1 1-2, N2 3-6, N3 7 or more**.",
        "**ABCDEFG** squamous risks: achalasia, betel, corrosive, drinks, web, fruit lacking, genetic tylosis.",
      ],
    },
  },
};

export default revision;
