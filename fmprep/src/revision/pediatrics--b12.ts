import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-childhood-vomiting-gerd": {
    checked: "2026-10",
    updated: [
      "NASPGHAN-ESPGHAN paediatric GERD guideline (2018) still current: no PPI for crying or regurgitation alone, no routine prokinetics.",
      "ESPGHAN CMPA position paper (2024): elimination then re-challenge; avoid over-diagnosis in regurgitating infants.",
      "WAO DRACMA update (2023-2024): evidence-graded CMPA diagnosis and formula choice.",
      "Ranitidine withdrawn worldwide (2020); famotidine is the H2 blocker used now.",
      "AAP Safe Sleep policy (2022): supine sleep, no inclined sleepers, no positioning for reflux during sleep.",
      "NICE NG1 (updated 2019): stepwise feed review, thickeners, alginate, then acid suppression.",
    ],
    master: {
      heading: "Master revision table - Vomiting and reflux in infants",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definitions", "**GER**: physiological reflux, effortless regurgitation. **GERD**: troublesome symptoms or complications. **Vomiting**: forceful expulsion."],
        ["Epidemiology", "About **2/3 of 4-month-olds** regurgitate daily; **90-95% resolve by 12-18 months**. IHPS **2-4/1000**, male:female **4-5:1**."],
        ["Mechanism", "**TLESR** triggered by gastric distension; large liquid volume, supine posture, short oesophagus."],
        ["Classify vomit", "By **colour** (bilious = below ampulla), **force** (projectile), **age** (2-8 weeks IHPS; after 6 months not physiological)."],
        ["History", "Feed volume (normal about **150 mL/kg/day**), technique, growth, fever, blood, stool, fontanelle, family atopy."],
        ["Examination", "Growth chart, hydration, **olive**, **visible peristalsis left to right**, fontanelle, hernial orifices, dysmorphism."],
        ["IHPS biochemistry", "**Hypochloraemic hypokalaemic metabolic alkalosis**, **paradoxical aciduria**, jaundice in 2-5%."],
        ["Investigations", "GER: none. IHPS: **USG muscle 3 mm or more, length 15 mm or more**. Bilious: **upper GI contrast**. GERD: pH-impedance, endoscopy."],
        ["OPD treatment", "Reassure; correct overfeeding; smaller frequent feeds; thickened feeds; **2-4 week CMPA trial**; alginate 1-2 weeks; supine sleep."],
        ["Acid suppression", "**Omeprazole 1 mg/kg/day for 4-8 weeks** only for oesophagitis or GERD with faltering growth; **no prokinetics**."],
        ["IHPS treatment", "**Medical emergency first**: saline bolus, 0.9% saline + 5% dextrose, KCl after urine; Cl above 100, HCO3 below 28-30; then **Ramstedt pyloromyotomy**."],
        ["Red flags", "**Bilious vomit**, haematemesis, projectile at 2-8 weeks, bulging fontanelle, distension, fever with lethargy, onset after 6 months."],
        ["Complications", "Oesophagitis, stricture, aspiration, faltering growth; PPI harms (infection, fractures); volvulus loses the midgut."],
        ["Latest", "**NASPGHAN-ESPGHAN 2018**, **ESPGHAN CMPA 2024**, **AAP Safe Sleep 2022**, ranitidine withdrawn 2020."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "The vomiting infant - first decisions",
        steps: [
          { label: "Is the vomit bilious or bloody?", tone: "decision", detail: "Green vomit = volvulus until proven otherwise" },
          { label: "Bilious: urgent contrast study and surgery", tone: "warn", detail: "Same day; do not wait" },
          { label: "Projectile non-bilious at 2-8 weeks?", tone: "decision", detail: "Test feed for olive and peristalsis" },
          { label: "Suspected IHPS: ultrasound and electrolytes", tone: "warn", detail: "Muscle 3 mm or more, length 15 mm or more" },
          { label: "Effortless regurgitation, thriving baby?", tone: "decision", detail: "Check growth chart and urine" },
          { label: "Physiological GER: reassure and review growth", tone: "good", detail: "Resolves by 12-18 months" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stepwise management of infant reflux",
        steps: [
          { label: "Reassure and review feeds", detail: "Correct overfeeding (about 150 mL/kg/day)" },
          { label: "Smaller, more frequent feeds", detail: "Burp, keep upright after feeds" },
          { label: "Thickened or anti-regurgitation formula", detail: "No xanthan gum in preterms" },
          { label: "2-4 week cow's milk-free trial", tone: "decision", detail: "EHF or maternal elimination; then re-challenge" },
          { label: "Alginate trial 1-2 weeks", detail: "Stop if no benefit" },
          { label: "PPI 1 mg/kg/day for 4-8 weeks", tone: "warn", detail: "Only for oesophagitis or faltering growth" },
          { label: "Refer: pH-impedance, endoscopy, fundoplication", tone: "warn", detail: "Refractory or life-threatening GERD" },
        ],
      },
      {
        kind: "compare",
        heading: "Pyloric stenosis versus salt-wasting CAH",
        columns: ["Feature", "Pyloric stenosis", "Salt-wasting CAH"],
        rows: [
          ["Age", "2-8 weeks", "1-3 weeks"],
          ["Sex", "Mainly boys", "Girls may have ambiguous genitalia"],
          ["Sodium", "Normal or low", "Low"],
          ["Potassium", "Low", "High"],
          ["Acid-base", "Metabolic alkalosis", "Metabolic acidosis"],
          ["Key test", "Pyloric ultrasound", "17-OH progesterone"],
          ["Treatment", "Fluids, then pyloromyotomy", "Saline, hydrocortisone, fludrocortisone"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**GER** is normal passage of stomach contents into the oesophagus, often with regurgitation.",
            "**GERD** is reflux causing troublesome symptoms or complications.",
            "About **two thirds** of 4-month-olds regurgitate daily; 90-95% stop by 12-18 months.",
            "**IHPS** affects 2-4 per 1000 births, mostly first-born boys.",
            "**Bilious vomiting** means malrotation with volvulus until proven otherwise.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Overfeeding** is common; normal formula intake is about 150 mL/kg/day.",
            "**CMPA** mimics GERD; look for eczema, blood in stool or family atopy.",
            "Severe GERD risk: **cerebral palsy**, repaired oesophageal atresia, cystic fibrosis, prematurity.",
            "IHPS risk: male, first-born, family history, **erythromycin in first 2 weeks**.",
            "Other causes: UTI, sepsis, meningitis, raised ICP, CAH, metabolic disease, hernia.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Reflux happens through **transient LES relaxation** triggered by a full stomach.",
            "Infants take large liquid volumes, lie flat and have a short oesophagus.",
            "Milk buffers acid, so most infant reflux is **weakly acidic**; PPIs rarely help.",
            "IHPS: thick pyloric muscle with low **nitric oxide synthase** narrows the outlet.",
            "Loss of HCl causes **hypochloraemic hypokalaemic alkalosis**.",
            "Aldosterone swaps sodium for H+ and K+, giving **paradoxical aciduria**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Happy spitter**: effortless regurgitation, content baby, normal growth.",
            "GERD: irritability, **feed refusal**, arching, cough, wheeze, poor weight gain.",
            "**Sandifer syndrome**: back arching and neck twisting with reflux, mistaken for seizures.",
            "IHPS: **projectile non-bilious vomiting at 2-8 weeks**, baby hungry after vomiting.",
            "Late IHPS: weight loss, dehydration, starvation stools, jaundice.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Plot weight, length and head size on the **WHO growth chart**.",
            "Assess hydration, fontanelle and urine output.",
            "Test feed: **visible peristalsis left to right** and a palpable **olive**.",
            "Check hernial orifices, genitalia and look for dysmorphism.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Physiological GER needs **no tests**.",
            "**Urine culture** in any vomiting infant with poor weight gain or fever.",
            "IHPS ultrasound: **muscle 3 mm or more, length 15 mm or more**.",
            "Bilious vomiting: **upper GI contrast** shows DJ flexure right of midline.",
            "GERD when unclear: **pH-impedance** and endoscopy with biopsy.",
            "An empiric PPI trial is **not** a diagnostic test in infants.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Reassure, review feeds and correct **overfeeding**.",
            "Smaller frequent feeds, then **thickened feeds**.",
            "Try a **2-4 week cow's milk-free** trial, then re-challenge.",
            "Alginate for 1-2 weeks; stop if no benefit.",
            "Always sleep **supine**; no wedges or inclined sleepers.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Omeprazole 1 mg/kg/day** for 4-8 weeks only for oesophagitis or faltering growth.",
            "Do **not** use domperidone or metoclopramide routinely.",
            "IHPS: correct fluids first with 0.9% saline plus 5% dextrose and KCl after urine.",
            "Operate when **chloride above 100** and bicarbonate below 28-30 mmol/L.",
            "**Ramstedt pyloromyotomy** splits muscle and leaves mucosa intact.",
            "Fundoplication only for refractory life-threatening GERD, mostly in neurological impairment.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Red flags: **bilious or bloody vomit**, projectile vomiting, bulging fontanelle, distension.",
            "Onset **after 6 months** or persistence after 18 months is not physiological.",
            "GERD complications: oesophagitis, stricture, aspiration pneumonia, faltering growth.",
            "PPIs raise risk of **gastroenteritis, pneumonia and fractures**.",
            "Missed volvulus can destroy the whole midgut within hours.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NASPGHAN-ESPGHAN 2018**: no acid suppression for crying or regurgitation alone.",
            "**ESPGHAN CMPA 2024**: confirm by elimination then re-challenge.",
            "**Ranitidine withdrawn in 2020**; famotidine is used instead.",
            "**AAP Safe Sleep 2022**: no positional therapy for reflux during sleep.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in infant reflux and pyloric stenosis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Alginate (infant Gaviscon)", "Sachet with feeds, by weight, oral", "1-2 week trial", "Constipation, sodium load; not with thickeners"],
            ["Omeprazole", "About 1 mg/kg once daily, oral", "4-8 weeks", "Infections, fractures; avoid in preterms"],
            ["Famotidine", "About 0.5 mg/kg twice daily, oral", "2-4 weeks", "Headache, tachyphylaxis; reduce in renal failure"],
            ["Extensively hydrolysed formula", "Replaces usual formula, oral", "2-4 weeks then re-challenge", "Cost, taste"],
            ["0.9% saline bolus", "10-20 mL/kg IV", "Repeat after review", "For shock in IHPS"],
            ["0.9% saline + 5% dextrose + KCl", "Maintenance plus deficit IV; KCl about 20 mmol/L after urine", "Until Cl above 100, HCO3 below 28-30", "Recheck electrolytes 6-12 hourly"],
          ],
        },
        {
          heading: "GER versus GERD versus IHPS",
          columns: ["Feature", "GER", "GERD", "IHPS"],
          rows: [
            ["Age", "Weeks to 12-18 months", "Any age", "2-8 weeks"],
            ["Vomit", "Effortless", "With distress", "Projectile, non-bilious"],
            ["Baby", "Happy, thriving", "Irritable, feed refusal", "Hungry, then dehydrated"],
            ["Test", "None", "pH-impedance, endoscopy", "Ultrasound, electrolytes"],
            ["Treatment", "Reassurance", "Feed steps, CMPA trial, PPI if oesophagitis", "Fluids, then pyloromyotomy"],
          ],
        },
        {
          heading: "Differential diagnosis of infant vomiting",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Overfeeding", "Over 150 mL/kg/day, thriving", "Feed history"],
            ["CMPA", "Eczema, blood in stool", "Elimination and re-challenge"],
            ["Malrotation with volvulus", "Sudden bilious vomiting", "Upper GI contrast"],
            ["UTI or sepsis", "Fever, poor feeding", "Urine and blood culture"],
            ["Raised ICP", "Bulging fontanelle, large head", "Cranial ultrasound or CT"],
            ["Salt-wasting CAH", "Low Na, high K, acidosis", "17-OH progesterone"],
          ],
        },
      ],
      remember: [
        "**Happy spitter**: reassure, do not medicate.",
        "**Green vomit = volvulus** until proven otherwise.",
        "IHPS: **first-born boy, 3-6 weeks, hungry vomiter, olive**.",
        "Ultrasound **3 and 15**: muscle 3 mm, length 15 mm.",
        "IHPS is a **medical emergency first**; fix chloride before surgery.",
        "IHPS gives **alkalosis**, CAH gives **acidosis with high potassium**.",
        "**Erythromycin in week 1-2** raises IHPS risk.",
      ],
    },
  },
};

export default revision;
