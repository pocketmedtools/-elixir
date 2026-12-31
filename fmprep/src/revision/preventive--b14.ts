import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"preventive-salt-sugar-transfat-nutrition-label": {
    checked: "2026-12",
    updated: [
      "Supreme Court, November 2026 (2026 INSC 1275): FSSAI directed to bring mandatory red hexagon front-of-pack warnings; check the final rule",
      "WHO 2025: conditional advice for lower-sodium salt with potassium; not in CKD, pregnancy or children",
      "ICMR-NIN 2024: salt up to 5 g, less added sugar, read food labels",
      "WHO 2025: about 60 countries now have best-practice trans-fat policies",
    ],
    master: {
      heading: "Salt, sugar, trans fat and labels in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["HFSS", "Food high in fat, sugar or salt"],
        ["Salt", "Under 5 g/day; sodium under 2 g; sodium x 2.5 = salt"],
        ["Free sugars", "Under 10% of energy, ideally under 5%, about 25 g"],
        ["Trans fat", "Under 1% of energy, about 2 g; raises LDL and lowers HDL"],
        ["Hidden salt", "Pickle, papad, namkeen, bread, noodles, baking soda, effervescent tablets"],
        ["Household audit", "Salt bought per month divided by people and 30 days"],
        ["Oil", "Rotate, reduce to 3-4 teaspoons a day, do not reheat, avoid vanaspati"],
        ["Label", "Serving, per 100 g, per cent daily allowance, ingredient order, date and FSSAI number"],
        ["Label reference", "2,000 kcal, fat 67 g, saturated 22 g, trans 2 g, added sugar 50 g, sodium 2,000 mg"],
        ["Low-sodium salt", "Adults with normal kidneys only"],
        ["Law", "Trans fat limit 2% since January 2022; polar compounds 25%"],
        ["Programme", "Eat Right India, school food rule, NP-NCD, front-of-pack warning order 2026"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Read a food label in five steps",
        steps: [
          { label: "Serving size and servings per pack", detail: "Multiply if you eat the whole pack" },
          { label: "Per 100 g column", detail: "Use it to compare two products" },
          { label: "Sodium, sugar, fat", detail: "Low: sodium 120 mg, sugar 5 g, fat 3 g per 100 g", tone: "decision" },
          { label: "Ingredient list", detail: "Largest first; look for syrup, maida, partially hydrogenated fat", tone: "warn" },
          { label: "Date, symbol, FSSAI number", detail: "Then choose, swap or put it back", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Cutting salt at home",
        steps: [
          { label: "Audit the packet", detail: "1 kg a month for 4 people is about 8 g each per day" },
          { label: "Remove the shaker, pickle and papad", detail: "First 2 weeks" },
          { label: "Cut cooking salt slowly", detail: "Halve over 4-6 weeks; use lemon, garlic, jeera" },
          { label: "Read labels", detail: "Avoid 600 mg sodium or more per 100 g" },
          { label: "Consider low-sodium salt", detail: "Only if eGFR and potassium are normal", tone: "warn" },
          { label: "Under 5 g a day", detail: "Recheck BP in 4 weeks", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Can this patient use potassium salt?",
        root: "Asks for low-sodium salt",
        arms: [
          { label: "Suitable", tone: "good", steps: ["Adult", "Normal eGFR and potassium", "No potassium-raising drug"] },
          { label: "Not suitable", tone: "warn", steps: ["CKD", "Pregnancy or child", "Spironolactone, or ACE inhibitor with low eGFR"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**HFSS** means high in fat, sugar or salt.",
            "**1 g sodium = 2.5 g salt**; one level teaspoon is about 5 g salt.",
            "Free sugars include honey, jaggery and fruit juice, but not whole fruit.",
            "Industrial trans fat comes from partial hydrogenation, as in vanaspati.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Indians eat about 8-11 g salt a day, about twice the limit.",
            "Most salt comes from home cooking, then pickle, papad and snacks.",
            "A 300 mL cola has about **32 g sugar**.",
            "Trans fat comes from vanaspati, bakery food and reheated oil.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Salt expands volume and stiffens vessels, so BP rises.",
            "Sugary drinks do not fill you, so energy intake climbs.",
            "Fructose becomes liver fat.",
            "**Trans fat raises LDL and lowers HDL.**",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Salt: under **5 g** a day.",
            "Free sugars: under 10% of energy, ideally **25 g**.",
            "Saturated fat: under 10% of energy.",
            "Trans fat: under 1% of energy, about **2 g**.",
            "No added sugar under 2 years; no added salt under 1 year.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Household audit: monthly salt divided by people and 30 days.",
            "Label steps: serving, per 100 g, per cent daily, ingredients, date.",
            "The label uses **50 g** for daily sugar, twice the ideal.",
            "Ingredients are listed with the heaviest first.",
            "Low sodium means not over 120 mg per 100 g.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Agree one change a month with the person who cooks.",
            "Cut salt slowly; taste adapts in 4-8 weeks.",
            "Replace cola with water or plain buttermilk.",
            "Rotate oils and keep to 3-4 teaspoons per person per day.",
            "Cutting 4-5 g salt lowers systolic BP by about 4-5 mmHg in hypertension.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Low-sodium salt replaces part of sodium with **potassium**.",
            "WHO 2025 suggests it for adults, as a conditional recommendation.",
            "Avoid it in **CKD, pregnancy and children**.",
            "Check creatinine and potassium first if on an ACE inhibitor or ARB.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Rock salt and pink salt are not low in sodium and often lack iodine.",
            "Older adults on thiazides can develop low sodium.",
            "In diabetes, jaggery and honey count as sugar.",
            "Schools: no HFSS sale within 50 metres of the gate.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "Supreme Court 2026 ordered **red hexagon** front-of-pack warnings; the rule is awaited.",
            "FSSAI limits industrial trans fat to **2%** since January 2022.",
            "Frying oil is unfit above **25% total polar compounds**.",
            "ICMR-NIN 2024 stresses less salt, less sugar and label reading.",
          ],
        },
      ],
      tables: [
        {
          heading: "Salt products and cautions",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Iodised salt", "Under 5 g/day oral", "Lifelong", "Store closed; add late in cooking"],
            ["Potassium-enriched salt", "Replaces table salt", "Long term if safe", "Hyperkalaemia; avoid in CKD, pregnancy, children"],
            ["ORS", "As needed for losses", "Until losses stop", "Not a daily drink"],
          ],
        },
        {
          heading: "Daily limits",
          columns: ["Nutrient", "Limit", "Hidden source"],
          rows: [
            ["Salt", "Under 5 g", "Pickle, papad, bread"],
            ["Free sugar", "Under 50 g, ideally 25 g", "Tea, cola, health drinks"],
            ["Saturated fat", "Under 22 g", "Ghee, palm oil, biscuits"],
            ["Trans fat", "Under 2 g", "Vanaspati, bakery"],
          ],
        },
        {
          heading: "Label per 100 g",
          columns: ["Item", "Low", "High"],
          rows: [
            ["Sodium", "120 mg or less", "600 mg or more"],
            ["Sugar", "5 g or less", "Over 22.5 g"],
            ["Fat", "3 g or less", "Over 17.5 g"],
            ["Saturated fat", "1.5 g or less", "Over 5 g"],
          ],
        },
      ],
      remember: [
        "**5-25-2**: salt 5 g, sugar 25 g, trans fat 2 g.",
        "Sodium x 2.5 = salt.",
        "Compare per 100 g, eat per serving.",
        "First three ingredients tell the truth.",
        "Rock salt is still salt.",
        "Rotate, reduce, do not reheat oil.",
        "Potassium salt and CKD do not mix.",
      ],
    },
  },
};

export default revision;
