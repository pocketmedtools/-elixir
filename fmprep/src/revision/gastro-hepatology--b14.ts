import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-bloating-flatulence": {
    checked: "2026-10",
    updated: [
      "AGA Clinical Practice Update on belching, bloating and distension 2023: positive diagnosis, minimal tests, treat constipation, biofeedback, neuromodulators, no routine probiotics.",
      "AGA-ACG chronic idiopathic constipation guideline 2023: PEG, prucalopride, linaclotide, lubiprostone for the constipated bloater.",
      "ESNM-UEG European breath test guideline 2022: standard doses and cut-offs; fructose testing not routine.",
      "ACG Coeliac guideline 2023: tTG-IgA with total IgA on a gluten-containing diet before any dietary trial.",
      "INMA-ISG Indian IBS consensus 2023: Rome IV positive diagnosis, think coeliac, giardiasis and lactose malabsorption in India.",
      "Rome V expected 2026: Rome IV retained as the examined standard.",
    ],
    master: {
      heading: "Master revision table - bloating and flatulence",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definitions", "**Bloating** = symptom of trapped gas; **distension** = measurable girth rise; **flatulence** = rectal gas felt as excessive."],
        ["Normal values", "Gut gas **100-200 mL**; flatus **0.5-1.5 L/day**, **10-20 passages/day** (upper limit about 20-25)."],
        ["Burden", "Bloating **15-30%** of adults, **66-90%** of IBS; functional bloating **3.5%** (Rome GES 2021); lactose malabsorption common in India."],
        ["Gas sources", "**Swallowed air**, **CO2** from bicarbonate, **colonic fermentation** (H2, CO2, CH4); odour from **hydrogen sulphide**."],
        ["Mechanism", "Normal gas volume; **impaired transit, hypersensitivity**, **abdominophrenic dyssynergia**; methane slows transit."],
        ["Causes", "FODMAPs, lactose, sugar alcohols, **SIBO/IMO**, coeliac, PEI, constipation, giardiasis, drugs (metformin, acarbose, GLP-1 RA), ovarian cancer."],
        ["History", "Diurnal pattern, diet diary, Bristol stool, drugs, surgery, **alarm features**, woman over 50."],
        ["Examination", "Girth, **shifting dullness**, mass, **Carnett sign**, **DRE push test**, pelvic examination."],
        ["Minimal tests", "CBC, ferritin, CRP, **tTG-IgA + total IgA**, TSH, glucose; **CA-125** in women 50 plus; calprotectin if diarrhoea."],
        ["Breath tests", "Glucose 75 g: **H2 rise 20 ppm in 90 min** = SIBO; **CH4 10 ppm** = IMO; lactose 25 g."],
        ["First-line care", "Explain, cut swallowed air, diet change, **low-FODMAP 3 phases**, **PEG 17 g** for constipation, simethicone, charcoal."],
        ["Specific therapy", "**Rifaximin 550 mg tds 14 days** (SIBO); plus **neomycin 500 mg bd** (IMO); PERT for PEI; gluten-free diet."],
        ["Refractory", "**Amitriptyline 10-50 mg** at night, **biofeedback**, gut-brain behavioural therapy; no routine probiotics."],
        ["Exam traps", "Missing **ovarian cancer** and **coeliac**; giving **lactulose or bran** to a bloater; methane is odourless."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Chronic bloating and flatulence - OPD work-up",
        caption: "Adapted from AGA Clinical Practice Update 2023 and NICE NG12.",
        steps: [
          { label: "Clarify the complaint", detail: "Bloating, distension, belching or flatus; diurnal pattern; diet and drug history", tone: "neutral" },
          { label: "Alarm features?", detail: "Weight loss, bleeding, anaemia, mass, ascites, age over 50, family history", tone: "decision" },
          { label: "Yes: organic work-up and referral", detail: "Endoscopy or colonoscopy, imaging; CA-125 and pelvic USG in women 50 plus", tone: "warn" },
          { label: "No: minimal panel", detail: "CBC, ferritin, CRP, tTG-IgA with total IgA, TSH, glucose" },
          { label: "Constipation or dyssynergia?", detail: "Bristol chart, DRE push test; anorectal manometry if suspected", tone: "decision" },
          { label: "Diet trial", detail: "Lactose-free 2 weeks; low-FODMAP with dietitian 2-6 weeks" },
          { label: "Breath test if SIBO risk", detail: "Glucose 75 g: H2 rise 20 ppm in 90 min; CH4 10 ppm = IMO" },
          { label: "Treat the mechanism", detail: "PEG, rifaximin, neuromodulator, biofeedback", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for bloating and flatulence",
        steps: [
          { label: "Explanation and lifestyle", detail: "Eat slowly; no gum, fizzy drinks or smoking; fix dentures", tone: "neutral" },
          { label: "Dietary change", detail: "Cut legumes, sugar alcohols, lactose; low-FODMAP in three phases", tone: "good" },
          { label: "Treat constipation", detail: "PEG 17 g daily; prucalopride 2 mg daily; avoid lactulose and bran", tone: "good" },
          { label: "Symptomatic agents", detail: "Simethicone 40-125 mg, charcoal, alpha-galactosidase, peppermint oil 180-225 mg tds" },
          { label: "Proven SIBO or IMO", detail: "Rifaximin 550 mg tds 14 days; add neomycin 500 mg bd for IMO", tone: "decision" },
          { label: "Neuromodulator and biofeedback", detail: "Amitriptyline 10-50 mg at night; EMG biofeedback for dyssynergia", tone: "good" },
          { label: "Specialist referral", detail: "Refractory after 3 months, suspected pseudo-obstruction or PEI", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "SIBO vs IMO vs lactose intolerance",
        columns: ["Feature", "SIBO (hydrogen)", "IMO (methane)", "Lactose intolerance"],
        rows: [
          ["Organism or cause", "Excess bacteria in small bowel", "Methanobrevibacter smithii (archaea)", "Lactase deficiency"],
          ["Bowel habit", "Diarrhoea, steatorrhoea", "Constipation", "Loose stool after milk"],
          ["Key clue", "PPI, surgery, diabetes, B12 deficiency", "Slow transit with bloating", "Symptoms 30 min-2 h after dairy"],
          ["Test cut-off", "H2 rise 20 ppm in 90 min (glucose)", "CH4 10 ppm at any time", "H2 rise 20 ppm with symptoms (lactose 25 g)"],
          ["Treatment", "Rifaximin 550 mg tds 14 days", "Rifaximin plus neomycin 14 days", "Lactose reduction, lactase, curd tolerated"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Bloating** is a feeling of trapped gas or fullness; it is a symptom.",
            "**Distension** is a measurable increase in abdominal girth; it is a sign.",
            "**Flatulence** is passage of rectal gas felt to be excessive in amount or smell.",
            "Normal flatus is **10-20 passages** and **0.5-1.5 L** a day.",
            "Bloating affects **15-30%** of adults and most patients with **IBS**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Diet**: legumes, crucifers, onion, wheat, milk, fruit, **sugar alcohols**, fizzy drinks.",
            "**Malabsorption**: lactose, fructose, coeliac disease, pancreatic insufficiency.",
            "**SIBO** after PPIs, gut surgery, diabetes, scleroderma; **IMO** with constipation.",
            "**Drugs**: metformin, acarbose, GLP-1 agonists, orlistat, opioids, lactulose, iron.",
            "**Swallowed air**: rapid eating, gum, smoking, dentures, anxiety; **gas-bloat** after fundoplication.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Gas comes from **swallowed air**, bicarbonate CO2 and **colonic fermentation**.",
            "Over 99% of gas is **odourless**; smell comes from **hydrogen sulphide**.",
            "Bloaters have **normal gas volume** but poor gas transit and **hypersensitivity**.",
            "**Abdominophrenic dyssynergia**: diaphragm drops, wall relaxes, abdomen protrudes.",
            "**Methane** slows transit, so methane producers tend to be constipated.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Functional distension is **flat in the morning** and worse by evening.",
            "Milk-related symptoms within **30 minutes to 2 hours** suggest lactose intolerance.",
            "Pale, bulky, floating stools suggest **steatorrhoea**: PEI, coeliac or SIBO.",
            "Check girth, **shifting dullness**, masses and **Carnett sign**.",
            "Do a **DRE push test** for dyssynergic defecation.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**IBS**: pain linked to defecation with change in stool form.",
            "**Functional dyspepsia**: early satiety and upper abdominal fullness after meals.",
            "**Coeliac disease**: iron deficiency, weight loss; screen every chronic bloater.",
            "**Ovarian cancer**: new persistent bloating in a woman over 50.",
            "**Ascites, obstruction, pseudo-obstruction**: constant or progressive distension.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Minimal panel**: CBC, ferritin, CRP, tTG-IgA with total IgA, TSH, glucose.",
            "**CA-125** in women 50 or older; if at or above the age cut-off (31 IU/mL at 50-59), pelvic ultrasound.",
            "**Glucose breath test**: hydrogen rise 20 ppm within 90 minutes means SIBO.",
            "**Methane** 10 ppm or more at any time means IMO.",
            "**Faecal elastase** under 200 microgram/g suggests pancreatic insufficiency.",
            "No **food IgG panels**; they have no diagnostic value.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Explain** the mechanism and reassure after a focused work-up.",
            "Cut **swallowed air**: eat slowly, no gum, straws, fizzy drinks or smoking.",
            "**Low-FODMAP** diet in three phases with a dietitian: restrict, reintroduce, personalise.",
            "Treat constipation with **PEG 17 g daily**; avoid lactulose and bran.",
            "**Simethicone**, activated charcoal, alpha-galactosidase or lactase for symptom relief.",
            "**Peppermint oil** 180-225 mg two to three times daily helps IBS bloating.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Rifaximin** 550 mg three times daily for 14 days for proven SIBO.",
            "For IMO add **neomycin** 500 mg twice daily for 14 days.",
            "**Amitriptyline** 10 mg at night, titrate to 25-50 mg, for hypersensitivity.",
            "**Biofeedback** corrects abdominophrenic dyssynergia; probiotics are not routinely advised.",
            "**Pancreatic enzymes** with meals only when pancreatic insufficiency is proven.",
          ],
        },
        {
          title: "Inpatient / emergency care and special groups",
          points: [
            "**Acute distension** with vomiting and no flatus: suspect obstruction; NG tube, fluids, CT.",
            "**Ogilvie syndrome**: caecum over 12 cm risks perforation; neostigmine 2 mg IV with monitoring.",
            "**Pregnancy**: diet, simethicone, PEG; avoid rifaximin and neomycin.",
            "**Diabetes**: think neuropathy, SIBO, metformin, acarbose and GLP-1 agonists.",
            "**Elderly**: exclude colorectal and ovarian cancer and faecal impaction.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer urgently for **alarm features** or raised CA-125.",
            "Refer to gastroenterology for positive serology, PEI or **refractory** symptoms after 3 months.",
            "Review at **4-6 weeks** after each change; change one thing at a time.",
            "After SIBO, check **B12, folate and vitamin D** and stop needless PPIs.",
            "Latest: **AGA 2023** update, **AGA-ACG 2023** constipation, **ESNM-UEG 2022** breath testing.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for bloating and flatulence",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Simethicone", "40-125 mg orally after meals and at bedtime", "As needed", "Very safe; weak evidence"],
            ["Polyethylene glycol 3350", "17 g orally once daily in water", "Long-term, titrate", "Loose stool; little gas"],
            ["Prucalopride", "2 mg orally once daily (1 mg elderly or eGFR under 30)", "Review at 4 weeks", "Headache, nausea; avoid in obstruction"],
            ["Peppermint oil", "180-225 mg orally two to three times daily", "4-8 weeks", "Heartburn"],
            ["Rifaximin", "550 mg orally three times daily", "14 days", "Avoid in pregnancy; rare C. difficile"],
            ["Neomycin (IMO)", "500 mg orally twice daily with rifaximin", "14 days", "Oto- and nephrotoxicity"],
            ["Amitriptyline", "10 mg orally at night, up to 25-50 mg", "6-12 months", "Constipation, drowsiness, QT; caution elderly"],
          ],
        },
        {
          heading: "Differentiating causes of chronic bloating",
          columns: ["Condition", "Clue", "Test", "Treatment"],
          rows: [
            ["Functional bloating", "Diurnal pattern, no alarm features", "Minimal panel normal", "Diet, neuromodulator, biofeedback"],
            ["Lactose intolerance", "Symptoms after milk", "Lactose breath test or exclusion trial", "Lactose reduction, lactase"],
            ["SIBO", "PPI, surgery, diabetes, B12 deficiency", "Glucose breath test", "Rifaximin 14 days"],
            ["Coeliac disease", "Iron deficiency, weight loss", "tTG-IgA with total IgA", "Gluten-free diet"],
            ["Pancreatic insufficiency", "Steatorrhoea, chronic pancreatitis", "Faecal elastase under 200", "Enzyme replacement"],
            ["Ovarian cancer", "Woman over 50, early satiety", "CA-125, pelvic USG", "Urgent referral"],
          ],
        },
        {
          heading: "Classification of gas complaints",
          columns: ["Complaint", "Meaning", "Mechanism"],
          rows: [
            ["Belching", "Air escaping from oesophagus or stomach", "Gastric venting or supragastric air suction"],
            ["Bloating", "Feeling of trapped gas", "Hypersensitivity, poor gas transit"],
            ["Distension", "Visible girth increase", "Abdominophrenic dyssynergia, constipation"],
            ["Excess flatus", "More than about 20-25 passages a day", "Fermentation, swallowed air"],
            ["Offensive flatus", "Smelly gas", "Sulphur gases from bacteria"],
          ],
        },
      ],
      remember: [
        "**Symptom, sign, gas**: bloating, distension, flatulence - define all three first.",
        "**Five Fs**: fat, fluid, flatus, faeces, fetus.",
        "**Odour is sulphur**; methane and hydrogen are odourless but flammable.",
        "**Methane means constipation**; hydrogen SIBO means diarrhoea.",
        "Breath test: **20 ppm in 90 minutes** for SIBO, **10 ppm methane** for IMO.",
        "Constipated bloater: **PEG, not lactulose or bran**.",
        "**Woman over 50 with new bloating**: CA-125 first.",
        "**No routine probiotics** for bloating (AGA 2023).",
      ],
    },
  },
};

export default revision;
