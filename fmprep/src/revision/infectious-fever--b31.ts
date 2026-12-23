import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-amoebiasis": {
    checked: "2026-10",
    updated: [
      "CDC Yellow Book 2026: metronidazole or tinidazole, then a luminal agent, for amoebiasis - two-step rule unchanged.",
      "IDSA 2017 (current): tinidazole or nitazoxanide first choice for giardiasis; metronidazole is the alternative.",
      "Stool antigen and multiplex PCR are now preferred over microscopy alone; they separate E. histolytica from E. dispar.",
    ],
    master: {
      heading: "Master revision table - Amoebiasis and giardiasis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definitions", "**Amoebiasis**: E. histolytica, with or without symptoms (90% silent). **Giardiasis**: Giardia duodenalis in the upper small bowel."],
        ["Spread", "Faecal-oral **cysts**; boiling kills them, usual chlorine dose does not. **10-25 Giardia cysts** are enough."],
        ["Amoeba mechanism", "Gal/GalNAc lectin, amoebapores, cysteine proteases: **flask-shaped ulcer**, then portal vein to liver."],
        ["Giardia mechanism", "**No invasion**: flattens brush border, lowers disaccharidases, causes fat and lactose malabsorption."],
        ["Amoebic features", "Slow onset 1-3 weeks, tenesmus, **blood and mucus**, little fever. Severe: megacolon, amoeboma."],
        ["Giardia features", "**Foul greasy stools**, bloating, rotten-egg burps, weight loss, **no blood**."],
        ["Differential", "Shigellosis, **ulcerative colitis**, C. difficile, TB, cancer; coeliac disease, tropical sprue."],
        ["Tests", "**Antigen or PCR**; fresh stool within 30 minutes, 3 samples; serology over 90% in liver abscess; PAS biopsy."],
        ["Amoeba step 1", "**Metronidazole 500-750 mg TDS 7-10 days** or **tinidazole 2 g daily 3 days**."],
        ["Amoeba step 2", "**Diloxanide 500 mg TDS 10 days** or **paromomycin 25-35 mg/kg/day 7 days**."],
        ["Giardia", "**Tinidazole 2 g once**, or nitazoxanide 500 mg BD 3 days, or metronidazole 250 mg TDS 5-7 days. **No luminal agent**."],
        ["Fulminant colitis", "IV metronidazole plus broad-spectrum antibiotics, stop steroids, **early surgeon**; mortality 40% or more."],
        ["Cyst passer", "Unspecified cysts and well: no treatment. **Confirmed E. histolytica: luminal agent alone**."],
        ["Prevention", "Boil or 1-micrometre filter, toilets, handwashing, off work until **48 hours** after diarrhoea stops, IDSP report."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Diarrhoea with a suspected protozoan cause",
        steps: [
          { label: "Shock, peritonism, distension or tender liver?", tone: "decision", detail: "Yes: admit, IV fluids, surgeon, ultrasound" },
          { label: "Blood in stool?", tone: "decision", detail: "Acute: treat as shigellosis first, review in 48 hours" },
          { label: "Slow onset or no response: test for amoeba", detail: "Antigen or PCR; fresh stool for trophozoites with red cells" },
          { label: "No blood, greasy, over 1-2 weeks: test for Giardia", detail: "Antigen or PCR; tTG-IgA for coeliac disease" },
          { label: "Bloody colitis and steroids planned?", tone: "warn", detail: "Exclude amoebiasis first" },
          { label: "Treat the proven parasite", tone: "good", detail: "Amoeba: two drugs. Giardia: one drug" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment of amoebiasis by severity",
        steps: [
          { label: "Confirmed carrier, no symptoms", detail: "Luminal agent alone: diloxanide 500 mg TDS 10 days" },
          { label: "Colitis, stable", detail: "Metronidazole 500-750 mg TDS 7-10 days or tinidazole 2 g daily 3 days" },
          { label: "Then clear the lumen", tone: "good", detail: "Diloxanide 10 days or paromomycin 25-35 mg/kg/day 7 days" },
          { label: "Fulminant colitis", tone: "warn", detail: "IV metronidazole 500 mg 8-hourly + ceftriaxone; stop steroids" },
          { label: "Perforation or megacolon over 24-48 hours", tone: "warn", detail: "Resection with stoma" },
        ],
      },
      {
        kind: "compare",
        heading: "Amoebiasis versus giardiasis",
        columns: ["Feature", "Amoebiasis", "Giardiasis"],
        rows: [
          ["Site", "Colon", "Duodenum, jejunum"],
          ["Invades", "Yes", "No"],
          ["Stool", "Blood and mucus", "Greasy, foul, no blood"],
          ["Key complication", "Liver abscess, perforation", "Malabsorption, lactose intolerance"],
          ["Host clue", "Steroids, pregnancy, alcohol", "IgA deficiency, creche"],
          ["Treatment", "Nitroimidazole then luminal agent", "Tinidazole single dose"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Amoebiasis** is infection with Entamoeba histolytica; about 90% have no symptoms.",
            "**Entamoeba dispar** looks the same but is harmless and commoner.",
            "**Giardiasis** is infection of the upper small bowel with Giardia duodenalis.",
            "Both spread by **cysts** in water, food and on hands.",
            "Liver abscess is **7-10 times** commoner in men.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Poor sanitation, untreated water, creches, travel and oral-anal sex.",
            "Severe amoebiasis: **steroids, pregnancy, malnutrition, alcohol, cancer**.",
            "Recurrent giardiasis: think of **IgA deficiency, CVID and HIV**.",
            "Only **10-25 Giardia cysts** are needed to infect.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Amoebae stick by a **Gal/GalNAc lectin** and kill cells with amoebapores.",
            "They make **flask-shaped ulcers** with normal mucosa between them.",
            "They travel by the **portal vein** to the liver.",
            "Giardia **does not invade**; it damages the brush border and causes malabsorption.",
            "Metronidazole reaches tissue but leaves cysts in the **lumen**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Amoebic colitis: **slow onset**, tenesmus, blood and mucus, little fever.",
            "Giardiasis: **foul greasy stools**, bloating, rotten-egg burps, weight loss, no blood.",
            "Fulminant colitis: high fever, distension, guarding, **toxic megacolon**.",
            "**Amoeboma**: right iliac fossa mass that mimics cancer or TB.",
            "Always feel for a **tender liver**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Shigellosis**: sudden onset, high fever, many pus cells; far commoner in India.",
            "**Ulcerative colitis**: exclude amoebiasis before steroids.",
            "Greasy stools: coeliac disease, tropical sprue, bacterial overgrowth, pancreatitis.",
            "Low CD4: Cryptosporidium, Cystoisospora, microsporidia, CMV.",
            "High eosinophils suggest **Strongyloides**, not these two.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Stool antigen or PCR** is best for both infections.",
            "Wet mount within **30 minutes**; send **three samples**.",
            "**Trophozoites with red cells** mean invasive amoebiasis.",
            "Serology is over 90% positive in liver abscess but stays positive for years.",
            "Biopsy the ulcer edge and ask for **PAS stain**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Amoeba step 1: **metronidazole 500-750 mg TDS 7-10 days** or tinidazole 2 g daily 3 days.",
            "Amoeba step 2: **diloxanide 500 mg TDS 10 days** or paromomycin 7 days.",
            "Giardia: **tinidazole 2 g once**; child 50 mg/kg from 3 years.",
            "Alternatives: nitazoxanide 3 days or metronidazole 5-7 days.",
            "Give ORS; **avoid loperamide** in dysentery; no alcohol with nitroimidazoles.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Fulminant colitis: IV metronidazole **500 mg 8-hourly** plus ceftriaxone or piperacillin-tazobactam.",
            "**Stop steroids** and antimotility drugs; correct potassium.",
            "Surgery for perforation, bleeding, or megacolon not settling in **24-48 hours**.",
            "Write the **luminal agent** on the discharge sheet.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: **metronidazole** for invasive amoebiasis; **paromomycin** for the lumen.",
            "Avoid tinidazole in the first trimester.",
            "Metronidazole raises **INR with warfarin** and raises lithium levels.",
            "Well person with unspecified cysts: **no metronidazole**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **48-72 hours**; dysentery should improve in 3-5 days.",
            "Refer for a mass, weight loss, age over 45, or no response in 5 days.",
            "Loose stools after cured giardiasis are often **lactose intolerance**.",
            "Boil water **1 minute**; stay off food work until 48 hours after diarrhoea stops.",
            "Report clusters on **IDSP-IHIP**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Metronidazole (amoeba)", "500-750 mg oral TDS; child 35-50 mg/kg/day", "7-10 days", "Metallic taste, neuropathy; no alcohol"],
            ["Tinidazole (amoeba)", "2 g oral daily; child 50 mg/kg", "3 days", "Avoid in first trimester"],
            ["Diloxanide furoate", "500 mg oral TDS; child 20 mg/kg/day", "10 days", "Flatulence; avoid in pregnancy"],
            ["Paromomycin", "25-35 mg/kg/day oral in 3 doses", "7 days", "Diarrhoea; suits pregnancy"],
            ["Tinidazole (Giardia)", "2 g oral; child 50 mg/kg", "Single dose", "From 3 years of age"],
            ["Nitazoxanide (Giardia)", "500 mg BD; 200 mg BD at 4-11 y; 100 mg BD at 1-3 y", "3 days", "Take with food; coloured urine"],
            ["Metronidazole (Giardia)", "250 mg oral TDS; child 15 mg/kg/day", "5-7 days", "As above"],
          ],
        },
        {
          heading: "Amoebic versus bacillary dysentery",
          columns: ["Feature", "Amoebic", "Bacillary"],
          rows: [
            ["Onset", "Gradual, 1-3 weeks", "Sudden, 1-3 days"],
            ["Fever", "Little or none", "High"],
            ["Stool", "Offensive, blood mixed in", "Small, frequent, bright blood"],
            ["Microscopy", "Few pus cells, trophozoites", "Many pus cells"],
            ["Ulcers", "Flask-shaped, normal mucosa between", "Shallow, diffuse inflammation"],
          ],
        },
        {
          heading: "Stool report shows cysts - what to do",
          columns: ["Report", "Symptoms", "Action"],
          rows: [
            ["E. histolytica/dispar, unspecified", "None", "Antigen or PCR; no metronidazole"],
            ["E. histolytica confirmed", "None", "Luminal agent alone"],
            ["E. histolytica confirmed", "Colitis", "Tissue drug, then luminal agent"],
            ["Entamoeba coli", "Any", "Harmless; look for another cause"],
            ["Giardia", "Yes", "Treat"],
          ],
        },
      ],
      remember: [
        "**Amoeba: two drugs - tissue, then lumen.** Giardia: one drug.",
        "**Blood is amoeba, grease is Giardia.**",
        "**Red cells inside the trophozoite** mean invasion.",
        "**E. dispar** explains most cyst reports in well people.",
        "**No steroids** for bloody colitis until amoebiasis is excluded.",
        "Recurrent Giardia: check **immunoglobulins**.",
        "Giardia looks like a **monkey face** and moves like a **falling leaf**.",
      ],
    },
  },
};

export default revision;
