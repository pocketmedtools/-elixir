import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-urethral-discharge-male": {
    checked: "2026-10",
    updated: [
      "NACO 2024 STI/RTI guideline: cefixime in the grey kit raised from 400 mg to 800 mg",
      "WHO 2024: ceftriaxone 1 g IM for gonorrhoea; doxycycline for 7 days preferred for chlamydia",
      "BASHH 2025: ceftriaxone 1 g IM alone, with routine pharyngeal testing",
      "FDA December 2025: gepotidacin and zoliflodacin approved for urogenital gonorrhoea",
    ],
    master: {
      heading: "Urethritis in men: the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Urethral inflammation with discharge or dysuria and 2 or more polymorphs per oil-immersion field"],
        ["Gonococcal", "N. gonorrhoeae; 2-5 days; profuse purulent discharge; intracellular Gram-negative diplococci"],
        ["Non-gonococcal", "Chlamydia, M. genitalium, trichomonas, HSV, adenovirus; 1-3 weeks; scant mucoid discharge"],
        ["Examination", "2 hours after voiding; retract foreskin; milk urethra; testes, nodes, joints, eyes, throat"],
        ["Tests", "Gram stain, first-void urine NAAT, culture if treatment fails; HIV, syphilis, hepatitis B for all"],
        ["No laboratory", "NACO Kit 1 grey: azithromycin 1 g plus cefixime 800 mg, oral, single dose, observed"],
        ["Gonorrhoea", "Ceftriaxone 1 g IM (WHO 2024); CDC dose is 500 mg"],
        ["Chlamydia or NGU", "Doxycycline 100 mg BD for 7 days; azithromycin 1 g is the alternative"],
        ["Persistent", "Adherence, partner, re-exposure; then doxycycline 7 days and moxifloxacin 7 days; add metronidazole"],
        ["Partner", "All partners of 60 days, treated together; no sex for 7 days; no doxycycline in pregnancy"],
        ["Complications", "Epididymo-orchitis, stricture, disseminated infection, reactive arthritis; PID in partner"],
        ["Follow-up", "Day 7 if symptoms persist; test of cure for throat; retest at 3 months"],
        ["Programme", "Suraksha Clinics, helpline 1097, 4 Cs"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Syndromic management of urethral discharge",
        steps: [
          { label: "Man with discharge or dysuria", detail: "Private history: 5 Ps, last contact, self-medication, allergy" },
          { label: "Examine: is discharge confirmed?", detail: "2 hours after voiding; retract foreskin; milk urethra", tone: "decision" },
          { label: "Look for danger signs", detail: "Tender or high testis, fever with joints, red eye, retention: refer now", tone: "warn" },
          { label: "Smear or NAAT available today?", detail: "Diplococci: treat gonorrhoea and chlamydia. Polymorphs only: treat as NGU", tone: "decision" },
          { label: "No test: give Kit 1 (grey)", detail: "Azithromycin 1 g plus cefixime 800 mg, single oral doses, observed" },
          { label: "HIV, syphilis and hepatitis B tests; 4 Cs", detail: "Treat partners of the last 60 days; no sex for 7 days" },
          { label: "Cured; retest at 3 months", detail: "Return at day 7 if symptoms persist", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Persistent or recurrent urethritis",
        steps: [
          { label: "Prove it is still urethritis", detail: "2 or more polymorphs per oil field on a fresh smear", tone: "decision" },
          { label: "Not adherent or re-exposed", detail: "Repeat first regimen and treat the partner" },
          { label: "Cover Mycoplasma genitalium", detail: "Doxycycline 100 mg BD 7 days, then moxifloxacin 400 mg daily 7 days" },
          { label: "Cover trichomonas", detail: "Metronidazole 2 g once, or 400-500 mg BD for 7 days" },
          { label: "Culture for resistant gonorrhoea", detail: "Gentamicin 240 mg IM plus azithromycin 2 g is an option", tone: "warn" },
          { label: "Refer to urology", detail: "Stricture, prostatitis, foreign body, intra-urethral lesion", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Gonococcal versus non-gonococcal",
        columns: ["Feature", "Gonococcal", "Non-gonococcal"],
        rows: [
          ["Incubation", "2-5 days", "1-3 weeks"],
          ["Discharge", "Profuse, yellow-green", "Scant, clear or mucoid"],
          ["Smear", "Intracellular diplococci", "Polymorphs only"],
          ["Drug", "Ceftriaxone 1 g IM", "Doxycycline 7 days"],
          ["Feared result", "Disseminated infection, stricture", "Reactive arthritis"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: [
          "**Urethritis** is urethral inflammation with discharge, dysuria or itch, almost always sexually acquired.",
          "Confirm with **2 or more polymorphs per oil-immersion field** on a urethral smear.",
          "WHO estimated 129 million chlamydia and 82 million gonorrhoea infections in 2020.",
          "About **6% of Indian adults** have an STI or reproductive tract infection.",
          "Urethritis increases both catching and passing on **HIV**.",
        ] },
        { title: "Causes and risk factors", points: [
          "**Gonococcal**: Neisseria gonorrhoeae.",
          "**Non-gonococcal**: Chlamydia trachomatis, Mycoplasma genitalium, Trichomonas, herpes simplex, adenovirus.",
          "No organism is found in up to **half** of non-gonococcal cases.",
          "Risks: new or multiple partners, no condom, past STI, partner with an STI.",
        ] },
        { title: "Pathophysiology", points: [
          "Gonococci attach with **pili and Opa proteins**; heavy neutrophil response gives thick pus.",
          "Surface proteins keep changing, so there is **no lasting immunity**.",
          "Chlamydia lives inside cells with a slow cycle, so it needs **7 days** of doxycycline.",
          "**M. genitalium has no cell wall**, so penicillins and cephalosporins cannot work.",
        ] },
        { title: "Clinical features", points: [
          "**Gonorrhoea**: 2-5 days after exposure, profuse purulent discharge and marked burning.",
          "**NGU**: 1-3 weeks after exposure, scant mucoid discharge, worst in the morning.",
          "Colour does not reliably name the organism, and **both often coexist**.",
          "Examine 2 hours after voiding; retract the foreskin and **milk the urethra**.",
          "Always feel the testes and look at joints, skin, eyes and throat.",
        ] },
        { title: "Differential diagnosis", points: [
          "**Balanoposthitis**: discharge under the foreskin, dry meatus; test glucose.",
          "**Cystitis or prostatitis**: frequency, fever, positive urine culture, usually age over 35.",
          "**Herpes**: severe dysuria with vesicles or meatal erosions.",
          "**Dhat syndrome**: anxiety about whitish urine, normal smear; reassure.",
        ] },
        { title: "Investigations", points: [
          "Gram stain: **intracellular Gram-negative diplococci** mean gonorrhoea, over 95% sensitive in symptomatic men.",
          "First-void urine: **10 or more white cells per high-power field** supports urethritis.",
          "**NAAT** on first-void urine is the most sensitive test for both organisms.",
          "**Culture** with susceptibility testing is essential when treatment fails.",
          "Test everyone for **HIV, syphilis and hepatitis B**.",
        ] },
        { title: "Treatment - first line", points: [
          "**NACO Kit 1 grey**: azithromycin 1 g plus cefixime **800 mg**, single oral doses.",
          "**WHO 2024 for gonorrhoea**: ceftriaxone 1 g IM single dose.",
          "**Chlamydia or NGU**: doxycycline 100 mg twice daily for 7 days.",
          "Never rely on **ciprofloxacin** for gonorrhoea.",
          "Treat all partners of the last **60 days**; no sex for 7 days.",
          "Pregnant partner: ceftriaxone and azithromycin, **never doxycycline**.",
        ] },
        { title: "Treatment - next steps", points: [
          "Persistent discharge: check **adherence, partner and new exposure** first.",
          "Then doxycycline for 7 days followed by **moxifloxacin 400 mg daily for 7 days**.",
          "Add **metronidazole** for trichomonas in men who have sex with women.",
          "Disseminated gonorrhoea: admit; **ceftriaxone 1 g daily** for at least 7 days.",
        ] },
        { title: "Complications and red flags", points: [
          "**Torsion** must be excluded in any acute testicular pain.",
          "Fever, joint swelling and pustular rash suggest **disseminated gonococcal infection**.",
          "**Reactive arthritis** follows chlamydia in 1-4 weeks, often in HLA-B27-positive men.",
          "Late stricture; the partner risks **PID, infertility and ectopic pregnancy**.",
          "Discharge in a child means possible abuse: **POCSO** reporting is mandatory.",
        ] },
        { title: "Referral and follow-up", points: [
          "Review at **day 7** if symptoms persist.",
          "Test of cure for throat infection and after **cefixime alone**.",
          "**Retest at 3 months**, because reinfection is common.",
          "Free care at **Suraksha Clinics**; helpline **1097**.",
        ] },
      ],
      tables: [
        {
          heading: "Drugs in urethritis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Ceftriaxone", "1 g IM", "Single dose", "Anaphylaxis, injection pain"],
            ["Cefixime", "800 mg oral", "Single dose", "Weak for throat infection; test of cure if used alone"],
            ["Azithromycin", "1 g oral", "Single dose", "Vomiting, long QT"],
            ["Doxycycline", "100 mg oral BD", "7 days", "Oesophagitis, photosensitivity; not in pregnancy"],
            ["Moxifloxacin", "400 mg oral OD", "7 days after doxycycline", "Long QT, tendon rupture"],
            ["Metronidazole", "2 g oral once or 400-500 mg BD", "Once or 7 days", "Nausea, metallic taste"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Deciding test"],
          rows: [
            ["Urethritis", "Meatal discharge after exposure", "Smear, NAAT"],
            ["Balanoposthitis", "Subpreputial discharge", "Inspection, glucose"],
            ["Cystitis or prostatitis", "Frequency, fever, older man", "Urine culture"],
            ["Herpes", "Vesicles, severe dysuria", "HSV PCR"],
            ["Stricture", "Poor stream", "Retrograde urethrogram"],
          ],
        },
        {
          heading: "Diagnostic criteria",
          columns: ["Test", "Cut-off", "Meaning"],
          rows: [
            ["Urethral smear", "2 or more polymorphs per oil field", "Urethritis"],
            ["Urethral smear", "Intracellular Gram-negative diplococci", "Gonorrhoea"],
            ["First-void urine", "10 or more white cells per high-power field", "Supports urethritis"],
            ["First-void urine", "Leucocyte esterase positive", "Supports urethritis"],
          ],
        },
      ],
      remember: [
        "**4 Cs**: Counselling, Compliance, Condoms, Contacts.",
        "**Days for gonorrhoea, weeks for chlamydia.**",
        "**Kit 1 is grey**, and its cefixime is now 800 mg.",
        "**60 days back, 7 days off**: partners to treat, days without sex.",
        "**No cell wall, no beta-lactam** for Mycoplasma genitalium.",
        "Persistent discharge: think **reinfection before resistance**.",
        "**Can't see, can't pee, can't climb a tree**: reactive arthritis.",
      ],
    },
  },
};

export default revision;
