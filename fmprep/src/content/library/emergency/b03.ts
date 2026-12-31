import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "emergency-paracetamol-overdose",
  title: "Paracetamol Overdose",
  oneLiner:
    "Paracetamol (acetaminophen) poisoning is a **dose-dependent hepatotoxicity** in which saturation of normal conjugation diverts the drug to **CYP2E1-generated NAPQI**, which, once **glutathione** is depleted, causes **centrilobular (zone 3) liver-cell necrosis**; risk is read from the **4-hour level on the treatment nomogram** and the antidote **N-acetylcysteine**, most effective **within 8 hours**, is almost completely protective, while late liver failure is triaged by the **King's College criteria** for transplant.",
  frequency: "common",
  keywords: [
    "acetaminophen",
    "APAP",
    "paracetamol poisoning",
    "Rumack-Matthew nomogram",
    "treatment line",
    "N-acetylcysteine",
    "NAC",
    "SNAP regimen",
    "two-bag regimen",
    "NAPQI",
    "glutathione",
    "centrilobular necrosis",
    "King's College criteria",
    "acute liver failure",
    "staggered ingestion",
    "activated charcoal",
    "fomepizole",
    "Dolo 650",
    "Crocin",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "A **toxic ingestion** is the referral threshold used by poison centres: an acute single ingestion of **150 mg/kg or 10 g, whichever is lower**, warrants assessment in adults and children. [US-Canada Consensus 2023]",
        "The maximum therapeutic dose in adults is **4 g/day** (1 g every 4-6 h); in children **15 mg/kg per dose up to 60 mg/kg/day**, and the ceiling falls to about **2-3 g/day** in chronic alcohol use, low weight (under 50 kg) and malnutrition. [BNF 2025]",
        "**Paracetamol is the commonest cause of acute liver failure (ALF) in the UK and USA**, making up about **45-50%** of cases in the US ALF Study Group registry. [Harrison 22e]",
        "In the UK it is the drug most often taken in overdose, with roughly **100,000 presentations** and around **200 deaths a year**; pack-size limits since 1998 reduced deaths. [Tintinalli 9e]",
        "In **India** pesticides dominate poisoning deaths, but paracetamol is among the **commonest pharmaceutical poisonings**, notably accidental syrup ingestion in under-5s and intentional tablet ingestion in adolescents, per the AIIMS National Poisons Information Centre. [NPIC AIIMS]",
        "Paracetamol is an **uncommon cause of ALF in India** (under 2% of ALF series), where **hepatitis E, hepatitis A and anti-tubercular drug injury** dominate, so an Indian ALF is not paracetamol until proven. [INASL ALF 2020]",
        "It is sold **over the counter** in India in 500 and 650 mg strengths and in many cold, fever and analgesic combinations, which makes **unintentional double-dosing** common. [CDSCO]",
      ],
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Intentional self-poisoning** as a single acute ingestion, often impulsive in adolescents and young adults, is the commonest scenario presenting to the emergency room. [Tintinalli 9e]",
        "**Accidental ingestion** by toddlers rarely causes toxicity, because children have a relatively larger liver, greater sulfation capacity and usually take small amounts. [Nelson 22e]",
        "**Repeated supratherapeutic ingestion (RSTI)** happens when a patient with fever, dengue or dental pain takes more than 4 g/day over days, often from several brands at once. [US-Canada Consensus 2023]",
        "**Chronic alcohol use** induces CYP2E1 and depletes glutathione, raising NAPQI formation and lowering the safety margin. [Harrison 22e]",
        "**Enzyme-inducing drugs** - rifampicin, isoniazid, phenytoin, carbamazepine, phenobarbital - increase NAPQI production; relevant in Indian patients on anti-tubercular therapy. [Goodman and Gilman 14e]",
        "**Glutathione depletion** from malnutrition, anorexia, prolonged fasting, HIV and cachexia further narrows the margin of safety. [Harrison 22e]",
        "The UK **abolished the separate high-risk nomogram line in 2012** because risk-factor assessment was unreliable; all patients are now treated on a single lower line. [MHRA 2012]",
      ],
    },
    {
      heading: "Pathophysiology and mechanism",
      points: [
        "Paracetamol is rapidly absorbed, peaking at **30 min to 2 h** (later with overdose or modified-release forms); half-life is **2-3 h**, prolonged once the liver is injured. [Goodman and Gilman 14e]",
        "At therapeutic doses about **85-90%** is conjugated by **glucuronidation and sulfation** to non-toxic metabolites and under 5% excreted unchanged. [Harrison 22e]",
        "About **5-10%** is oxidised by **CYP2E1** (with CYP1A2, CYP3A4) to **N-acetyl-p-benzoquinone imine (NAPQI)**, a reactive electrophile at once detoxified by conjugation with **glutathione**. [Harrison 22e]",
        "In overdose the conjugation pathways **saturate**, more drug is shunted to NAPQI, and once **glutathione falls below about 30%** of normal, NAPQI binds cysteine groups on hepatocyte proteins. [Harrison 22e]",
        "NAPQI-protein adducts cause **mitochondrial dysfunction, oxidative stress and centrilobular (zone 3) necrosis**, because zone 3 is richest in CYP2E1 and furthest from the oxygenated portal blood. [Robbins 10e]",
        "Injury is **delayed**: the patient is often well for 24 h while adducts accumulate, so a normal early examination is falsely reassuring. [Tintinalli 9e]",
        "**N-acetylcysteine (NAC)** is a **glutathione precursor** that also acts as a direct sulfhydryl scavenger of NAPQI and, late, improves microcirculatory oxygen delivery - which is why it still helps after injury is established. [Goodman and Gilman 14e]",
        "A minority develop **renal tubular necrosis** by the same CYP-mediated mechanism in the kidney, giving acute kidney injury even without severe liver injury. [Harrison 22e]",
      ],
    },
    {
      heading: "Clinical stages (the classification examiners ask)",
      points: [
        "**Stage 1 (0-24 h)**: asymptomatic or non-specific - nausea, vomiting, malaise, pallor, sweating; liver tests are usually normal. The well-looking patient here is the trap. [Tintinalli 9e]",
        "**Stage 2 (24-72 h)**: right upper quadrant pain and tenderness, rising **AST/ALT and INR**, falling urine output; transaminases begin to climb from about 24-36 h. [Harrison 22e]",
        "**Stage 3 (72-96 h)**: peak hepatotoxicity - jaundice, coagulopathy, encephalopathy, hypoglycaemia, lactic acidosis and acute kidney injury; **transaminases may exceed 10,000 IU/L**. This is the window of death from fulminant hepatic failure. [Harrison 22e]",
        "**Stage 4 (4 days-2 weeks)**: either recovery with complete hepatic regeneration (survivors heal without cirrhosis) or progression to multi-organ failure and death. [Harrison 22e]",
        "A very large ingestion (plasma level above about 800 mg/L) can cause **early coma and metabolic (lactic) acidosis within hours**, before any liver injury, from mitochondrial inhibition. [Tintinalli 9e]",
      ],
    },
    {
      heading: "Clinical features - history",
      points: [
        "Establish the **exact time of ingestion** - the single most important fact, since the nomogram and the 8-hour NAC window both depend on it. [US-Canada Consensus 2023]",
        "Establish the **dose**: number and strength of tablets or millilitres of syrup, and the patient's weight, to compute mg/kg. [BNF 2025]",
        "Decide the **pattern**: a **single acute** ingestion (nomogram applies), a **staggered** ingestion over more than one hour, or **RSTI** over days (nomogram does not apply - treat on dose, symptoms and bloods). [US-Canada Consensus 2023]",
        "Ask about **co-ingestants** - alcohol, opioids in combination tablets, anticholinergics - which delay gastric emptying and absorption. [Tintinalli 9e]",
        "Ask about **risk factors** - chronic alcohol, anti-tubercular or antiepileptic drugs, malnutrition, fasting - which lower the threshold. [Harrison 22e]",
        "Most patients in stage 1 feel essentially well or only nauseated, so **symptoms do not exclude a serious overdose** - the level and the timing decide. [Tintinalli 9e]",
        "Take a **collateral history** and screen for ongoing suicidal intent, because the medical and the psychiatric risk run together. [NICE self-harm 2022]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "Early examination is typically **normal or shows only mild nausea and pallor** - do not be reassured. [Tintinalli 9e]",
        "**Right upper quadrant tenderness and tender hepatomegaly** appear in stage 2 as hepatocytes are injured. [Harrison 22e]",
        "**Jaundice** appears from about 72 h with established hepatic necrosis. [Harrison 22e]",
        "**Hepatic encephalopathy** - asterixis, confusion, drowsiness progressing to coma - is a grave sign and a transplant criterion. [Harrison 22e]",
        "**Signs of coagulopathy** (bruising, bleeding) reflect a failing synthetic liver and a rising INR. [Harrison 22e]",
        "Look for **features of co-ingestion**: pinpoint pupils and low respiratory rate (opioid in a combination tablet), smell of alcohol. [Tintinalli 9e]",
        "**Hypoglycaemia** (sweating, altered sensorium) from failed gluconeogenesis is easily missed - check capillary glucose. [Harrison 22e]",
      ],
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Viral hepatitis (E, A, B)** - the dominant Indian cause of an acute hepatitis-ALF picture; distinguished by serology and a prodrome of days to weeks, not hours. [INASL ALF 2020]",
        "**Anti-tubercular drug-induced liver injury** - common in India on isoniazid, rifampicin, pyrazinamide; history of recent ATT start. [INASL ALF 2020]",
        "**Other hepatotoxic poisonings** - Amanita (yellow) mushroom, iron, carbon tetrachloride, herbal and Ayurvedic preparations - share zone 3 necrosis; history and source differentiate. [Harrison 22e]",
        "**Acute fatty liver of pregnancy and HELLP** - late-pregnancy ALF with their own management. [Harrison 22e]",
        "**Ischaemic (shock) liver** - transaminases in the thousands with a precipitating hypotensive event and a rapid fall once perfusion restored. [Harrison 22e]",
        "The discriminating features for paracetamol are a **clear ingestion history, a measurable paracetamol level, transaminases that can exceed 10,000 IU/L with a relatively modest bilirubin early, and a markedly raised INR**. [Tintinalli 9e]",
      ],
    },
    {
      heading: "Investigations",
      points: [
        "**Serum paracetamol level** is the key test; draw it **at 4 hours after ingestion or as soon as possible thereafter**, and plot against the treatment nomogram. A level before 4 h cannot be interpreted. [US-Canada Consensus 2023]",
        "The **Rumack-Matthew nomogram** treatment line runs from **150 mg/L (990 micromol/L) at 4 h** (the US/Australia line) down to 37.5 mg/L at 15 h; the **UK uses a lower 100 mg/L line** since 2012. Treat if the level is on or above the line. [MHRA 2012]",
        "The nomogram is **valid only for a single acute ingestion presenting 4-24 h after a known time**; it does not apply to staggered or repeated ingestion or unknown timing. [US-Canada Consensus 2023]",
        "**Liver function tests (AST, ALT, bilirubin)** - a rising AST/ALT is the earliest marker of injury, usually from 24-36 h. [Harrison 22e]",
        "**INR / prothrombin time** - the best synthetic marker and a core prognostic and transplant criterion; a rising INR despite NAC is ominous. [Harrison 22e]",
        "**Renal function, electrolytes, venous bicarbonate/lactate and arterial pH** - acidosis and AKI are prognostic. [Harrison 22e]",
        "**Capillary and serum glucose** - hypoglycaemia marks severe failure. [Harrison 22e]",
        "Baseline **U&E, FBC and a pregnancy test** in women of childbearing age; screen for **co-ingested drugs** where suspected. [Tintinalli 9e]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "This is an emergency: **refer every patient above the toxic threshold, with an unknown dose or time, or who is symptomatic, to a hospital with NAC and liver support**, by ambulance (108). [US-Canada Consensus 2023]",
        "**Activated charcoal 1 g/kg (adult 50 g)** orally is most useful **within 1 hour** of a significant ingestion in an alert, cooperative patient with a protected airway; 2026 advice allows up to 6 hours for selected poisons, and it is not forced if the airway is at risk. [CTRC 2026]",
        "**Do not induce vomiting** and do not give syrup of ipecac. [Tintinalli 9e]",
        "If transfer will take longer than 8 hours from ingestion, **start NAC before transfer** where available rather than wait for the level. [US-Canada Consensus 2023]",
        "Check and **correct hypoglycaemia** with IV dextrose, and keep the patient nil by mouth if drowsy. [Harrison 22e]",
        "A primary clinic rarely stocks NAC; its job is **recognition, charcoal within the window if safe, glucose, airway and fast referral with the ingestion details written down**. [ICMR STW 2023]",
      ],
    },
    {
      heading: "Management in hospital / emergency - N-acetylcysteine",
      points: [
        "**N-acetylcysteine is the antidote** and is **almost 100% hepatoprotective when started within 8 hours** of a single acute ingestion; efficacy falls steadily after 8 h but NAC still benefits even in established liver failure. [Harrison 22e]",
        "**Start NAC without waiting for the level** if the patient presents at or beyond 8 hours, if timing is uncertain, or if a staggered/RSTI ingestion is likely toxic; it can be stopped if the level later falls below the line and LFTs are normal. [US-Canada Consensus 2023]",
        "**IV NAC - traditional 3-bag (21 h) regimen**: 150 mg/kg over 1 h, then 50 mg/kg over 4 h, then 100 mg/kg over 16 h (total 300 mg/kg). [BNF 2025]",
        "**Two-bag (SNAP) regimen** is increasingly used: 200 mg/kg over 4 h then 100 mg/kg over 16 h - the same total with **fewer anaphylactoid reactions and dosing errors**. [SNAP trial / RCEM 2023]",
        "**Anaphylactoid (non-IgE) reactions** - flushing, urticaria, bronchospasm - occur in up to 15% during the first loading hour; **slow or pause the infusion and give an antihistamine**, then restart, rather than abandon the antidote. [Tintinalli 9e]",
        "At the end of the course, **recheck ALT, INR, creatinine and paracetamol level**; if ALT or INR is rising or the level is still detectable, **continue NAC at 100 mg/kg/16 h until improving** (LFTs falling, INR under ~1.3). [RCEM 2023]",
        "**Oral NAC** (140 mg/kg load then 70 mg/kg 4-hourly for 17 doses) is an alternative where IV is unavailable, but vomiting limits it. [Goodman and Gilman 14e]",
        "**Admission criteria**: any level on/above the line, late or staggered toxic ingestion, deranged LFT/INR/acidosis, symptomatic patient, or need for psychiatric assessment. [US-Canada Consensus 2023]",
      ],
    },
    {
      heading: "Acute liver failure and transplant referral",
      points: [
        "**King's College criteria** triage paracetamol ALF for transplant: **arterial pH under 7.30** after resuscitation; **OR all three of** INR over 6.5 (PT over 100 s), creatinine over 300 micromol/L (3.4 mg/dL) and grade III-IV encephalopathy. [Harrison 22e]",
        "**Arterial lactate over 3.5 mmol/L early (or over 3.0 after fluids)** is an additional adverse marker added to the King's model. [Harrison 22e]",
        "Refer **early** to a liver transplant centre once any criterion threatens - do not wait for all three; coagulopathy and encephalopathy can progress within hours. [INASL ALF 2020]",
        "Supportive ALF care: **continue NAC**, treat cerebral oedema (head-up, mannitol/hypertonic saline, avoid hypercapnia), manage coagulopathy (do not correct INR routinely as it is the prognostic marker), glucose, and watch for sepsis. [Harrison 22e]",
        "**Do not give fresh frozen plasma prophylactically**, because it masks the INR trend used for prognosis; give it only for active bleeding or before a procedure. [EASL 2017]",
        "**Fomepizole** is being studied as an adjunct (CYP2E1 inhibitor) in massive overdose but is not standard; NAC remains the mainstay. [US-Canada Consensus 2023]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Staggered ingestion / RSTI**: the nomogram does not apply. Start NAC if the total dose is above threshold or LFT/INR are abnormal, and measure a level plus LFTs/INR to decide duration. [US-Canada Consensus 2023]",
        "**Children**: accidental syrup ingestion rarely reaches toxicity; use the same 150 mg/kg threshold and the same nomogram and NAC doses (per kg). [Nelson 22e]",
        "**Pregnancy**: paracetamol is the preferred analgesic/antipyretic in pregnancy; in overdose, **treat the mother with NAC exactly as usual** - NAC crosses the placenta and protects the fetus, and under-treatment harms both. [RCOG]",
        "**Chronic alcohol, malnutrition, ATT/antiepileptics**: higher NAPQI and lower glutathione, so have a low threshold to treat and do not withhold NAC. [Harrison 22e]",
        "**Massive ingestion (level above ~700-800 mg/L at 4 h, or coma/acidosis)**: consider a higher/continued NAC regimen and discuss **haemodialysis**, which removes paracetamol and corrects acidosis in the severely poisoned. [EXTRIP 2023]",
        "**Resource-limited setting**: if a timed level is not available, treat on **dose and time** - any credible toxic ingestion gets NAC, since the antidote is safe and the risk of withholding is death. [ICMR STW 2023]",
      ],
    },
    {
      heading: "Complications, prognosis and prevention",
      points: [
        "Untreated toxic overdose can progress to **fulminant hepatic failure, cerebral oedema, coagulopathic bleeding, acute kidney injury and death**. [Harrison 22e]",
        "With NAC **within 8 hours, hepatotoxicity is rare and survival approaches 100%**; prognosis worsens with every hour of delay. [Harrison 22e]",
        "**Survivors of paracetamol ALF recover complete hepatic function without chronic liver disease** - the liver regenerates fully, unlike many other ALF causes. [Harrison 22e]",
        "Overall mortality in established paracetamol ALF without transplant is high once King's criteria are met; transplant improves survival in the sickest. [Harrison 22e]",
        "**Prevention**: over-the-counter pack-size limits, clear strength labelling, avoiding stacking multiple paracetamol-containing combination products, and counselling febrile patients not to exceed 4 g/day. [MHRA / CDSCO]",
        "**Psychiatric follow-up** after every intentional overdose - risk assessment, safety planning and treatment of underlying depression - is part of the medical discharge, linked where possible to district mental-health services under the **National Mental Health Programme**. [NICE self-harm 2022]",
      ],
    },
    {
      heading: "Latest guideline updates (2023-2026)",
      points: [
        "The **2023 US-Canada expert consensus** standardised referral at 150 mg/kg or 10 g, endorsed the two-bag (SNAP) NAC regimen, and defined management of staggered and massive ingestions. [US-Canada Consensus 2023]",
        "The **two-bag / SNAP NAC regimen** (200 mg/kg over 4 h then 100 mg/kg over 16 h) is now widely recommended over the old 3-bag schedule for fewer anaphylactoid reactions. [RCEM 2023]",
        "**Massive overdose** (very high levels, early acidosis) now attracts discussion of increased/continued NAC and **haemodialysis per EXTRIP 2023**, which supports dialysis for coma, acidosis or very high levels. [EXTRIP 2023]",
        "**Fomepizole** as a CYP2E1 inhibitor remains investigational adjunctive therapy, not standard of care. [US-Canada Consensus 2023]",
        "The UK's **single 100 mg/L nomogram line** (MHRA 2012) stays in force; the US/Australia retain the 150 mg/L line - a difference worth stating in the viva. [MHRA 2012]",
        "**INASL/APASL ALF guidance** continues to stress that in India an acute liver failure is far more often viral or drug (ATT) than paracetamol. [INASL ALF 2020]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic question: **'How do you manage a patient who has taken a paracetamol overdose?'** - answer with timing, level at 4 h, nomogram, NAC within 8 h, and King's criteria. [Harrison 22e]",
        "Know the **three stages of NAC** and the total **300 mg/kg**, and be able to quote the two-bag alternative. [BNF 2025]",
        "Common mistake: **interpreting a paracetamol level drawn before 4 hours** - it cannot be plotted. [US-Canada Consensus 2023]",
        "Common mistake: **withholding NAC in a late or staggered presenter** waiting for a level - start empirically. [US-Canada Consensus 2023]",
        "Common mistake: **correcting the INR with FFP** in ALF - it removes the prognostic marker. [EASL 2017]",
        "Draw the **nomogram** and the **NAPQI/glutathione pathway** - both are frequent 5-mark short notes. [Harrison 22e]",
        "Remember the **zone 3 (centrilobular) necrosis** histology and why NAC works as a glutathione precursor and NAPQI scavenger. [Robbins 10e]",
      ],
    },
  ],
  tables: [
    {
      heading: "N-acetylcysteine and adjuncts: doses",
      columns: ["Drug", "Dose and route", "Duration / titration", "Key adverse effects / contraindications"],
      rows: [
        [
          "N-acetylcysteine (3-bag IV)",
          "150 mg/kg over 1 h, then 50 mg/kg over 4 h, then 100 mg/kg over 16 h",
          "Total 300 mg/kg over 21 h; extend 100 mg/kg/16 h if ALT/INR rising",
          "Anaphylactoid flushing/bronchospasm in first hour (pause and antihistamine); rare true allergy",
        ],
        [
          "N-acetylcysteine (2-bag / SNAP)",
          "200 mg/kg over 4 h, then 100 mg/kg over 16 h IV",
          "Same 300 mg/kg total; fewer reactions and dosing errors",
          "Fewer anaphylactoid reactions than 3-bag; same monitoring",
        ],
        [
          "N-acetylcysteine (oral)",
          "140 mg/kg load, then 70 mg/kg 4-hourly for 17 doses PO",
          "~72 h course; use if IV unavailable",
          "Vomiting (give antiemetic); unpalatable",
        ],
        [
          "Activated charcoal",
          "1 g/kg (adult 50 g) PO/NG once",
          "Only within 1-2 h of ingestion, alert patient, protected airway",
          "Aspiration if airway unprotected; ileus; do not force in drowsy patient",
        ],
        [
          "IV dextrose",
          "25-50 mL of 25% (or 10% infusion) IV for hypoglycaemia",
          "Titrate to glucose; recheck frequently in ALF",
          "Fluid overload; local phlebitis with high concentrations",
        ],
        [
          "Ondansetron (antiemetic)",
          "4-8 mg IV",
          "As needed for NAC- or overdose-related vomiting",
          "QT prolongation; constipation",
        ],
      ],
    },
    {
      heading: "Clinical stages of paracetamol poisoning",
      columns: ["Stage (time)", "Clinical picture", "Bloods"],
      rows: [
        ["Stage 1 (0-24 h)", "Asymptomatic or nausea, vomiting, malaise, pallor", "Usually normal; level is the only guide"],
        ["Stage 2 (24-72 h)", "RUQ pain, tender liver, falling urine output", "AST/ALT and INR begin to rise"],
        ["Stage 3 (72-96 h)", "Jaundice, encephalopathy, bleeding, hypoglycaemia, acidosis", "AST/ALT may exceed 10,000; high INR, AKI, acidosis"],
        ["Stage 4 (4 d-2 wk)", "Recovery with full hepatic regeneration, or multi-organ failure", "Normalising, or worsening to transplant criteria"],
      ],
    },
    {
      heading: "Differential of an acute hepatitis / liver-failure picture",
      columns: ["Condition", "Pointer for", "Pointer against / discriminator"],
      rows: [
        ["Paracetamol toxicity", "Ingestion history, measurable level, AST/ALT often >10,000", "Prodrome of days; no ingestion history"],
        ["Viral hepatitis E/A (India)", "Prodrome, contact/water source, positive serology", "No tablet history; transaminases usually lower"],
        ["ATT drug injury", "Recent isoniazid/rifampicin/pyrazinamide start", "Improves on stopping drug; no overdose"],
        ["Ischaemic (shock) liver", "Hypotensive event, rapid AST/ALT fall on reperfusion", "No ingestion; precipitant obvious"],
        ["Amanita / toxin ingestion", "Mushroom or hepatotoxin exposure, zone 3 necrosis", "Different exposure history; no paracetamol level"],
      ],
    },
    {
      heading: "Prognostic cut-offs and the treatment line",
      columns: ["Marker", "Threshold", "Meaning / action"],
      rows: [
        ["4-h paracetamol level (US/AU line)", "150 mg/L (990 micromol/L)", "On/above line at 4 h: treat with NAC"],
        ["4-h paracetamol level (UK line)", "100 mg/L", "Lower line used in UK since 2012: treat if on/above"],
        ["Arterial pH (post-resuscitation)", "< 7.30", "King's criterion: refer for transplant"],
        ["INR", "> 6.5 (with creatinine and encephalopathy)", "Part of King's three-part criterion"],
        ["Creatinine", "> 300 micromol/L (3.4 mg/dL)", "Part of King's three-part criterion"],
        ["Arterial lactate", "> 3.5 mmol/L early (or > 3.0 after fluids)", "Added adverse prognostic marker"],
      ],
    },
  ],
  redFlags: [
    "Presentation at or beyond 8 hours after a toxic ingestion, or unknown time - start NAC now, do not wait for the level.",
    "Rising INR / prothrombin time despite NAC - impending hepatic failure.",
    "Hepatic encephalopathy (confusion, drowsiness, asterisk) - transplant-level disease.",
    "Arterial pH under 7.30 or lactate over 3.5 mmol/L - meets King's College transplant criteria.",
    "Creatinine over 300 micromol/L with coagulopathy and encephalopathy - King's three-part criterion.",
    "Hypoglycaemia or persistent vomiting with altered sensorium - failing liver.",
    "Massive ingestion with early coma and acidosis - consider continued NAC and haemodialysis.",
    "Ongoing suicidal intent - medical and psychiatric emergency together.",
  ],
  pearls: [
    "**Timing is everything**: draw the level at 4 hours, plot on the nomogram, give NAC within 8 hours for near-100% protection.",
    "**A well patient is the trap** - stage 1 is often asymptomatic while the damage is being set up.",
    "**When in doubt, treat**: NAC is safe; the risk of withholding it is a preventable death.",
    "**NAPQI is the villain, glutathione the shield, NAC refills the shield** - and also scavenges NAPQI directly.",
    "**Zone 3 (centrilobular) necrosis** - richest in CYP2E1, furthest from oxygen.",
    "**Nomogram only for a single acute timed ingestion** 4-24 h out - never for staggered or RSTI.",
    "**King's College criteria**: pH < 7.30, OR the triad of INR > 6.5 + creatinine > 300 + grade III-IV encephalopathy.",
    "**Do not give prophylactic FFP** - it hides the INR you need for prognosis.",
    "**Survivors heal completely** - paracetamol ALF leaves no chronic liver disease.",
    "In India think viral/ATT liver failure first; see the Poisoning topic for the broader approach.",
  ],
  theory: [
    {
      id: "emergency-paracetamol-overdose-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "A 19-year-old woman is brought to the emergency room 6 hours after ingesting 25 tablets of paracetamol 500 mg. Discuss the pathophysiology, assessment and management of paracetamol poisoning.",
      openingLines: [
        "Paracetamol overdose is the commonest cause of acute liver failure in the West and acts by generating the toxic metabolite NAPQI once hepatic glutathione is depleted, causing centrilobular necrosis.",
        "25 x 500 mg is 12.5 g, well above the 150 mg/kg / 10 g toxic threshold, so this patient needs a 4-hour-anchored level and, given the timing, N-acetylcysteine.",
      ],
      answer: [
        {
          heading: "Pathophysiology",
          points: [
            "Most paracetamol is conjugated (glucuronidation/sulfation); 5-10% goes via CYP2E1 to NAPQI, detoxified by glutathione.",
            "In overdose conjugation saturates, glutathione is depleted, and NAPQI binds hepatocyte proteins causing zone 3 centrilobular necrosis.",
            "Injury is delayed, so the patient may look well for 24 hours.",
          ],
        },
        {
          heading: "Assessment",
          points: [
            "Fix the exact time and dose; this is a single acute ingestion so the nomogram applies.",
            "Draw a paracetamol level (valid from 4 h); plot on the Rumack-Matthew treatment line.",
            "Baseline AST/ALT, INR/PT, creatinine, electrolytes, venous bicarbonate/lactate, glucose and a pregnancy test.",
            "Assess for co-ingestants and ongoing suicidal intent.",
          ],
        },
        {
          heading: "Management",
          points: [
            "Charcoal is past its window at 6 hours; airway, glucose and antiemetic as needed.",
            "Give N-acetylcysteine - two-bag SNAP (200 mg/kg/4 h then 100 mg/kg/16 h) or three-bag (150, 50, 100 mg/kg; total 300 mg/kg).",
            "Watch for anaphylactoid reaction in the first hour - pause, antihistamine, restart.",
            "At course end recheck ALT/INR/level; continue NAC if rising.",
          ],
        },
        {
          heading: "Severe disease and disposition",
          points: [
            "Apply King's College criteria: pH < 7.30, or INR > 6.5 + creatinine > 300 + grade III-IV encephalopathy; add lactate > 3.5.",
            "Refer early to a liver transplant centre if criteria threaten; continue supportive ALF care without prophylactic FFP.",
            "Arrange psychiatric assessment before discharge.",
          ],
        },
      ],
      mustDraw: [
        "The Rumack-Matthew nomogram with the treatment line",
        "The metabolic pathway: paracetamol -> conjugation vs CYP2E1 -> NAPQI -> glutathione / NAC",
      ],
      markSplit: [
        { part: "Pathophysiology", marks: 3 },
        { part: "Assessment and investigations", marks: 3 },
        { part: "N-acetylcysteine and monitoring", marks: 2 },
        { part: "Severe disease and disposition", marks: 2 },
      ],
      keywords: [
        "NAPQI",
        "glutathione",
        "nomogram",
        "N-acetylcysteine",
        "King's College criteria",
        "centrilobular necrosis",
      ],
    },
    {
      id: "emergency-paracetamol-overdose-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write short notes on N-acetylcysteine in paracetamol poisoning.",
      openingLines: [
        "N-acetylcysteine (NAC) is the specific antidote for paracetamol poisoning, acting as a glutathione precursor and direct NAPQI scavenger.",
        "It is almost completely hepatoprotective when started within 8 hours of a single acute ingestion and still benefits established liver injury.",
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "Replenishes hepatic glutathione, directly conjugates/scavenges NAPQI, and late improves microcirculatory oxygen delivery.",
          ],
        },
        {
          heading: "Indications",
          points: [
            "Level on/above the nomogram line; late (>8 h) or unknown-time presentation; staggered or massive toxic ingestion; or deranged LFT/INR.",
            "Start empirically if presentation is late or timing uncertain; do not wait for the level.",
          ],
        },
        {
          heading: "Regimen",
          points: [
            "Two-bag SNAP: 200 mg/kg over 4 h then 100 mg/kg over 16 h.",
            "Three-bag: 150 mg/kg over 1 h, 50 mg/kg over 4 h, 100 mg/kg over 16 h (total 300 mg/kg).",
            "Oral alternative: 140 mg/kg then 70 mg/kg 4-hourly x 17 doses.",
          ],
        },
        {
          heading: "Adverse effects and monitoring",
          points: [
            "Anaphylactoid reaction (flushing, bronchospasm) in the first hour - pause, give antihistamine, restart.",
            "Recheck ALT, INR and level at course end; continue if rising.",
          ],
        },
      ],
      mustDraw: ["A table of the two-bag and three-bag NAC doses"],
      markSplit: [
        { part: "Mechanism", marks: 1 },
        { part: "Indications", marks: 1 },
        { part: "Regimen", marks: 2 },
        { part: "Adverse effects and monitoring", marks: 1 },
      ],
      keywords: ["N-acetylcysteine", "glutathione", "SNAP two-bag", "anaphylactoid reaction", "300 mg/kg"],
    },
  ],
  mcqs: [
    {
      id: "emergency-paracetamol-overdose-q1",
      stem: "At what time after an acute single paracetamol ingestion should the serum level be drawn so it can be interpreted on the treatment nomogram?",
      options: ["Immediately on arrival", "At 2 hours", "At 4 hours", "At 12 hours only"],
      answer: 2,
      explanation:
        "A level is interpretable on the Rumack-Matthew nomogram only from 4 hours, once absorption is complete; a level at 2 hours or on immediate arrival cannot be plotted and may falsely reassure. Waiting until 12 hours needlessly delays the antidote.",
      difficulty: "easy",
    },
    {
      id: "emergency-paracetamol-overdose-q2",
      stem: "What is the toxic metabolite responsible for hepatocellular injury in paracetamol overdose?",
      options: ["Paracetamol glucuronide", "NAPQI", "Paracetamol sulfate", "Para-aminophenol"],
      answer: 1,
      explanation:
        "NAPQI, formed by CYP2E1, is the reactive electrophile that binds hepatocyte proteins once glutathione is depleted, causing zone 3 necrosis. The glucuronide and sulfate are the non-toxic conjugates, and para-aminophenol is not the hepatotoxic species.",
      difficulty: "easy",
    },
    {
      id: "emergency-paracetamol-overdose-q3",
      stem: "A patient presents 10 hours after ingesting an unknown quantity of paracetamol. The most appropriate immediate action is:",
      options: [
        "Wait for the 4-hour-equivalent level before any treatment",
        "Give activated charcoal and discharge",
        "Start N-acetylcysteine empirically now",
        "Give fresh frozen plasma prophylactically",
      ],
      answer: 2,
      explanation:
        "Beyond 8 hours or with uncertain timing, NAC should be started empirically because efficacy falls with delay and the antidote is safe. Waiting wastes the window, charcoal is past its useful window, and prophylactic FFP masks the prognostic INR.",
      difficulty: "moderate",
    },
    {
      id: "emergency-paracetamol-overdose-q4",
      stem: "Which single value, on its own, meets the King's College criteria for liver transplant referral in paracetamol-induced acute liver failure?",
      options: [
        "Arterial pH below 7.30 after resuscitation",
        "INR of 3.0",
        "Bilirubin above 10 mg/dL",
        "AST above 5000 IU/L",
      ],
      answer: 0,
      explanation:
        "An arterial pH below 7.30 after fluid resuscitation alone satisfies the King's criteria. An INR of 3.0 is below the 6.5 threshold and must combine with raised creatinine and encephalopathy; isolated high bilirubin or transaminases are not King's criteria.",
      difficulty: "hard",
    },
    {
      id: "emergency-paracetamol-overdose-q5",
      stem: "A reaction of flushing, urticaria and wheeze occurs in the first hour of an intravenous N-acetylcysteine infusion. The correct response is to:",
      options: [
        "Stop NAC permanently and switch to supportive care",
        "Pause or slow the infusion, give an antihistamine, then restart",
        "Give adrenaline and intubate immediately",
        "Double the infusion rate to finish faster",
      ],
      answer: 1,
      explanation:
        "This is an anaphylactoid (non-IgE, rate-related) reaction; pausing/slowing the infusion with an antihistamine then restarting lets the life-saving antidote continue. Abandoning NAC removes the only effective treatment, and the reaction rarely needs adrenaline or intubation.",
      difficulty: "moderate",
    },
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Tintinalli's Emergency Medicine: A Comprehensive Study Guide, 9th edition, 2020",
    "Goodman and Gilman's The Pharmacological Basis of Therapeutics, 14th edition, 2023",
    "US-Canada Expert Consensus on acetaminophen poisoning management, 2023",
    "SNAP two-bag NAC regimen and RCEM paracetamol guidance, 2023",
    "EXTRIP Workgroup recommendations on extracorporeal treatment for acetaminophen poisoning, 2023",
    "INASL Consensus on Acute Liver Failure, 2020",
    "British National Formulary (BNF), 2025",
  ],
});

export default topics;
