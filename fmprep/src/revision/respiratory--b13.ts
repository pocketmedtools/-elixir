import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "respiratory-cough-children-adults": {
    checked: "2026-10",
    updated: [
      "WHO AWaRe Antibiotic Book 2022 and AWaRe list 2023: no antibiotic for acute bronchitis or acute cough",
      "ACP/CDC 2016 high-value care advice still current: no tests or antibiotics unless pneumonia suspected",
      "NICE NG120 2019 (acute cough) and NG138 2019 (CRP thresholds 20 and 100 mg/L) still current",
      "ERS 2020 and BTS 2023 chronic cough statements: cough hypersensitivity; persistent cough over 8 weeks is chronic",
      "CDC 2024: pertussis resurgence; azithromycin 5 days, treat within 3 weeks (6 in infants), prophylaxis for high-risk contacts",
      "CDC/WHO 2023-24: Mycoplasma surge with high macrolide resistance in East Asia",
      "CDSCO December 2023: chlorpheniramine plus phenylephrine FDC not for children under 4 years; more FDC bans 2024",
      "DGHS October 2025 advisory: no cough and cold syrups under 2 years, generally not under 5",
      "NICE NG245 2024 (BTS/NICE/SIGN asthma): objective tests before calling recurrent bronchitis asthma",
    ],
    master: {
      heading: "Acute bronchitis and post-infectious cough - one-page answer",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Viral large-airway inflammation, cough up to 3 weeks (mean 18 days), no pneumonia, no chronic lung disease"],
        ["Duration cut-offs", "Adults: acute under 3, subacute 3-8, chronic over 8 weeks; children chronic over 4 weeks"],
        ["Cause", "Viral over 90%; bacterial under 10%: pertussis, Mycoplasma, Chlamydophila"],
        ["Mechanism", "Epithelial injury, TRPV1 cough hypersensitivity, mucus, transient hyperresponsiveness 6-8 weeks; green sputum is myeloperoxidase"],
        ["Rule out pneumonia", "Pulse over 100, RR over 24, temperature 38 C or more, focal signs, SpO2 under 94% - then CXR"],
        ["India rule", "Cough 2 weeks or more - sputum NAAT (CBNAAT/Truenat) under NTEP"],
        ["OPD treatment", "Explain 3-week course; paracetamol, fluids, honey over 1 year; dextromethorphan or guaifenesin optional; no codeine"],
        ["Antibiotics", "None for uncomplicated; only pneumonia, pertussis, very unwell or high risk; amoxicillin 500 mg 8-hourly or doxycycline 5 days"],
        ["Delayed prescription", "Use when uncertain or CRP 20-100 mg/L; cuts antibiotic use to about a third"],
        ["Post-infectious cough", "3-8 weeks, normal CXR; ipratropium, then ICS trial; prednisolone 30-40 mg short course only for severe paroxysms"],
        ["Pertussis", "Paroxysms, whoop, post-tussive vomiting; PCR; azithromycin 500 mg then 250 mg x 4 days; contacts prophylaxis"],
        ["Children", "IMNCI cough or cold - no antibiotic; no cough syrups under 2 (DGHS 2025); PBB - amoxicillin-clavulanate 2 weeks"],
        ["Follow-up", "Return if fever over 3-4 days, breathless, haemoptysis; over 8 weeks work up as chronic cough"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Adult with acute cough - is it simple bronchitis?",
        caption: "Vital signs and chest examination decide the antibiotic, not sputum colour.",
        steps: [
          { label: "Check pulse, RR, temperature, SpO2 and chest", detail: "Ask duration, TB symptoms, paroxysms, ACE inhibitor, smoking" },
          { label: "Any of pulse over 100, RR over 24, T 38 C, focal signs?", detail: "Or SpO2 under 94%, confusion", tone: "decision" },
          { label: "Yes: suspect pneumonia", detail: "CXR, CRP; treat per CURB-65 (see CAP topic)", tone: "warn" },
          { label: "No: acute bronchitis", detail: "No test, no antibiotic; explain about 3 weeks of cough", tone: "good" },
          { label: "High risk or uncertain?", detail: "CRP 20-100 mg/L: delayed prescription; over 100: antibiotic", tone: "decision" },
          { label: "Cough 2 weeks or more", detail: "Sputum NAAT for TB; think pertussis", tone: "warn" },
          { label: "Cough 3-8 weeks, normal CXR", detail: "Post-infectious cough; over 8 weeks work up as chronic" },
        ],
      },
      {
        kind: "ladder",
        heading: "Post-infectious cough - treatment ladder",
        caption: "Climb only if the cough troubles the patient; most settle by 8 weeks.",
        steps: [
          { label: "Reassure and remove drivers", detail: "Stop ACE inhibitor, stop smoking, treat post-nasal drip and reflux" },
          { label: "Inhaled ipratropium", detail: "20 mcg MDI, 2-4 puffs 4 times daily with spacer" },
          { label: "Inhaled corticosteroid trial", detail: "Budesonide 200-400 mcg twice daily for 2-4 weeks; stop if no effect" },
          { label: "Short oral prednisolone", detail: "30-40 mg daily about 5-7 days, severe paroxysms only", tone: "warn" },
          { label: "Central antitussive", detail: "Dextromethorphan if others fail; avoid codeine and montelukast" },
          { label: "Over 8 weeks: chronic cough work-up", detail: "CXR, spirometry, FeNO; refer if red flags", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Child with cough - which path?",
        root: "Count RR for a full minute and look for indrawing and danger signs",
        arms: [
          {
            label: "Danger sign or stridor in a calm child",
            tone: "warn",
            steps: ["Severe pneumonia or very severe disease", "First dose antibiotic, oxygen if SpO2 under 90%", "Refer urgently"],
          },
          {
            label: "Fast breathing or chest indrawing",
            tone: "decision",
            steps: ["IMNCI pneumonia", "Oral amoxicillin 40 mg/kg/dose twice daily for 5 days", "Review in 2-3 days"],
          },
          {
            label: "Cough or cold, normal breathing",
            tone: "good",
            steps: ["No antibiotic, no cough syrup under 2", "Honey only over 1 year; feeds and saline drops", "Return if fast breathing or cough over 14 days"],
          },
          {
            label: "Wet cough over 4 weeks, child well",
            steps: ["Exclude TB and foreign body", "PBB: amoxicillin-clavulanate for 2 weeks", "Not settled after 4 weeks: refer for CT and bronchoscopy"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Acute bronchitis** is cough up to 3 weeks with no pneumonia and no chronic lung disease.",
            "**Post-infectious cough** lasts 3-8 weeks after an infection with a normal chest X-ray.",
            "Adult cough: **acute under 3, subacute 3-8, chronic over 8 weeks**; children chronic over 4 weeks.",
            "Mean cough lasts **about 18 days**, but patients expect only 7-9 days.",
            "About **5% of adults** get acute bronchitis each year; peaks in winter.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Viruses cause over 90%**: rhinovirus, influenza, RSV, parainfluenza, coronaviruses, adenovirus.",
            "Bacteria under 10%: **pertussis, Mycoplasma, Chlamydophila** - beta-lactams do not cover them.",
            "**Pertussis** is found in 10-20% of adults with cough over 2 weeks.",
            "Prolonged cough risks: **smoking, biomass smoke, pollution, atopy, reflux, ACE inhibitor**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Virus strips ciliated epithelium and **exposes vagal sensory nerves**.",
            "**TRPV1 up-regulation** lowers the cough threshold: cough hypersensitivity.",
            "Transient **airway hyperresponsiveness** for 6-8 weeks explains wheeze and night cough.",
            "**Green sputum** comes from neutrophil myeloperoxidase, not from bacteria.",
            "**Pertussis toxin** causes lymphocytosis; late antibiotics do not shorten the cough.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Cold for a few days, then cough with **retrosternal burning**; low fever early only.",
            "**Pertussis**: paroxysms, whoop, post-tussive vomiting, well between bouts; infants get apnoea.",
            "Chest: scattered **rhonchi that clear on coughing**; no focal crackles or dullness.",
            "Pneumonia unlikely if **pulse, RR, temperature and chest are all normal**.",
            "In India, cough of **2 weeks or more** means presumptive TB.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No test** for typical acute bronchitis in a healthy adult.",
            "**Chest X-ray** if pneumonia suspected or cough over 3 weeks.",
            "**CRP point-of-care**: under 20 no antibiotic, 20-100 delayed, over 100 offer antibiotic.",
            "**Sputum NAAT** for cough 2 weeks or more under NTEP.",
            "**Pertussis PCR** on nasopharyngeal swab in the first 3-4 weeks.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Explain** the 3-week course and give safety-net advice; this is the main treatment.",
            "**No antibiotic**: it shortens cough by only half a day and adds side effects.",
            "Relief: **paracetamol, fluids, honey** over 1 year; dextromethorphan or guaifenesin optional in adults.",
            "**No codeine** and no routine salbutamol unless there is wheeze.",
            "Use a **delayed prescription** when unsure; it cuts use to about a third.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Antibiotic only for **pneumonia, pertussis, very unwell or high-risk** patients.",
            "Adults: **amoxicillin 500 mg 8-hourly** or doxycycline 200 mg then 100 mg, 5 days total.",
            "Post-infectious cough: **ipratropium**, then inhaled steroid trial for 2-4 weeks.",
            "**Prednisolone 30-40 mg** short course only for severe paroxysms.",
            "Pertussis: **azithromycin 500 mg then 250 mg** for 4 days; prophylaxis for household contacts.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Under 1 year**: never honey, because of infant botulism.",
            "**Under 2 years**: no cough syrups (DGHS 2025); no chlorpheniramine-phenylephrine FDC under 4.",
            "**PBB**: wet cough over 4 weeks in a well child; amoxicillin-clavulanate for 2 weeks.",
            "**Pregnancy**: honey and paracetamol safe; avoid codeine and doxycycline; Tdap at 27-36 weeks.",
            "**Elderly and comorbid**: lower threshold for X-ray, CRP and antibiotics.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Mechanical: **rib fracture, cough syncope, pneumothorax**, incontinence, subconjunctival haemorrhage.",
            "**Infant pertussis** risks apnoea, pneumonia, pulmonary hypertension and death; admit under 4 months.",
            "Red flags: **low SpO2, haemoptysis, weight loss**, stridor, smoker over 40 with changed cough.",
            "Unneeded antibiotics cause **diarrhoea, allergy labels, C. difficile and resistance**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Return if **fever over 3-4 days**, breathlessness, chest pain or haemoptysis.",
            "Cough **over 8 weeks** in adults or over 4 weeks in children: chronic cough work-up.",
            "Two bronchitis episodes a year: check **spirometry and FeNO** for asthma when well.",
            "Follow **ICMR antimicrobial guidelines and WHO AWaRe**: bronchitis needs no antibiotic.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for acute bronchitis, post-infectious cough and pertussis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500-1000 mg oral 6-hourly, max 4 g/day; child 15 mg/kg", "As needed", "Liver toxicity in overdose"],
            ["Honey", "2.5 / 5 / 10 mL at bedtime by age 1-5, 6-11, 12+ years", "Few nights", "Never under 1 year"],
            ["Dextromethorphan", "10-20 mg oral 4-hourly, max 120 mg/day", "Short course", "Serotonin syndrome with SSRIs; misuse"],
            ["Ipratropium MDI", "2-4 puffs (20 mcg each) 4 times daily", "1-3 weeks", "Dry mouth, urinary retention"],
            ["Budesonide inhaled", "200-400 mcg twice daily", "2-4 weeks trial", "Thrush, hoarseness"],
            ["Prednisolone", "30-40 mg oral daily", "About 5-7 days", "Hyperglycaemia; severe paroxysms only"],
            ["Amoxicillin", "500 mg oral 8-hourly", "5 days", "Rash, diarrhoea; only if indicated"],
            ["Azithromycin (pertussis)", "500 mg day 1, then 250 mg; child 10 then 5 mg/kg", "5 days", "QT prolongation, GI upset"],
            ["Amoxicillin-clavulanate (PBB)", "45 mg/kg/day oral in 2 doses", "2 weeks", "Diarrhoea, rash"],
          ],
        },
        {
          heading: "Acute bronchitis versus pneumonia versus pertussis",
          columns: ["Feature", "Acute bronchitis", "Pneumonia", "Pertussis"],
          rows: [
            ["Vital signs", "Normal", "Pulse over 100, RR over 24, fever", "Normal between bouts"],
            ["Chest", "Rhonchi clearing on cough", "Focal crackles, bronchial breathing", "Normal"],
            ["Cough", "Up to 3 weeks", "With fever and breathlessness", "Paroxysms, whoop, vomiting, up to 100 days"],
            ["Test", "None", "CXR infiltrate, CRP over 100", "Nasopharyngeal PCR, lymphocytosis"],
            ["Antibiotic", "No", "Yes", "Azithromycin if within 3 weeks"],
          ],
        },
        {
          heading: "Cough by duration",
          columns: ["Type", "Adults", "Children", "Think of"],
          rows: [
            ["Acute", "Under 3 weeks", "Under 2 weeks", "Viral URTI, bronchitis, pneumonia, exacerbation"],
            ["Subacute", "3-8 weeks", "2-4 weeks", "Post-infectious, pertussis, Mycoplasma, TB"],
            ["Chronic", "Over 8 weeks", "Over 4 weeks", "UACS, asthma, GERD, ACEi, TB; PBB in children"],
          ],
        },
      ],
      remember: [
        "**3-8-4**: acute under 3, chronic over 8 weeks in adults, over 4 weeks in children.",
        "**Green is not germs**: sputum colour does not justify antibiotics.",
        "**Normal vitals plus clear chest** means no X-ray and no antibiotic.",
        "**Two weeks of cough in India** means sputum NAAT for TB.",
        "**Pertussis window**: treat within 3 weeks, 6 weeks in infants and late pregnancy.",
        "**Honey, not codeine**; never honey under 1 year.",
        "**PBB**: well child, wet cough over 4 weeks, 2 weeks of amoxicillin-clavulanate.",
      ],
    },
  },
};

export default revision;
