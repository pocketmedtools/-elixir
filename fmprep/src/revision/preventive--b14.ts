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
  "preventive-road-safety": {
    checked: "2026-12",
    updated: [
      "MoRTH report for 2025: 1,84,769 deaths, highest on record; two-wheelers 47.7%",
      "PM RAHAT, February 2026: new name of the cashless scheme; Rs 1.5 lakh for 7 days, dial 112",
      "Rah-Veer, April 2025: reward Rs 25,000 for golden-hour help",
      "Draft rule, December 2026: two helmets with each new two-wheeler and ABS from April 2028; not yet law",
    ],
    master: {
      heading: "Road traffic injuries in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Injury from a crash on a public road with a moving vehicle; death within 30 days"],
        ["India 2025", "5.04 lakh crashes, 1.85 lakh deaths, 506 a day"],
        ["Victims", "Two-wheelers 47.7%, pedestrians 20.4%"],
        ["Risk factors", "Speed (about 70% of deaths), alcohol, phone, no helmet or belt, poor roads"],
        ["Haddon matrix", "Pre-crash, crash, post-crash x host, vehicle, physical and social environment"],
        ["Safe System", "Safe roads, speeds, vehicles, users and post-crash care"],
        ["4 Es", "Education, Enforcement, Engineering, Emergency care"],
        ["Protection", "Helmet cuts deaths about 40%; seat belt about half in front seats"],
        ["Law", "129 helmet, 185 alcohol 30 mg/100 mL, 134A Good Samaritan, 162 cashless, 199A juvenile"],
        ["PM RAHAT", "Rs 1.5 lakh, 7 days, any road, designated hospital, dial 112"],
        ["Black spot", "500 m, 3 years, 5 fatal or grievous crashes or 10 deaths"],
        ["Family physician", "Fitness to drive, counselling, first aid training, register, PTSD screening"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From roadside to cashless care",
        steps: [
          { label: "Make scene safe and call 112", detail: "108 or 1033 also work; any bystander can call" },
          { label: "Stop bleeding, open airway", detail: "Do not remove helmet unless breathing is blocked", tone: "warn" },
          { label: "Right hospital within the golden hour", detail: "Phone ahead; good Samaritan may leave" },
          { label: "Treat first, then paperwork", detail: "ABCDE; tranexamic acid 1 g within 3 hours if bleeding", tone: "decision" },
          { label: "Register under PM RAHAT", detail: "Police confirm on eDAR; hospital claims on TMS" },
          { label: "Cashless care", detail: "Up to Rs 1.5 lakh for 7 days", tone: "good" },
        ],
      },
      {
        kind: "cycle",
        heading: "Black-spot correction",
        steps: [
          { label: "Identify", detail: "500 m, 3 years, 5 serious crashes or 10 deaths" },
          { label: "Visit and draw collisions", detail: "Police, PWD and health together" },
          { label: "Quick fixes", detail: "Signs, rumble strips, lights, close median gaps" },
          { label: "Permanent fixes", detail: "Junction redesign, underpass, barrier" },
          { label: "Evaluate", detail: "Three-year count with a comparison site", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Haddon matrix in brief",
        columns: ["Phase", "Host", "Vehicle", "Environment"],
        rows: [
          ["Pre-crash", "Sober, rested", "Brakes, ABS", "Lights, footpath, speed law"],
          ["Crash", "Helmet, belt", "Airbag", "Barrier, enforcement"],
          ["Post-crash", "First-aid skill", "Easy extrication", "Ambulance, PM RAHAT, Good Samaritan"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Say road traffic **injury**, not accident, because it is preventable.",
            "India 2025: **1,84,769 deaths**, about 506 a day.",
            "Two-wheeler users are **47.7%** of deaths and pedestrians 20.4%.",
            "Worldwide it is the leading killer at 5-29 years.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Speed** is linked to about 70% of Indian road deaths.",
            "Host: young men, alcohol, phone, fatigue, no helmet.",
            "Vehicle: bad brakes, overloading, no reflectors.",
            "Environment: mixed traffic, poor light, weak enforcement.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Energy rises with the **square of speed**.",
            "A helmet spreads force and lengthens stopping time.",
            "Deaths have three peaks: minutes, hours and weeks.",
            "The second peak is where **golden hour** care saves lives.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Haddon matrix**: three phases by host, vehicle and environment.",
            "Pre-crash stops the event; crash reduces injury; post-crash reduces death.",
            "**Safe System**: roads, speeds, vehicles, users and post-crash care.",
            "4 Es: Education, Enforcement, Engineering, Emergency care.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Black spot: **500 m, 3 years, 5 serious crashes or 10 deaths**.",
            "eDAR collects crash data with GPS.",
            "Rates: deaths per lakh population, per 10,000 vehicles, per 100 crashes.",
            "Regression to the mean can fake success after repairs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Counsel on a strapped ISI helmet for rider and pillion.",
            "Seat belts in all seats; child seat in the rear.",
            "Child 9 months to 4 years on a two-wheeler: helmet, harness, under 40 km/h.",
            "Legal alcohol limit is **30 mg per 100 mL** of blood.",
            "Warn about sedating drugs and record it.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Call **112**, control bleeding, open the airway, protect the neck.",
            "Tranexamic acid 1 g IV within **3 hours** if bleeding.",
            "Treat first; police papers come later.",
            "**PM RAHAT** pays up to Rs 1.5 lakh for 7 days.",
            "Stabilisation cover is 24 hours, or 48 hours if life-threatening.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Epilepsy bars a driving licence in India.",
            "Pregnancy: lap belt below the bump; check after any crash.",
            "Commercial drivers: screen vision, BP, glucose and sleep apnoea.",
            "Juvenile driver: guardian or owner is punished under **Section 199A**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer head, neck, chest, abdominal, pelvic and long bone injury.",
            "Screen for stress disorder and depression at 1 and 3 months.",
            "**Section 134A** protects the Good Samaritan.",
            "Hit-and-run: Rs 2 lakh for death, Rs 50,000 for grievous hurt.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "The cashless scheme became **PM RAHAT** in February 2026.",
            "Rah-Veer reward is **Rs 25,000** since April 2025.",
            "Two-helmet and ABS rules are still a draft in December 2026.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in the first hour",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tranexamic acid", "1 g IV over 10 min, then 1 g over 8 h", "Start within 3 h", "Harm if late"],
            ["Crystalloid", "250 mL IV boluses", "To radial pulse", "Early blood in shock"],
            ["Fentanyl", "25-50 microgram IV", "Every 5-10 min to comfort", "Low BP, slow breathing"],
            ["Td vaccine", "0.5 mL IM", "If due", "Add immunoglobulin 250 IU if unimmunised, dirty wound"],
          ],
        },
        {
          heading: "Motor Vehicles Act sections",
          columns: ["Section", "Subject", "Key point"],
          rows: [
            ["129", "Helmet", "Above 4 years"],
            ["134A", "Good Samaritan", "No liability"],
            ["161", "Hit and run", "Rs 2 lakh, Rs 50,000"],
            ["162", "Cashless care", "PM RAHAT"],
            ["185", "Alcohol", "30 mg/100 mL"],
            ["199A", "Juvenile", "Guardian liable"],
          ],
        },
        {
          heading: "India in two years",
          columns: ["Measure", "2024", "2025"],
          rows: [
            ["Crashes", "4,87,707", "5,03,945"],
            ["Deaths", "1,77,175", "1,84,769"],
            ["Per day", "485", "506"],
          ],
        },
      ],
      remember: [
        "**500-3-5-10** for a black spot.",
        "1.5 lakh, 7 days, any road, dial 112.",
        "134A protects, 162 pays, 185 punishes alcohol.",
        "Energy rises with speed squared.",
        "An unstrapped helmet is a hat.",
        "Passive protection beats advice.",
        "Treat first, police papers later.",
      ],
    },
  },
};

export default revision;
