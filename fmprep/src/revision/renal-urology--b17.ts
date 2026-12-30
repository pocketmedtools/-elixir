import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-ckd-diet": {
    checked: "2026-12",
    updated: [
      "KDIGO CKD 2024: protein about 0.8 g/kg/day in G3-G5, avoid over 1.3 g/kg/day; less processed, more plant-based food",
      "WHO 2025: potassium-enriched salt is not advised for people with kidney impairment",
      "KDOQI Nutrition 2020: protein 1.0-1.2 g/kg/day on dialysis",
    ],
    master: {
      heading: "Diet in CKD on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Control salt, potassium, phosphate and acid while preventing malnutrition"],
        ["Assess", "24-hour recall, monthly salt purchase, weight trend, SGA, oedema, BP"],
        ["Salt", "Under 5 g/day (2 g sodium); no pickle, papad, table salt"],
        ["Protein before dialysis", "About 0.8 g/kg/day; avoid over 1.3 g/kg/day"],
        ["Protein on dialysis", "1.0-1.2 g/kg/day"],
        ["Energy", "25-35 kcal/kg/day"],
        ["Potassium", "Restrict only if high; stop salt substitute, juice, coconut water; leach vegetables"],
        ["Phosphate", "Stop colas and processed food; keep dal; binder with meals"],
        ["Before blaming food", "Haemolysis, RAAS blocker, NSAID, acidosis, constipation, high glucose"],
        ["Forbidden", "Star fruit, potassium chloride salt, herbal kidney tonics"],
        ["Special groups", "Elderly and children: do not underfeed; PD: more potassium allowed"],
        ["Follow-up", "Potassium 2-4 weeks after a change; weight and appetite every visit"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "High potassium in CKD: what to do about food",
        steps: [
          { label: "Repeat the sample; do an ECG", detail: "6.5 mmol/L or more, or ECG change: emergency", tone: "warn" },
          { label: "Look for non-food causes", detail: "RAAS blocker, NSAID, trimethoprim, acidosis, constipation, high glucose", tone: "decision" },
          { label: "Remove concentrated sources", detail: "Salt substitute, coconut water, juice, dry fruits, processed food" },
          { label: "Leach high-potassium vegetables and soak dal", detail: "Cut small, boil, discard water, cook again" },
          { label: "Still high: correct acidosis, add diuretic or binder", detail: "Keep the ACE inhibitor or ARB if possible" },
          { label: "Recheck potassium, then relax the diet when normal", detail: "1-2 weeks after a change", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Building the CKD plate step by step",
        steps: [
          { label: "Step 1: salt", detail: "One level teaspoon per person per day from all sources" },
          { label: "Step 2: remove processed food and colas", detail: "Cuts sodium, phosphate additives and potassium salts" },
          { label: "Step 3: set protein", detail: "0.8 g/kg/day before dialysis; count dal, milk, egg, cereal" },
          { label: "Step 4: check calories", detail: "25-35 kcal/kg/day; add cereal and fats if short" },
          { label: "Step 5: potassium or phosphate limits", detail: "Only if blood levels are high", tone: "decision" },
          { label: "Step 6: dietitian, supplements, tube feeding", detail: "If weight or muscle is falling", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Before dialysis versus on haemodialysis",
        columns: ["Item", "G4-G5 before dialysis", "On haemodialysis"],
        rows: [
          ["Protein", "About 0.8 g/kg/day", "1.0-1.2 g/kg/day"],
          ["For 60 kg", "48 g", "60-72 g"],
          ["Fluid", "To thirst unless overloaded", "500 mL plus urine output"],
          ["Potassium", "Only if high", "Usually restricted"],
          ["Main danger", "Overload and slow wasting", "Long-gap hyperkalaemia and wasting"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "CKD diet means matching **salt, protein, calories, potassium and phosphate** to the stage and the blood results.",
            "CKD affects about **13%** of Indian adults in pooled community studies.",
            "About **57%** of Indian CKD patients are malnourished, so over-restriction is dangerous.",
            "Diet adds to ACE inhibitor or ARB and SGLT2 inhibitor treatment; it does not replace them.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Extra **salt** raises volume and BP and weakens the effect of ACE inhibitors and ARBs.",
            "Extra **protein** dilates the afferent arteriole and adds urea, acid and phosphate.",
            "**Additive phosphate** is absorbed almost fully; plant phytate phosphate is absorbed poorly.",
            "**Acidosis** breaks down muscle and moves potassium out of cells.",
            "**Constipation** raises potassium because the colon excretes it in CKD.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**G1-G2**: healthy eating, salt under 5 g/day, no high-protein diet.",
            "**G3-G5 before dialysis**: protein about **0.8 g/kg/day**.",
            "**Dialysis**: protein **1.0-1.2 g/kg/day**.",
            "KDOQI advises 0.55-0.60 g/kg/day without diabetes and 0.6-0.8 with diabetes.",
            "Very low protein diet (0.3-0.4 g/kg/day) needs **ketoanalogues** and specialist follow-up.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Track **weight**: 5% loss in 3 months or 10% in 6 months is significant.",
            "Look for temporal hollowing, prominent clavicles and thin thighs.",
            "Grade nutrition with **SGA**: A well, B moderate, C severe.",
            "Oedema, raised JVP and high BP mean salt and water excess.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check potassium, bicarbonate, phosphate, calcium, albumin, urea, eGFR and ACR.",
            "Repeat a high potassium and do an ECG before changing food.",
            "**24-hour urine sodium** checks salt: 100 mmol is about 6 g salt.",
            "Low urea or a falling creatinine with weight loss suggests **muscle loss**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Salt **under 5 g/day**: measure it, remove pickle, papad and table salt.",
            "**Do not ban dal**: one katori has about 7 g protein.",
            "Seven-gram exchanges: 30 g raw dal, 1 egg, 200-250 mL milk or curd, 35-40 g paneer.",
            "Give **25-35 kcal/kg/day** so protein is not burnt as fuel.",
            "Stop colas, processed cheese and instant noodles to cut phosphate.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Restrict potassium **only if the blood level is high**.",
            "Stop salt substitutes, coconut water, juices and dry fruits first.",
            "**Leach**: peel, cut small, boil, throw the water, cook again.",
            "Boiling removes about 50% from potato cubes and 75% from shreds.",
            "Soak dal and discard the water before cooking.",
            "Use bicarbonate, diuretic or a binder if food changes are not enough.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Haemodialysis**: fluid 500 mL plus urine output; potassium is highest after the long gap.",
            "**Peritoneal dialysis**: more potassium is allowed, but protein loss is greater.",
            "**Elderly and frail**: do not restrict protein.",
            "**Diabetes with high potassium**: treat low sugar with glucose, not juice.",
            "**Fasting**: rock salt is still salt; potato, banana and dry fruits carry potassium.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Potassium **6.5 mmol/L or more** or ECG change is an emergency.",
            "**Star fruit** causes hiccups, confusion and seizures in CKD.",
            "Vomiting, drowsiness or poor intake in advanced CKD suggests uraemia.",
            "Refeeding after 5 days of starvation needs thiamine and daily electrolytes.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**KDIGO 2024** favours a plant-dominant, less processed diet over lists of banned foods.",
            "**WHO 2025** excludes kidney impairment from its advice to use potassium salt.",
            "Recheck potassium 2-4 weeks after any diet or drug change.",
          ],
        },
      ],
      tables: [
        {
          heading: "Supporting drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sodium bicarbonate", "500 mg-1 g orally 2-3 times daily", "While bicarbonate is low", "Bloating, sodium load, oedema"],
            ["Calcium polystyrene sulfonate", "15 g orally 1-3 times daily", "Short course by potassium", "Constipation; avoid in bowel obstruction"],
            ["Sodium zirconium cyclosilicate", "10 g orally three times daily, then 5 g daily", "Loading up to 48-72 hours", "Oedema, low potassium"],
            ["Calcium acetate", "667 mg, 1-2 tablets with meals", "Long term", "High calcium, constipation"],
            ["Sevelamer carbonate", "800 mg, 1-2 tablets with each meal", "Long term", "Bloating, constipation"],
            ["Ketoanalogues", "About 1 tablet per 5 kg daily, with meals", "Only with very low protein diet", "High calcium, cost, pill burden"],
          ],
        },
        {
          heading: "Food choices when potassium is high",
          columns: ["Group", "Prefer", "Avoid or leach"],
          rows: [
            ["Vegetables", "Lauki, turai, cabbage, cucumber", "Leach potato, yam, spinach; avoid tomato soup"],
            ["Fruit", "Small apple, pear or pineapple portion", "Banana, dry fruits, juices, star fruit"],
            ["Drinks", "Water, weak tea", "Coconut water, juices, colas"],
            ["Salt", "Measured iodised salt", "Potassium chloride salt"],
          ],
        },
        {
          heading: "Targets by stage",
          columns: ["Nutrient", "Before dialysis (G3-G5)", "On dialysis"],
          rows: [
            ["Protein", "About 0.8 g/kg/day", "1.0-1.2 g/kg/day"],
            ["Energy", "25-35 kcal/kg/day", "25-35 kcal/kg/day"],
            ["Salt", "Under 5 g/day", "Under 5 g/day"],
            ["Phosphate", "Avoid additives", "Avoid additives plus binders"],
          ],
        },
      ],
      remember: [
        "2 g sodium equals 5 g salt.",
        "0.8 before dialysis, 1.0-1.2 after.",
        "Count the dal, do not ban the dal.",
        "No high potassium, no potassium restriction.",
        "Cut, boil, throw, cook: the four steps of leaching.",
        "Low-sodium salt is potassium salt.",
        "Creatinine falling with weight means muscle loss.",
      ],
    },
  },
};

export default revision;
