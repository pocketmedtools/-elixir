import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gynaecology-oral-contraceptive-pills": {
    checked: "2026-10",
    updated: [
      "CDC US MEC 2024: chronic kidney disease added; postpartum, breastfeeding and several CHC categories revised.",
      "CDC US SPR 2024: self-administered subcutaneous DMPA, quick start and up to 1 year's pill supply.",
      "WHO MEC 2019 (after ECHO trial): DMPA moved from MEC 2 to MEC 1 for women at high HIV risk.",
      "FSRH CHC guideline (2019, amended 2023): tailored or extended COC regimens; 2 or more missed pills need 7 days condoms.",
      "FSRH POP guideline 2022: desogestrel 12-hour window, traditional POP 3 hours, 2 days condoms after a missed pill.",
      "FDA 2023: norgestrel 0.075 mg (Opill) approved as first over-the-counter daily pill.",
      "EMA PRAC 2024: meningioma warning for medroxyprogesterone acetate, including prolonged DMPA use.",
    ],
    master: {
      heading: "COC, POP, DMPA and Chhaya in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "COC = EE + progestogen, suppresses ovulation; POP and DMPA = progestogen only; Chhaya = non-hormonal SERM"],
        ["Burden", "NFHS-5: modern methods 56.5%, pill 4.1%, injectables 0.6%, sterilisation 37.9%, unmet need 9.4%"],
        ["Mechanism", "Progestogen blocks LH surge; oestrogen suppresses FSH and controls cycle; POP mainly cervical mucus"],
        ["Classification", "EE dose (30-35 vs 20 microgram); progestogen generations; monophasic vs multiphasic; WHO MEC 1-4"],
        ["Assessment", "Pregnancy checklist, smoking, BP, BMI, VTE and migraine aura history, breastfeeding, enzyme inducers"],
        ["Examination", "Only BP needed before COC; no Pap, pelvic, breast exam or bloods"],
        ["Mala-N", "LNG 0.15 mg + EE 0.03 mg x 21 + 7 iron; start day 1-5 or quick start + 7 days condoms"],
        ["POP", "Desogestrel 75 microgram (12 h window) or LNG 30 microgram (3 h); backup 2 days"],
        ["Antara (DMPA)", "150 mg deep IM every 3 months; 2 weeks early to 4 weeks late; amenorrhoea, BMD loss, fertility delay"],
        ["Chhaya", "Centchroman 30 mg twice weekly x 3 months, then weekly; delayed menses 8%; avoid PCOS, liver disease"],
        ["Missed pills", "WHO 3+ (FSRH 2+) missed: 7 days condoms; week 3 skip break; week 1 + sex give EC"],
        ["MEC 4 for COC", "Smoker 35+ (15/day), BP 160/100, VTE, thrombophilia, IHD, stroke, aura, breast cancer, BF under 6 weeks"],
        ["Risks and benefits", "VTE 5-12/10,000/yr vs 2 non-users; ovarian and endometrial cancer halved"],
        ["Latest", "US MEC 2024, US SPR 2024, WHO 2019 DMPA-HIV, FSRH 2022-23, Opill OTC 2023, EMA meningioma 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Choosing an oral or injectable method",
        caption: "Screen with WHO MEC before every new hormonal method",
        steps: [
          { label: "Reasonably certain not pregnant?", detail: "WHO checklist; else UPT and backup", tone: "decision" },
          { label: "Screen MEC 4 for oestrogen", detail: "Smoker 35+, BP 160/100, VTE, aura, BF under 6 weeks, breast cancer", tone: "warn" },
          { label: "No contraindication: COC", detail: "Mala-N, start day 1-5 or quick start + 7 days condoms", tone: "good" },
          { label: "Oestrogen unsafe: POP or DMPA", detail: "Desogestrel 75 microgram daily or DMPA 150 mg IM 3-monthly" },
          { label: "Enzyme inducer: DMPA or IUD", detail: "Pills MEC 3 with rifampicin, carbamazepine, efavirenz", tone: "decision" },
          { label: "Wants non-hormonal pill: Chhaya", detail: "30 mg twice weekly x 3 months then weekly; not in PCOS" },
          { label: "Review at 3 months", detail: "BP, bleeding, side effects, adherence; then yearly" },
        ],
      },
      {
        kind: "branch",
        heading: "Missed combined pills (WHO, FSRH in brackets)",
        root: "Combined pill missed",
        arms: [
          { label: "1-2 pills missed (FSRH: 1)", tone: "good", steps: ["Take one now", "Continue pack", "No backup needed"] },
          { label: "3 or more missed (FSRH: 2+)", tone: "warn", steps: ["Take one now", "Condoms 7 days", "Week 3: skip break", "Week 1 + sex: give EC"] },
          { label: "Vomiting within 2 h or diarrhoea over 24 h", tone: "decision", steps: ["Count as missed", "Take another pill", "Apply rules above"] },
        ],
      },
      {
        kind: "compare",
        heading: "COC vs POP vs DMPA vs Chhaya",
        columns: ["Feature", "COC", "POP", "DMPA", "Chhaya"],
        rows: [
          ["Mechanism", "No ovulation", "Mucus (desogestrel also ovulation)", "No ovulation", "Anti-implantation"],
          ["Schedule", "Daily", "Daily, 3 h or 12 h window", "Every 3 months", "Weekly after 3 months"],
          ["Bleeding", "Regular", "Irregular", "Amenorrhoea", "Longer cycles"],
          ["Breastfeeding", "Avoid under 6 months", "Safe", "From 6 weeks", "Safe"],
          ["Fertility return", "Immediate", "Immediate", "About 10 months", "Immediate"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**COC** combines ethinyl estradiol with a progestogen and stops ovulation.",
            "**POP and DMPA** contain progestogen only; **Chhaya** is a non-hormonal weekly pill.",
            "Typical-use failure: **pills about 7%**, **DMPA about 4%**.",
            "NFHS-5: **pill 4.1%**, injectables 0.6%, female sterilisation 37.9% of married women.",
            "**Antara and Chhaya** joined the free basket of choice in 2016-17.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Progestogen** blocks the LH surge, so it is the main contraceptive.",
            "**Oestrogen** suppresses FSH and stabilises the endometrium for cycle control.",
            "Traditional POP works on **cervical mucus**, hence the 3-hour window.",
            "**Desogestrel POP** stops ovulation in 97% of cycles, giving a 12-hour window.",
            "**Centchroman** is a SERM that prevents implantation; ovulation continues.",
            "EE raises clotting factors and angiotensinogen, explaining **VTE and BP rise**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**EE dose**: low 30-35 microgram (Mala-N), ultra-low 20 microgram.",
            "**Progestogens**: norethisterone, levonorgestrel, desogestrel/gestodene, drospirenone.",
            "**WHO MEC**: 1 no restriction, 2 benefit outweighs risk, 3 risk outweighs benefit, 4 do not use.",
            "Only **MEC 4 for POP** is current breast cancer.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Use the **WHO pregnancy checklist**; test only if not reasonably certain.",
            "Ask **smoking, BP, diabetes, VTE, migraine aura**, breastfeeding and drugs.",
            "**Only BP** must be measured before COC.",
            "No **Pap, pelvic exam or blood tests** are needed before pills or DMPA.",
            "Before Chhaya, ask about **PCOS, ovarian cysts, jaundice**, TB and renal disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Mala-N**: one tablet daily, 21 active plus 7 iron, no gap between packs.",
            "Start **day 1-5** with no backup, or quick start with **7 days condoms**.",
            "**POP**: daily without break; backup **2 days** if started late.",
            "**Antara**: 150 mg deep IM every 3 months; 2 weeks early to 4 weeks late.",
            "**Chhaya**: 30 mg twice weekly for 3 months, then once weekly.",
            "Offer **extended or continuous** COC and up to a year's supply.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**WHO**: 3 or more pills missed needs 7 days condoms; FSRH says 2 or more.",
            "Missed in **week 3**: skip the pill-free week.",
            "Missed in **week 1** with sex: give emergency contraception.",
            "**POP late**: take now, condoms 2 days, EC if sex since.",
            "**Enzyme inducers**: switch to DMPA or IUD; continue 28 days after stopping.",
            "Ordinary **antibiotics** do not cause pill failure.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Breastfeeding**: avoid COC under 6 months (WHO); POP and Chhaya are safe.",
            "**Postpartum not breastfeeding**: no COC before 21 days.",
            "**Smoker 35 or over**: COC MEC 3, or MEC 4 if 15 or more a day.",
            "**Adolescents**: DMPA MEC 2 for bone density; do not withhold.",
            "**Stop CHC at 50** and POP at 55.",
            "**After abortion**: start any method the same day.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**ACHES**: abdominal pain, chest pain, headache, eye problems, severe leg pain.",
            "**VTE per 10,000 per year**: 2 non-users, 5-7 LNG COC, 9-12 newer progestogens, 29 pregnancy.",
            "Stop COC **4 weeks before major surgery** with immobilisation.",
            "**DMPA**: weight gain, reversible bone loss, fertility delay about 10 months.",
            "COC **halves ovarian and endometrial cancer** risk; breast cancer risk rises slightly.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review COC at **3 months, then yearly**: BP, smoking, migraine, new drugs.",
            "Stop COC if **BP 140/90 or more** on repeat readings.",
            "**Antara card** and ASHA recall before 13 weeks.",
            "Chhaya: exclude pregnancy if period **over 15 days late**.",
            "Refer **MEC 3/4 conditions**, breast lump, unexplained bleeding.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**US MEC 2024** added chronic kidney disease and revised postpartum categories.",
            "**US SPR 2024** supports self-injected subcutaneous DMPA.",
            "**WHO 2019**: DMPA is MEC 1 for women at high HIV risk.",
            "**FDA 2023**: Opill became the first over-the-counter daily pill.",
            "**EMA 2024**: meningioma warning for medroxyprogesterone.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Mala-N (LNG 0.15 mg + EE 0.03 mg)", "1 tablet oral daily", "21 active + 7 iron, continuous packs", "Nausea, spotting, BP rise, VTE; MEC 4 list"],
            ["Desogestrel POP", "75 microgram oral daily", "No break; 12 h window", "Irregular bleeding, cysts"],
            ["Levonorgestrel POP", "30 microgram oral daily", "No break; 3 h window", "Irregular bleeding"],
            ["DMPA (Antara)", "150 mg deep IM", "Every 3 months", "Amenorrhoea, weight gain, BMD loss, fertility delay"],
            ["DMPA-SC", "104 mg subcutaneous", "Every 3 months; self-injection", "As DMPA-IM"],
            ["Centchroman (Chhaya)", "30 mg oral", "Twice weekly x 3 months, then weekly", "Delayed menses; avoid PCOS, liver disease"],
          ],
        },
        {
          heading: "WHO MEC for key conditions",
          columns: ["Condition", "COC", "POP", "DMPA"],
          rows: [
            ["Smoker 35+, 15 or more a day", "4", "1", "1"],
            ["BP 160/100 or more", "4", "2", "3"],
            ["Past or current VTE", "4", "2", "2"],
            ["Migraine with aura", "4", "2", "2"],
            ["Current breast cancer", "4", "4", "4"],
            ["Breastfeeding under 6 weeks", "4", "2", "3"],
            ["Enzyme inducers", "3", "3", "1"],
          ],
        },
        {
          heading: "Bleeding on hormonal contraception: differential",
          columns: ["Cause", "Clue", "Action"],
          rows: [
            ["Missed pills", "Bleed after missed dose", "Reinforce rules; EC if needed"],
            ["Drug interaction", "Rifampicin, antiepileptics", "Switch to DMPA or IUD"],
            ["Pregnancy or ectopic", "Late period, pain", "UPT and scan"],
            ["Chlamydia or cervicitis", "Post-coital bleed, discharge", "NAAT, treat"],
            ["Cervical lesion", "Contact bleeding", "Speculum, VIA, biopsy"],
            ["Expected method effect", "First 3 months, POP or DMPA", "Reassure; NSAID"],
          ],
        },
      ],
      remember: [
        "**Progestogen prevents pregnancy; oestrogen controls the cycle.**",
        "**ACHES** = COC danger symptoms: abdomen, chest, headache, eyes, severe leg pain.",
        "**Backup 7 and 2**: 7 days for COC or DMPA, 2 days for POP.",
        "**WHO 3, FSRH 2** missed pills before backup is needed.",
        "**Chhaya: twice weekly for twelve weeks, then weekly.**",
        "**Antara: 2 weeks early, 4 weeks late.**",
        "**POP has one MEC 4**: current breast cancer.",
        "**Only BP** before the pill - no Pap, no pelvic, no bloods.",
      ],
    },
  },
};

export default revision;
