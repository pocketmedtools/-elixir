import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-complementary-feeding": {
    checked: "2026-10",
    updated: [
      "WHO Guideline for complementary feeding 6-23 months (2023): 7 recommendations; animal milk allowed at 6-11 months for non-breastfed; no follow-up formula.",
      "WHO 2023: animal-source foods daily, minimise starchy staples, no sugary drinks or non-sugar sweeteners, limit juice.",
      "WHO-UNICEF IYCF indicators (2021): MDD now 5 of 8 groups; new unhealthy-food and bottle-feeding indicators.",
      "ICMR-NIN Dietary Guidelines for Indians (2024): home-made semi-solid foods soon after 6 months.",
      "UNICEF Child Food Poverty Report (2024): child food poverty metric (0-4 of 8 groups).",
    ],
    master: {
      heading: "Master revision table - Complementary feeding",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Safe, adequate, age-appropriate foods from **completed 6 months** while **breastfeeding continues to 2 years or beyond**; 'weaning' is an outdated term."],
        ["Epidemiology", "**NFHS-5**: only **45.9%** of 6-8-month-olds get semi-solids; **MAD 11.3%**; stunting **35.5%**; faltering steepest 6-24 months."],
        ["Why 6 months", "Energy gap **200/300/550 kcal** (6-8/9-11/12-23 mo); iron stores gone by 4-6 months; tongue-thrust fades; chewing from 6-9 months."],
        ["Too early / too late", "Early: diarrhoea, displaces breast milk. Late: faltering, **iron and zinc deficiency**, lumpy-food refusal after 9-10 months."],
        ["Principles", "**FATVAH**: Frequency, Amount, Thickness, Variety, Active (responsive) feeding, Hygiene."],
        ["Schedule", "6-8 mo: 2-3 meals, up to half katori; 9-11 mo: 3-4 meals + 1-2 snacks; 12-23 mo: 3-4 meals + snacks, three-quarters to 1 katori (250 mL)."],
        ["Foods", "Thick khichdi + **1 tsp ghee**; egg, meat, curd daily; fruits and vegetables daily; pulses, nuts often."],
        ["Avoid", "Dal water, bottle, **honey under 1 year**, tea, biscuits, sugary drinks, non-sugar sweeteners, whole nuts."],
        ["Non-breastfed", "1-2 extra meals + 1-2 cups milk; WHO 2023 allows animal milk at 6-11 months, IAP/AAP avoid cow's milk before 1 year."],
        ["Indicators", "**MDD 5 of 8** groups; **MMF** 2/3 meals breastfed, 4 feeds non-breastfed; **MAD** = both."],
        ["Supplements", "IFA syrup **1 mL biweekly**, vitamin A from 9 months, vitamin D **400 IU/day** in infancy, albendazole from 12 months."],
        ["Programmes", "MAA 2016, POSHAN 2.0, HBYC (3-15 months), ICDS take-home ration, Annaprashan Diwas, NRC."],
        ["Latest", "**WHO 2023** guideline, **IYCF indicators 2021**, **NIN 2024**, **UNICEF 2024** child food poverty."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Assessing complementary feeding at the OPD visit",
        steps: [
          { label: "Plot weight and length on WHO charts", detail: "Flattening after 6 months suggests poor feeding" },
          { label: "Check MUAC and oedema", tone: "decision", detail: "MUAC under 11.5 cm or oedema = SAM pathway" },
          { label: "Take 24-hour dietary recall", detail: "Frequency, amount, thickness, variety, bottle use" },
          { label: "Score MDD and MMF", tone: "decision", detail: "MDD under 5 of 8 or meals below age minimum = inadequate" },
          { label: "Counsel 2-3 changes using FATVAH", tone: "good", detail: "Demonstrate thick khichdi and 250 mL katori" },
          { label: "Review growth in 1 month", tone: "warn", detail: "No gain despite correction: look for disease" },
        ],
      },
      {
        kind: "ladder",
        heading: "Progression of complementary feeding by age",
        steps: [
          { label: "6 months: start", detail: "2-3 tablespoons thick mash, 2-3 times a day" },
          { label: "6-8 months", detail: "2-3 meals, up to half a katori, mashed" },
          { label: "9-11 months", detail: "3-4 meals + 1-2 snacks, finger foods, half katori" },
          { label: "12-23 months", tone: "good", detail: "Family foods, 3-4 meals + snacks, 3/4 to 1 katori" },
        ],
      },
      {
        kind: "compare",
        heading: "Breastfed versus non-breastfed child at 6-23 months",
        columns: ["Feature", "Breastfed", "Non-breastfed"],
        rows: [
          ["Meals (MMF)", "2 meals at 6-8 months, 3 at 9-23 months", "4 feeds, at least one solid"],
          ["Extra need", "Breastfeed on demand", "1-2 extra meals + 1-2 cups milk"],
          ["Milk 6-11 months", "Breast milk", "Formula or animal milk (WHO 2023)"],
          ["Milk 12-23 months", "Breast milk", "Animal milk; no follow-up formula"],
          ["MAD rule", "MDD + MMF", "MDD + MMF + 2 milk feeds"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Complementary feeding** adds foods to breast milk from completed 6 months.",
            "**Breastfeeding continues** to 2 years or beyond; avoid the word weaning.",
            "**NFHS-5**: only 45.9% of infants 6-8 months get semi-solid food.",
            "**Minimum acceptable diet** reached by only 11.3% of Indian children 6-23 months.",
            "Growth faltering is steepest between **6 and 24 months**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Breast milk covers less energy with age; the **energy gap** is 200, 300 and 550 kcal/day.",
            "**Iron stores** run out by 4-6 months; food must supply over 90% of iron.",
            "**Tongue-thrust reflex** fades by 4-6 months; chewing develops from 6-9 months.",
            "Small stomach of about 30 mL/kg needs **energy-dense** food, at least 0.8 kcal/g.",
            "No lumpy food by 9-10 months leads to later **feeding refusal**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**MDD**: 5 of 8 food groups; breast milk became a group in 2021.",
            "**MMF**: 2 meals at 6-8 months, 3 meals at 9-23 months if breastfed.",
            "**Non-breastfed** children need 4 feeds, including at least one solid.",
            "**MAD** means both MDD and MMF are met.",
            "**Child food poverty**: 0-4 food groups; severe if 0-2 groups.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Take a **24-hour dietary recall** and score MDD and MMF.",
            "Ask about **beliefs**: waiting for teeth, Annaprashan, fear of diarrhoea.",
            "Plot growth on **WHO 2006 charts**; look for a flattening curve.",
            "Check **pallor**, Bitot spots, rickets signs and MUAC.",
            "Observe a feed for **force-feeding** or screen use.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Poor feeding** is the commonest cause of faltering at 6-23 months.",
            "**Recurrent infections** cause the infection-malnutrition cycle.",
            "**Cow's milk protein allergy**: eczema, blood in stools after formula or cow's milk.",
            "**Coeliac disease**: faltering and diarrhoea after wheat; test tTG-IgA.",
            "Abnormal examination or no response suggests **organic disease**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use **FATVAH**: frequency, amount, thickness, variety, active feeding, hygiene.",
            "First food is **thick mashed** dal-rice or khichdi, not dal water.",
            "Add **1 teaspoon ghee or oil** to each meal.",
            "Give **egg, meat or curd**, fruit and vegetables daily.",
            "Use **cup and spoon**; never a feeding bottle.",
            "After illness give **one extra meal a day** for 2 weeks.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Preterm** babies start at about 6 months corrected age, with iron supplements.",
            "**Non-breastfed**: 1-2 extra meals and 1-2 cups of milk daily.",
            "**Severe eczema**: introduce peanut early, from 4-6 months, after evaluation.",
            "**SAM** needs therapeutic feeding, not routine advice.",
            "**Food-insecure** families: micronutrient powder, at least 90 sachets over 6 months.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review **growth monthly** under 2 years.",
            "Refer if **no weight gain** after a month of correct feeding.",
            "**MUAC under 11.5 cm** or oedema goes to the SAM pathway.",
            "Link to **ICDS take-home ration**, HBYC visits and Annaprashan Diwas.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2023** guideline: seven recommendations for 6-23 months.",
            "WHO 2023 allows **animal milk at 6-11 months** for non-breastfed infants.",
            "**Follow-up formula** is not recommended at 12-23 months.",
            "No **sugary drinks** or non-sugar sweeteners; limit fruit juice.",
            "**NIN 2024** guidelines: home-made semi-solids soon after 6 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Supplements in the complementary-feeding period",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["IFA syrup", "1 mL oral (20 mg iron + 100 mcg folic acid) twice weekly", "6-59 months", "Dark stools, constipation; keep away from children"],
            ["Vitamin A", "1 lakh IU at 9 months, then 2 lakh IU oral", "Every 6 months to 5 years", "Vomiting, bulging fontanelle; do not double-dose"],
            ["Vitamin D3", "400 IU/day oral", "First 12 months", "Toxicity only with overdose"],
            ["Albendazole", "200 mg (12-23 months), 400 mg (2 years up) oral", "Every 6 months", "Abdominal pain, nausea"],
            ["Zinc in diarrhoea", "20 mg/day oral from 6 months", "14 days", "Vomiting on empty stomach"],
          ],
        },
        {
          heading: "Feeding schedule by age",
          columns: ["Age", "Texture", "Meals", "Amount"],
          rows: [
            ["6-8 months", "Thick mash", "2-3 + breastfeeds", "Up to half katori"],
            ["9-11 months", "Chopped, finger foods", "3-4 + 1-2 snacks", "Half katori"],
            ["12-23 months", "Family foods", "3-4 + 1-2 snacks", "3/4 to 1 katori"],
          ],
        },
        {
          heading: "Common errors and correct advice",
          columns: ["Error", "Correct advice"],
          rows: [
            ["Dal water or rice water", "Thick food that stays on the spoon"],
            ["Waiting for teeth", "Start at 6 months regardless"],
            ["Bottle feeding", "Cup and spoon"],
            ["Biscuits and sugary drinks", "Fruit, egg, curd, groundnut"],
            ["Force-feeding with screens", "Responsive feeding, eye contact"],
          ],
        },
      ],
      remember: [
        "**FATVAH**: Frequency, Amount, Thickness, Variety, Active feeding, Hygiene.",
        "Energy from food: **200, 300, 550 kcal** by age band.",
        "**MDD 5 of 8**; **MAD 11.3%** in NFHS-5.",
        "Food must **stay on the spoon**.",
        "**No honey** before 1 year; **no bottle** ever.",
        "**One extra meal** a day for 2 weeks after illness.",
        "Start at **completed 6 months**, not 4-6 months.",
      ],
    },
  },
  "pediatrics-functional-constipation-child": {
    checked: "2026-10",
    updated: [
      "ESPGHAN/NASPGHAN (2014) remains the reference: PEG first-line, no routine X-ray, no extra fibre, fluids or probiotics.",
      "Rome IV (2016): 1-month duration for all ages; separate toddler and child criteria.",
      "NICE CG99 (surveillance 2017): red-flag list and escalating macrogol regimen retained.",
      "US FDA (2023): linaclotide approved for functional constipation at 6-17 years; not routine in India.",
      "ESPGHAN CMPA guideline (2024): cow's milk elimination trial only in selected intractable cases.",
    ],
    master: {
      heading: "Master revision table - Functional constipation in children",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Constipation **without organic cause**, over **90%** of cases; diagnosed by **Rome IV** criteria."],
        ["Epidemiology", "Global prevalence about **9.5%**; 3-5% of paediatric OPD; peaks at weaning, **toilet training** and **school entry**."],
        ["Causes", "Painful stool, low-fibre diet, **excess cow's milk**, coercive training, school toilets, stress, drugs, neurodevelopmental disorders."],
        ["Mechanism", "**Withholding cycle**: pain, retention, hard stool, more pain; rectal dilatation, loss of urge, **overflow soiling**."],
        ["Rome IV", "2 or more for **1 month**: 2 or fewer stools/week, withholding, hard/painful stools, large stools, rectal mass, incontinence weekly."],
        ["Red flags", "**Meconium after 48 h**, onset in first month, distension, vomiting, FTT, abnormal anus, spinal markers, abnormal leg neurology."],
        ["Examination", "Growth, abdominal mass, **perianal inspection**, lumbosacral spine, lower-limb neurology; DRE not routine."],
        ["Investigations", "None routinely; **no routine X-ray**; intractable: TSH, calcium, tTG-IgA; biopsy for Hirschsprung."],
        ["Non-drug", "Education, **toilet sitting after meals**, footstool, reward chart, stool diary, normal fibre and fluids."],
        ["Disimpaction", "**PEG 1-1.5 g/kg/day for 3-6 days** or enema (phosphate 2.5 mL/kg, not under 1 year)."],
        ["Maintenance", "**PEG 0.4 g/kg/day** or lactulose 1-2 g/kg/day for **at least 2 months**, then slow taper; stimulant as rescue."],
        ["Intractable", "No response in 3 months: refer; transanal irrigation, ACE, botulinum toxin; linaclotide approved in USA 2023."],
        ["Prognosis", "About **50% recover in 6-12 months**; relapse after early withdrawal; a quarter persist into adulthood."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Approach to a constipated child",
        steps: [
          { label: "History with Bristol chart and Rome IV criteria", detail: "Frequency, pain, withholding, soiling, meconium timing" },
          { label: "Screen red flags", tone: "decision", detail: "Meconium after 48 h, first-month onset, distension, abnormal neurology or anus" },
          { label: "Red flag present: investigate or refer", tone: "warn", detail: "Biopsy, TSH, calcium, coeliac serology, MRI spine" },
          { label: "No red flag: functional constipation", tone: "good", detail: "No tests needed" },
          { label: "Faecal impaction?", tone: "decision", detail: "Abdominal mass or overflow soiling" },
          { label: "Disimpact, then maintain", detail: "PEG 1-1.5 g/kg/day 3-6 days; then 0.4 g/kg/day" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for functional constipation",
        steps: [
          { label: "Education, toilet sitting, diet, diary", detail: "For every child" },
          { label: "Oral PEG disimpaction", detail: "1-1.5 g/kg/day for 3-6 days" },
          { label: "Maintenance PEG or lactulose", tone: "good", detail: "PEG 0.4 g/kg/day; at least 2 months, taper" },
          { label: "Add stimulant or enema", tone: "decision", detail: "Bisacodyl or senna; enemas if oral fails" },
          { label: "Intractable after 3 months: specialist", tone: "warn", detail: "Transit study, irrigation, ACE, botulinum toxin" },
        ],
      },
      {
        kind: "compare",
        heading: "Functional constipation versus Hirschsprung disease",
        columns: ["Feature", "Functional", "Hirschsprung"],
        rows: [
          ["Onset", "Toddler or school age", "Birth or first month"],
          ["Meconium", "Within 48 hours", "Delayed"],
          ["Withholding and soiling", "Common", "Rare"],
          ["Growth", "Normal", "Often poor"],
          ["Rectum", "Full of stool", "Empty, explosive stool on withdrawal"],
          ["Diagnosis", "Clinical", "Rectal suction biopsy"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Functional constipation** has no organic cause and makes up over 90% of cases.",
            "Diagnosis is clinical using **Rome IV** criteria.",
            "Global prevalence is about **9.5%** of children.",
            "Peaks at **toilet training** and **school entry**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "A **painful hard stool** starts the fear of defecation.",
            "**Low fibre**, low fluids and excess cow's milk worsen it.",
            "**Coercive toilet training** and dirty school toilets cause withholding.",
            "**Autism**, ADHD and cerebral palsy raise the risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Withholding** keeps stool in the colon, where water is absorbed.",
            "Hard, large stools cause more pain and more withholding.",
            "The rectum dilates and loses **sensation**.",
            "Liquid stool leaks around the mass as **overflow soiling**.",
            "A full rectum presses the bladder, causing **UTI and wetting**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Rome IV needs **2 or more** features for 1 month.",
            "Features: few stools, **withholding**, hard or painful stools, large stools, rectal mass, soiling.",
            "**Infant dyschezia**: straining 10 minutes before soft stools, under 9 months; reassure.",
            "**Intractable**: no response to 3 months of optimal treatment.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Withholding** looks like straining: tiptoes, crossed legs, hiding.",
            "**Soiling** is often the complaint and is mistaken for diarrhoea.",
            "Ask the **meconium** timing; delay beyond 48 hours suggests Hirschsprung disease.",
            "Examine **abdomen**, anus, lumbosacral spine and leg neurology.",
            "**Digital rectal examination** is not routine.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**No routine tests** when red flags are absent.",
            "**Abdominal X-ray** is not used to diagnose constipation.",
            "Intractable cases: **TSH**, calcium, tTG-IgA, cow's milk trial.",
            "**Rectal suction biopsy** confirms Hirschsprung disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Explain the cycle and **remove blame**.",
            "**Toilet sitting** 3-5 minutes after meals, with a footstool.",
            "**Reward chart** for sitting; never punish.",
            "**PEG 1-1.5 g/kg/day** for 3-6 days to disimpact.",
            "**PEG 0.4 g/kg/day** maintenance, titrated to one soft stool daily.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Lactulose** 1-2 g/kg/day if PEG unavailable; safe in infants.",
            "**Stimulants** such as bisacodyl or senna for rescue.",
            "Continue for **at least 2 months**, then taper slowly.",
            "**No liquid paraffin** under 1 year or with swallowing problems.",
            "Refer **intractable** cases for irrigation, ACE or botulinum toxin.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Fissure**, rectal bleeding, prolapse, UTI and low self-esteem.",
            "Red flags: **delayed meconium**, first-month onset, distension, vomiting.",
            "**Spinal markers** or abnormal leg neurology need MRI.",
            "**Fever with explosive stools** suggests Hirschsprung enterocolitis.",
            "About **half recover** within 6-12 months.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESPGHAN/NASPGHAN 2014** still guides practice: PEG first-line.",
            "No extra **fibre, fluids or probiotics** as treatment.",
            "**Linaclotide** approved by the US FDA in 2023 for ages 6-17.",
            "**Rome IV** criteria remain current.",
          ],
        },
      ],
      tables: [
        {
          heading: "Laxatives in children",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["PEG 3350 (disimpaction)", "1-1.5 g/kg/day oral", "3-6 days", "Bloating, nausea"],
            ["PEG 3350 (maintenance)", "0.4 g/kg/day oral (0.2-0.8)", "At least 2 months, taper", "Loose stools if overdosed"],
            ["Lactulose", "1-2 g/kg/day oral", "Maintenance", "Flatulence, cramps"],
            ["Bisacodyl", "5 mg (3-10 y), 5-10 mg (over 10 y) oral at night", "Short rescue courses", "Abdominal cramps"],
            ["Liquid paraffin", "1-3 mL/kg/day oral", "Maintenance", "Lipoid pneumonia; avoid under 1 year"],
            ["Phosphate enema", "2.5 mL/kg rectal, max 133 mL", "Single dose", "Hyperphosphataemia; avoid under 1 year"],
          ],
        },
        {
          heading: "Functional constipation versus Hirschsprung disease",
          columns: ["Feature", "Functional", "Hirschsprung"],
          rows: [
            ["Onset", "After infancy", "From birth"],
            ["Meconium", "Normal", "Delayed beyond 48 hours"],
            ["Soiling", "Common", "Rare"],
            ["Rectum", "Full", "Empty"],
            ["Confirmation", "Clinical", "Rectal biopsy"],
          ],
        },
        {
          heading: "Red flags and what they suggest",
          columns: ["Red flag", "Suggests"],
          rows: [
            ["Delayed meconium, distension", "Hirschsprung disease"],
            ["Abnormal anal position", "Anorectal malformation"],
            ["Sacral dimple, weak legs", "Spinal dysraphism"],
            ["Faltering growth", "Coeliac disease, hypothyroidism"],
            ["Anal scars, fear", "Sexual abuse"],
          ],
        },
      ],
      remember: [
        "Over **90%** is functional.",
        "**Withholding looks like straining**.",
        "**Soiling = overflow**; never give antidiarrhoeals.",
        "PEG doses: **1-1.5 g/kg** to clear, **0.4 g/kg** to maintain.",
        "**2 months minimum**, then taper slowly.",
        "**No X-ray, no probiotics, no extra fibre** routinely.",
        "**Meconium after 48 hours** = think Hirschsprung disease.",
      ],
    },
  },
  "pediatrics-rickets-dentition": {
    checked: "2026-10",
    updated: [
      "Global Consensus on Nutritional Rickets (2016): 25-OH D cut-offs 30/50 nmol/L, 12-week daily therapy, calcium 500 mg/day.",
      "IAP Vitamin D and Calcium Guideline (2017): daily dosing preferred; 400 IU/day infant prophylaxis.",
      "Endocrine Society Vitamin D Guideline (2024): empirical vitamin D for ages 1-18; no routine 25-OH D testing in healthy people.",
      "International XLH recommendations (2025): burosumab first-line in children where available.",
      "WHO Preterm and LBW Guideline (2022): vitamin D and mineral fortification for small babies.",
    ],
    master: {
      heading: "Master revision table - Rickets and delayed dentition",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Defective growth-plate mineralisation** in growing children; osteomalacia is defective osteoid mineralisation at any age."],
        ["Vitamin D status", "25-OH D: deficient **under 30 nmol/L (12 ng/mL)**, insufficient 30-50, sufficient **over 50 nmol/L (20 ng/mL)**."],
        ["India", "**CNNS 2016-18**: vitamin D deficiency 14% (1-4 y), 18% (5-9 y), 24% (10-19 y)."],
        ["Types", "**Calcipenic** (nutritional, calcium deficiency, VDDR, liver, CKD, drugs) versus **phosphopenic** (XLH, Fanconi, RTA)."],
        ["Mechanism", "Low vitamin D, low calcium absorption, **high PTH**, phosphaturia, **low phosphate**, failed chondrocyte apoptosis."],
        ["Clinical", "**Craniotabes**, bossing, open fontanelle, delayed teeth, **rosary, Harrison sulcus**, wrist widening, genu varum or valgum, tetany."],
        ["Biochemistry", "Calcium low or normal, **phosphate low, ALP high, PTH high, 25-OH D low**."],
        ["X-ray", "Wrist or knee: **cupping, fraying, splaying**; healing line at 2-4 weeks."],
        ["Treatment", "Vitamin D3 **12 weeks**: 2000 IU (under 1 y), 3000-6000 IU (1-12 y), 6000 IU (over 12 y); or stoss; **calcium 500 mg/day**."],
        ["Emergency", "Hypocalcaemic seizure: **10% calcium gluconate 0.5 mL/kg IV over 10 min** with ECG."],
        ["Prevention", "**400 IU/day** for all infants; 600 IU/day after 1 year if at risk; calcium at least 500 mg/day."],
        ["Dentition", "20 primary teeth, first at **6 months**, all by 2.5-3 years; **teeth = age in months - 6**; 32 permanent, first molar at 6 years."],
        ["Delayed dentition", "No tooth by **13 months**; familial commonest; rickets, hypothyroidism, hypopituitarism, Down, cleidocranial dysplasia."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Work-up of suspected rickets",
        steps: [
          { label: "Clinical signs of rickets", detail: "Wrist widening, rosary, bowing, open fontanelle" },
          { label: "Calcium, phosphate, ALP, PTH, 25-OH D, creatinine", detail: "Plus wrist or knee X-ray" },
          { label: "Low 25-OH D, high PTH, high ALP?", tone: "decision", detail: "Nutritional rickets" },
          { label: "Treat 12 weeks with vitamin D + calcium", tone: "good", detail: "Review ALP and X-ray at 3 months" },
          { label: "No healing or normal 25-OH D", tone: "warn", detail: "Check adherence, TmP/GFR, 1,25-(OH)2 D, FGF23, refer" },
        ],
      },
      {
        kind: "branch",
        heading: "Classification of rickets",
        root: "Rickets",
        arms: [
          { label: "Calcipenic", steps: ["Nutritional vitamin D deficiency", "Dietary calcium deficiency", "VDDR type 1 and 2", "Liver disease, anticonvulsants", "CKD"] },
          { label: "Phosphopenic", tone: "warn", steps: ["X-linked hypophosphataemia (FGF23 high)", "Fanconi syndrome", "Distal RTA", "Tumour-induced osteomalacia"] },
        ],
      },
      {
        kind: "compare",
        heading: "Rachitic rosary versus scorbutic rosary",
        columns: ["Feature", "Rachitic rosary", "Scorbutic rosary"],
        rows: [
          ["Cause", "Vitamin D or calcium deficiency", "Vitamin C deficiency"],
          ["Shape", "Smooth, rounded beading", "Sharp, angulated step"],
          ["Tenderness", "Non-tender", "Tender"],
          ["Associated", "Wrist widening, bowing", "Gum bleeding, pseudoparalysis"],
          ["X-ray", "Cupping, fraying", "Wimberger ring, Frankel line"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Rickets** is defective mineralisation of the growth plate in growing children.",
            "**Nutritional rickets** is due to low vitamin D, low calcium or both.",
            "Vitamin D **deficiency** is 25-OH D under 30 nmol/L (12 ng/mL).",
            "**CNNS**: vitamin D deficiency in 14-24% of Indian children.",
            "Peaks at **6-24 months** and in adolescence.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Calcipenic**: nutritional, calcium deficiency, VDDR, liver disease, CKD, anticonvulsants.",
            "**Phosphopenic**: X-linked hypophosphataemia, Fanconi syndrome, renal tubular acidosis.",
            "Risks: **exclusive breastfeeding** without vitamin D, dark skin, little sun, LBW.",
            "**Maternal deficiency** causes neonatal hypocalcaemia and congenital rickets.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Low vitamin D cuts **calcium absorption** from the gut.",
            "**PTH rises**, mobilising bone calcium and wasting phosphate in urine.",
            "**Low phosphate** stops chondrocyte apoptosis, widening the growth plate.",
            "Soft bones **bend** under weight; ALP rises from osteoblast activity.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Craniotabes** is the earliest sign in infants.",
            "Frontal bossing, **delayed fontanelle closure** and delayed teeth.",
            "**Rachitic rosary**, Harrison sulcus and pigeon chest.",
            "**Wrist widening**, bow legs or knock knees, waddling gait.",
            "Hypocalcaemia causes **tetany**, laryngospasm and seizures.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Phosphate **low**, ALP **high**, PTH **high**, 25-OH D **low**.",
            "Wrist X-ray shows **cupping, fraying and splaying**.",
            "**Healing line** appears 2-4 weeks after treatment.",
            "No healing in 3 months: look for **hypophosphataemic** or vitamin D-dependent rickets.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Vitamin D3 daily for 12 weeks**: 2000, 3000-6000 or 6000 IU by age.",
            "**Stoss** option: 50,000, 150,000 or 300,000 IU once; not under 3 months.",
            "Always add **calcium 500 mg/day**.",
            "Then **maintenance** 400 IU (under 1 year) or 600 IU daily.",
            "The old **6 lakh IU** megadose is obsolete.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Calcium gluconate 10%** 0.5 mL/kg IV over 10 minutes for seizures.",
            "Monitor **ECG**; avoid extravasation.",
            "Correct **magnesium** if low.",
            "**XLH**: phosphate plus calcitriol, or burosumab.",
          ],
        },
        {
          title: "Delayed dentition",
          points: [
            "First tooth at **6 months**; all 20 primary teeth by 2.5-3 years.",
            "Teeth equal **age in months minus 6** up to 2 years.",
            "**Delayed**: no tooth by 13 months.",
            "Causes: **familial**, hypothyroidism, rickets, hypopituitarism, Down syndrome, cleidocranial dysplasia.",
            "First permanent tooth is the **first molar** at 6 years.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Check **ALP and X-ray** at 3 months.",
            "Refer if **no healing**, normal 25-OH D or family history.",
            "Refer **no teeth by 18 months** for dental X-ray and endocrine tests.",
            "Prevent with **400 IU/day** for every infant.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Global Consensus 2016** remains the treatment standard.",
            "**Endocrine Society 2024**: empirical vitamin D at 1-18 years; no routine testing.",
            "**Burosumab** preferred for XLH where available (2025).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for rickets",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin D3 daily", "2000 IU (under 1 y), 3000-6000 IU (1-12 y), 6000 IU (over 12 y) oral", "12 weeks", "Hypercalcaemia with overdose"],
            ["Vitamin D3 stoss", "50,000 / 150,000 / 300,000 IU oral once", "Single dose", "Not under 3 months"],
            ["Calcium", "500 mg/day elemental oral", "With vitamin D therapy", "Constipation"],
            ["Calcium gluconate 10%", "0.5 mL/kg IV over 10 minutes", "Acute hypocalcaemia", "Arrhythmia, extravasation"],
            ["Calcitriol", "20-50 ng/kg/day oral", "VDDR, XLH, CKD", "Hypercalcaemia, nephrocalcinosis"],
          ],
        },
        {
          heading: "Biochemistry by type",
          columns: ["Type", "Calcium", "Phosphate", "PTH", "25-OH D"],
          rows: [
            ["Nutritional", "Low or normal", "Low", "High", "Low"],
            ["VDDR type 1", "Low", "Low", "High", "Normal"],
            ["XLH", "Normal", "Low", "Normal", "Normal"],
            ["Renal rickets", "Low", "High", "High", "Normal"],
          ],
        },
        {
          heading: "Primary tooth eruption",
          columns: ["Tooth", "Age of eruption"],
          rows: [
            ["Central incisors", "6-12 months"],
            ["Lateral incisors", "9-16 months"],
            ["First molars", "13-19 months"],
            ["Canines", "16-22 months"],
            ["Second molars", "25-33 months"],
          ],
        },
      ],
      remember: [
        "**Craniotabes** first in infants; **wrist widening** first in limbs.",
        "**Rachitic rosary smooth**, scorbutic rosary sharp and tender.",
        "**Vitamin D 12 weeks + calcium 500 mg**.",
        "**400 IU/day** prophylaxis for every infant.",
        "**Teeth = months minus 6**; 20 primary, 32 permanent.",
        "**No tooth by 13 months** = delayed dentition.",
        "**Low phosphate, normal calcium, normal PTH** = XLH.",
      ],
    },
  },
  "pediatrics-neonatal-sepsis-hypothermia": {
    checked: "2026-10",
    updated: [
      "WHO Preterm and LBW Guideline (2022): immediate KMC for babies under 2000 g, even before stabilisation.",
      "WHO serious bacterial infection recommendations for infants 0-59 days (2024): simplified outpatient regimens consolidated.",
      "ICMR Antimicrobial Treatment Guidelines (2022): antibiogram-based empiric therapy, de-escalation at 48 hours.",
      "AAP EOS clinical reports (2018): risk calculator or serial observation for 35 weeks or more.",
      "NNF India CPG (2020): stop antibiotics at 36-48 hours if cultures negative; shorter courses.",
    ],
    master: {
      heading: "Master revision table - Neonatal sepsis and hypothermia",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Systemic infection in first **28 days**; **EOS under 72 h** (vertical), **LOS after 72 h** (nosocomial/community)."],
        ["Burden", "India NMR **about 19-20** (SRS); **DeNIS**: sepsis 14.3%, Klebsiella, Acinetobacter, E. coli, high MDR."],
        ["Risk factors", "EOS: maternal fever, **PROM over 18 h**, chorioamnionitis, preterm. LOS: LBW, devices, bottle feeds, poor hand hygiene."],
        ["Mechanism", "Low IgG, weak neutrophils; heat loss by **evaporation, conduction, convection, radiation**; **brown fat** non-shivering thermogenesis."],
        ["Hypothermia grades", "Normal **36.5-37.5 °C**; cold stress 36.0-36.4; moderate 32-35.9; **severe under 32 °C**."],
        ["Danger signs (PSBI)", "Not feeding, convulsions, **RR 60+** (0-6 days), chest indrawing, **temp 37.5+ or under 35.5 °C**, movement only on stimulation."],
        ["Examination", "Temperature, glucose, RR, CRT, fontanelle, umbilicus, skin, abdomen, **sclerema**."],
        ["Investigations", "Blood culture; **sepsis screen** (TLC under 5000, ANC, **I/T 0.2+**, CRP over 10 mg/L, micro-ESR) - **2+ positive**; LP if indicated."],
        ["First level", "**Warm (KMC)**, feed EBM, treat low glucose, **first-dose ampicillin 50 mg/kg + gentamicin 5 mg/kg IM**, refer warm."],
        ["No referral possible", "Clinical severe infection: **gentamicin IM 2 days + oral amoxicillin 7 days**; fast breathing 7-59 days: amoxicillin 7 days."],
        ["Hospital", "Ampicillin + gentamicin or antibiogram-based (cefotaxime/pip-taz + amikacin); shock: NS 10 mL/kg; 7-14 days by culture."],
        ["Severe hypothermia", "Radiant warmer or incubator, **10% dextrose 2 mL/kg**, oxygen, treat sepsis, monitor every 15-30 min."],
        ["Prevention", "Six cleans, **warm chain 10 steps**, bath after 24 h, exclusive breastfeeding, KMC, HBNC visits."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Cold baby refusing feeds at the PHC",
        steps: [
          { label: "Check danger signs and axillary temperature", detail: "Not feeding, lethargy, convulsions, RR 60+, temp under 35.5 °C" },
          { label: "Check blood glucose", tone: "decision", detail: "Under 45 mg/dL: EBM by tube or IV 10% dextrose 2 mL/kg" },
          { label: "Warm the baby", detail: "Skin-to-skin KMC, cap, socks, warm room" },
          { label: "First-dose antibiotics", tone: "warn", detail: "Ampicillin 50 mg/kg + gentamicin 5 mg/kg IM" },
          { label: "Refer urgently in warm chain", tone: "good", detail: "With mother, KMC position, 102/108 (JSSK), referral note" },
        ],
      },
      {
        kind: "ladder",
        heading: "Hypothermia - escalation by grade",
        steps: [
          { label: "Cold stress 36.0-36.4 °C", detail: "Skin-to-skin, breastfeed, recheck in 1 hour" },
          { label: "Moderate 32.0-35.9 °C", tone: "decision", detail: "KMC or radiant warmer, glucose check, recheck every 30-60 min" },
          { label: "Severe under 32 °C", tone: "warn", detail: "Radiant warmer or incubator, IV dextrose, oxygen, antibiotics" },
          { label: "Normal 36.5-37.5 °C reached", tone: "good", detail: "Continue KMC and feeds; look for the cause" },
        ],
      },
      {
        kind: "compare",
        heading: "Early-onset versus late-onset sepsis",
        columns: ["Feature", "Early-onset", "Late-onset"],
        rows: [
          ["Onset", "Under 72 hours", "After 72 hours"],
          ["Source", "Maternal (vertical)", "Nosocomial or community"],
          ["Risk factors", "Maternal fever, PROM, chorioamnionitis", "LBW, devices, bottle feeds"],
          ["Presentation", "Respiratory distress, shock", "Meningitis, focal infection"],
          ["Organisms (India)", "Klebsiella, E. coli, S. aureus", "Klebsiella, Acinetobacter, CoNS, Candida"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Neonatal sepsis** is systemic infection in the first 28 days.",
            "**Early-onset** under 72 hours; **late-onset** after 72 hours.",
            "**Hypothermia** is axillary temperature under 36.5 °C.",
            "India **NMR** is about 19-20; sepsis is a top-three cause.",
            "**DeNIS**: Klebsiella, Acinetobacter and E. coli lead, with high resistance.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "EOS: **maternal fever**, PROM over 18 hours, chorioamnionitis, preterm labour.",
            "LOS: **LBW**, devices, poor hand hygiene, bottle and prelacteal feeds.",
            "Hypothermia: **early bathing**, wet baby, separation from mother, LBW, cold season.",
            "**Refusal to feed** in a baby who fed well means sepsis until proven otherwise.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Newborns have **low IgG** and weak neutrophils, so infection spreads fast.",
            "Heat lost by **evaporation, conduction, convection and radiation**.",
            "Newborns cannot shiver; **brown fat** produces heat via thermogenin.",
            "Cold raises oxygen and glucose use, causing **hypoglycaemia and acidosis**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Cold stress** 36.0-36.4 °C; moderate 32.0-35.9 °C; severe under 32 °C.",
            "**Warm trunk, cold feet** means cold stress.",
            "**PSBI**: not feeding, convulsions, fast breathing, chest indrawing, abnormal temperature, low movement.",
            "**Critical illness**: unconscious, no movement, unable to feed, convulsions.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Poor feeding** and lethargy are the earliest signs.",
            "Temperature instability, **apnoea**, grunting, distension, jaundice.",
            "**Bulging fontanelle** or seizures suggest meningitis.",
            "**Sclerema** means advanced sepsis and grave prognosis.",
            "Always check **glucose**; treat below 45 mg/dL.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Blood culture** before antibiotics is the gold standard.",
            "**Sepsis screen** positive if 2 or more of five tests abnormal.",
            "**I/T ratio** 0.2 or more is the most sensitive component.",
            "**CRP** over 10 mg/L; repeat at 24-48 hours.",
            "**Lumbar puncture** if culture positive or meningitis suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Warm** with skin-to-skin; avoid hot-water bottles.",
            "**Feed** breast milk by spoon or tube to prevent hypoglycaemia.",
            "**Ampicillin 50 mg/kg + gentamicin 5 mg/kg** IM before referral.",
            "**Refer** with mother in KMC position by 102/108.",
            "If referral impossible: **gentamicin 2 days + amoxicillin 7 days**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Radiant warmer**, oxygen to SpO2 91-95%, IV access.",
            "Empiric antibiotics by **unit antibiogram**; meropenem kept in reserve.",
            "Septic shock: **saline 10 mL/kg** boluses, then inotropes.",
            "Duration: **5-7 days** culture-negative, 10-14 days culture-positive, 14-21 days meningitis.",
            "Severe hypothermia: **10% dextrose 2 mL/kg**, rewarm, monitor every 15-30 minutes.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Chain: **NBSU** at CHC, **SNCU** at district hospital, NICU at medical college.",
            "Outpatient regimen: review on **days 2, 4 and 8**.",
            "**HBNC** visits on days 1, 3, 7, 14, 21, 28, 42.",
            "Prevent with **six cleans**, warm chain and delayed bathing for 24 hours.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2022**: immediate KMC for babies under 2000 g.",
            "**WHO 2024**: simplified outpatient regimens for young-infant infection.",
            "**ICMR 2022**: antibiogram-based therapy and de-escalation at 48 hours.",
            "**Shorter courses** and stopping at 36-48 hours if cultures negative.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in neonatal sepsis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ampicillin", "50 mg/kg IV or IM 12-hourly (week 1)", "7-14 days by culture", "Resistance common"],
            ["Gentamicin", "5 mg/kg IV or IM once daily (4 mg/kg LBW)", "2 days outpatient or full course", "Nephro- and ototoxicity"],
            ["Amikacin", "15 mg/kg IV once daily", "As per culture", "Nephro- and ototoxicity"],
            ["Cefotaxime", "50 mg/kg IV 12-hourly (week 1)", "Meningitis 14-21 days", "Selects resistant organisms"],
            ["Oral amoxicillin", "50 mg/kg twice daily", "7 days", "Diarrhoea, rash"],
            ["10% dextrose", "2 mL/kg IV bolus", "Then infusion", "Hyperglycaemia"],
          ],
        },
        {
          heading: "WHO hypothermia grades",
          columns: ["Grade", "Temperature", "Action"],
          rows: [
            ["Cold stress", "36.0-36.4 °C", "Skin-to-skin, recheck in 1 hour"],
            ["Moderate", "32.0-35.9 °C", "Warm, glucose, frequent checks"],
            ["Severe", "Under 32 °C", "Warmer, IV dextrose, refer"],
          ],
        },
        {
          heading: "Sepsis screen",
          columns: ["Test", "Abnormal"],
          rows: [
            ["TLC", "Under 5000/mm3"],
            ["ANC", "Below age reference"],
            ["I/T ratio", "0.2 or more"],
            ["CRP", "Over 10 mg/L"],
            ["Micro-ESR", "Over 15 mm first hour"],
          ],
        },
      ],
      remember: [
        "**Refusal to feed = sepsis** until proven otherwise.",
        "**Cold baby**: warm, glucose, antibiotics, refer.",
        "Grades: **36.5 / 36 / 32** are the cut-offs.",
        "Heat loss: **evaporation, conduction, convection, radiation**.",
        "**Sepsis screen 2 of 5** = positive.",
        "**Never refer a cold baby**; use KMC.",
        "**First bath after 24 hours**.",
      ],
    },
  },
};

export default revision;
