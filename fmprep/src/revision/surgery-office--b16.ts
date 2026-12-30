import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"surgery-office-haemorrhoids": {
    checked: "2026-12",
    updated: [
      "AGA 2026: anoscopy before treatment in new patients, topical steroid no longer than 2 weeks, banding or infrared coagulation before surgery for grade I-III.",
      "ASCRS 2024: diet and behaviour change first; office procedures for grade I-II and selected grade III.",
      "Thrombosed external pile: ASCRS 2024 supports early excision in selected patients, AGA 2026 advises incision and drainage.",
    ],
    master: {
      heading: "Haemorrhoids in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Symptomatic, enlarged, displaced anal cushions"],
        ["Types", "Internal (painless bleed), external (painful if thrombosed), mixed"],
        ["Goligher grade", "I bleeds; II reduces itself; III pushed back; IV irreducible"],
        ["Positions", "3, 7 and 11 o'clock in lithotomy"],
        ["Assessment", "Inspection, digital examination, anoscopy, haemoglobin"],
        ["Colonoscopy", "Red flags, anaemia, screening age, persistent bleeding"],
        ["First line", "Fibre 25-30 g, fluids, no straining, sitz baths, laxative"],
        ["Office", "Banding for grade I-III, 1-2 cm above dentate line"],
        ["Surgery", "Grade IV, failed banding, large external part"],
        ["Best operation", "Excision: lowest recurrence, most pain"],
        ["Thrombosed pile", "Early and severe: excise; after 72 hours: conservative"],
        ["Pregnancy", "Conservative; most settle after delivery"],
        ["Danger triad", "Pain, fever, urinary retention after banding: sepsis"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Bleeding or lump: is it piles?",
        steps: [
          { label: "Check pulse, BP and pallor", detail: "Shock: resuscitate and admit", tone: "warn" },
          { label: "Ask pain, prolapse, bowel habit, weight, drugs", tone: "neutral" },
          { label: "Inspect, digital examination, anoscopy", detail: "Before treatment, whenever feasible" },
          { label: "Red flag, anaemia or mass?", detail: "Yes: colonoscopy or urgent referral", tone: "decision" },
          { label: "Piles confirmed: write site and Goligher grade", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for internal piles",
        steps: [
          { label: "Fibre, fluids, toilet habits", detail: "25-30 g fibre; review at 4-6 weeks", tone: "good" },
          { label: "Laxative and short symptom relief", detail: "Ispaghula 3.5 g OD-BD, PEG 17 g OD, MPFF for flare" },
          { label: "Rubber band ligation", detail: "Grade I-III; repeat every 4-6 weeks" },
          { label: "Haemorrhoidectomy or alternative", detail: "Grade IV, failed banding, large external part", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Painful lump at the anal verge",
        root: "Thrombosed external pile",
        arms: [
          { label: "Under 72 hours, severe pain", tone: "decision", steps: ["Excision under local anaesthetic", "Sitz baths and laxative after"] },
          { label: "Over 72 hours or settling", tone: "good", steps: ["Sitz baths, analgesia, stool softener", "Resolves in 2-4 weeks"] },
          { label: "Dusky irreducible prolapse", tone: "warn", steps: ["Strangulated internal piles", "Admit for surgical review"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Haemorrhoids are **symptomatic, displaced anal cushions**; the cushions themselves are normal.", "**Internal** piles start above the dentate line and bleed without pain.", "**External** piles lie below it and hurt when they clot.", "Up to **two-thirds of pregnant women** are affected."] },
        { title: "Causes and risk factors", points: ["**Straining**, hard stool, low fibre and long toilet sitting.", "Pregnancy, ageing, obesity, chronic cough and diarrhoea.", "**Treitz muscle** support breaks, so cushions slide down.", "Portal hypertension causes **rectal varices**, not piles."] },
        { title: "Classification that matters", points: ["**Grade I** bleeds only.", "**Grade II** prolapses and returns by itself.", "**Grade III** must be pushed back.", "**Grade IV** stays out."] },
        { title: "Clinical features", points: ["**Painless bright red blood** on paper or dripping at the end of stool.", "Lump, mucus, itching and soiling.", "**Severe pain** means fissure, thrombosis, abscess or cancer.", "Radial folds are piles; **concentric folds** are rectal prolapse."] },
        { title: "Investigations", points: ["**Anoscopy** confirms the diagnosis; soft internal piles are often not palpable.", "Check haemoglobin if bleeding is frequent.", "**Colonoscopy** for red flags, anaemia, screening age or persistent bleeding.", "Check INR and platelets before a procedure when at risk."] },
        { title: "Treatment - first line", points: ["**Fibre 25-30 g** daily with 2-3 litres of fluid.", "No straining, no phone, about 5 minutes on the toilet.", "Ispaghula or **polyethylene glycol** keeps stool soft.", "Sitz bath for 10-15 minutes, 2-3 times daily.", "Topical steroid for **2 weeks at most**."] },
        { title: "Treatment - next steps", points: ["**Rubber band ligation** is the usual office procedure for grade I-III.", "Place the band **1-2 cm above the dentate line**.", "**Excision** for grade IV, failed banding or large external piles.", "Stapling recurs more: **32% versus 14%** at one year."] },
        { title: "Special groups", points: ["**Pregnancy**: conservative care; most improve after delivery.", "Severe thrombosed pile in pregnancy can be excised under local anaesthetic.", "**Anticoagulants**: delayed bleeding can occur 1-2 weeks after banding.", "**Cirrhosis**: exclude varices before banding."] },
        { title: "Complications and red flags", points: ["**Pain, fever and retention** after banding means pelvic sepsis.", "**Secondary haemorrhage** comes 7-10 days after surgery.", "Late problems are stenosis, incontinence and recurrence.", "Mass, weight loss or anaemia needs urgent evaluation."] },
        { title: "Referral and follow-up", points: ["Review at **4-6 weeks** and continue fibre for life.", "Refer grade III-IV, failed care or unclear diagnosis.", "Thrombosed pile: **excise early**, treat conservatively after 72 hours.", "Warn against caustic injections by unqualified clinics."] },
      ],
      tables: [
        {
          heading: "Drugs for haemorrhoids",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ispaghula husk", "3.5 g oral OD-BD with a glass of water", "Long term", "Bloating; not in obstruction"],
            ["Polyethylene glycol", "17 g oral OD", "Titrate to soft stool", "Loose stool, bloating"],
            ["MPFF", "1000 mg TDS for 4 days, then BD for 3 days", "Then 1000 mg OD, up to 2-3 months", "GI upset; avoid in first trimester"],
            ["Lidocaine 2-5%", "Thin layer to verge, up to 3-4 times daily", "1-2 weeks", "Contact dermatitis"],
            ["Hydrocortisone cream", "Thin layer BD", "7 days, never over 2 weeks", "Skin thinning"],
          ],
        },
        {
          heading: "Grade and treatment",
          columns: ["Grade", "Prolapse", "Treatment"],
          rows: [
            ["I", "None", "Conservative, then banding or infrared"],
            ["II", "Returns by itself", "Conservative, then banding"],
            ["III", "Pushed back", "Banding, then surgery"],
            ["IV", "Permanent", "Excisional haemorrhoidectomy"],
          ],
        },
        {
          heading: "Piles or something else?",
          columns: ["Condition", "Clue", "Next step"],
          rows: [
            ["Fissure", "Knife-like pain, midline tear", "Laxative, diltiazem"],
            ["Rectal prolapse", "Concentric folds", "Surgical referral"],
            ["Cancer", "Hard mass, weight loss", "Urgent colonoscopy"],
            ["Rectal varix", "Cirrhosis, crosses dentate line", "Specialist care, no blind banding"],
            ["Abscess", "Throbbing pain, fever", "Same-day drainage"],
          ],
        },
      ],
      remember: [
        "**Bleeds, returns, pushed, permanent**: Goligher I to IV.",
        "**3-7-11** are the pile positions in lithotomy.",
        "**Above the line, no pain**: that is why banding is painless.",
        "**72 hours** decides excision of a thrombosed external pile.",
        "**Pain, fever, retention** after banding: think sepsis.",
        "Excision hurts most and **recurs least**.",
        "Never blame **anaemia** on piles without checking the colon.",
      ],
    },
  },
};

export default revision;
