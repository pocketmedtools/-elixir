import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-elder-abuse": {
    checked: "2026-10",
    updated: [
      "BNS/BNSS/BSA 2023 in force from 1 July 2024: parental maintenance is Section 144 BNSS (was 125 CrPC); free treatment of sexual-assault victims is Section 397 BNSS (was 357C CrPC)",
      "Supreme Court, Urmila Dixit v Sunil Sharan Dixit (January 2025): Section 23 MWPSC Act read liberally to cancel a gift deed when care failed",
      "MWPSC (Amendment) Bill 2019 lapsed in 2024: Rs 10,000 cap and 2007 definitions still apply",
      "PM-JAY Vay Vandana (October 2024): Rs 5 lakh yearly cover for all aged 70+",
      "WHO 2022 five priorities on abuse of older people for the UN Decade of Healthy Ageing; USPSTF 2018 I statement on universal screening still current",
    ],
    master: {
      heading: "Master revision table - Elder abuse",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Single or repeated act, or lack of appropriate action, within a relationship with an expectation of trust, causing harm or distress to an older person** (WHO Toronto 2002); older person = 60+ in India."],
        ["Burden", "Global **15.7%** past-year (Yon 2017) - psychological 11.6%, financial 6.8%, neglect 4.2%, physical 2.6%, sexual 0.9%; India **LASI about 5%**; about 1 in 24 cases reported; mortality about 3-fold (Lachs 1998)."],
        ["Risk factors", "Victim: **dementia**, dependence, isolation, female, no income. Abuser: **alcohol**, mental illness, financial dependence on elder, carer burden. Co-residence, property disputes, ageism."],
        ["Types", "**Physical** (incl. chemical restraint), **psychological** (commonest), **financial**, **sexual**, **neglect** (active/passive), **abandonment**, **self-neglect**; disrespect (WHO-INPEA Missing Voices)."],
        ["History", "**Interview alone**; direct questions (hurt, afraid, money, signatures); carer answers for patient; vague story; delay in care; repeated ED visits; missed medicines."],
        ["Examination", "Bruises **5 cm or more, face, lateral right arm, posterior torso** (Wiglesworth 2009); grip/ligature marks; odd fractures; dehydration, malnutrition, stage 3-4 ulcers; over-sedation; genital injury. Do not date bruises by colour."],
        ["Mimics", "Senile purpura, anticoagulants, low platelets, falls, osteoporotic fracture, disease weight loss, self-neglect, dementia delusions of theft."],
        ["Assessment and tests", "**EASI** (5 + 1 questions, 2 min); H-S/EAST, VASS, EAI; Zarit for carer. CBC, urea, Na, albumin, glucose, drug levels, INR, toxicology, X-ray/skeletal survey, CT head; capacity; body chart, photos with scale."],
        ["Management", "Safety first (admit/safe place, 112); **capacity decides** - respect refusal if capacious; treat injuries; **MLC** for injury/sexual assault; free treatment + **TLD PEP 28 days within 72 h**; Elderline **14567**; DLSA legal aid; carer respite; stop chemical restraint."],
        ["MWPSC Act 2007", "60+; parent any age; children/heir-relatives maintain; **Tribunal (SDO) 90 days**; **max Rs 10,000/month**; **no lawyers**; appeal 60 days; **Sec 23** conditional gift void; **Sec 24** abandonment 3 months/Rs 5,000; Sec 19-21 old-age home per district, hospital care, police protection."],
        ["Other laws", "PWDVA 2005 (elderly women, residence right - S. Vanitha 2020); Sec 144 BNSS; HAMA 1956 Sec 20; BNS 2023 hurt, cheating, criminal breach of trust; Mental Healthcare Act 2017 nominated representative."],
        ["Prevention and schemes", "WEAAD **15 June**; NPHCE; **PM-JAY Vay Vandana 70+**; AVYAY/IPSrC old-age homes and day-care; IGNOAPS pension; Rashtriya Vayoshri Yojana; carer support; financial literacy; cyber fraud 1930."],
        ["Latest", "BNSS from July 2024; Urmila Dixit SC 2025; 2019 Amendment Bill lapsed; USPSTF 2018 I statement; WHO 2022 five priorities."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected elder abuse - OPD approach",
        caption: "Suspicion-led, capacity-driven, safety first.",
        steps: [
          { label: "Suspicion: injury, neglect, carer behaviour, disclosure", detail: "Story does not fit injury; delay; carer answers for patient", tone: "decision" },
          { label: "Interview the elder alone", detail: "Hurt? Afraid? Money taken? Forced to sign? EASI 6 questions", tone: "neutral" },
          { label: "Immediate danger?", detail: "Yes - admit or safe place, call 112; sexual assault - MLC, PEP within 72 h", tone: "warn" },
          { label: "Examine and document", detail: "Body chart, measured bruises, photos with scale, verbatim quotes; tests for neglect and drugs" },
          { label: "Assess decision-specific capacity", detail: "Capacious - respect choice; incapable - act in best interests", tone: "decision" },
          { label: "Treat, report and link", detail: "MLC if injury; Elderline 14567; DLSA legal aid; Maintenance Tribunal; carer support", tone: "good" },
          { label: "Follow up in 1-2 weeks, then monthly", detail: "Weight, wounds, mood, adherence, safety plan; ASHA home visits" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalating responses to elder abuse",
        caption: "Match the response to the danger and the elder's wishes.",
        steps: [
          { label: "Counsel and safety plan", detail: "Information, helpline 14567, keep documents and bank access", tone: "neutral" },
          { label: "Family meeting and carer support", detail: "Respite, day-care, home nursing, de-addiction for the abuser" },
          { label: "Social worker and legal aid", detail: "DLSA free legal aid, bank and property advice" },
          { label: "Maintenance Tribunal application", detail: "Maintenance up to Rs 10,000/month; Sec 23 to void conditional gift", tone: "decision" },
          { label: "Police and MLC", detail: "Injury, sexual assault, abandonment (Sec 24), theft or fraud", tone: "warn" },
          { label: "Admission or alternative placement", detail: "Unsafe home: hospital, relative, shelter, old-age home", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Bruises - abuse versus accident",
        columns: ["Feature", "Suggests abuse", "Suggests accident"],
        rows: [
          ["Size", "5 cm or more", "Small"],
          ["Site", "Face, ears, neck, lateral right arm, posterior torso, soles", "Dorsum of hands, forearms, shins"],
          ["Pattern", "Grip marks, belt, stick or ligature shapes", "Irregular, over bony prominences"],
          ["History", "Vague, changing, delayed care, carer answers", "Consistent account by the elder"],
          ["Other clues", "Fear of carer, neglect signs, odd fractures", "Anticoagulant, senile purpura, gait disorder"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Elder abuse**: act or omission within a relationship of trust causing harm or distress to an older person.",
            "Older person in India means **60 years or above**.",
            "About **1 in 6** elders worldwide are abused each year; psychological abuse is commonest.",
            "In India, **LASI** found about 5% reported ill-treatment, mostly by family.",
            "Abused elders have about **3 times the mortality** of non-abused peers.",
            "**World Elder Abuse Awareness Day** is 15 June.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Dementia** and dependence are the strongest victim risks.",
            "Abuser risks: **alcohol**, mental illness and financial dependence on the elder.",
            "Carer burden, co-residence and property disputes add risk.",
            "Ageism, migration of children and lack of pension are community risks.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Physical**: hitting, burns, restraint and chemical restraint with sedatives.",
            "**Psychological**: insults, threats, isolation; the commonest type.",
            "**Financial**: pension misuse, forced signatures, coerced gift deed.",
            "**Sexual** abuse and **neglect** (active or passive).",
            "**Abandonment** and **self-neglect** complete the list.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Presents as falls, injuries, weight loss, missed visits or poor adherence.",
            "**Interview the elder alone**; a carer who will not leave is a red flag.",
            "Story not matching injury and **delay in seeking care** suggest abuse.",
            "Bruises **5 cm or more** on face, lateral right arm or back suggest abuse.",
            "Neglect shows as dehydration, malnutrition and deep pressure ulcers.",
            "Never date bruises by colour; measure and photograph them.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Screen with **EASI**: five patient questions and one doctor observation.",
            "CBC, urea, sodium and albumin document neglect.",
            "Drug levels, toxicology and **INR** detect over-sedation or withheld drugs.",
            "X-rays, skeletal survey and CT head for injuries.",
            "Assess **capacity** for the specific decision.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Ensure **immediate safety**; admit if home is unsafe.",
            "An elder **with capacity may refuse** help; respect and document it.",
            "Treat injuries, dehydration and depression.",
            "Register an **MLC** for injury or sexual assault.",
            "Give **Elderline 14567**, legal aid and a written safety plan.",
            "Support the carer with respite, training and de-addiction services.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Sexual assault: free treatment and police intimation under **Section 397 BNSS**.",
            "Start **HIV PEP within 72 hours** for 28 days.",
            "Hold a multidisciplinary meeting before discharge.",
            "Never discharge to the alleged abuser without a risk assessment.",
            "Abandonment in hospital: inform police; punishable under **Section 24**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Dementia**: most abused, least able to report; still check every allegation.",
            "**Widows**: PWDVA residence and protection orders apply.",
            "**Old-age homes**: audit restraint use and neglect.",
            "Left-behind rural elders: ASHA visits are the main detection point.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer complex cases to the **NPHCE geriatric clinic**.",
            "Refer depression or suicidal thoughts to psychiatry.",
            "Help file before the **Maintenance Tribunal**; legal aid is free through DLSA.",
            "Review in **1-2 weeks**, then monthly while risk persists.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**BNSS 2023** replaced CrPC from July 2024; parental maintenance is now Section 144.",
            "**Urmila Dixit 2025**: Supreme Court upheld cancelling a gift deed under Section 23.",
            "The **2019 Amendment Bill lapsed**, so the Rs 10,000 cap still applies.",
            "**PM-JAY Vay Vandana** covers all aged 70+ from October 2024.",
            "USPSTF: insufficient evidence for screening everyone; screen on suspicion.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in elder abuse",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Td vaccine", "0.5 mL IM", "Single booster if over 10 years (5 for dirty wound)", "Local pain; add TIG 250 IU if never immunised"],
            ["TLD (TDF 300 + 3TC 300 + DTG 50 mg)", "1 tablet orally once daily", "28 days, start within 72 h", "Renal check; separate from antacids and iron"],
            ["Cholecalciferol", "60,000 IU orally weekly", "8 weeks, then 800-2000 IU daily", "Hypercalcaemia if overused"],
            ["Sertraline", "25 mg orally daily, then 50 mg", "6-12 months after remission", "Hyponatraemia, bleeding, falls"],
            ["Sedatives as chemical restraint", "Avoid", "Taper benzodiazepines over weeks", "Falls, delirium, death in dementia"],
          ],
        },
        {
          heading: "MWPSC Act 2007 - key sections",
          columns: ["Section", "Provision", "Number"],
          rows: [
            ["Sec 4", "Children and heir-relatives must maintain", "Senior citizen 60+"],
            ["Sec 5-7", "Maintenance Tribunal at SDO level", "90 days (+30)"],
            ["Sec 9", "Maximum maintenance", "Rs 10,000/month"],
            ["Sec 17", "No lawyers before the Tribunal", "Maintenance Officer helps"],
            ["Sec 23", "Conditional gift of property void if care fails", "Tribunal cancels transfer"],
            ["Sec 24", "Abandonment of senior citizen", "3 months jail or Rs 5,000 or both"],
          ],
        },
        {
          heading: "Abuse versus mimics",
          columns: ["Finding", "Abuse", "Mimic"],
          rows: [
            ["Bruise", "5 cm+, face, lateral arm, back", "Senile purpura on hands and forearms"],
            ["Bleeding", "Injury pattern", "Warfarin, low platelets"],
            ["Fracture", "Ribs of different ages, spiral humerus", "Osteoporotic hip or wrist after fall"],
            ["Weight loss", "Gains weight in hospital", "Cancer, TB, depression"],
            ["Theft claim", "Money truly missing", "Dementia delusion"],
          ],
        },
      ],
      remember: [
        "Definition key words: **expectation of trust** and **harm or distress**.",
        "Types mnemonic **PPFSN-AS**: Physical, Psychological, Financial, Sexual, Neglect, Abandonment, Self-neglect.",
        "**Interview alone** - the single most rewarded step.",
        "Abuse bruises: **5 cm, face, lateral right arm, back**.",
        "MWPSC: **60+, SDO, 90 days, Rs 10,000, no lawyers, Sec 23, Sec 24**.",
        "Capacious elder can refuse; incapable elder gets best-interest protection.",
        "Helplines: **14567** Elderline, 112 police, 1930 cyber fraud.",
      ],
    },
  },
};

export default revision;
