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
};

export default revision;
