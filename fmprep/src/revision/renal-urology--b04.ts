import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-recurrent-uti-women": {
    checked: "2026-10",
    updated: [
      "EAU Urological Infections 2025: methenamine hippurate and vaginal oestrogen strongly recommended; OM-89 immunoprophylaxis; cranberry, D-mannose and self-start therapy weak.",
      "AUA/CUA/SUFU recurrent uncomplicated UTI in women 2019 (amended 2022): culture each episode, no routine cystoscopy or imaging, vaginal oestrogen for peri- and postmenopausal women.",
      "ALTAR trial (BMJ 2022): methenamine hippurate non-inferior to daily antibiotic prophylaxis.",
      "Cochrane review 2023: cranberry products reduce symptomatic UTI in women with recurrent UTI.",
      "MERIT trial (JAMA Intern Med 2024): D-mannose 2 g daily did not reduce recurrent UTI.",
      "FDA 2024-2025: sulopenem etzadroxil-probenecid and gepotidacin approved for uncomplicated UTI (not yet in India).",
      "ICMR Treatment Guidelines for Antimicrobial Use 2022: nitrofurantoin 5 days or fosfomycin single dose for cystitis; avoid fluoroquinolones.",
      "IDSA asymptomatic bacteriuria 2019 (current): treat only in pregnancy and before urological procedures.",
    ],
    master: {
      heading: "Master revision table - Recurrent UTI in women",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**2 or more in 6 months or 3 or more in 12 months**, culture-confirmed; **reinfection 80%** (new organism or after 2 weeks) vs **relapse** (same organism within 2 weeks - focus)"],
        ["Epidemiology", "50-60% of women have a UTI; **20-30% recur within 6 months**; E. coli 75-95%; India - **ESBL E. coli**, poor fluoroquinolone susceptibility (ICMR AMRSN)"],
        ["Risk factors", "Premenopausal: **intercourse, spermicide**, new partner, first UTI before 15, maternal history, non-secretor; postmenopausal: **oestrogen deficiency, incontinence, cystocele, PVR**, diabetes"],
        ["Pathophysiology", "Faecal reservoir, introital colonisation, ascent; **FimH binds uroplakin**; intracellular bacterial communities; loss of **lactobacilli and acid pH** after menopause"],
        ["Clinical features", "Dysuria, frequency, urgency without discharge (over 90% probability); accurate self-diagnosis; elderly - incontinence, not isolated delirium"],
        ["Examination", "Usually normal; **atrophic vaginitis**, caruncle, **prolapse**, urethral diverticulum (3 Ds), **PVR over 100 mL**"],
        ["Differentials", "Vaginitis, STI urethritis, **GSM**, interstitial cystitis, OAB, **GU TB (sterile pyuria)**, bladder cancer, stones"],
        ["Investigations", "**Culture each episode** (10^3 CFU/mL or more), dipstick (nitrite specific), HbA1c, creatinine; **no routine imaging under 40**; USG KUB and cystoscopy for red flags"],
        ["Acute episode", "**Nitrofurantoin 100 mg BD 5 days** or **fosfomycin 3 g single dose**; avoid fluoroquinolones; self-start therapy with culture first"],
        ["Non-antibiotic prophylaxis", "Extra **1.5 L water**, stop spermicide, **vaginal estriol 0.5 mg** nightly 2 weeks then twice weekly, **methenamine 1 g BD**, OM-89, cranberry"],
        ["Antibiotic prophylaxis", "6-12 months: **nitrofurantoin 50-100 mg** or **cefalexin 125-250 mg** at bedtime, fosfomycin 3 g every 10 days, or **post-coital single dose**"],
        ["Special groups", "**Pregnancy**: screen and treat ASB, cefalexin prophylaxis; elderly: **do not treat ASB**; CKD: fosfomycin, avoid nitrofurantoin at low eGFR"],
        ["Referral", "Relapse, **Proteus**, stones, persistent haematuria, **pneumaturia**, raised PVR, prolapse, failed prophylaxis, sterile pyuria (NTEP)"],
        ["Latest updates", "EAU 2025, AUA 2022, **ALTAR 2022**, Cochrane cranberry 2023, **MERIT 2024** (D-mannose negative), gepotidacin FDA 2025"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Woman with recurrent UTI - evaluation",
        caption: "Confirm, look for red flags, then examine the pelvis before choosing prevention.",
        steps: [
          { label: "Recurrent dysuria and frequency", detail: "Build a timeline of episodes, cultures and antibiotics" },
          { label: "Confirm by culture", detail: "2 in 6 months or 3 in 12 months; 10^3 CFU/mL or more", tone: "decision" },
          { label: "Same organism within 2 weeks?", detail: "Yes = relapse: look for stone, diverticulum, abscess", tone: "decision" },
          { label: "Red flags present?", detail: "Haematuria, Proteus, pneumaturia, fever, stones, raised PVR, prior surgery", tone: "warn" },
          { label: "Red flags: USG KUB, PVR, cystoscopy, refer", detail: "Sterile pyuria: urine AFB and Xpert MTB/RIF", tone: "warn" },
          { label: "No red flags: pelvic exam, PVR, HbA1c", detail: "No routine imaging in women under 40", tone: "good" },
          { label: "Start the prevention ladder", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Prevention ladder for recurrent UTI",
        caption: "Climb only when the step below has failed; review at 6-12 months.",
        steps: [
          { label: "Counselling and behaviour", detail: "Extra 1.5 L water a day; stop spermicide; treat constipation" },
          { label: "Vaginal oestrogen (postmenopausal)", detail: "Estriol 0.5 mg nightly 2 weeks, then twice weekly" },
          { label: "Methenamine hippurate", detail: "1 g twice daily; no urine alkalinisers" },
          { label: "Immunoprophylaxis and cranberry", detail: "OM-89 6 mg daily for 3 months; cranberry weak; D-mannose negative" },
          { label: "Self-start or post-coital antibiotic", detail: "Single dose within 2 hours of intercourse", tone: "decision" },
          { label: "Continuous low-dose antibiotic", detail: "Nitrofurantoin 50-100 mg or cefalexin 125-250 mg nightly, 6-12 months", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Premenopausal vs postmenopausal recurrent UTI",
        columns: ["Feature", "Premenopausal", "Postmenopausal"],
        rows: [
          ["Main driver", "Intercourse, spermicide", "Oestrogen deficiency, incontinence, PVR"],
          ["Vaginal pH", "3.8-4.5, lactobacilli", "Over 5, Enterobacterales colonise"],
          ["Key exam", "Usually normal", "Atrophy, prolapse, PVR"],
          ["First prevention", "Water, stop spermicide, post-coital dose", "Vaginal oestrogen, methenamine"],
          ["Pitfall", "Imaging every young woman", "Treating asymptomatic bacteriuria"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Recurrent UTI** is 2 or more episodes in 6 months, or 3 or more in 12 months.",
            "Each episode should be **culture-confirmed**, at least until the diagnosis is made.",
            "**Reinfection** (about 80%) is a new organism, or the same one after 2 weeks.",
            "**Relapse** is the same organism within 2 weeks; it means a hidden focus.",
            "**E. coli** causes 75-95%; Indian isolates often carry **ESBL** and resist ciprofloxacin.",
            "About **1 in 4 women** has a recurrence within 6 months of a first UTI.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Before menopause: **intercourse**, new partner, **spermicide or diaphragm**, low fluid intake.",
            "Host factors: first UTI before 15, mother with UTI, **non-secretor** blood-group status.",
            "After menopause: **oestrogen deficiency**, incontinence, cystocele, raised post-void residual.",
            "Also diabetes, stones, prior pelvic surgery, immobility and care-home residence.",
            "Wiping direction and post-coital voiding are **unproven** causes.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Gut E. coli colonise the introitus and **ascend** the short female urethra.",
            "**FimH** on type 1 fimbriae binds uroplakin; D-mannose competes for it.",
            "Bacteria hide inside bladder cells as **intracellular communities**, causing same-strain recurrences.",
            "Oestrogen gives glycogen; **lactobacilli** make lactic acid and keep pH 3.8-4.5.",
            "After menopause pH rises above 5 and **E. coli colonises** the vagina.",
            "**Methenamine** releases formaldehyde only in acid urine.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Dysuria and frequency **without discharge** make UTI over 90% likely.",
            "Women with rUTI **self-diagnose accurately**, which supports self-start treatment.",
            "Elderly may show new incontinence; **delirium alone** is not a UTI.",
            "Examine for **atrophic vaginitis**, caruncle, prolapse and urethral diverticulum.",
            "Measure **post-void residual**; over 100 mL is significant.",
            "Fever or loin tenderness means **pyelonephritis**, not cystitis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Urine culture** with each episode; 10^3 CFU/mL or more is significant if symptomatic.",
            "**Nitrite** is specific but misses Enterococcus and S. saprophyticus.",
            "Check **HbA1c and eGFR**; eGFR decides nitrofurantoin and methenamine use.",
            "**No routine imaging or cystoscopy** in women under 40 without red flags.",
            "USG KUB and cystoscopy for **relapse, Proteus**, haematuria, stones, raised PVR or fistula.",
            "**Sterile pyuria**: urine AFB and Xpert MTB/RIF for genitourinary TB.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Acute episode: **nitrofurantoin 100 mg twice daily for 5 days**.",
            "Or **fosfomycin 3 g** as a single oral dose.",
            "**Avoid fluoroquinolones** for cystitis: harms and poor Indian susceptibility.",
            "Drink an **extra 1.5 L of water** daily; stop spermicide contraception.",
            "Postmenopausal: **vaginal estriol 0.5 mg** nightly for 2 weeks, then twice weekly.",
            "**Systemic HRT does not prevent** UTI; no progestogen is needed with vaginal oestrogen.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Methenamine hippurate 1 g twice daily**; ALTAR 2022 showed it matches antibiotic prophylaxis.",
            "**OM-89** 6 mg daily for 3 months, then 10 days a month in months 7-9.",
            "Cranberry gives modest benefit; **D-mannose failed** in MERIT 2024.",
            "**Post-coital single dose** for intercourse-related infections: nitrofurantoin 50-100 mg or cefalexin 250 mg.",
            "Continuous prophylaxis: **nitrofurantoin 50-100 mg** or cefalexin 125-250 mg nightly for 6-12 months.",
            "**Never use fluoroquinolones** for prophylaxis.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: screen and treat asymptomatic bacteriuria at the first antenatal visit.",
            "Pregnancy prophylaxis: **cefalexin** nightly until 4-6 weeks postpartum; avoid nitrofurantoin at term.",
            "Elderly: **do not test or treat** asymptomatic bacteriuria.",
            "CKD: prefer **fosfomycin**; avoid nitrofurantoin at low eGFR.",
            "Diabetes: treat like others; do not treat asymptomatic bacteriuria.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Fever, loin pain, vomiting** or sepsis: pyelonephritis, consider admission.",
            "**Persistent haematuria** after cure needs cancer work-up.",
            "**Pneumaturia or faecaluria** suggests an enterovesical fistula.",
            "Long-term **nitrofurantoin** can cause lung fibrosis, hepatitis and neuropathy.",
            "About **half relapse** to the old frequency after stopping prophylaxis.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer for relapse, **Proteus**, stones, haematuria, fistula, prolapse or failed prophylaxis.",
            "Review every **3-6 months** on prophylaxis; check LFT and ask about cough.",
            "Stop antibiotic prophylaxis at **6-12 months** and reassess.",
            "Breakthrough infection: culture, treat by sensitivity, **switch the prophylactic drug**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in recurrent UTI",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nitrofurantoin (treatment)", "100 mg orally twice daily", "5 days", "Avoid low eGFR, term pregnancy, G6PD deficiency"],
            ["Fosfomycin", "3 g orally once; prophylaxis 3 g every 10 days", "Single dose; prophylaxis 6-12 months", "Diarrhoea; safe in CKD and pregnancy"],
            ["Nitrofurantoin (prophylaxis)", "50-100 mg orally at bedtime or post-coital", "6-12 months", "Lung fibrosis, hepatitis, neuropathy"],
            ["Cefalexin (prophylaxis)", "125-250 mg orally at bedtime, 250 mg post-coital", "6-12 months", "Diarrhoea, C. difficile; safe in pregnancy"],
            ["Co-trimoxazole (prophylaxis)", "40/200 mg orally nightly or thrice weekly", "6-12 months", "Rash, hyperkalaemia; avoid first trimester and term"],
            ["Methenamine hippurate", "1 g orally twice daily", "6-12 months or longer", "Avoid severe renal or liver disease, alkalinisers, sulphonamides"],
            ["Estriol vaginal cream", "0.5 mg per vagina nightly, then twice weekly", "2 weeks, then long term", "Local irritation; investigate any bleeding"],
          ],
        },
        {
          heading: "Reinfection vs relapse vs persistence",
          columns: ["Type", "Definition", "Action"],
          rows: [
            ["Reinfection", "New organism, or same one after 2 weeks", "Prevention ladder"],
            ["Relapse", "Same organism within 2 weeks of treatment", "Longer course, image for focus"],
            ["Persistence", "Same organism never cleared", "Remove focus: stone, fistula, foreign body"],
            ["Asymptomatic bacteriuria", "10^5 CFU/mL twice, no symptoms", "Treat only in pregnancy or before urological procedure"],
          ],
        },
        {
          heading: "Differential diagnosis of recurrent dysuria",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Bacterial cystitis", "Acute dysuria, no discharge", "Urine culture"],
            ["Vaginitis", "Discharge, itching", "Wet mount, vaginal pH"],
            ["STI urethritis", "New partner, sterile pyuria", "NAAT"],
            ["Genitourinary syndrome of menopause", "Dryness, negative cultures", "Response to vaginal oestrogen"],
            ["Genitourinary TB", "Sterile acid pyuria", "Urine AFB, Xpert MTB/RIF"],
            ["Bladder cancer", "Smoker, persistent haematuria", "Cystoscopy, CT urogram"],
          ],
        },
      ],
      remember: [
        "**2 in 6, 3 in 12** - the definition, culture-confirmed.",
        "**Relapse within 2 weeks = look for a focus** (stone, diverticulum, abscess).",
        "Prevention ladder: **water, spermicide out, vaginal oestrogen, methenamine, OM-89, then antibiotics**.",
        "**Vaginal, not systemic**, oestrogen prevents postmenopausal UTI.",
        "**Methenamine needs acid urine** - fails with alkalinisers and Proteus.",
        "**Do not treat asymptomatic bacteriuria** except in pregnancy.",
        "Urethral diverticulum = **3 Ds**: dysuria, dyspareunia, dribbling.",
        "**Sterile pyuria in India** - rule out TB first.",
      ],
    },
  },
};

export default revision;
