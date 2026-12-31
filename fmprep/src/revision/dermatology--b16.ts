import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "dermatology-psoriasis-systemic-therapy": {
    checked: "2026-12",
    updated: [
      "EuroGuiDerm living guideline, February 2025: deucravacitinib added and decision grid revised.",
      "German S3 guideline 2025: IGRA before every biologic or deucravacitinib; selective chest X-ray.",
      "International Psoriasis Council 2025: topical failure means not clear after two 4-week courses.",
      "US FDA, March 2026: oral icotrokinra approved from age 12 years.",
      "India, December 2025: tildrakizumab launched.",
    ],
    master: {
      heading: "Systemic therapy for psoriasis on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["When", "BSA, PASI or DLQI above 10; special site; topical failure; arthritis; erythroderma or pustular disease"],
        ["Score", "PASI 0-72, DLQI 0-30, BSA by palm, PEST 3 or more for arthritis"],
        ["Screen", "TB, hepatitis B and C, HIV, CBC, LFT, creatinine, pregnancy test"],
        ["Methotrexate", "7.5-25 mg once WEEKLY with folic acid 5 mg weekly; first choice in most"],
        ["Ciclosporin", "2.5-5 mg/kg/day; fast rescue; watch BP and creatinine; under 1 year"],
        ["Acitretin", "10-25 mg/day; pustular, palmoplantar, HIV; no pregnancy for 3 years"],
        ["Apremilast", "30 mg twice daily after titration; diarrhoea, weight loss, mood"],
        ["Anti-TNF", "Skin and joints; highest TB risk; avoid in severe heart failure and demyelination"],
        ["Anti-IL-17", "Fast skin clearing; candida; avoid in inflammatory bowel disease"],
        ["Anti-IL-23", "High clearance, few doses, low TB signal"],
        ["Latent TB", "6H, 3HP or 1HP, ideally 1 month before the biologic"],
        ["Steroid withdrawal flare", "Admit; fluids, calcium, warmth; ciclosporin or infliximab; taper, never stop suddenly"],
        ["Toxicity rescue", "Methotrexate: folinic acid 15-25 mg every 6 hours"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From failed creams to a safe first dose",
        steps: [
          { label: "Confirm psoriasis", detail: "KOH, biopsy if odd; review adherence" },
          { label: "Score severity", detail: "BSA, PASI, DLQI, PEST", tone: "decision" },
          { label: "Any above 10, special site, arthritis or failure?", detail: "Yes: systemic therapy", tone: "decision" },
          { label: "Screen", detail: "TB, hepatitis B and C, HIV, CBC, LFT, creatinine, pregnancy test", tone: "warn" },
          { label: "Treat what you find", detail: "Preventive TB treatment, HBV antiviral, vaccines" },
          {
            label: "Start and record baseline",
            detail: "Assess methotrexate at 16-24 weeks, biologic at 12-16 weeks",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for moderate-to-severe psoriasis",
        steps: [
          { label: "Phototherapy", detail: "NB-UVB two to three times a week" },
          { label: "Methotrexate", detail: "7.5-10 mg weekly, up to 15-25 mg, with folic acid" },
          { label: "Other oral drug", detail: "Ciclosporin for speed, acitretin for pustules, apremilast for safety" },
          { label: "Biologic", detail: "Anti-TNF, IL-12/23, IL-17 or IL-23 after screening", tone: "good" },
          {
            label: "Never on the ladder: oral steroid",
            detail: "Withdrawal causes pustular or erythrodermic flare",
            tone: "warn",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Which biologic for which patient",
        root: "Biologic needed",
        arms: [
          { label: "Arthritis", tone: "good", steps: ["Anti-TNF or anti-IL-17"] },
          { label: "Bowel disease", tone: "warn", steps: ["No IL-17 blocker", "Adalimumab, ustekinumab or IL-23 blocker"] },
          { label: "Heart failure or demyelination", tone: "warn", steps: ["No anti-TNF", "IL-17 or IL-23 blocker"] },
          {
            label: "Latent or past TB",
            tone: "decision",
            steps: ["Preventive treatment first if latent", "Prefer IL-23 or IL-17 over anti-TNF"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: ["**Systemic therapy** covers phototherapy, oral drugs and biologics used when creams fail or are not enough.", "Use it when **BSA, PASI or DLQI is above 10**.", "A special site, arthritis or topical failure also qualifies, whatever the area.", "**Topical failure**: not clear or almost clear after two 4-week courses."],
        },
        {
          title: "Pathophysiology",
          points: ["**IL-23 keeps Th17 cells alive**; Th17 cells release IL-17, which drives keratinocytes.", "**TNF holds the granuloma together**, so blocking it can release TB.", "**IL-17 protects mucosa**, so blocking it causes candida and may worsen colitis.", "Ciclosporin blocks **calcineurin**; apremilast blocks **PDE4**; deucravacitinib blocks **TYK2**."],
        },
        {
          title: "Classification that matters",
          points: ["**PASI 0-72**: redness, thickness, scale and area in four regions.", "Weights: head 0.1, arms 0.2, trunk 0.3, legs 0.4.", "**DLQI 0-30**: 11-20 is a very large effect on life.", "**PEST 3 or more** needs a rheumatology opinion."],
        },
        {
          title: "Investigations",
          points: ["**All patients**: CBC, LFT, creatinine, glucose, lipids and pregnancy test.", "**Infections**: TB, hepatitis B, hepatitis C and HIV.", "TB screen in India: symptoms, **IGRA or TST, and chest X-ray**.", "Methotrexate bloods: 1-2 weeks, 2-4 weekly until stable, then every **8-12 weeks**.", "Ciclosporin: BP and creatinine every 2 weeks at first, then monthly."],
        },
        {
          title: "Treatment - first line",
          points: ["**Methotrexate once a week**, 7.5-10 mg rising to 15-20 mg, with folic acid.", "Write the **day of the week in words** on the prescription.", "**Ciclosporin** 2.5-5 mg/kg/day is the fast rescue, for 12-16 weeks.", "**Acitretin** suits pustular, palmoplantar and HIV-related disease.", "**Apremilast** 30 mg twice daily when immunosuppression is unwanted."],
        },
        {
          title: "Treatment - next steps",
          points: ["**Biologic** if a conventional drug fails, is not tolerated or is contraindicated.", "**Anti-TNF or anti-IL-17** when joints are active.", "**Avoid IL-17 blockers in bowel disease**; avoid anti-TNF in severe heart failure.", "Latent TB: **6H, 3HP or 1HP**, ideally a month before starting.", "Assess at **12-16 weeks**; aim for PASI 75 or better and DLQI 5 or less."],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Steroid withdrawal** can cause erythroderma or generalised pustular psoriasis.",
            "Admit: warmth, fluids, **calcium and albumin**, bland emollient, cultures.",
            "Start **ciclosporin 3-5 mg/kg/day** or infliximab; taper the steroid, do not stop it suddenly.",
            "Low BP or low sodium after steroids: **hydrocortisone 100 mg IV**.",
            "Methotrexate toxicity: stop the drug and give **folinic acid** at once.",
          ],
        },
        {
          title: "Special groups",
          points: ["**Pregnancy**: NB-UVB, ciclosporin or certolizumab; never methotrexate or acitretin.", "**Acitretin**: no pregnancy for 3 years after stopping.", "**CKD**: no methotrexate below eGFR 30; avoid ciclosporin.", "**HIV**: start ART first; NB-UVB or acitretin."],
        },
        {
          title: "Referral and follow-up",
          points: ["Same-day referral: erythroderma, generalised pustules or methotrexate toxicity.", "Hold drugs during **serious infection**.", "Ask about TB symptoms at **every visit** on a biologic.", "Check weight, BP, sugar, lipids, joints and mood every year."],
        },
        {
          title: "Latest updates",
          points: ["**IGRA before every biologic** or deucravacitinib in the German 2025 guideline.", "**Icotrokinra**, an oral IL-23 receptor blocker, was approved by the US FDA in March 2026.", "**Tildrakizumab** was launched in India in December 2025."],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methotrexate", "7.5-25 mg once WEEKLY, oral or SC, with folic acid", "Long term; judge at 16-24 weeks", "Liver, marrow, lung; not in pregnancy or eGFR under 30"],
            ["Ciclosporin", "2.5-5 mg/kg/day oral in 2 doses", "12-16 weeks; under 1 year", "BP, creatinine, gum overgrowth"],
            ["Acitretin", "10-25 mg/day oral", "3-6 months or longer", "Dry lips, lipids; no pregnancy for 3 years"],
            ["Apremilast", "30 mg twice daily oral after titration", "Long term", "Diarrhoea, weight loss, low mood"],
            ["Adalimumab", "80 mg, then 40 mg at week 1, SC", "40 mg every 2 weeks", "TB, hepatitis B, heart failure"],
            ["Secukinumab", "300 mg SC weekly, weeks 0-4", "Every 4 weeks", "Candida; avoid in bowel disease"],
            ["Tildrakizumab", "100 mg SC, weeks 0 and 4", "Every 12 weeks", "Mild infection; cost"],
          ],
        },
        {
          heading: "Biologic classes compared",
          columns: ["Class", "Best for", "Avoid in", "TB risk"],
          rows: [
            ["Anti-TNF", "Skin, joints, bowel (monoclonal antibodies)", "Severe heart failure, demyelination", "Highest"],
            ["IL-12/23", "Skin, Crohn disease", "Axial arthritis as sole aim", "Low"],
            ["IL-17", "Fast skin clearing, joints", "Inflammatory bowel disease, recurrent candida", "Low"],
            ["IL-23", "Durable clearing, few doses", "Axial arthritis as sole aim", "Low"],
          ],
        },
        {
          heading: "Stop or act limits",
          columns: ["Drug", "Danger sign", "Action"],
          rows: [
            ["Methotrexate", "WBC under 3,500 or platelets under 100,000 per uL", "Stop; folinic acid if toxic"],
            ["Methotrexate", "ALT persistently over 3 times normal", "Stop and look for liver disease"],
            ["Methotrexate", "New cough or breathlessness", "Stop; X-ray for pneumonitis or TB"],
            ["Ciclosporin", "Creatinine up more than 30%", "Cut 25-50%; stop if no recovery"],
            ["Any biologic", "Fever, cough, weight loss", "Hold; test for TB"],
          ],
        },
      ],
      remember: [
        "Rule of tens: BSA, PASI or DLQI above 10.",
        "Weekly methotrexate, daily disaster.",
        "Folic acid prevents; folinic acid rescues.",
        "IL-17 blocker: candida and colitis.",
        "TNF holds the TB granuloma.",
        "Four screens: TB, B, C and HIV.",
        "Steroid in, pustules out: no oral steroid for plaque psoriasis.",
      ],
    },
  },
  "dermatology-scalp-guttate-palmoplantar-psoriasis": {
    checked: "2026-12",
    updated: [
      "Asia-Pacific GPP consensus 2024: severity-based treatment; systemic steroids generally not used.",
      "Indian Delphi consensus on GPP flares, IJDVL June 2025: agreement on 17 of 19 statements.",
      "NICE TA1070, June 2025: spesolimab 900 mg IV for moderate-to-severe adult GPP flares.",
      "US FDA, May 2025: roflumilast 0.3% foam for scalp and body psoriasis from age 12.",
    ],
    master: {
      heading: "Scalp, guttate, palmoplantar and pustular psoriasis on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Scalp - signs", "Thick scale crossing the hairline; hair regrows"],
        ["Scalp - treatment", "Salicylic acid 3-6%, then steroid lotion or calcipotriol-betamethasone gel daily for 4 weeks"],
        ["Guttate - signs", "2-10 mm papules on trunk, 1-3 weeks after streptococcal infection"],
        ["Guttate - treatment", "Topicals, NB-UVB; penicillin for proven infection, 10 days"],
        ["Palms and soles - signs", "Fissured plaques, or yellow and brown sterile pustules"],
        ["Palms and soles - treatment", "Protect, clobetasol 2-4 weeks, stop smoking, PUVA, acitretin"],
        ["GPP - triggers", "Steroid withdrawal, infection, pregnancy, low calcium"],
        ["GPP - signs", "Fever, skin pain, sheets of sterile pustules, neutrophilia"],
        ["GPP - tests", "CBC, creatinine, calcium, albumin, cultures, biopsy, chest X-ray"],
        ["GPP - treatment", "Admit; spesolimab 900 mg IV, or acitretin, ciclosporin or methotrexate"],
        ["Pregnancy", "Impetigo herpetiformis: ciclosporin and low-dose steroid with obstetric care"],
        ["Mimics", "Tinea capitis, pityriasis rosea, syphilis, hand eczema, AGEP"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Fever with widespread pustules",
        steps: [
          { label: "Check vital signs and admit", detail: "Fluids, warmth, ECG", tone: "warn" },
          { label: "Send tests", detail: "CBC, creatinine, calcium, albumin, cultures, pustule swab" },
          { label: "New drug in the last few days?", detail: "Yes: think AGEP, stop the drug", tone: "decision" },
          { label: "Steroid withdrawal, psoriasis or pregnancy?", detail: "Yes: think GPP; biopsy", tone: "decision" },
          { label: "Treat GPP", detail: "Spesolimab 900 mg IV, or acitretin, ciclosporin or methotrexate", tone: "good" },
          { label: "Repeat dose decision", detail: "Spesolimab again after 8 days if pustules persist" },
        ],
      },
      {
        kind: "ladder",
        heading: "Scalp psoriasis: lift, treat, maintain",
        steps: [
          { label: "Exclude tinea in a child", detail: "KOH and culture", tone: "decision" },
          { label: "Lift scale", detail: "Salicylic acid 3-6% or oil overnight" },
          { label: "Treat", detail: "Steroid lotion or calcipotriol-betamethasone gel daily, 4 weeks" },
          { label: "Maintain", detail: "Twice-weekly steroid or gel; tar shampoo", tone: "good" },
          { label: "Escalate after two failed courses", detail: "Methotrexate, apremilast or biologic", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "GPP or AGEP?",
        columns: ["Point", "GPP", "AGEP"],
        rows: [
          ["Trigger", "Steroid withdrawal, infection, pregnancy", "New drug, often an antibiotic"],
          ["Course", "Waves over weeks, relapses", "Clears in about 2 weeks"],
          ["Clue", "Past psoriasis, joints, nails", "No psoriasis; starts in folds"],
          ["Treatment", "Spesolimab, acitretin, ciclosporin", "Stop drug, topical steroid"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: ["**Guttate**: sudden 2-10 mm papules on the trunk of a young person.", "**PPP**: recurrent sterile pustules on palms and soles, often in women who smoke.", "**GPP**: widespread sterile pustules on red skin, often with fever.", "**Palms, soles and scalp** are high-impact sites, whatever the area."],
        },
        {
          title: "Causes and risk factors",
          points: ["Guttate: **streptococcal throat infection** 1-3 weeks earlier; perianal infection in children.", "GPP: **steroid withdrawal**, infection, pregnancy and low calcium.", "PPP: **smoking** is the strongest link.", "Anti-TNF drugs can cause paradoxical palm and sole pustules."],
        },
        {
          title: "Pathophysiology",
          points: ["Tonsil T cells primed by streptococcus **cross-react with skin keratin**.", "GPP: the **IL-36 brake fails** (IL36RN), so neutrophils flood the epidermis.", "The **Kogoj spongiform pustule** is the typical biopsy finding.", "Thick palm and sole skin blocks creams, so disease is stubborn."],
        },
        {
          title: "Clinical features",
          points: ["**Scalp**: sharp plaques past the hairline, itch, hair fall that recovers.", "**Guttate**: uniform drop-like papules; palms and soles usually spared.", "**PPP**: yellow pustules and brown dots together on instep or palm.", "**GPP**: fever, burning skin, lakes of pus, neutrophilia, low calcium."],
        },
        {
          title: "Differential diagnosis",
          points: ["Scaly scalp in a child: **tinea capitis** until KOH is negative.", "Guttate look-alikes: **pityriasis rosea** and **secondary syphilis**.", "One hand and two feet: **tinea**; do a KOH.", "Pustules days after a new drug: **AGEP**.", "PPP with chest wall pain: **SAPHO syndrome**."],
        },
        {
          title: "Investigations",
          points: ["Guttate: **throat swab or rapid test, ASO**, and RPR in adults.", "GPP: CBC, creatinine, **calcium, albumin**, LFT, cultures and chest X-ray.", "Swab a pustule; **sterile pus** supports psoriasis or AGEP.", "Biopsy when the cause of pustules is not clear."],
        },
        {
          title: "Treatment - first line",
          points: ["**Scalp**: lift scale, then steroid lotion or calcipotriol-betamethasone gel daily for 4 weeks.", "**Guttate**: emollient, topical steroid, then **NB-UVB** if widespread.", "Penicillin V 500 mg twice daily for 10 days for **proven streptococcus**.", "**Palms and soles**: clobetasol 2-4 weeks, urea or salicylic acid, gloves.", "**Stop smoking** in every patient with PPP."],
        },
        {
          title: "Treatment - next steps",
          points: ["Two failed 4-week courses: move to a **systemic drug**.", "Palms and soles: **acitretin 10-25 mg/day** or local PUVA.", "Ciclosporin for speed; methotrexate if joints are involved.", "IL-17 and IL-23 blockers help palmoplantar plaques, less than on the trunk."],
        },
        {
          title: "Inpatient / emergency care",
          points: ["**Admit every GPP flare**: fluids, warmth, bland emollient and cultures.", "Low calcium with tetany or long QT: **IV calcium gluconate** on a monitor.", "**Spesolimab 900 mg IV** once; repeat after 8 days if pustules persist.", "If unavailable: **acitretin, ciclosporin or methotrexate**.", "Avoid systemic steroids, except low dose in **pustular psoriasis of pregnancy**."],
        },
        {
          title: "Referral and follow-up",
          points: ["Same day: widespread pustules, erythroderma, fever, or pustules in **pregnancy**.", "Within weeks: disabling palms or soles, or guttate lasting over 3 months.", "About **one third** of guttate patients later developed plaque psoriasis in two studies.", "Review potent steroid at **4 weeks** and step down."],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Calcipotriol-betamethasone gel", "Topical once daily", "4 weeks, then twice weekly", "Irritation, thinning"],
            ["Clobetasol 0.05%", "Shampoo 15 minutes daily, or ointment to palms and soles", "Up to 4 weeks", "Atrophy; under 50 g a week"],
            ["Penicillin V", "500 mg oral twice daily", "10 days", "Allergy; skin benefit unproven"],
            ["Acitretin", "10-25 mg/day; 0.5-1 mg/kg/day in GPP", "Months", "No pregnancy for 3 years; lipids, liver"],
            ["Ciclosporin", "2.5-5 mg/kg/day oral", "Weeks to months", "BP, creatinine"],
            ["Spesolimab", "900 mg IV over 90 minutes", "Once; may repeat after 8 days", "Infection, infusion reaction"],
          ],
        },
        {
          heading: "Four variants",
          columns: ["Variant", "Who", "Key sign", "First treatment"],
          rows: [
            ["Scalp", "Any age", "Scale past the hairline", "Lift scale, steroid with calcipotriol"],
            ["Guttate", "Child, young adult", "Drop-like papules on trunk", "Topicals, NB-UVB"],
            ["PPP", "Woman who smokes", "Yellow and brown pustules", "Clobetasol, stop smoking, acitretin"],
            ["GPP", "Adult, pregnancy", "Fever with lakes of pus", "Admit; spesolimab or acitretin"],
          ],
        },
        {
          heading: "Look-alikes",
          columns: ["Site", "Mimic", "Test"],
          rows: [
            ["Child's scalp", "Tinea capitis", "KOH, culture"],
            ["Trunk", "Pityriasis rosea, syphilis", "Herald patch; RPR"],
            ["Palms", "Eczema, tinea", "Patch test; KOH"],
            ["Whole body pustules", "AGEP", "Drug history, biopsy"],
          ],
        },
      ],
      remember: [
        "Throat first, drops later: guttate psoriasis.",
        "Penicillin for the throat, light for the skin.",
        "Lift, Treat, Maintain: the scalp plan.",
        "Sterile pus, low calcium, high fever: GPP.",
        "IL-36 drives GPP; spesolimab blocks its receptor.",
        "One hand, two feet: KOH.",
        "Pustules in pregnancy: impetigo herpetiformis, not impetigo.",
      ],
    },
  },
};

export default revision;
