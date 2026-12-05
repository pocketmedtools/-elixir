import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-mtp-act-abortion": {
    checked: "2026-10",
    updated: [
      "MTP (Amendment) Act 2021 and Rules 2021: one RMP to 20 weeks, two RMPs at 20-24 weeks for Rule 3B categories, State Medical Board beyond 24 weeks for fetal anomaly, 'any woman or her partner', Section 5A confidentiality.",
      "WHO Abortion Care Guideline 2022: no routine ultrasound or anti-D before 12 weeks, self-managed medical abortion up to 12 weeks, repeat misoprostol without a fixed maximum.",
      "WHO Clinical Practice Handbook for Quality Abortion Care 2023 and FIGO misoprostol recommendations 2023: 800 microgram before 13 weeks, 400 microgram 3-hourly at 13-24 weeks.",
      "Supreme Court 2022 (X v NCT Delhi): unmarried women covered to 24 weeks, marital rape counts for MTP, minor's identity may be withheld in the POCSO report; SC 2023 refused a 26-week termination of a normal fetus.",
      "Bharatiya Nyaya Sanhita 2023 (in force July 2024): miscarriage offences now Sections 88-92 (formerly IPC 312-316).",
    ],
    master: {
      heading: "Master revision table - MTP and the MTP Act",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**MTP** = lawful induced abortion under the **MTP Act 1971, amended 2021** (in force 24 Sept 2021); WHO abortion = before **20 weeks or under 500 g**; safe / less safe / least safe classification."],
        ["Burden", "India **15.6 million abortions (2015)**, **81% medical**, most outside facilities; unsafe abortion about **8% of maternal deaths**; globally 73 million a year, 45% unsafe."],
        ["Gestation limits", "**Up to 20 weeks: one RMP**; **20-24 weeks: two RMPs, Rule 3B only**; **beyond 24 weeks: State Medical Board** for substantial fetal anomaly (opinion 3 days, MTP 5 days); **Section 5**: any RMP, any time, any place to save life."],
        ["Grounds and Rule 3B", "Risk to life or grave physical/mental injury, fetal abnormality; rape and **contraceptive failure of any woman or partner** presumed mental injury. 3B: rape/incest, minor, marital change, disability, mental illness, fetal malformation, humanitarian."],
        ["Who, where, consent", "**MBBS RMP with Rule 4 training** (25 assisted, 5 independent to 12 weeks; PG OBG to 24 weeks); government hospital or **DLC-approved place (Form B)**; **woman's consent only (Form C)**, guardian if under 18 or mentally ill; **no husband's consent**."],
        ["Records, confidentiality, penalties", "Forms **I, II, III (kept 5 years), C**; **Section 5A** breach up to 1 year; MTP by non-RMP or unapproved place **2-7 years RI**; BNS 2023 Sections 88-92."],
        ["Pre-MTP assessment", "Voluntary request, LMP, **ectopic screen**, contraindications, bimanual size, UPT, **Hb and Rh**, USG if dates uncertain or ectopic suspected, counselling and contraceptive choice."],
        ["Medical abortion to 9-12 weeks", "**Mifepristone 200 mg oral, misoprostol 800 microgram buccal/SL/PV after 24-48 h**; repeat misoprostol if needed; **ibuprofen**; no antibiotics; success **95-98%**; follow-up **day 14-15**."],
        ["Second trimester and surgical", "12 weeks or more: mifepristone then **misoprostol 400 microgram every 3 h**; **MVA/EVA to 12 weeks** with misoprostol 400 priming, paracervical block, doxycycline 200 mg; **D&E** after 14 weeks; feticide after 20 weeks."],
        ["Contraindications to mifepristone", "**Ectopic**, chronic adrenal failure, **long-term steroids**, porphyria, bleeding disorder or anticoagulants, allergy, IUCD in situ (remove); India adds **Hb under 8**, uncontrolled BP, heart disease."],
        ["Complications", "Incomplete abortion, continuing pregnancy (1-2%), missed ectopic, haemorrhage, **septic abortion** (ceftriaxone + metronidazole, then evacuation), perforation (1 per 1000), haematometra, Asherman syndrome."],
        ["Post-abortion contraception", "Ovulation in **8-10 days** - start **same day**; all methods **MEC 1** after first trimester; IUCD **MEC 2 after second trimester, MEC 4 after sepsis**; sterilisation with first-trimester MTP; PAIUCD, Antara, Chhaya."],
        ["Special groups", "Minor: guardian consent + POCSO report (identity may be withheld); rape: no court order, DNA in **normal saline**; unmarried women covered (SC 2022); disability: express consent (RPwD Act Section 92)."],
        ["Latest updates", "**WHO 2022**: no routine USG or anti-D before 12 weeks, self-management to 12 weeks; **WHO Handbook 2023**; **FIGO 2023**; **SC 2022 and 2023**; India CAC still gives anti-D 50 microgram before 12 weeks."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "MTP request in the OPD: assessment to method",
        steps: [
          { label: "Counsel alone, confirm the request is voluntary", detail: "Options, method, confidentiality; screen for coercion and violence" },
          { label: "Confirm pregnancy and date it", detail: "UPT, LMP, bimanual size; USG if dates uncertain or size mismatch" },
          { label: "Ectopic or contraindication?", tone: "decision", detail: "Unilateral pain, prior ectopic, IUCD; adrenal failure, steroids, Hb under 8" },
          { label: "Yes: refer or choose vacuum aspiration in hospital", tone: "warn", detail: "Suspected ectopic - urgent TVS and hCG" },
          { label: "Check legal route by gestation", tone: "decision", detail: "20 weeks one RMP; 20-24 two RMPs (3B); beyond 24 Medical Board" },
          { label: "Consent on Form C, opinion on Form I", detail: "Woman alone if 18+ and of sound mind; guardian for minor" },
          { label: "Medical or surgical method, contraception same day", tone: "good", detail: "Hb and Rh; anti-D per CAC 2018 if Rh negative" },
        ],
      },
      {
        kind: "flow",
        heading: "First-trimester medical abortion protocol",
        steps: [
          { label: "Day 1: mifepristone 200 mg orally", detail: "Start pills, DMPA or implant the same day if chosen" },
          { label: "Day 2-3: misoprostol 800 microgram", detail: "Buccal, sublingual or vaginal, 24-48 h after mifepristone" },
          { label: "Ibuprofen 400-800 mg for cramps", detail: "Bleeding starts in 1-4 h; fever, chills, diarrhoea under 24 h" },
          { label: "No bleeding or warning signs?", tone: "decision", detail: "Repeat misoprostol 800; 2 pads an hour for 2 h, fever, pain - return" },
          { label: "Day 14-15 follow-up", detail: "Clinical, low-sensitivity UPT or USG; hCG fall 80% at 1 week" },
          { label: "Complete: IUCD now if wanted", tone: "good", detail: "Continuing pregnancy: vacuum aspiration (misoprostol teratogenic)" },
        ],
      },
      {
        kind: "branch",
        heading: "Gestation decides the legal route",
        root: "MTP (Amendment) Act 2021",
        arms: [
          { label: "Up to 20 weeks", tone: "good", steps: ["One RMP", "Any Section 3 ground", "Contraceptive failure allowed", "Medical abortion or MVA"] },
          { label: "20-24 weeks", tone: "decision", steps: ["Two RMPs", "Rule 3B categories only", "Approved facility, OBG specialist"] },
          { label: "Beyond 24 weeks", tone: "warn", steps: ["State Medical Board", "Substantial fetal anomaly only", "Opinion 3 days, MTP within 5 days"] },
          { label: "Any gestation", tone: "warn", steps: ["Section 5", "One RMP, any place", "Only to save the woman's life"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**MTP** is lawful induced abortion under the **MTP Act 1971**, amended in 2021.",
            "The 2021 amendment came into force on **24 September 2021**, with Rules on 12 October 2021.",
            "India had about **15.6 million abortions** in 2015; **81% were medical**.",
            "**Unsafe abortion** causes about 8% of Indian maternal deaths and is fully preventable.",
            "WHO **safe abortion** means a recommended method done by a trained person.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Up to 20 weeks**: opinion of one RMP on any legal ground.",
            "**20-24 weeks**: two RMPs, and only for **Rule 3B** categories.",
            "Rule 3B: rape or incest, minors, marital change, disability, mental illness, fetal malformation, humanitarian settings.",
            "**Beyond 24 weeks**: State Medical Board, only for substantial fetal abnormality.",
            "Board gives opinion in **3 days**; termination done within **5 days**.",
            "**Section 5**: any RMP, any gestation, any place, to save the woman's life.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Grounds: risk to **life**, grave physical or mental injury, or **fetal abnormality**.",
            "Rape and **contraceptive failure** are presumed to cause grave mental injury.",
            "2021 wording **any woman or her partner** covers unmarried women.",
            "Unsafe abortion is driven by stigma, poverty, ignorance of the law and **unsupervised pills**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Only the **woman's consent** is needed if 18 or older and of sound mind.",
            "**Husband's consent is never required**; a guardian consents for a minor or mentally ill woman.",
            "Provider is an **MBBS RMP** with Rule 4 OBG training; AYUSH doctors cannot perform MTP.",
            "Place: government hospital or a site approved by the **District Level Committee**.",
            "Records: **Form C** consent, Form I opinion, Form II report, Form III register.",
            "Revealing identity is punishable by up to **1 year** in prison under Section 5A.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Urine pregnancy test** and bimanual size are enough when dates are certain.",
            "Do an **ultrasound** if dates are uncertain, size mismatches or ectopic is suspected.",
            "Check **Hb and Rh group**; India gives anti-D 50 microgram before 12 weeks.",
            "WHO 2022 advises **no anti-D before 12 weeks**; know both positions.",
            "Completion: low-sensitivity UPT, **80% hCG fall** at 1 week, or empty uterus on scan.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Mifepristone 200 mg** orally, then **misoprostol 800 microgram** buccal, sublingual or vaginal after 24-48 hours.",
            "India allows this in a clinic up to **9 weeks**; WHO extends it to 12 weeks.",
            "Give **ibuprofen** for pain; antibiotics are not needed for medical abortion.",
            "Follow up on **day 14-15**, or by self-assessment where WHO allows.",
            "Mifepristone is unsafe with **adrenal failure**, long-term steroids, porphyria and bleeding disorders.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "From 12 weeks: mifepristone, then **misoprostol 400 microgram every 3 hours** in a facility.",
            "**MVA** up to 12 weeks with misoprostol priming and a paracervical block.",
            "**D&E** after 14 weeks by a trained provider; sharp curettage is obsolete.",
            "Incomplete abortion: **misoprostol 600 microgram orally** or 400 microgram sublingually once.",
            "**Septic abortion**: IV ceftriaxone and metronidazole, then evacuate within hours.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Minors**: guardian consent and a POCSO report; the name may be withheld.",
            "**Rape survivors** need no court order; keep fetal tissue in **normal saline** for DNA.",
            "**Unmarried women** are entitled to MTP up to 24 weeks (Supreme Court 2022).",
            "Previous caesarean is not a contraindication; treat second-trimester cases in hospital.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Soaking **2 pads an hour for 2 hours** needs urgent review.",
            "Fever beyond 24 hours after misoprostol suggests **sepsis**.",
            "Little bleeding with one-sided pain suggests a **missed ectopic**.",
            "Persistent pregnancy symptoms mean **continuing pregnancy**; complete by vacuum aspiration.",
            "Sharp curettage after infection causes **Asherman syndrome**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Ovulation returns in **8-10 days**, so start contraception the same day.",
            "All methods are **MEC 1** after a first-trimester abortion.",
            "**IUCD is MEC 4** after septic abortion; insert after medical abortion once complete.",
            "Refer for **20-24 weeks**, beyond 24 weeks, suspected ectopic, sepsis or perforation.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in abortion care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mifepristone", "200 mg orally", "Once, day 1", "Avoid in ectopic, adrenal failure, long-term steroids, porphyria, bleeding disorder"],
            ["Misoprostol (under 12 weeks)", "800 microgram buccal, SL or PV", "24-48 h after mifepristone; repeat if needed", "Fever, chills, diarrhoea; teratogenic if pregnancy continues"],
            ["Misoprostol (12 weeks or more)", "400 microgram buccal, SL or PV", "Every 3 hours until expulsion", "Facility only; rare rupture with uterine scar"],
            ["Misoprostol (incomplete abortion)", "600 microgram oral or 400 microgram SL", "Single dose", "Exclude sepsis and ectopic first"],
            ["Ibuprofen", "400-800 mg orally", "6-8 hourly as needed", "Avoid in peptic ulcer, renal disease"],
            ["Doxycycline", "200 mg orally", "Once before vacuum aspiration", "Not needed for medical abortion"],
            ["Anti-D", "50 microgram IM before 12 weeks, 300 after", "Within 72 hours", "India gives it; WHO 2022 does not before 12 weeks"],
          ],
        },
        {
          heading: "Legal requirements by gestation",
          columns: ["Gestation", "Opinion", "Grounds", "Place"],
          rows: [
            ["Up to 20 weeks", "One RMP", "Any Section 3 ground, including contraceptive failure", "Government or DLC-approved site"],
            ["20-24 weeks", "Two RMPs", "Rule 3B categories only", "Approved facility with OBG specialist"],
            ["Beyond 24 weeks", "State Medical Board", "Substantial fetal abnormality", "Approved tertiary facility"],
            ["Any gestation", "One RMP", "Immediately needed to save life", "Any place (Section 5)"],
          ],
        },
        {
          heading: "Post-abortion contraception (WHO MEC)",
          columns: ["Method", "First trimester", "Second trimester", "Septic abortion"],
          rows: [
            ["Pills, DMPA, implant", "MEC 1, same day", "MEC 1", "MEC 1"],
            ["Cu-IUCD / LNG-IUS", "MEC 1", "MEC 2", "MEC 4 - delay"],
            ["Condoms", "MEC 1", "MEC 1", "MEC 1"],
            ["Female sterilisation", "Accept, with MTP", "Accept", "Delay"],
          ],
        },
      ],
      remember: [
        "**20-24-beyond**: one RMP, two RMPs, Medical Board.",
        "**Board 3 and 5**: opinion in 3 days, MTP in 5 days.",
        "**Mife 200, wait 24-48, miso 800**; after 12 weeks miso 400 every 3 hours.",
        "**No husband's consent**, ever.",
        "Contraceptive failure is a **20-week ground** for any woman or her partner.",
        "Ovulation in **8-10 days** - contraception the same day.",
        "Rape case tissue goes in **normal saline, not formalin**.",
        "**IUCD after septic abortion is MEC 4**.",
      ],
    },
  },
};

export default revision;
