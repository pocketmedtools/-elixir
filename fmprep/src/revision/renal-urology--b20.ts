import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-renal-replacement-choice": {
    checked: "2026-12",
    updated: [
      "KDIGO 2024: plan pre-emptive transplant and/or dialysis access at 2-year KRT risk over 40%; usual eGFR trigger under 15-20.",
      "NOTTO 2024-25: upper age limit removed for deceased-donor registration.",
      "NOTTO 2025 advisory: priority for women patients and relatives of deceased donors.",
      "PMNDP 2026: 751 districts covered; registration uses an ABHA number.",
    ],
    master: {
      heading: "Preparing for kidney replacement therapy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planned care in CKD G4-G5 leading to an informed choice, timely access and an elective start"],
        ["Options", "Pre-emptive transplant, peritoneal dialysis, haemodialysis, conservative kidney management"],
        ["When to plan", "2-year risk over 40% (KDIGO 2024) or eGFR under 15-20; education and vein care from G4"],
        ["Exclude first", "AKI on CKD, obstruction, drugs, dehydration, heart failure"],
        ["Arm care", "No needles in the non-dominant forearm; no PICC; no subclavian line; use dorsum of hand"],
        ["Fistula", "About 6 months ahead; ready in 6-12 weeks; rule of 6s; daily thrill check"],
        ["PD", "Catheter about 2 weeks ahead; suits remote homes, poor veins and children"],
        ["PD not suitable", "Extensive adhesions, unrepairable hernia, active bowel disease, no helper"],
        ["Transplant", "Refer as eGFR nears 20; near-relative, swap or deceased donor; avoid transfusion"],
        ["Vaccines", "Hepatitis B 40 microgram at 0, 1, 2, 6 months; influenza; pneumococcal; zoster; live vaccines 4 weeks before transplant"],
        ["When to start", "Uraemic symptoms or complications, often GFR 5-10; not a number alone"],
        ["Emergency", "Potassium 6.5 or more, ECG change, pulmonary oedema, pericarditis, encephalopathy"],
        ["Programme", "PMNDP: free for BPL, subsidised for others; PD included; PM-JAY packages"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From CKD G4 to a planned start",
        steps: [
          { label: "eGFR under 30", detail: "Refer, save arm veins, start hepatitis B vaccine", tone: "neutral" },
          { label: "Is the fall reversible?", detail: "Check drugs, obstruction, dehydration, infection", tone: "decision" },
          { label: "eGFR under 15-20 or 2-year risk over 40%", detail: "Shared choice, donor search, vessel mapping", tone: "decision" },
          { label: "Prepare the chosen option", detail: "Transplant work-up; fistula 6 months ahead; PD catheter 2 weeks ahead", tone: "neutral" },
          { label: "Review every 4-6 weeks in G5", detail: "Symptoms, fluid, potassium, bicarbonate, access", tone: "neutral" },
          { label: "Start when symptoms or complications appear", detail: "Often at GFR 5-10 mL/min/1.73 m2", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which option suits this patient?",
        root: "Kidney failure expected",
        arms: [
          { label: "Fit, donor possible", tone: "good", steps: ["Pre-emptive living-donor transplant", "Swap if donor is incompatible", "Register for deceased donor"] },
          { label: "Remote home, helper, normal abdomen", tone: "neutral", steps: ["Peritoneal dialysis", "Training and clean room", "Catheter 2 weeks ahead"] },
          { label: "Near a unit or unsuitable abdomen", tone: "neutral", steps: ["Haemodialysis", "Fistula about 6 months ahead", "Register with PMNDP"] },
          { label: "Very frail or declines dialysis", tone: "decision", steps: ["Conservative kidney management", "Symptom control and advance care plan", "Time-limited trial if unsure"] },
        ],
      },
      {
        kind: "compare",
        heading: "Healthy fistula or failing fistula",
        columns: ["Sign", "Healthy", "Failing"],
        rows: [
          ["Feel", "Soft, compressible", "Hard and pulsatile (outflow) or flat (inflow)"],
          ["Thrill", "Continuous", "Weak, only at one point, or absent"],
          ["Arm raised", "Vein collapses", "Vein stays full in outflow stenosis"],
          ["Bruit", "Low-pitched, continuous", "High-pitched, systolic only"],
          ["Action", "Daily self-check", "Refer; same day if thrill is lost"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Preparation** means informed choice, timely access, vaccination and an elective start.",
            "The four options are **transplant, PD, HD and conservative care**.",
            "A **crash start** through a neck catheter brings more sepsis and early death.",
            "**KFRE** uses age, sex, eGFR and ACR to predict kidney failure.",
            "Plan at **eGFR under 15-20** or a **2-year risk over 40%**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Uraemic toxins, acid and potassium build up when GFR falls below about 10.",
            "A fistula vein thickens and widens under arterial flow; this is **maturation**.",
            "Needles, PICCs and subclavian lines scar or narrow the veins needed later.",
            "Transfusion creates **HLA antibodies** and makes donor matching harder.",
            "PD is gentle and daily, so it tends to preserve **residual kidney function**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about poor appetite, nausea, **itch**, cramps, restless legs and sleep reversal.",
            "Older people may present with falls, confusion or new **hypoglycaemia**.",
            "Ask about abdominal surgery, home, helper, distance, donors and insurance.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Check weight, BP, neck veins, oedema, lungs, **pericardial rub** and asterixis.",
            "Examine both arms: pulses, veins, **Allen test**, old line scars and swelling.",
            "A healthy fistula has a **continuous thrill** and collapses when the arm is raised.",
            "A pulsatile vein that stays full suggests **outflow stenosis**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Test eGFR, urea, electrolytes, bicarbonate, calcium, phosphate, PTH, haemoglobin and iron.",
            "Check **HBsAg, anti-HBc, anti-HBs, anti-HCV and HIV** early.",
            "Use **duplex mapping** before fistula surgery.",
            "Transplant needs blood group, HLA typing, crossmatch, heart, TB and cancer checks.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Refer for **pre-emptive transplant** as eGFR falls towards 20.",
            "Save the **non-dominant arm**; take blood from the dorsum of the hand.",
            "Create a fistula about **6 months** before expected haemodialysis.",
            "Place a PD catheter about **2 weeks** before use.",
            "Give **hepatitis B vaccine 40 microgram** at 0, 1, 2 and 6 months.",
            "Give live vaccines at least **4 weeks before transplant**, never after it.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Start dialysis for **symptoms or complications**, often at GFR 5-10.",
            "**IDEAL trial**: planned early start gave no survival benefit.",
            "Until then, control BP, fluid, acidosis, anaemia and bone disease.",
            "Reduce insulin, stop metformin below eGFR 30 and avoid **NSAIDs**.",
            "Offer a **time-limited trial** of dialysis when benefit is uncertain.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Diabetes**: more fistula failure, steal and hypoglycaemia.",
            "**Severe heart failure**: a fistula may worsen it; consider PD.",
            "**Children**: transplant first for growth; PD as the bridge.",
            "**Pregnancy**: start dialysis earlier and give it more intensively.",
            "**Frail elderly**: discuss conservative care before surgery for access.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Admit for **potassium 6.5 or more** or any ECG change.",
            "Pulmonary oedema, pericarditis, drowsiness or fits need urgent dialysis.",
            "**Lost thrill** needs same-day access review.",
            "A cold, painful hand after surgery suggests **steal syndrome**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer by **eGFR under 30**; review 3-monthly in G4 and 4-6 weekly in G5.",
            "**PMNDP** gives free dialysis to BPL patients and subsidised rates to others.",
            "Near relatives include spouse, parents, children, siblings, grandparents and grandchildren.",
            "Other donors need **Authorisation Committee** approval.",
            "NOTTO has removed the upper age limit for deceased-donor registration.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and vaccines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Hepatitis B vaccine", "40 microgram IM deltoid", "0, 1, 2, 6 months; test anti-HBs 1-2 months later", "Sore arm; avoid the fistula arm"],
            ["Influenza vaccine", "0.5 mL IM", "Every year", "Previous severe vaccine allergy"],
            ["PCV13 or PCV15, then PPSV23", "0.5 mL IM each", "PPSV23 at least 8 weeks later; or PCV20 once", "Local pain, fever"],
            ["Furosemide", "40-80 mg oral once or twice daily", "Adjust to weight and oedema", "Volume loss, ototoxicity"],
            ["Sodium bicarbonate", "500-1000 mg oral two to three times daily", "Adjust to serum bicarbonate", "Sodium load, bloating"],
            ["Calcium gluconate 10%", "30 mL IV over 10 minutes", "Repeat if ECG changes persist", "Monitor ECG; tissue injury if it leaks"],
          ],
        },
        {
          heading: "Haemodialysis or peritoneal dialysis",
          columns: ["Feature", "Haemodialysis", "Peritoneal dialysis"],
          rows: [
            ["Place", "Centre, 4 h thrice weekly", "Home, daily exchanges"],
            ["Access", "Fistula, 6 months ahead", "Catheter, 2 weeks ahead"],
            ["Best for", "Near a unit, unsuitable abdomen", "Remote home, poor veins, children"],
            ["Avoid if", "No usable vessels, very unstable BP", "Adhesions, hernia, no helper"],
            ["Main risk", "Hypotension, access failure", "Peritonitis"],
          ],
        },
        {
          heading: "Access types",
          columns: ["Access", "Ready in", "Main point"],
          rows: [
            ["Fistula", "6-12 weeks", "Lowest infection, lasts longest"],
            ["Graft", "2-3 weeks", "For poor veins; clots more"],
            ["Tunnelled catheter", "At once", "Bridge or short life expectancy"],
            ["Temporary catheter", "At once", "Emergency only"],
            ["PD catheter", "2 weeks", "Saves the arm veins"],
          ],
        },
      ],
      remember: [
        "**CATVEB**: Choice, Access, Transplant, Vaccines, Entitlement, Bridging care.",
        "**Plan by risk, start by symptoms.**",
        "**Rule of 6s**: 6 weeks, over 600 mL/min, over 6 mm wide, under 6 mm deep.",
        "Healthy fistula **thrills and collapses**; failing fistula **pulses and stays full**.",
        "Ask about a **living donor** at the first G4 visit.",
        "**No PICC, no subclavian line, no forearm needles** in advanced CKD.",
        "Transfuse only when essential in a transplant candidate.",
      ],
    },
  },
  "renal-urology-balanitis-penile-lesions": {
    checked: "2026-12",
    updated: [
      "BASHH 2026: revised group A streptococcal advice; covers circumcision and calcineurin inhibitors.",
      "European balanoposthitis guideline 2022: PeIN replaces the older premalignant names.",
      "EAU-ASCO penile cancer 2026: routine ultrasound-guided nodal assessment and wider organ-preserving surgery.",
      "MoHFW 2026: national single-dose HPV campaign for 14-year-old girls.",
    ],
    master: {
      heading: "Balanitis and penile lesions in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Balanitis: glans; posthitis: foreskin; balanoposthitis: both"],
        ["Causes (PINCH)", "Precancer, Infection, Noxious contact or drug, Chronic dermatosis, High glucose"],
        ["History", "Itch, discharge, stream, drugs, soap, diabetes, sexual history, tobacco"],
        ["Examination", "Retract, inspect, palpate, replace; meatus; both groins; mouth, skin, joints"],
        ["Tests", "HbA1c; KOH mount or swab; syphilis and HIV tests by risk; biopsy if persistent"],
        ["Candida", "Clotrimazole 1% twice daily for 7-14 days; fluconazole 150 mg once if severe"],
        ["Anaerobic", "Metronidazole 400 mg twice daily for 7 days"],
        ["Lichen sclerosus", "White and tight; clobetasol 0.05% once daily for up to 3 months, then taper"],
        ["Zoon balanitis", "Shiny orange-red patch; biopsy; topical steroid; circumcision"],
        ["Fixed drug eruption", "Same site, same drug, brown mark; avoid the drug for life"],
        ["PeIN", "Fixed velvety or scaly plaque; biopsy; circumcision, 5-fluorouracil, imiquimod or laser"],
        ["Penile cancer", "Hard ulcer or lump; biopsy; both groins; cancer centre"],
        ["Refer urgently", "Lump, ulcer, bleeding, groin node, retention, necrosis"],
        ["Prevention", "Retract, rinse, dry, replace; no soap; stop tobacco; HPV vaccine"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Red or sore glans in the OPD",
        steps: [
          { label: "Retract, inspect, palpate, replace", detail: "Examine the meatus and both groins", tone: "neutral" },
          { label: "Hard, ulcerated, bleeding or groin node?", detail: "Yes: urgent biopsy and referral", tone: "warn" },
          { label: "Ulcer or STI risk?", detail: "Test for syphilis and HIV; syndromic treatment; partner care", tone: "decision" },
          { label: "Looks candidal", detail: "HbA1c; clotrimazole 1% twice daily for 7-14 days; hygiene", tone: "neutral" },
          { label: "Review at 2-4 weeks", detail: "Check glucose, drug use and washing habits", tone: "decision" },
          { label: "Patch persists after 4 weeks", detail: "Biopsy to exclude PeIN", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Lichen sclerosus: step-up care",
        steps: [
          { label: "Emollient and no soap", detail: "Keep urine off the skin; dry after passing urine", tone: "neutral" },
          { label: "Clobetasol 0.05% ointment", detail: "Once daily for up to 3 months, until remission", tone: "good" },
          { label: "Taper to maintenance", detail: "Lowest frequency that controls disease", tone: "neutral" },
          { label: "Refer for circumcision", detail: "Tight foreskin or failed steroid", tone: "decision" },
          { label: "Urology for poor stream", detail: "Meatal stenosis or urethral stricture", tone: "warn" },
          { label: "Biopsy any lump or thick area", detail: "Small lifetime risk of squamous cancer", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Read the colour of the patch",
        root: "Penile patch",
        arms: [
          { label: "White", tone: "neutral", steps: ["Tight and scarred: lichen sclerosus", "Lacy lines: lichen planus", "Normal texture: vitiligo"] },
          { label: "Red", tone: "decision", steps: ["White curds: Candida", "Shiny with rusty spots: Zoon", "Velvety and fixed: PeIN, biopsy"] },
          { label: "Dusky or brown", tone: "neutral", steps: ["Same site after a drug: fixed eruption", "Stop the drug for life"] },
          { label: "Hard or ulcerated", tone: "warn", steps: ["Cancer until proved otherwise", "Urgent biopsy", "Examine both groins"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Balanitis** affects the glans, **posthitis** the foreskin, and balanoposthitis both.",
            "It is a sign with many causes, mainly in uncircumcised men.",
            "**Candidal balanitis** may be the first sign of diabetes.",
            "Penile cancer is far more common in India than in high-income countries.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Infection**: Candida, anaerobes, streptococci, herpes, syphilis, Trichomonas.",
            "**Skin disease**: lichen sclerosus, lichen planus, psoriasis, Zoon, circinate balanitis.",
            "**Contact or drug**: soap, antiseptic, latex, fixed drug eruption.",
            "**SGLT2 inhibitors** raise genital yeast infection several-fold.",
            "Cancer risks are **phimosis, HPV 16, smoking, lichen sclerosus and HIV**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Warmth, moisture, urine and smegma under the foreskin irritate skin and feed microbes.",
            "Fixed drug eruption returns because **CD8 memory T cells** stay at the old site.",
            "Zoon balanitis shows a dense band of **plasma cells** and iron pigment.",
            "Penile cancer has an **HPV route** and a chronic inflammation route.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Candida**: itchy red glans with papules and white curds.",
            "**Lichen sclerosus**: white, tight, split foreskin and a thin urine stream.",
            "**Zoon**: moist, shiny, orange-red patch with cayenne pepper spots.",
            "**Fixed eruption**: dusky round patch at the same site, leaving a brown mark.",
            "**PeIN**: a fixed red velvety or scaly plaque.",
            "**Cancer**: a hard lump or ulcer, often painless, with foul discharge.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Retract the foreskin, inspect, palpate and **always replace it**.",
            "Feel through a tight foreskin for a hidden lump.",
            "Examine **both groins** and the urethral meatus.",
            "Check mouth, scalp, nails, eyes, joints and palms for systemic disease.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Check **glucose or HbA1c** in candidal, recurrent or severe balanitis.",
            "Use a KOH mount or swab when the cause is unclear.",
            "Test for **syphilis and HIV** if there is an ulcer or sexual risk.",
            "**Biopsy** any suspicious lesion or patch lasting over 4 weeks despite treatment.",
            "In cancer, assess groin nodes with **ultrasound and needle cytology**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Wash gently with water daily, avoid soap, dry well and replace the foreskin.",
            "**Clotrimazole 1%** twice daily for 7-14 days treats Candida.",
            "**Fluconazole 150 mg** once is for severe candidal disease.",
            "**Metronidazole 400 mg** twice daily for 7 days treats anaerobic infection.",
            "Treat the partner for Candida only if she or he has symptoms.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Lichen sclerosus: **clobetasol 0.05%** once daily for up to 3 months, then taper.",
            "Zoon: topical steroid and referral for **circumcision**.",
            "Fixed drug eruption: **avoid the drug for life** and give an alert card.",
            "PeIN: circumcision, **5-fluorouracil, imiquimod** or laser by a specialist.",
            "Cancer: organ-sparing surgery if early, penectomy if deep, and nodal treatment.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Refer urgently for a **lump, ulcer, bleeding or groin node**.",
            "Severe pain, dusky skin or crepitus suggests **Fournier gangrene**.",
            "Stop the SGLT2 inhibitor in severe infection or ketosis.",
            "Other complications are phimosis, paraphimosis, meatal stenosis and urinary retention.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review balanitis at **2-4 weeks**.",
            "Refer recurrent balanitis, phimosis, scarring lichen sclerosus and suspected Zoon.",
            "Review lichen sclerosus every 6-12 months and teach self-examination.",
            "After penile cancer, review **every 3 months for 2 years**.",
            "**EAU-ASCO 2026** makes ultrasound-guided nodal assessment routine.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Clotrimazole 1% cream", "Thin layer twice daily", "7-14 days", "Irritation; may weaken latex condoms"],
            ["Fluconazole", "150 mg oral", "Once", "Warfarin and sulfonylurea interaction; fixed drug eruption"],
            ["Metronidazole", "400 mg oral twice daily", "7 days", "Nausea; avoid alcohol; raises INR"],
            ["Amoxicillin", "500 mg oral three times daily", "7-10 days", "Penicillin allergy"],
            ["Hydrocortisone 1% cream", "Thin layer once or twice daily", "Up to 1-2 weeks", "Not alone in untreated infection"],
            ["Clobetasol 0.05% ointment", "Thin layer once daily", "Up to 3 months, then taper", "Skin thinning; exclude cancer and herpes"],
          ],
        },
        {
          heading: "Four patches often confused",
          columns: ["Condition", "Look", "Clue", "Treatment"],
          rows: [
            ["Lichen sclerosus", "White, scarred", "Tight foreskin, thin stream", "Clobetasol; circumcision"],
            ["Zoon balanitis", "Shiny, orange-red", "Cayenne pepper spots", "Topical steroid; circumcision"],
            ["Fixed drug eruption", "Dusky, round", "Same site after a drug", "Avoid the drug"],
            ["PeIN", "Velvety or scaly", "Does not respond to creams", "Biopsy, then specialist care"],
          ],
        },
        {
          heading: "Penile cancer T stage",
          columns: ["Stage", "Extent"],
          rows: [
            ["Tis", "PeIN, within the epithelium"],
            ["Ta", "Non-invasive localised carcinoma"],
            ["T1", "Subepithelial tissue; T1b has high-risk features"],
            ["T2", "Corpus spongiosum"],
            ["T3", "Corpus cavernosum"],
            ["T4", "Other nearby structures"],
          ],
        },
      ],
      remember: [
        "**PINCH**: Precancer, Infection, Noxious contact or drug, Chronic dermatosis, High glucose.",
        "**Retract, rinse, dry, replace.**",
        "**Four-week rule**: a patch that persists after correct treatment needs a biopsy.",
        "**White and tight** is lichen sclerosus; **shiny and rusty** is Zoon.",
        "**Same site, same drug** means fixed drug eruption.",
        "Node order: **superficial inguinal, deep inguinal, pelvic**.",
        "A tight foreskin can **hide a cancer**.",
      ],
    },
  },
};

export default revision;
