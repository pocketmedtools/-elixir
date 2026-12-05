import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-care-of-bedridden": {
    checked: "2026-10",
    updated: [
      "IDSA 2025 complicated UTI guideline: CAUTI treated as complicated UTI; 7 days when response is prompt.",
      "SHEA/IDSA/APIC CAUTI Compendium 2022 update (published 2023): avoid catheters for incontinence, prefer external or intermittent catheters.",
      "NICE NG236 2023 stroke rehabilitation: positioning, contracture prevention and carer training before discharge.",
      "AGS Beers Criteria 2023: avoid anticholinergics, sedatives and antipsychotics in the frail bedbound.",
      "WHO ICOPE Handbook 2nd edition 2024: person-centred care plans and caregiver support in primary care.",
      "Ayushman Vay Vandana 2024: PM-JAY cover of Rs 5 lakh for every citizen aged 70 or over.",
    ],
    master: {
      heading: "Master revision table - Care of the bedridden patient at home",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Confined to bed most of the day, dependent for ADL; **Barthel 0-20**, ECOG 4; immobility is a geriatric giant."],
        ["Causes", "Stroke, dementia, hip fracture, Parkinson's, spinal cord injury, cancer, end-stage organ disease, frailty, sedatives."],
        ["Pathophysiology", "Muscle strength falls **1-1.5% a day**; contracture in 3 weeks; plasma volume falls 10-15%; Virchow triad; pressure over 32 mmHg."],
        ["Problems (system-wise)", "Skin, musculoskeletal, CVS (orthostasis, DVT/PE), chest (pneumonia), GI, GU (CAUTI, stones), mind (delirium, depression), caregiver."],
        ["Assessment", "Barthel, **Braden** (9 or less very high risk), swallow, MNA-SF, 4AT, GDS-15, Zarit for the caregiver; inspect every pressure point."],
        ["Pressure care", "Turn **2-hourly**, 30-degree tilt, head end 30 degrees or less, float heels, air mattress, barrier cream, no massage."],
        ["Contractures", "Passive ROM 10 repetitions 2-3 times daily; foot at 90 degrees; **no pillow under knees**; prone lying; support hemiplegic shoulder."],
        ["Catheter care", "Avoid for incontinence; 12-16 Fr, 10 mL water; closed drainage; bag below bladder; soap-and-water meatal care; no washouts."],
        ["CAUTI", "Do not treat asymptomatic bacteriuria; if symptomatic **change catheter**, culture from new one, 7 days antibiotics (IDSA 2025)."],
        ["Ryle's tube", "Check mark and **aspirate pH 5.5 or less**; X-ray if not; no whoosh test; sit 30-45 degrees; flush 30 mL; PEG beyond 4-6 weeks."],
        ["Nutrition", "30 kcal/kg, protein 1.0-1.5 g/kg, fluid 30 mL/kg; refeeding: 10-20 kcal/kg with thiamine; hand feeding in advanced dementia."],
        ["Drugs", "Lactulose or PEG, senna; baclofen 5 mg TDS (never stop abruptly); paracetamol max 3 g; LMWH only in acute illness."],
        ["Caregiver training", "Hand hygiene, turning, transfers, skin checks, catheter and tube care, exercises, danger signs, respite, schemes."],
        ["Programmes", "NPHCE home-based care via Ayushman Arogya Mandir; Ayushman Vay Vandana (70+); Rashtriya Vayoshri Yojana."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Checking a Ryle's tube before each feed",
        steps: [
          { label: "Check the length mark at the nostril", detail: "Has it moved since the last check?" },
          { label: "Aspirate with a 50 mL enteral syringe", detail: "Test on CE-marked pH paper", tone: "decision" },
          { label: "pH 5.5 or less", detail: "Gastric position confirmed; record pH and mark", tone: "good" },
          { label: "Sit up 30-45 degrees, flush 30 mL water", detail: "Bolus 200-300 mL over 15-30 min" },
          { label: "No aspirate or pH over 5.5", detail: "Wait 15-30 min, turn patient, try again", tone: "decision" },
          { label: "Still uncertain: do not feed", detail: "Chest X-ray or replace the tube; never the whoosh test", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Bladder management ladder in the bedbound patient",
        steps: [
          { label: "Timed toileting, bedpan or urinal, pads", detail: "Treat constipation; stop anticholinergics", tone: "good" },
          { label: "Condom (external) catheter", detail: "Men with incontinence but no retention" },
          { label: "Clean intermittent catheterisation", detail: "4-6 times daily; volume under 400-500 mL" },
          { label: "Indwelling urethral catheter", detail: "12-16 Fr, 10 mL water, closed drainage; review need every visit", tone: "decision" },
          { label: "Suprapubic catheter", detail: "Long-term need, urethral trauma, recurrent blockage", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Fever in a catheterised bedbound patient",
        columns: ["Feature", "True CAUTI", "Asymptomatic bacteriuria", "Other source"],
        rows: [
          ["Symptoms", "Fever, rigors, delirium, flank pain", "None", "Cough, wound pus, calf pain"],
          ["Urine culture", "Positive from a new catheter", "Positive", "May be positive (colonised)"],
          ["Action", "Change catheter, antibiotics 7 days", "No antibiotics", "Treat the actual source"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **bedridden patient** is confined to bed most of the day and depends on others for basic ADL.",
            "Functionally this is **Barthel Index 0-20** or ECOG 4.",
            "**Immobility** is a geriatric giant and causes a predictable multi-system cascade.",
            "LASI 2017-18: about **24% of Indians aged 60+** have at least one ADL limitation.",
            "Most care in India is given **at home by family**, usually women.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Commonest causes: **stroke**, advanced dementia, hip fracture, Parkinson's disease, spinal cord injury.",
            "Also cancer, end-stage heart, lung, kidney or liver disease, and frailty after acute illness.",
            "**Iatrogenic** causes: sedatives, restraints, catheters and drips that tether the patient.",
            "Complication risk rises with incontinence, malnutrition, diabetes, poor sensation and an **untrained caregiver**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Bed rest loses about **1-1.5% of muscle strength per day**.",
            "A muscle kept shortened forms a **contracture within about 3 weeks**.",
            "Plasma volume falls 10-15%, so **orthostatic hypotension** appears on first sitting up.",
            "**Virchow triad** of stasis, injury and hypercoagulability causes DVT and PE.",
            "Pressure above **32 mmHg** over bone causes ischaemia within about 2 hours.",
            "Supine posture and weak cough cause **atelectasis and aspiration pneumonia**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "List problems **system-wise**: skin, musculoskeletal, CVS, chest, GI, GU, mind, social.",
            "**Barthel Index**: 0-20 total, 21-60 severe, 61-90 moderate, 91-99 slight dependence.",
            "**Braden score**: 15-18 mild, 13-14 moderate, 10-12 high, 9 or less very high risk.",
            "**Modified Ashworth Scale** grades spasticity from 0 to 4.",
            "**Zarit Burden Interview** (0-88): 21-40 mild-moderate, 61 or more severe caregiver burden.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about swallowing, feeds, catheter dates, bowels, skin and pain at every visit.",
            "Infection may show only as **drowsiness, poor feeding or new incontinence**, without fever.",
            "Examine **every pressure point**, including under the Ryle's tube and catheter.",
            "Non-blanching redness is **stage 1 pressure injury**; maroon intact skin suggests deep tissue injury.",
            "Measure joint ranges, look for calf swelling, a full bladder and do a **PR for impaction**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Investigate only to answer a clinical question; there is no routine profile.",
            "Deterioration: CBC, sodium, creatinine, glucose and calcium.",
            "Send urine culture **only with systemic symptoms**; take it from a new catheter.",
            "Ryle's tube: **aspirate pH 5.5 or less** confirms; else chest X-ray before feeding.",
            "Suspected DVT: **compression ultrasound**; D-dimer is unhelpful in the bedbound elderly.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Turn every 2 hours** with a 30-degree tilt; float the heels; keep head end at 30 degrees or less.",
            "**Passive ROM** 10 repetitions, 2-3 times daily; feet at 90 degrees; no pillow under knees.",
            "Catheter: **closed drainage**, bag below bladder, daily soap-and-water meatal care, no washouts.",
            "Ryle's feeds: sit up 30-45 degrees, **200-300 mL** every 3-4 hours, flush 30 mL water.",
            "Targets: **30 kcal/kg**, protein 1.0-1.5 g/kg and fluid 30 mL/kg per day.",
            "Sit the patient out of bed daily, and brush teeth twice a day to cut pneumonia.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Feeding tube needed beyond **4-6 weeks**: plan a PEG.",
            "**Advanced dementia**: careful hand feeding; a tube does not prevent aspiration.",
            "Recurrent catheter blockage or long-term need: consider a **suprapubic catheter**.",
            "Focal spasticity not helped by stretching and baclofen: refer for **botulinum toxin**.",
            "Train the **caregiver** with return demonstration; plan respite and burden screening.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Fever, rigors or new confusion with a catheter suggests **urosepsis**.",
            "Coughing or breathlessness during a feed means **stop the feed** and review urgently.",
            "Sudden breathlessness with a clear chest suggests **pulmonary embolism**.",
            "No urine for 6-8 hours, an infected deep sore or sodium over 150 needs admission.",
            "A caregiver who cannot cope, or unexplained injuries, needs a **social and safeguarding** response.",
          ],
        },
        {
          title: "Referral, follow-up and latest updates",
          points: [
            "Review every **2-4 weeks** when stable; record Braden, skin, weight, joint ranges and tube dates.",
            "**NPHCE** provides home-based care through ASHAs and CHOs at Ayushman Arogya Mandir.",
            "**Ayushman Vay Vandana (2024)** covers every citizen aged 70+ for Rs 5 lakh a year.",
            "**IDSA 2025**: CAUTI is a complicated UTI; 7 days of antibiotics if response is prompt.",
            "**SHEA 2022 update**: avoid catheters for incontinence; prefer external or intermittent catheters.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used in the bedridden patient",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lactulose", "15-30 mL orally at night", "Long-term, titrate to soft stool", "Bloating; works in 1-2 days"],
            ["Polyethylene glycol", "17 g in water daily", "Long-term", "Needs adequate fluid"],
            ["Senna", "7.5-15 mg orally at bedtime", "Regular with opioids", "Cramps; avoid in obstruction"],
            ["Baclofen", "5 mg two or three times daily", "Increase 5 mg every 3 days, max 80 mg/day", "Drowsiness, confusion; never stop abruptly; reduce in CKD"],
            ["Enoxaparin", "40 mg SC daily", "Acute illness or after hip surgery only", "Bleeding; 20 mg if CrCl under 30"],
            ["Ceftriaxone (CAUTI)", "1 g IV daily", "7 days total if prompt response", "Allergy, C. difficile"],
            ["Paracetamol", "500 mg-1 g orally 6-8 hourly", "As needed", "Max 3 g/day in the frail"],
          ],
        },
        {
          heading: "Problems of the bedridden patient and prevention",
          columns: ["System", "Problem", "Prevention"],
          rows: [
            ["Skin", "Pressure injury", "2-hourly turns, air mattress, float heels, barrier cream"],
            ["Joints and muscles", "Contractures, wasting", "Passive ROM, foot at 90 degrees, sit out daily"],
            ["Veins", "DVT, PE", "Calf exercises, early mobilisation, LMWH in acute illness"],
            ["Chest", "Aspiration and hypostatic pneumonia", "Head-up feeds, position changes, oral care"],
            ["Bowel", "Constipation, impaction", "Fluids, fibre, laxatives, PR check"],
            ["Bladder", "CAUTI, retention, stones", "Avoid catheter, closed drainage, fluids"],
            ["Mind", "Delirium, depression", "Orientation, aids, daylight, company"],
          ],
        },
        {
          heading: "Catheter options",
          columns: ["Method", "Best for", "Main problem"],
          rows: [
            ["Condom catheter", "Incontinent men without retention", "Skin maceration, slips off"],
            ["Clean intermittent catheterisation", "Neurogenic bladder, spinal injury", "Needs trained person 4-6 times daily"],
            ["Indwelling urethral", "Retention, healing perineal sore, end of life", "CAUTI, encrustation, trauma"],
            ["Suprapubic", "Long-term need, urethral damage", "Needs a procedure"],
          ],
        },
      ],
      remember: [
        "**SCRUB-PD**: Skin, Contractures, Respiratory, Urinary, Bowel, Psych, DVT - the hazards of immobility.",
        "Ryle's tube: **pH 5.5 or less** or X-ray; the whoosh test is obsolete.",
        "**Treat the patient, not the urine culture** in a catheterised patient.",
        "Catheter in over **2 weeks**: change it before taking the urine sample.",
        "**No pillow under the knees, feet at 90 degrees.**",
        "Diarrhoea in the bedbound is **impaction until PR proves otherwise**.",
        "Tube beyond **4-6 weeks**: PEG; advanced dementia: hand feeding.",
        "The **caregiver is the second patient**.",
      ],
    },
  },
};

export default revision;
