import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-constipation-elderly": {
    checked: "2026-10",
    updated: [
      "AGA-ACG 2023 chronic idiopathic constipation guideline: strong for PEG, bisacodyl, picosulfate, prucalopride, linaclotide, plecanatide",
      "BSG 2024 chronic constipation guideline: stepwise laxatives, then physiology testing and biofeedback",
      "British Dietetic Association 2025: psyllium about 10 g/day for 4 weeks, kiwifruit, rye bread, mineral water",
      "ASCRS 2023 faecal incontinence guideline: fibre, loperamide, biofeedback first; sacral neuromodulation first surgical option",
      "AGS Beers 2023: avoid oral mineral oil; avoid strong anticholinergics in chronic constipation",
      "STOPP/START v3 2023: opioid without laxative flagged",
    ],
    master: {
      heading: "Constipation and faecal incontinence in the elderly - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Rome IV: 2+ of straining, hard stools, incomplete evacuation, blockage, manual help (over 25%) or under 3 stools/week; 3 months, onset 6 months. FI: recurrent uncontrolled stool for 3 months"],
        ["Epidemiology", "Constipation 15-30% of community elders, over half in nursing homes; FI 7-15% community, about half in nursing homes; Indian consensus 2018: frequency-only definition under-diagnoses"],
        ["Causes", "Mostly secondary: drugs (opioids, anticholinergics, verapamil, iron, calcium), hypothyroidism, hypercalcaemia, Parkinson's, stroke, dementia, cancer, immobility"],
        ["Mechanism", "Normal-transit, slow-transit, dyssynergic defecation; impaction relaxes internal sphincter and causes overflow"],
        ["FI types", "Overflow, passive, urge, seepage, functional, diarrhoea-associated; Wexner score 0-20"],
        ["History", "What patient means, Bristol type, laxatives incl. ayurvedic, full drug review, alarm features, obstetric history, toilet access"],
        ["Examination", "Faecal masses, perineum, anal wink, DRE with squeeze and bear-down; empty rectum does not exclude impaction"],
        ["Investigations", "CBC, glucose, calcium, K, creatinine, TSH; colonoscopy for alarm features; manometry + balloon expulsion (over 1 min abnormal); Sitz markers (6+ of 24 on day 5)"],
        ["OPD - constipation", "Stop culprit drugs; toilet after breakfast, footstool; psyllium if mobile; macrogol 17 g; add senna/bisacodyl; prucalopride 1 mg if over 65; biofeedback for dyssynergia"],
        ["OPD - FI", "Clear impaction first; psyllium; loperamide 2 mg before meals (max 16 mg); prompted toileting; pelvic floor training; barrier cream"],
        ["IPD", "Suppository, oil enema, manual disimpaction; macrogol 8 sachets/day up to 3 days; no phosphate enema in CKD; volvulus detorsion; Ogilvie neostigmine 2 mg IV"],
        ["Special groups", "Opioids: stimulant + osmotic, no bulk; CKD: no magnesium below eGFR 30; Parkinson's: macrogol; dementia: bowel chart"],
        ["Red flags", "Bleeding, anaemia, weight loss, new onset after 50, obstruction, peritonism, cauda equina signs"],
        ["Latest", "AGA-ACG 2023, BSG 2024, BDA 2025, ASCRS FI 2023, Beers 2023; Rome IV still operative"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of constipation in an older person",
        steps: [
          { label: "Clarify the complaint", detail: "Bristol type, frequency, straining, manual help, 2-week bowel diary" },
          { label: "Alarm features?", detail: "Bleeding, anaemia, weight loss, new onset after 50, mass", tone: "decision" },
          { label: "Yes: FIT, CBC and colonoscopy", detail: "Urgent referral pathway", tone: "warn" },
          { label: "No: drug review and basic bloods", detail: "CBC, glucose, calcium, potassium, creatinine, TSH" },
          { label: "DRE with squeeze and bear-down", detail: "Impaction, mass, tone, dyssynergia" },
          { label: "Trial of stepped laxatives 4-6 weeks", detail: "Lifestyle, osmotic, then stimulant" },
          { label: "Refractory: manometry and balloon expulsion", detail: "Over 1 minute suggests dyssynergia", tone: "decision" },
          { label: "Normal outlet: Sitz marker study", detail: "6 or more of 24 retained on day 5 = slow transit", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Laxative ladder in the elderly",
        caption: "Step up every 2-4 weeks; step down once stools are Bristol 3-4",
        steps: [
          { label: "Remove causes", detail: "Stop anticholinergics, verapamil; alternate-day iron; treat thyroid, calcium" },
          { label: "Lifestyle", detail: "Toilet after breakfast, footstool, fibre 25-30 g, fluid 1.5-2 L, walking" },
          { label: "Bulk agent if mobile", detail: "Ispaghula 3.5 g once or twice daily; not in bedbound or opioid users", tone: "warn" },
          { label: "Osmotic", detail: "Macrogol 17 g daily or lactulose 15 mL once or twice daily" },
          { label: "Add stimulant", detail: "Senna 7.5-15 mg or bisacodyl 5-10 mg at night; suppository for outlet" },
          { label: "Prokinetic or secretagogue", detail: "Prucalopride 1 mg over 65; lubiprostone 24 micrograms twice daily" },
          { label: "Specialist", detail: "Biofeedback for dyssynergia; surgery rarely", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Faecal incontinence in the elderly - type decides treatment",
        root: "Older person with faecal incontinence: DRE first",
        arms: [
          { label: "Overflow (impaction)", tone: "warn", steps: ["Loaded rectum or colon", "Disimpact, then macrogol", "Never loperamide"] },
          { label: "Diarrhoea-associated", steps: ["Stop excess laxatives", "C. difficile toxin if antibiotics", "Treat cause"] },
          { label: "Passive or urge", steps: ["Psyllium to firm stool", "Loperamide 2 mg before meals", "Pelvic floor training, biofeedback", "SNM if refractory"] },
          { label: "Functional", tone: "good", steps: ["Dementia or immobility", "Prompted toileting after meals", "Commode, easy clothing"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Rome IV constipation**: 2 or more of straining, hard stools, incomplete emptying, blockage, manual help, or under 3 stools weekly.",
            "Symptoms for **3 months**, onset at least 6 months before diagnosis; each symptom in over 25% of motions.",
            "**Faecal incontinence**: recurrent uncontrolled passage of stool for at least 3 months.",
            "Constipation affects **15-30% of community elders** and over half of nursing-home residents.",
            "FI affects **7-15% of community elders** and about half in nursing homes; few tell a doctor.",
            "**Indian consensus 2018**: Indians pass more frequent stools, so judge by straining and hard stools, not frequency.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Mostly **secondary**: ageing alone barely slows transit in healthy active elders.",
            "**Drugs**: opioids, anticholinergics, verapamil, iron, calcium, aluminium antacids, antipsychotics, GLP-1 agonists.",
            "**Metabolic**: hypothyroidism, hypercalcaemia, hypokalaemia, diabetes, dehydration.",
            "**Neurological**: Parkinson's, stroke, dementia, spinal cord and cauda equina disease.",
            "FI: **impaction with overflow** is commonest; also obstetric sphincter injury, neuropathy, dementia, diarrhoea.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Ageing reduces enteric neurons and **interstitial cells of Cajal**, slowing transit.",
            "**Internal sphincter** gives most resting tone; external sphincter gives voluntary squeeze.",
            "Three mechanisms: **normal-transit, slow-transit and dyssynergic defecation**.",
            "Impaction stretches the rectum, relaxes the internal sphincter, and liquid stool leaks around it.",
            "Opioids act on gut mu-receptors; **no tolerance** develops to constipation.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Ask what the patient means; record **Bristol type** and laxatives, including Triphala and herbal churans.",
            "Atypical: **delirium**, agitation, falls, anorexia, urinary retention and 'diarrhoea' from overflow.",
            "Ask directly about FI: urgency or passive leak, pads, flatus, effect on outings.",
            "**DRE** checks impaction, mass, tone, squeeze, and paradoxical contraction on bearing down.",
            "An **empty rectum** does not exclude high impaction; X-ray if the abdomen is loaded.",
            "Absent **anal wink** with saddle anaesthesia means cauda equina; urgent MRI.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Basic bloods: **CBC, glucose, calcium, potassium, creatinine, TSH**.",
            "**Colonoscopy** for bleeding, anaemia, weight loss or new onset after 50.",
            "**Balloon expulsion** over 1 minute suggests dyssynergia; confirm with anorectal manometry.",
            "**Sitz markers**: 6 or more of 24 retained on day 5 means slow transit.",
            "FI work-up: endoanal ultrasound for sphincter defect; stool C. difficile toxin if diarrhoea.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "First **stop or swap constipating drugs**; give iron on alternate days.",
            "Toilet after breakfast for the **gastrocolic reflex**; footstool so knees are above hips.",
            "Fibre 25-30 g daily, **kiwifruit**, fluid 1.5-2 L unless restricted, daily walking.",
            "**Psyllium** only if mobile and drinking well; avoid in bedbound and opioid users.",
            "**Macrogol 17 g daily** is the workhorse osmotic laxative in frail elders.",
            "Add **senna 7.5-15 mg** or bisacodyl 5-10 mg at night if still hard or infrequent.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Prucalopride 1 mg daily** if over 65, increase to 2 mg if needed; 1 mg if eGFR under 30.",
            "Lubiprostone 24 micrograms twice daily with food is an alternative secretagogue.",
            "**Biofeedback** for dyssynergic defecation; laxatives alone fail.",
            "FI: clear impaction, **psyllium**, loperamide 2 mg before meals, maximum 16 mg daily.",
            "FI: **prompted toileting**, pelvic floor training, barrier cream, pads or anal plug.",
            "Refractory FI: **sacral neuromodulation**; sphincteroplasty for anterior defect (ASCRS 2023).",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Rectal impaction: suppository or **oil retention enema**, then manual disimpaction with analgesia.",
            "High impaction: **macrogol 8 sachets** in 1 litre within 6 hours daily, up to 3 days.",
            "**No phosphate enemas** in CKD, heart failure, dehydration or frailty.",
            "Sigmoid volvulus: **coffee-bean sign**; endoscopic detorsion, then elective resection.",
            "Ogilvie: decompress, correct electrolytes; **neostigmine 2 mg IV** with monitoring if caecum over 10-12 cm.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Opioids**: stimulant plus osmotic from day 1; no bulk; methylnaltrexone if refractory.",
            "**CKD**: avoid magnesium below eGFR 30 and phosphate enemas; macrogol is safe.",
            "**Parkinson's**: macrogol works; avoid trihexyphenidyl.",
            "**Dementia and bedbound**: bowel chart, scheduled toileting, macrogol rather than bulk.",
            "**Tube feeds**: check overflow, C. difficile and sorbitol in syrups before blaming the feed.",
          ],
        },
        {
          title: "Complications, red flags and follow-up",
          points: [
            "Impaction causes **delirium, urinary retention**, overflow FI and stercoral perforation.",
            "Red flags: **bleeding, anaemia, weight loss**, new onset after 50, obstruction, peritonism.",
            "FI causes dermatitis, pressure ulcers, isolation and **nursing-home admission**.",
            "Review at **2-4 weeks**; step down laxatives; check potassium and creatinine in the frail.",
            "Refer after failure of **2 laxative classes**, or for FI not better in 3 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Laxatives and anti-diarrhoeals in older adults",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ispaghula (psyllium)", "3.5 g oral once or twice daily with water", "Judge at 4 weeks", "Bloating; impaction if low fluid or bedbound"],
            ["Macrogol (PEG 3350)", "17 g oral once daily in 200-250 mL", "Long-term; impaction 8 sachets/day up to 3 days", "Bloating; safe in CKD and heart failure"],
            ["Lactulose", "15 mL oral once or twice daily", "Onset 48 hours", "Flatulence, cramps"],
            ["Senna", "7.5-15 mg oral at night", "Long-term safe", "Cramps; melanosis coli harmless"],
            ["Bisacodyl", "5-10 mg oral at night; 10 mg suppository", "As needed or regular", "Cramps, hypokalaemia with overuse"],
            ["Prucalopride", "1 mg oral daily over 65 (max 2 mg)", "Review at 4 weeks", "Headache, nausea; 1 mg if eGFR under 30"],
            ["Loperamide (FI)", "2 mg oral before meals or outings", "Titrate; max 16 mg/day", "Never in overflow or C. difficile"],
            ["Methylnaltrexone", "8-12 mg SC alternate days by weight", "With ongoing opioids", "Pain; contraindicated in obstruction"],
          ],
        },
        {
          heading: "Mechanisms of chronic constipation",
          columns: ["Type", "Clue", "Test", "Treatment"],
          rows: [
            ["Normal-transit", "Hard stools, responds to laxatives", "Normal tests", "Fibre, macrogol"],
            ["Slow-transit", "No urge, infrequent, Bristol 1-2", "Sitz markers 6+ of 24 on day 5", "Osmotic plus stimulant, prucalopride"],
            ["Dyssynergic", "Straining, manual help, incomplete emptying", "Balloon expulsion over 1 minute, manometry", "Biofeedback"],
            ["Secondary", "New drug, new onset after 50", "Drug review, bloods, colonoscopy", "Treat cause"],
          ],
        },
        {
          heading: "Types of faecal incontinence",
          columns: ["Type", "Mechanism", "First-line"],
          rows: [
            ["Overflow", "Impaction; liquid leaks around it", "Disimpact, macrogol"],
            ["Passive", "Internal sphincter or neuropathy", "Psyllium, loperamide, anal plug"],
            ["Urge", "External sphincter, obstetric tear", "Loperamide, biofeedback, SNM"],
            ["Functional", "Cannot reach toilet: dementia, immobility", "Prompted toileting, commode"],
            ["Diarrhoea-associated", "Laxative excess, C. difficile, tube feeds", "Treat cause"],
          ],
        },
      ],
      remember: [
        "**'Diarrhoea' in a frail elder is overflow** until a rectal examination says otherwise.",
        "The **drug list** is the first investigation in elderly constipation.",
        "**DOPED** causes: Drugs, Obstruction, Pain, Endocrine, Depression/Dementia/Dehydration.",
        "**No bulk with opioids**; no phosphate enema in CKD; no liquid paraffin (Beers 2023).",
        "**Prucalopride 1 mg** over 65; selective 5-HT4, no cardiac toxicity.",
        "**Dyssynergia needs biofeedback**, not more laxatives.",
        "**FI predicts nursing-home admission**; always ask, patients rarely tell.",
      ],
    },
  },
};

export default revision;
