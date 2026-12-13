import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "symptom-approach-chronic-abdominal-pain": {
    checked: "2026-10",
    updated: [
      "ACG H. pylori guideline 2024: 14-day bismuth quadruple therapy first-line; vonoprazan-amoxicillin dual therapy as an alternative.",
      "Maastricht VI/Florence 2022: bismuth quadruple where clarithromycin resistance exceeds 15%; confirm eradication in all.",
      "ATLANTIS trial 2023: low-dose titrated amitriptyline 10-30 mg effective as GP-started second-line IBS treatment.",
      "INMA/ISG Indian IBS consensus 2023: positive Rome IV diagnosis with limited, India-relevant tests (coeliac, giardia, TB).",
      "AGA 2022 IBS-C and IBS-D guidelines and AGA 2022 diet update (3-phase low-FODMAP).",
      "NICE DG56 2023: FIT 10 microgram Hb/g or more triggers urgent colorectal referral in symptomatic adults.",
      "ACG coeliac guideline 2023: tTG-IgA with total IgA on a gluten diet; biopsy confirmation in adults.",
    ],
    master: {
      heading: "Master revision table - chronic abdominal pain",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Continuous or recurrent abdominal pain for **3 months or more** (2 months in children); most have a **disorder of gut-brain interaction (DGBI)**, a minority organic disease."],
        ["Epidemiology", "Rome Foundation Global Study 2021: any DGBI **40.3% internet, 20.7% household**; IBS 4.1% and 1.5%; FD 7.2% and 4.8%; India IBS about 4%, **male predominance** in clinics."],
        ["Causes - four bins", "**DGBI** (IBS, FD, CAPS, functional biliary, narcotic bowel); **structural** (ulcer, gallstones, chronic pancreatitis, abdominal TB, Crohn, coeliac, cancer, mesenteric ischaemia, endometriosis); **abdominal wall**; **systemic** (porphyria, lead, hypercalcaemia, Addison, DKA)."],
        ["Pathophysiology", "Visceral pain is midline by embryology (foregut epigastric, midgut periumbilical, hindgut suprapubic); DGBI from **visceral hypersensitivity**, altered motility, microbiota and brain-gut axis; opioids cause hyperalgesia."],
        ["Rome IV IBS", "Pain **1 day a week**, last **3 months**, with **2 of 3** (defecation, frequency, form), onset **6 months** before; subtypes C, D, M, U by Bristol stool form."],
        ["Rome IV FD and CAPS", "FD: fullness, early satiation, epigastric pain or burning; **PDS 3 days a week, EPS 1 day a week**. CAPS: near-continuous pain unrelated to gut events, limits function."],
        ["Alarm features", "Age over 50, weight loss, bleeding, iron deficiency, **nocturnal symptoms**, fever, dysphagia, vomiting, mass, family history of CRC, IBD or coeliac."],
        ["Key examination", "Pallor, Virchow node, mass, organomegaly, ascites, doughy abdomen, **Carnett sign**, hernial orifices, PR and pelvic examination, dermatomes."],
        ["Investigations", "CBC, CRP, HbA1c, LFT, urine, stool ova x3, **tTG-IgA with total IgA**, **calprotectin (under 50 normal, over 200 colonoscopy)**, H. pylori stool antigen, USG; FIT 10 or more; endoscopy, colonoscopy, CECT if alarm."],
        ["Treatment - first line", "Name the diagnosis and explain; regular meals, **ispaghula 3.5 g**, low-FODMAP in 3 phases; **mebeverine 135 mg TDS** or dicyclomine 10-20 mg TDS or peppermint oil."],
        ["Treatment - next steps", "**Amitriptyline 10 mg at night to 30-50 mg** for 6 months; IBS-D loperamide, **rifaximin 550 mg TDS 14 days**; IBS-C PEG 17 g, lubiprostone 8 microgram BD; FD PPI 4-8 weeks, itopride; CBT, hypnotherapy."],
        ["H. pylori", "Test off PPI 2 weeks; **bismuth quadruple 14 days** (PPI BD, bismuth 120 mg QID, tetracycline 500 mg QID, metronidazole 400-500 mg TDS-QID); test of cure at 4 weeks."],
        ["Referral and follow-up", "Urgent with any alarm feature or positive FIT; routine if no response at **12 weeks**; review at 4-6 weeks; never escalate opioids."],
        ["Exam one-liners", "IBS is **1-3-2-6**; Carnett positive means wall pain; pain that wakes is organic; in India think **ileocaecal TB versus Crohn**; opioids cause narcotic bowel syndrome."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Chronic abdominal pain - OPD pathway",
        steps: [
          { label: "Pain 3 months or more: history and examination", detail: "SOCRATES, relation to meals, defecation, menses, sleep; Carnett sign; PR and pelvic examination" },
          { label: "Any alarm feature?", detail: "Age over 50, weight loss, bleeding, anaemia, nocturnal symptoms, fever, mass, dysphagia, vomiting, family history", tone: "decision" },
          { label: "Yes: targeted organic work-up and referral", detail: "Endoscopy, colonoscopy with ileal biopsy, CECT, FIT, ascitic ADA; think TB, cancer, IBD, pancreatitis", tone: "warn" },
          { label: "No: limited tests", detail: "CBC, CRP, tTG-IgA, calprotectin, stool ova x3, H. pylori stool antigen for dyspepsia, USG" },
          { label: "Normal: positive Rome IV diagnosis", detail: "IBS (subtype by Bristol form), functional dyspepsia (PDS or EPS), CAPS or abdominal wall pain" },
          { label: "Treat and review at 4-6 weeks", detail: "Explain, diet, antispasmodic, neuromodulator; re-evaluate if any new alarm feature", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "IBS management ladder",
        steps: [
          { label: "Explanation and reassurance", detail: "Name the diagnosis, gut-brain model, address cancer fear, set functional goals", tone: "good" },
          { label: "Diet and lifestyle", detail: "Regular meals, ispaghula 3.5 g once or twice daily, limit caffeine; low-FODMAP 2-6 weeks then reintroduce" },
          { label: "Symptom-directed drugs", detail: "Mebeverine 135 mg TDS or peppermint oil; IBS-D loperamide 2-4 mg; IBS-C PEG 17 g daily" },
          { label: "Neuromodulator", detail: "Amitriptyline 10 mg at night, titrate to 30-50 mg, 6 months; SSRI for IBS-C or anxiety", tone: "decision" },
          { label: "Second-line specific agents", detail: "Rifaximin 550 mg TDS 14 days (IBS-D); lubiprostone 8 microgram BD or linaclotide 290 microgram (IBS-C)" },
          { label: "Psychological therapy and referral", detail: "CBT, gut-directed hypnotherapy; refer after 12 weeks without response; never opioids", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Functional versus organic chronic abdominal pain",
        columns: ["Feature", "Disorder of gut-brain interaction", "Organic disease"],
        rows: [
          ["Course", "Long, fluctuating, stress-linked", "Shorter, progressive"],
          ["Sleep", "Does not wake the patient", "Nocturnal pain or diarrhoea"],
          ["Weight", "Stable", "Weight loss"],
          ["Examination", "Normal or mild diffuse tenderness", "Mass, organomegaly, ascites, pallor"],
          ["Basic tests", "Normal CBC, CRP, calprotectin", "Anaemia, raised CRP, calprotectin over 200"],
          ["Approach", "Positive Rome IV diagnosis and stepped care", "Targeted investigation and specific treatment"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Chronic abdominal pain** is continuous or recurrent abdominal pain for 3 months or more; 2 months in children.",
            "Most primary care patients have a **disorder of gut-brain interaction** (DGBI), the Rome IV term for functional disorders.",
            "Global study 2021: any DGBI in **40.3%** by internet survey and **20.7%** by household survey.",
            "Indian community **IBS prevalence** is about 4%, with male predominance in clinic series.",
            "India's organic tail: **abdominal TB**, H. pylori, tropical pancreatitis, gallstones, coeliac disease, giardiasis and worms.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**DGBI**: IBS, functional dyspepsia, centrally mediated abdominal pain syndrome, functional biliary pain, narcotic bowel syndrome.",
            "**Structural**: ulcer, gallstones, chronic pancreatitis, ileocaecal TB, Crohn disease, coeliac disease, cancer, mesenteric ischaemia, endometriosis.",
            "**Abdominal wall**: anterior cutaneous nerve entrapment, hernia, herpes zoster, diabetic truncal radiculopathy.",
            "**Systemic**: acute porphyria, lead poisoning, hypercalcaemia, Addison disease, DKA, sickle cell disease, familial Mediterranean fever.",
            "**Post-infection IBS** follows about 10% of gastroenteritis episodes; anxiety and childhood adversity also raise risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Visceral pain is dull and midline: **foregut epigastric, midgut periumbilical, hindgut suprapubic**.",
            "Parietal pain is sharp, localised and worse with movement; referred pain arises from viscerosomatic convergence.",
            "**Visceral hypersensitivity** and central amplification drive IBS and FD; low-dose tricyclics target this.",
            "FODMAPs ferment and distend a hypersensitive bowel; hence the **low-FODMAP diet**.",
            "Escalating opioids cause hyperalgesia: **narcotic bowel syndrome**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Rome IV IBS**: pain 1 day a week for 3 months, with 2 of 3 bowel links, onset 6 months earlier.",
            "IBS subtypes by **Bristol stool form**: IBS-C, IBS-D, IBS-M and IBS-U.",
            "**Functional dyspepsia**: PDS (fullness, early satiation, 3 days a week) and EPS (pain or burning, 1 day a week).",
            "**CAPS**: near-continuous pain unrelated to eating or defecation that limits daily function.",
            "Children: FD, IBS, **abdominal migraine** and functional abdominal pain-NOS, at least 4 times a month for 2 months.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask SOCRATES and have the patient **point with one finger**; a fingertip spot suggests wall pain.",
            "Relief by defecation suggests **IBS**; night pain relieved by food suggests duodenal ulcer.",
            "Postprandial pain, **fear of eating** and weight loss suggest chronic mesenteric ischaemia.",
            "Subacute obstruction, fever and RIF mass suggest **ileocaecal TB**; back pain and steatorrhoea suggest chronic pancreatitis.",
            "Always ask the **alarm questions**: age over 50, weight loss, bleeding, anaemia, nocturnal symptoms, fever, family history.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Look for pallor, **Virchow node**, mass, organomegaly, ascites and a doughy abdomen.",
            "**Carnett sign**: pain same or worse on lifting the head means abdominal wall origin.",
            "Do per rectal, hernial and pelvic examination, and check dermatomes for zoster.",
            "In a DGBI the examination is normal apart from mild diffuse tenderness.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Use a **positive diagnostic strategy**: limited tests if Rome IV is met and no alarm features.",
            "First line: CBC, CRP, HbA1c, LFT, urine, **stool ova x3**, ultrasound abdomen.",
            "**tTG-IgA with total IgA** for diarrhoea or iron deficiency, tested on a gluten diet.",
            "**Faecal calprotectin**: under 50 normal, 50-200 repeat, over 200 needs colonoscopy.",
            "**H. pylori** stool antigen or breath test off PPI 2 weeks for dyspepsia.",
            "FIT 10 microgram Hb/g or more, or alarm features: endoscopy, colonoscopy with ileal biopsy, CECT.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Name the diagnosis**, explain the gut-brain model and address the fear of cancer.",
            "Regular meals, **ispaghula 3.5 g** once or twice daily; avoid insoluble wheat bran.",
            "**Low-FODMAP diet** in 3 phases: restrict 2-6 weeks, reintroduce, then personalise.",
            "Antispasmodic: **mebeverine 135 mg TDS**, dicyclomine 10-20 mg TDS or enteric-coated peppermint oil.",
            "Functional dyspepsia: test and treat **H. pylori**, then PPI once daily for 4-8 weeks.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Amitriptyline 10 mg at night**, titrated to 30-50 mg, continued 6 months; best for IBS-D.",
            "IBS-D: loperamide 2-4 mg, max 16 mg daily; **rifaximin 550 mg TDS for 14 days**.",
            "IBS-C: PEG 17 g daily, then **lubiprostone 8 microgram twice daily** or linaclotide 290 microgram.",
            "CBT and **gut-directed hypnotherapy** for refractory symptoms; duloxetine for CAPS.",
            "**Never start opioids** for functional pain; taper them in narcotic bowel syndrome.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Admit for **subacute obstruction**, GI bleeding, persistent vomiting or suspected mesenteric ischaemia.",
            "New pain after 50 is organic until proved otherwise; use **nortriptyline** rather than amitriptyline in the elderly.",
            "Children: growth faltering, night waking or GI bleeding need work-up; deworm with **albendazole 400 mg**.",
            "Missed abdominal TB, coeliac disease or cancer, and **unnecessary surgery**, are the main harms.",
            "Refer if no response at **12 weeks**; review every patient at 4-6 weeks.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for chronic abdominal pain",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mebeverine", "135 mg oral TDS before meals", "Review at 4-6 weeks", "Rash, dizziness; well tolerated"],
            ["Dicyclomine", "10-20 mg oral TDS-QDS", "Short courses", "Anticholinergic; avoid in glaucoma, retention"],
            ["Peppermint oil (enteric-coated)", "0.2 mL capsule, 1-2 TDS", "4-8 weeks", "Heartburn, perianal burning"],
            ["Ispaghula husk", "3.5 g oral once or twice daily", "Long term; increase slowly", "Bloating; take with water"],
            ["Amitriptyline", "10 mg oral at night, up to 30-50 mg", "6 months", "Drowsiness, dry mouth, constipation; avoid in elderly"],
            ["Loperamide", "2-4 mg oral after loose stool", "As needed, max 16 mg/day", "Ileus; avoid in bloody diarrhoea"],
            ["Rifaximin", "550 mg oral TDS", "14 days; repeat up to twice", "Nausea"],
            ["Lubiprostone", "8 microgram oral BD with food", "Review at 12 weeks", "Nausea; avoid in pregnancy"],
            ["Omeprazole", "20 mg oral once daily before breakfast", "4-8 weeks", "Stop if no benefit; long-term risks"],
            ["Bismuth quadruple", "PPI BD, bismuth 120 mg QID, tetracycline 500 mg QID, metronidazole 400-500 mg TDS-QID", "14 days", "Black stools; no alcohol; avoid in pregnancy"],
          ],
        },
        {
          heading: "Rome IV disorders at a glance",
          columns: ["Disorder", "Key criteria", "Time"],
          rows: [
            ["IBS", "Pain with 2 of: defecation, frequency, form", "1 day a week, 3 months, onset 6 months"],
            ["Functional dyspepsia", "PDS fullness or early satiation; EPS pain or burning", "PDS 3 days a week; EPS 1 day a week"],
            ["CAPS", "Near-continuous pain unrelated to gut events", "3 months, onset 6 months"],
            ["Narcotic bowel syndrome", "Pain worsening with rising opioid doses", "During opioid use"],
            ["Abdominal migraine (child)", "Paroxysmal periumbilical pain of 1 hour or more, well between", "At least twice in 6 months"],
          ],
        },
        {
          heading: "Differential by site",
          columns: ["Site", "Organic causes", "Clue", "Test"],
          rows: [
            ["Epigastric", "Ulcer, H. pylori, chronic pancreatitis, gastric cancer", "Night pain; back pain and steatorrhoea", "H. pylori antigen, endoscopy, USG"],
            ["Right upper quadrant", "Gallstones, gallbladder cancer", "Episodes lasting hours", "USG"],
            ["Right iliac fossa", "Ileocaecal TB, Crohn disease, caecal cancer", "Mass, fever, obstruction", "Colonoscopy with ileal biopsy, CECT"],
            ["Pelvic", "Endometriosis, chronic PID", "Cyclical pain, dyspareunia", "Pelvic examination, USG"],
            ["Wall spot", "ACNES, hernia, zoster", "Carnett sign positive", "Trigger-point injection"],
          ],
        },
      ],
      remember: [
        "IBS is **1-3-2-6**: 1 day a week, 3 months, 2 of 3 bowel links, onset 6 months.",
        "Pain that **wakes the patient** is organic until proved otherwise.",
        "**Carnett positive** means abdominal wall pain; inject, do not scope.",
        "Calprotectin under 50 practically excludes IBD in the young.",
        "In India, think **ileocaecal TB versus Crohn** in every RIF mass.",
        "Amitriptyline suits IBS-D; SSRIs suit IBS-C.",
        "Opioids worsen functional pain: **narcotic bowel syndrome**.",
        "H. pylori: test off PPI 2 weeks; **14-day bismuth quadruple** in India.",
      ],
    },
  },
};

export default revision;
