import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-infant-formula-feeding": {
    checked: "2026-10",
    updated: [
      "WHO Guideline for complementary feeding 2023: animal milk or formula at 6-11 months if not breastfed; follow-up formula not recommended.",
      "ESPGHAN position paper on cow's milk allergy 2023 (JPGN 2024): eHF first line, AAF reserved, no partially hydrolysed formula.",
      "Revised CoMiSS 2022: cut-off 10 or more, awareness tool only.",
      "AAP clinical report 2023: toddler and growing-up milks unnecessary; AAP 2022 warns against homemade or diluted formula.",
      "Lancet Breastfeeding Series 2023 on commercial milk formula marketing.",
      "WHO 2024 haemoglobin cut-offs: anaemia under 10.5 g/dL at 6-23 months.",
    ],
    master: {
      heading: "Master revision table - Infant formula and feeding difficulties",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Breast-milk substitute** meeting Codex/FSSAI standard, **60-70 kcal/100 mL**; preference: **mother's milk, donor milk, formula, home-modified animal milk**."],
        ["Burden", "Global EBF **about 48%**; India **NFHS-5 EBF 63.7%**; not breastfed 0-5 months = **about 14 times mortality**; PFD about **1 in 37** under-5s."],
        ["Indications", "**Galactosaemia, MSUD** (no breast milk), **PKU** (partial), VLBW/very preterm/hypoglycaemia (supplement), I-131, chemotherapy, HSV on breast; **not** hepatitis B, TB, mastitis."],
        ["Why not cow's milk", "Protein **3.3 g/dL**, casein 80:20, solute load **300 mOsm/L**, phosphate high (**tetany day 5-10**), iron 10% absorbed with **occult blood loss**."],
        ["Types", "Standard, preterm/HMF, **eHF**, **AAF**, HA (no role), lactose-free, soy (over 6 months), AR, metabolic; follow-up milks unnecessary."],
        ["Preparation", "Boil water, use at **70 C or more**, **1 level scoop per 30 mL**, cool, cup feed; discard after **2 hours**; fridge **24 hours**."],
        ["Volume", "**150 mL/kg/day** (120-180); 4 kg baby = **8 x 75 mL**; responsive feeding; **vitamin D 400 IU/day**."],
        ["Animal milk", "Under 6 months: **100 mL milk + 50 mL water + 10 g sugar** plus micronutrients; from 12 months full-fat milk **400-500 mL/day**."],
        ["CMPA", "eHF first; **AAF** for anaphylaxis, FPIES, EoE, eHF failure; breastfed: maternal dairy elimination with **calcium 1000 mg**; no soy under 6 months, no goat milk."],
        ["Feeding difficulty", "**PFD** 4 domains (Goday 2019); **Kerzner**: limited appetite, selective intake, fear of feeding; **Satter division of responsibility**."],
        ["Emergency", "Hypernatraemia: lower Na **no more than 10-12 mmol/L/day**; anaphylaxis **adrenaline 0.01 mg/kg IM**; FPIES saline + ondansetron; galactosaemia stop milk."],
        ["Follow-up", "IMNCI: feeding problem **2 days**, low weight **14 days**; CMPA review 6-12 months; Hb at 9-12 months."],
        ["Law and programme", "**IMS Act 1992/2003** (up to 2 years), WHO Code 1981, **MAA**, BFHI, **Lactation Management Centres 2017**."],
        ["Latest", "**WHO 2023** complementary feeding, **ESPGHAN 2023** CMPA, **CoMiSS 2022**, **AAP 2023** toddler milks, **Lancet 2023** series."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Safe preparation of powdered infant formula (WHO/FAO 2007)",
        caption: "Cronobacter is killed only if the powder meets water at 70 C or more.",
        steps: [
          { label: "Wash hands, clean surface and cup", detail: "Cup, katori-spoon or paladai preferred over bottle" },
          { label: "Boil fresh water", detail: "Let it cool, but use within about 30 minutes" },
          { label: "Pour measured water at 70 C or more", tone: "warn", detail: "Never add powder to cold water" },
          { label: "Add exact level scoops", tone: "decision", detail: "Usually 1 level scoop per 30 mL; no extra scoops, sugar or water" },
          { label: "Mix and cool quickly", detail: "Under running tap water; test drops on the wrist" },
          { label: "Feed responsively", tone: "good", detail: "About 150 mL/kg/day; stop at satiety cues" },
          { label: "Discard leftovers after 2 hours", tone: "warn", detail: "Refrigerated feeds at 5 C or below up to 24 hours" },
        ],
      },
      {
        kind: "ladder",
        heading: "Choice of milk for an infant who cannot be breastfed",
        steps: [
          { label: "Mother's own milk (relactation, expression)", tone: "good", detail: "Always try first; support attachment" },
          { label: "Pasteurised donor human milk", detail: "From a Comprehensive Lactation Management Centre" },
          { label: "Standard iron-fortified infant formula", detail: "Special formula only for a specific indication" },
          { label: "Home-modified animal milk (under 6 months)", tone: "warn", detail: "100 mL milk + 50 mL water + 10 g sugar, plus micronutrients" },
          { label: "Full-fat animal milk from 6-12 months", tone: "decision", detail: "WHO 2023; 400-500 mL/day after 12 months" },
        ],
      },
      {
        kind: "branch",
        heading: "Suspected cow's milk protein allergy - what to feed",
        root: "Infant with suspected CMPA",
        arms: [
          {
            label: "Breastfed",
            tone: "good",
            steps: [
              "Continue breastfeeding",
              "Mother avoids all dairy 2-4 weeks",
              "Calcium 1000 mg/day and vitamin D for mother",
              "Reintroduce to confirm",
            ],
          },
          {
            label: "Formula-fed, mild to moderate",
            tone: "decision",
            steps: [
              "Extensively hydrolysed formula",
              "Review in 2-4 weeks",
              "Oral challenge to confirm",
              "Milk ladder after 6-12 months",
            ],
          },
          {
            label: "Severe: anaphylaxis, FPIES, EoE, eHF failure",
            tone: "warn",
            steps: [
              "Amino acid formula",
              "Refer to paediatric allergy",
              "Hospital-supervised challenge only",
            ],
          },
          {
            label: "Avoid",
            tone: "warn",
            steps: [
              "Soy under 6 months",
              "Goat or sheep milk",
              "Partially hydrolysed formula",
              "Lactose-free cow's milk formula",
            ],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Infant formula** is a manufactured breast-milk substitute giving 60-70 kcal/100 mL.",
            "Order of choice: **mother's milk, donor milk, formula**, then home-modified animal milk.",
            "India's **EBF rate is 63.7%** (NFHS-5); one in three infants gets other milks early.",
            "Infants 0-5 months not breastfed have about **14 times higher mortality**.",
            "Formula promotion is banned by the **IMS Act 1992, amended 2003**, for products up to 2 years.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**No breast milk at all**: classic galactosaemia and maple syrup urine disease.",
            "**PKU** needs phenylalanine-free formula with some monitored breastfeeding.",
            "**Supplements** for VLBW under 1500 g, preterm under 32 weeks, refractory hypoglycaemia.",
            "**Temporary stop**: severe maternal illness, HSV on breast, iodine-131, chemotherapy.",
            "**Not reasons**: hepatitis B, hepatitis C, TB, mastitis, perceived low milk.",
            "In India, **HIV-positive mothers breastfeed exclusively** on lifelong ART.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Cow's milk has **three times the protein** and a casein-heavy 80:20 ratio.",
            "High **renal solute load** leaves little free water, so hypernatraemia follows fever or diarrhoea.",
            "High **phosphate** causes late neonatal hypocalcaemic tetany at 5-10 days.",
            "**Anaemia**: low iron, poor absorption, and occult gut blood loss.",
            "Powdered formula is **not sterile**; Cronobacter causes neonatal sepsis and meningitis.",
            "High-protein feeding raises IGF-1, causing **rapid weight gain** and later obesity.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Standard, preterm, hydrolysed, amino acid, lactose-free, soy, anti-regurgitation** and metabolic formulas.",
            "**eHF** has peptides under 3 kDa; tolerated by at least 90% with CMPA.",
            "**Pediatric feeding disorder** has four domains: medical, nutritional, feeding skill, psychosocial.",
            "**Kerzner**: limited appetite, selective intake, fear of feeding.",
            "**ARFID** is the DSM-5-TR diagnosis for restrictive eating with weight or nutrition harm.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Always ask **scoops per water volume**; dilution errors are the commonest formula problem.",
            "**Extra scoops** cause thirst, irritability and hypernatraemia.",
            "**Extra water** causes growth faltering and rarely hyponatraemic seizures.",
            "**CMPA**: eczema, colic, blood-streaked stools, vomiting, or urticaria and anaphylaxis.",
            "**FPIES**: repeated vomiting 1-4 hours after milk, pallor, lethargy, sometimes shock.",
            "Feeding red flags: **dysphagia, choking, pain, growth faltering**, developmental delay.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Plot weight on the **WHO chart** and watch the mother prepare a feed.",
            "**Sodium above 145** is hypernatraemia; above 160 is severe.",
            "**Stool reducing substances 0.5% or more** with pH under 5.5 means carbohydrate malabsorption.",
            "**CoMiSS 10 or more** raises suspicion of CMPA but does not diagnose it.",
            "**Elimination then oral challenge** is the gold standard for CMPA.",
            "Galactosaemia: urine non-glucose reducing substance, confirmed by **GALT assay**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Use water at **70 C or more**, one level scoop per 30 mL, cool fast.",
            "Discard feeds after **2 hours**; refrigerate made-up feeds for up to 24 hours.",
            "Give about **150 mL/kg/day**; a 4 kg baby takes 8 feeds of 75 mL.",
            "Feed by **cup or paladai**; never prop a bottle.",
            "Give **vitamin D 400 IU/day**; iron if fed unfortified animal milk.",
            "Behavioural feeding difficulty: **3 meals, 2 snacks**, 30-minute meals, no screens, no force.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**CMPA, formula-fed**: extensively hydrolysed formula first line.",
            "**Amino acid formula** for anaphylaxis, FPIES, EoE or eHF failure.",
            "**Breastfed CMPA**: mother avoids dairy, takes calcium 1000 mg and vitamin D.",
            "**Avoid** soy under 6 months, goat milk and partially hydrolysed formula.",
            "Reintroduce milk after **6-12 months** using a milk ladder or supervised challenge.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Hypernatraemia**: correct over 48-72 hours, sodium fall no more than 10-12 mmol/L per day.",
            "**Anaphylaxis**: adrenaline 0.01 mg/kg IM of 1 mg/mL, maximum 0.5 mg.",
            "**FPIES**: saline 20 mL/kg bolus and ondansetron 0.15 mg/kg.",
            "**Galactosaemia**: stop all milk, give soy formula, treat sepsis and hypoglycaemia.",
            "SAM under 6 months: admit and use the **supplementary suckling technique**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "IMNCI: **feeding problem in 2 days**, low weight in 14 days.",
            "Refer growth faltering, metabolic disease, severe CMPA, dysphagia or aspiration.",
            "Chronic PFD needs a **multidisciplinary feeding team**.",
            "Check **haemoglobin at 9-12 months** in cow's-milk-fed infants.",
            "**WHO 2023**: follow-up formula not recommended; full-fat animal milk after 12 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and products",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Standard formula", "About 150 mL/kg/day oral; 1 scoop per 30 mL", "Till 12 months", "Dilution errors; prepare at 70 C"],
            ["Extensively hydrolysed formula", "Replaces all formula, oral", "6-12 months, then challenge", "Bitter; 10% still react"],
            ["Amino acid formula", "Replaces all formula, oral", "Until tolerance on challenge", "Costly; severe cases only"],
            ["Human milk fortifier", "1 g per 25 mL breast milk", "From 100 mL/kg/day intake", "Feed intolerance"],
            ["Vitamin D3", "400 IU/day oral", "Through infancy", "Hypercalcaemia in overdose"],
            ["Ferrous sulphate drops", "1-2 mg/kg/day prophylaxis; 3 mg/kg/day treatment", "From 4 months; 3 months after Hb normal", "Dark stools, constipation"],
            ["Adrenaline 1 mg/mL", "0.01 mg/kg IM, max 0.5 mg", "Repeat every 5-15 min", "Tachycardia; never undiluted IV"],
            ["Ondansetron", "0.15 mg/kg IV or IM", "Single dose in FPIES", "QT prolongation"],
          ],
        },
        {
          heading: "Human milk versus cow's milk (per 100 mL)",
          columns: ["Constituent", "Human", "Cow", "Consequence"],
          rows: [
            ["Protein", "1.0-1.1 g", "3.3 g", "High solute load, obesity"],
            ["Casein:whey", "40:60", "80:20", "Hard curd"],
            ["Lactose", "7 g", "4.7 g", "Less calcium absorption"],
            ["Sodium", "0.7 mmol", "2.2 mmol", "Hypernatraemia"],
            ["Ca:P", "2:1", "1.2:1", "Neonatal tetany"],
            ["Iron absorption", "50%", "10%", "Iron-deficiency anaemia"],
            ["Solute load", "90 mOsm/L", "300 mOsm/L", "Little free water"],
          ],
        },
        {
          heading: "Formula-fed infant who vomits or fails to gain",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Over-concentration", "Doughy skin, Na above 145", "Teach scoops; slow correction"],
            ["Over-dilution", "Hungry, poor gain", "Teach scoops"],
            ["Overfeeding / GER", "Thriving posseter", "Smaller feeds"],
            ["CMPA", "Eczema, bloody stool", "eHF"],
            ["Lactose intolerance", "Acid stool after diarrhoea", "Continue milk; lactose-free briefly"],
            ["Pyloric stenosis", "Projectile non-bilious, 2-8 weeks", "Surgery"],
            ["Galactosaemia", "Jaundice, cataract, E. coli sepsis", "Stop milk; admit"],
          ],
        },
      ],
      remember: [
        "**70-1-30-150-2**: water 70 C, 1 scoop per 30 mL, 150 mL/kg/day, discard after 2 hours.",
        "Preference ladder: **Mother, Donor, Formula, Animal** - 'My Daughter Feeds Always'.",
        "Cow's milk anaemia has **three causes**: low iron, poor absorption, occult blood loss.",
        "**Day 5-10 tetany** on cow's milk is phosphate load.",
        "CMPA: **eHF first, AAF if severe**; no soy under 6 months, no goat milk.",
        "**Cup not bottle** for every non-breastfed infant (IMNCI).",
        "Hepatitis B and TB: **keep breastfeeding**; galactosaemia: stop.",
        "Satter: parent decides **what, when, where**; child decides **whether and how much**.",
      ],
    },
  },
};

export default revision;
