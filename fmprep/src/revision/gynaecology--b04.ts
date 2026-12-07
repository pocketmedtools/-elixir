import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-paediatric-vulvovaginitis": {
    checked: "2026-10",
    updated: [
      "Kellogg, Farst and Adams 2023: updated interpretation of STIs and genital findings in suspected child sexual abuse.",
      "CDC STI Treatment Guidelines 2021: NAAT on vaginal swab or urine accepted in prepubertal girls; weight-based ceftriaxone and chlamydia regimens.",
      "BNSS 2023 (in force 1 July 2024): free treatment of survivors now Section 397 (was CrPC 357C).",
      "POCSO Rules 2020: mandatory reporting by medical staff reinforced (POCSO Act Section 19 and 21).",
      "Red Book 2024: amoxicillin or penicillin V for 10 days remains first-line for Group A streptococcus.",
      "BAD 2018 lichen sclerosus guideline (current): 12-week tapering clobetasol in children.",
    ],
    master: {
      heading: "Master revision table - vulvovaginitis in prepubertal girls",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Inflammation of vulva and lower vagina before puberty; **commonest paediatric gynaecology complaint**, peak **3-10 years**."],
        ["Why girls are prone", "**Unoestrogenised thin mucosa**, no glycogen or lactobacilli, **pH 6.5-7.5**, no labial fat pads or pubic hair, anus close by, back-to-front wiping, irritants."],
        ["Causes", "**Non-specific about 75%** (hygiene, irritant); specific: **Group A streptococcus** (commonest), H. influenzae, S. aureus, **Shigella** (bloody), **threadworm**, **foreign body** (toilet paper), candida (only nappies, antibiotics, diabetes), **STI = think abuse**."],
        ["History", "Soreness, itch, external dysuria, discharge; recent sore throat (GAS), diarrhoea (Shigella), **night itch** (threadworm), **foul bloody recurrent** discharge (foreign body); hygiene, bath products; behaviour change or disclosure."],
        ["Examination", "Consent, female chaperone, never restrain; **frog-leg, labial separation and traction, knee-chest**; **no speculum**; beefy-red vulva (GAS), figure-of-eight white plaque (lichen sclerosus), Tanner stage."],
        ["Differentials", "Lichen sclerosus, labial adhesions, urethral prolapse, ectopic ureter, **sarcoma botryoides**, physiological leucorrhoea, contact or atopic dermatitis, straddle injury."],
        ["Investigations", "Often none; **introital culture** with moistened thin swab; wet mount, KOH; **sellotape test 3 mornings**; throat or stool culture; urinalysis; STI NAAT and HIV, syphilis, HBV serology if abuse suspected; **vaginoscopy under anaesthesia**."],
        ["Treatment - non-specific", "Front-to-back wiping, **plain-water sitz baths 10-15 min twice daily**, cotton underwear, no bubble bath or soap, void knees apart, barrier cream; review **2-3 weeks**; no antifungal or antibiotic creams."],
        ["Treatment - specific", "GAS: **amoxicillin 50 mg/kg/day (max 1 g) 10 days**; Shigella: azithromycin 5 days; threadworm: **albendazole 400 mg repeat at 2 weeks, whole household**; candida: clotrimazole 1%; gonorrhoea: ceftriaxone 25-50 mg/kg (max 250 mg)."],
        ["Foreign body, adhesions, LS", "Foreign body: **saline flush via 8-10 Fr tube** or vaginoscopy; adhesions: observe or **oestrogen cream 2-6 weeks**; lichen sclerosus: **clobetasol 0.05% 12-week taper**."],
        ["Sexual abuse", "**Gonorrhoea, syphilis, trichomonas, chlamydia over 3 years, non-perinatal HIV** = sexual contact; warts after 5 years suspicious; **over 95% abused children have normal exam**."],
        ["Medico-legal duties", "**POCSO Section 19** mandatory report (Section 21 penalty); free treatment **BNSS 2023 Section 397**; woman doctor examines girl (POCSO Section 27); **MoHFW 2014 protocol**; PEP within 72 h, CWC referral."],
        ["Red flags", "Abuse indicators, grape-like mass, persistent bloody foul discharge, bleeding with breast budding before 8 years, acute injury, urinary retention."],
        ["Prevention", "Hygiene teaching, **National Deworming Day** albendazole, body-safety education, **CHILDLINE 1098**, school WASH, RBSK."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Discharge or soreness in a prepubertal girl",
        steps: [
          { label: "History from carer, and child alone if able", detail: "Night itch, sore throat, diarrhoea, bloody foul discharge, hygiene, behaviour change, disclosure" },
          { label: "Examine with consent and chaperone", detail: "Frog-leg, labial traction, knee-chest; no speculum; Tanner stage, throat, skin" },
          { label: "Abuse indicator or STI suspected?", detail: "Disclosure, injury, purulent profuse discharge: NAAT, serology, POCSO report", tone: "warn" },
          { label: "Typical non-specific picture?", detail: "Mild erythema, hygiene clues: hygiene measures 2-3 weeks", tone: "decision" },
          { label: "Purulent, bloody or recurrent", detail: "Introital culture, throat or stool culture, wet mount" },
          { label: "Night itch", detail: "Sellotape test on 3 mornings" },
          { label: "Foul bloody discharge persists", detail: "Knee-chest look; saline flush or vaginoscopy under anaesthesia", tone: "warn" },
          { label: "Cause-directed treatment and review", detail: "Recurrence common until puberty", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder",
        steps: [
          { label: "Hygiene and reassurance", detail: "Front-to-back, sitz baths 10-15 min twice daily, cotton underwear, no bubble bath", tone: "good" },
          { label: "Barrier and soothing", detail: "Petroleum jelly or zinc oxide; 1% hydrocortisone up to 7 days for itch" },
          { label: "Culture-directed antibiotic", detail: "GAS: amoxicillin 50 mg/kg/day 10 days; Shigella: azithromycin 5 days" },
          { label: "Treat threadworm in household", detail: "Albendazole 400 mg (200 mg at 1-2 years), repeat at 2 weeks" },
          { label: "Re-examine and re-culture if refractory", detail: "Think foreign body, abuse, lichen sclerosus, ectopic ureter", tone: "decision" },
          { label: "Vaginoscopy under anaesthesia", detail: "Persistent bloody discharge, foreign body, mass", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Foreign body vs threadworm vs Group A streptococcus",
        columns: ["Feature", "Foreign body", "Threadworm", "Group A streptococcus"],
        rows: [
          ["Key symptom", "Foul blood-stained discharge", "Nocturnal itch", "Acute sore red vulva"],
          ["Clue", "Recurs after antibiotics", "Siblings affected", "Recent sore throat or impetigo"],
          ["Sign", "Object seen in knee-chest position", "Perianal excoriation, worms at night", "Beefy-red, sharply demarcated vulva"],
          ["Test", "Vaginoscopy (USG misses paper)", "Sellotape test 3 mornings", "Introital and throat culture"],
          ["Treatment", "Saline flush or EUA removal", "Albendazole repeated at 2 weeks, family", "Amoxicillin 10 days"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Inflammation of the **vulva and lower vagina** before puberty.",
            "**Commonest gynaecological complaint** of childhood, peaking at 3-10 years.",
            "About **three-quarters are non-specific**, caused by poor hygiene and irritants.",
            "Every history should quietly consider **sexual abuse**, without assuming it.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Thin unoestrogenised mucosa** with no lactobacilli and a pH of 6.5-7.5.",
            "No labial fat pads or pubic hair, and the **anus lies close** to the introitus.",
            "Back-to-front wiping, bubble baths, perfumed soap, tight nylon clothing.",
            "Specific causes: **Group A streptococcus**, H. influenzae, Shigella, threadworm, foreign body.",
            "**Candida is rare** unless nappies, antibiotics, diabetes or immunosuppression.",
            "STIs such as gonorrhoea or chlamydia point to **sexual abuse**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Soreness, itch, **burning on passing urine**, redness and underwear staining.",
            "Recent sore throat with a **beefy-red vulva** suggests Group A streptococcus.",
            "**Night-time itch** with affected siblings suggests threadworm.",
            "**Foul, blood-stained discharge** recurring after antibiotics suggests a foreign body.",
            "Bloody discharge with diarrhoea in the family suggests **Shigella**.",
            "Ask about behaviour change, fear of a person, or a **disclosure**.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Get consent, have a **female chaperone** and never restrain the child.",
            "Use **frog-leg**, labial separation and labial traction positions.",
            "**Knee-chest position** opens the lower vagina to spot a foreign body.",
            "**Never use a speculum** in a prepubertal girl in the OPD.",
            "A white **figure-of-eight plaque** with purpura means lichen sclerosus, not abuse.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Lichen sclerosus**: white atrophic skin, fissures, purpura, constipation.",
            "**Labial adhesions**: thin midline raphe fusing the labia minora.",
            "**Urethral prolapse**: red doughnut-shaped mass with spotting.",
            "**Ectopic ureter**: constant wetness despite normal voiding.",
            "**Sarcoma botryoides**: grape-like vaginal mass under 5 years, urgent referral.",
            "**Physiological leucorrhoea**: white, odourless, 6-12 months before menarche.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Typical mild cases need **no tests**; try hygiene for 2-3 weeks.",
            "**Introital culture** with a moistened thin swab for purulent or recurrent discharge.",
            "**Sellotape test** on waking for 3 mornings detects threadworm eggs.",
            "Throat or stool culture when GAS or Shigella is suspected.",
            "**NAAT** on vaginal swab or urine, plus HIV and syphilis serology, if abuse suspected.",
            "**Vaginoscopy under anaesthesia** is definitive for foreign body or a mass.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Wipe **front to back** and wash hands after the toilet.",
            "**Sitz baths** in plain warm water for 10-15 minutes twice daily.",
            "Loose **cotton underwear**; no bubble bath, perfumed soap or antiseptic.",
            "**Void with knees apart** to stop urine pooling in the vagina.",
            "Petroleum jelly or zinc oxide barrier; avoid antifungal and antibiotic creams.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "GAS: **amoxicillin 50 mg/kg/day** for 10 days, maximum 1 g daily.",
            "Threadworm: **albendazole 400 mg**, repeat after 2 weeks, treat the whole household.",
            "Foreign body: **warm saline flush** through a feeding tube, or removal at vaginoscopy.",
            "Lichen sclerosus: **clobetasol 0.05%** ointment in a 12-week taper.",
            "Symptomatic labial adhesions: **oestrogen cream** twice daily for 2-6 weeks.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Gonorrhoea, syphilis, trichomonas** and chlamydia over 3 years mean sexual contact.",
            "Over **95% of abused children** have a normal genital examination.",
            "Report under **POCSO Section 19**; failing to report is punishable.",
            "Give **free first aid** to every survivor, as required by BNSS 2023 Section 397.",
            "Children with disability are at **higher risk of abuse**; keep a low threshold.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2-3 weeks**; recurrence is common until puberty.",
            "Refer persistent **bloody discharge**, a vaginal mass or failed treatment.",
            "Same-day referral for a **grape-like mass** or acute genital injury.",
            "Follow **lichen sclerosus** every 6-12 months into adulthood.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for prepubertal vulvovaginitis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin (GAS)", "50 mg/kg/day orally, max 1 g/day", "10 days", "Rash, diarrhoea; penicillin allergy"],
            ["Azithromycin (Shigella)", "10-12 mg/kg day 1, then 5 mg/kg daily orally", "5 days", "GI upset, QT prolongation"],
            ["Albendazole (threadworm)", "400 mg orally; 200 mg if 1-2 years", "Single dose, repeat at 2 weeks", "Treat whole household; abdominal pain"],
            ["Clotrimazole 1% cream (candida)", "Topical twice daily", "7-14 days", "Local irritation; check glucose if recurrent"],
            ["Ceftriaxone (gonorrhoea, 45 kg or less)", "25-50 mg/kg IM or IV, max 250 mg", "Single dose", "Report under POCSO"],
            ["Clobetasol 0.05% ointment (lichen sclerosus)", "Topical once daily, then tapering", "12 weeks", "Skin atrophy if overused"],
            ["Conjugated oestrogen cream (labial adhesions)", "Topical twice daily along fusion line", "2-6 weeks", "Breast budding, pigmentation"],
          ],
        },
        {
          heading: "Causes by clue",
          columns: ["Cause", "Clue", "Test", "Treatment"],
          rows: [
            ["Non-specific", "Hygiene, irritants, mild erythema", "Clinical", "Hygiene measures"],
            ["Group A streptococcus", "Sore throat, beefy-red vulva", "Introital culture", "Amoxicillin 10 days"],
            ["Shigella", "Bloody discharge, diarrhoea", "Introital and stool culture", "Azithromycin"],
            ["Threadworm", "Night itch, siblings", "Sellotape test", "Albendazole, family"],
            ["Foreign body", "Foul bloody recurrent discharge", "Knee-chest look, vaginoscopy", "Saline flush or EUA"],
            ["STI", "Disclosure, purulent discharge", "NAAT, serology", "CDC regimen, POCSO report"],
          ],
        },
        {
          heading: "STI in a child and abuse",
          columns: ["Infection", "Meaning", "Caveat"],
          rows: [
            ["Gonorrhoea", "Sexual contact", "Exclude perinatal in early infancy"],
            ["Syphilis", "Sexual contact", "Exclude congenital"],
            ["Trichomonas", "Sexual contact", "Perinatal in first months"],
            ["Chlamydia", "Sexual contact after about 3 years", "Perinatal persists to 2-3 years"],
            ["Anogenital warts", "Suspicious after 5 years", "Non-sexual spread possible"],
            ["Bacterial vaginosis, candida", "Not indicative", "Seen in non-abused children"],
          ],
        },
      ],
      remember: [
        "**Three-quarters non-specific**: treat with hygiene, not antibiotics.",
        "**GAS** is the commonest specific bacterium; treat 10 days like pharyngitis.",
        "**Toilet paper** is the commonest foreign body; look in knee-chest position.",
        "**Night itch = threadworm**: sellotape test, albendazole twice, whole family.",
        "**No speculum** in a child.",
        "**Gonorrhoea, syphilis, trichomonas, chlamydia over 3** mean sexual contact.",
        "A **normal exam never excludes abuse**; report under POCSO Section 19.",
        "Lichen sclerosus purpura is the **classic abuse mimic**.",
      ],
    },
  },
};

export default revision;
