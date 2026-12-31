import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-ectopic-pregnancy": {
    checked: "2026-10",
    updated: [
      "NICE NG126 (2019, last updated 2023): hCG 1500 / 5000 IU/L, mass 35 mm and heartbeat decide expectant, methotrexate or surgery; serum progesterone not used; anti-D only after surgery.",
      "ESHRE 2020 ultrasound terminology: definite / probable ectopic, PUL, interstitial versus cornual, caesarean scar pregnancy.",
      "SMFM Consult Series 49 (2020): treat caesarean scar pregnancy; no expectant management, no blind D&C.",
      "GEM3 trial (Lancet 2023): gefitinib added to methotrexate gave no benefit; methotrexate alone stays standard.",
      "ACOG Practice Bulletin 193 (2018, reaffirmed): methotrexate protocols and discriminatory zone up to 3500 IU/L.",
    ],
    master: {
      heading: "Master revision table - ectopic pregnancy",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition and burden", "Implantation **outside the endometrial cavity**; **1-2% of pregnancies** (2-5% after ART); **leading cause of first-trimester maternal death**; most Indian women still present **ruptured**."],
        ["Sites", "**Tubal 95%**: ampulla 70%, isthmus 12%, fimbria 11%, interstitial 2-3%; ovarian 3%, abdominal 1%, cervical and **caesarean scar** under 1%; heterotopic 1 in 30,000 (1 in 100 after IVF)."],
        ["Risk factors", "**Previous ectopic** (recurrence 10%, 25% after two), **tubal surgery / sterilisation**, **IUD in situ**, PID (Chlamydia), **genital TB**, infertility, IVF, smoking, age over 35; **half have none**."],
        ["Pathophysiology", "Delayed tubal transport (ciliary damage, PROKR1); tube has **no decidua** so trophoblast erodes muscularis and vessels; **isthmic ruptures at 6-8 weeks**, **interstitial at 12-16 weeks** with massive bleed."],
        ["Classification", "By site; by state - **unruptured stable / ruptured unstable / chronic**; **PUL**; ESHRE 2020 definite vs probable ectopic; Spiegelberg (ovarian), Studdiford (abdominal)."],
        ["Clinical features", "**Amenorrhoea 6-8 weeks + RIF/unilateral pain + dark spotting** (triad in under half); rupture: **fainting, shoulder-tip pain, urge to defaecate**; atypical: diarrhoea, vomiting, no missed period."],
        ["Examination", "**Tachycardia first**, pallor, hypotension, shock index over 1; peritonism, shifting dullness; **cervical motion tenderness**, adnexal mass, full POD; **no PV in shock**."],
        ["Differential diagnosis", "Miscarriage, ruptured corpus luteum, ovarian torsion, **appendicitis**, PID/TOA, molar pregnancy, ureteric colic - separated by **UPT and TVS**."],
        ["Investigations", "**UPT** (20-25 IU/L); **TVS**: empty uterus, blob/bagel sign, free fluid, beware **pseudosac**; **hCG 0 and 48 h** (NICE: rise over 63% IUP likely, fall over 50% failing); **discriminatory zone 1500-3500**; no progesterone."],
        ["Ruptured ectopic", "**Resuscitate and operate together**: two 16G cannulae, crossmatch 4 units, warmed crystalloid, O-negative blood, **laparotomy**, clamp mesosalpinx, **salpingectomy**; autotransfusion if no blood; anti-D if Rh negative."],
        ["Stable ectopic - choice", "**Expectant**: pain-free, under 35 mm, no heartbeat, hCG 1500 or less falling. **Methotrexate**: hCG under 1500 (choice to 5000), under 35 mm, no heartbeat. **Surgery**: pain, 35 mm+, heartbeat, hCG 5000+."],
        ["Methotrexate", "**50 mg/m2 IM** day 1; hCG **day 4 and 7**; **15% fall = success**, else second dose; multi-dose 1 mg/kg days 1,3,5,7 + folinic acid 0.1 mg/kg; CI: **IUP/heterotopic, breastfeeding, instability**, liver/renal disease."],
        ["Surgery choice", "**Salpingectomy** if other tube healthy; **salpingotomy** if damaged (hCG at 7 days, weekly; up to 1 in 5 persistent trophoblast); ESEP: pregnancy rates 56% vs 61%."],
        ["Special sites", "**Scar**: treat, no blind D&C; **interstitial**: methotrexate or cornual resection; **cervical**: methotrexate, embolisation ready; **heterotopic**: no methotrexate; **abdominal**: leave placenta."],
        ["Follow-up and prevention", "hCG weekly to under 5 IU/L; **no conception 3 months after methotrexate**; early TVS at 6-7 weeks next time; treat STIs, stop smoking; **exclude ectopic before abortion pills** (MTP Act 2021, CAC)."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Positive pregnancy test with pain or bleeding: diagnostic flow",
        steps: [
          { label: "Woman of reproductive age with pain, bleeding or collapse", detail: "Urine pregnancy test in every case" },
          { label: "Haemodynamically unstable or peritonism?", tone: "decision", detail: "Tachycardia, hypotension, shock index over 1, shoulder-tip pain" },
          { label: "Yes: resuscitate and go to theatre", tone: "warn", detail: "Two 16G cannulae, crossmatch 4 units, O-negative blood, laparotomy" },
          { label: "No: transvaginal ultrasound", detail: "Look for IUP first, then adnexal mass and free fluid" },
          { label: "IUP seen", tone: "good", detail: "Manage as miscarriage or ongoing pregnancy (heterotopic rare unless IVF)" },
          { label: "Adnexal mass with empty uterus", tone: "warn", detail: "Probable or definite ectopic; Hb, group, Rh, LFT, creatinine" },
          { label: "Nothing seen: pregnancy of unknown location", tone: "decision", detail: "hCG at 0 and 48 h: rise over 63% rescan; fall over 50% UPT at 14 days; else review in 24 h" },
        ],
      },
      {
        kind: "ladder",
        heading: "Stable tubal ectopic: expectant, medical or surgical (NICE NG126)",
        steps: [
          { label: "Expectant management", tone: "good", detail: "Pain-free, mass under 35 mm, no heartbeat, hCG 1500 or less and falling; hCG days 2, 4, 7" },
          { label: "Methotrexate first line", detail: "No significant pain, mass under 35 mm, no heartbeat, hCG under 1500, no IUP; 50 mg/m2 IM" },
          { label: "Methotrexate or surgery by choice", tone: "decision", detail: "hCG 1500-5000 with the other criteria met" },
          { label: "Laparoscopic surgery", tone: "warn", detail: "Significant pain, mass 35 mm or more, heartbeat, or hCG 5000 or more" },
          { label: "Laparotomy", tone: "warn", detail: "Rupture with instability, or no laparoscopic skill available" },
        ],
      },
      {
        kind: "compare",
        heading: "Methotrexate versus salpingectomy versus salpingotomy",
        columns: ["Feature", "Methotrexate", "Salpingectomy", "Salpingotomy"],
        rows: [
          ["Best for", "Unruptured, hCG under 1500-5000, no heartbeat", "Other tube healthy, pain, large mass", "Other tube damaged or absent"],
          ["Follow-up", "hCG day 4, 7, then weekly", "UPT at 3 weeks", "hCG at 7 days, then weekly"],
          ["Main risk", "Failure, rupture during treatment, toxicity", "Loss of the tube", "Persistent trophoblast (up to 1 in 5)"],
          ["Next pregnancy", "Wait 3 months", "No delay needed", "No delay needed"],
          ["Contraindicated in", "Instability, IUP, breastfeeding, liver/renal disease", "None specific", "Uncontrolled bleeding"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Ectopic pregnancy** is implantation outside the endometrial cavity.",
            "It complicates **1-2% of pregnancies**, and 2-5% after assisted reproduction.",
            "It is the **leading cause of first-trimester maternal death**, mostly from haemorrhage.",
            "Most Indian women still present **already ruptured**, because of late booking and no early scan.",
            "Abortion pills taken without a scan can hide an ectopic until it ruptures.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Tubal in 95%**: ampulla 70%, isthmus 12%, fimbria 11%, interstitial 2-3%.",
            "Highest risk: **previous ectopic**, tubal surgery or sterilisation, and an **IUD in situ**.",
            "Moderate risk: **PID**, genital tuberculosis, infertility and IVF; lower risk: smoking, age over 35.",
            "**Half of women have no risk factor**, so test every woman with pain.",
            "Pregnancy after sterilisation or with an IUD is **ectopic until proved otherwise**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Damaged cilia **delay tubal transport**, so the embryo implants in the tube.",
            "The tube has **no decidua**, so trophoblast erodes the muscle and vessels.",
            "**Isthmic** ectopics rupture early at 6-8 weeks; **interstitial** ones rupture late at 12-16 weeks.",
            "Blood under the diaphragm causes **shoulder-tip pain**; blood in the pouch of Douglas causes rectal urge.",
            "**Arias-Stella reaction** shows pregnancy hormones only, not the site of the pregnancy.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Classic triad: **amenorrhoea, unilateral pain and dark spotting**, present in under half.",
            "Rupture brings **fainting**, shoulder-tip pain, distension and shock.",
            "**Tachycardia** comes before hypotension; a shock index above 1 means major bleeding.",
            "Look for **cervical motion tenderness** and a tender adnexal mass, gently, once.",
            "**Never do a PV in a shocked woman** - go to theatre.",
            "Atypical: diarrhoea, vomiting, urinary symptoms, or no missed period at all.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Miscarriage**: central cramps, brighter bleeding and an intrauterine sac on scan.",
            "**Appendicitis**: migratory pain, fever, negative pregnancy test.",
            "**Ruptured corpus luteum** and **ovarian torsion** show ovarian pathology on scan.",
            "**PID**: bilateral pain, fever, discharge and a negative pregnancy test.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**UPT** detects hCG of 20-25 IU/L; a negative sensitive test essentially excludes ectopic.",
            "**TVS**: empty uterus, adnexal mass separate from the ovary, and free fluid.",
            "A **pseudosac** is central with no yolk sac; do not call it an intrauterine pregnancy.",
            "**hCG at 48 hours**: rise over 63% suggests IUP; fall over 50% suggests failing pregnancy.",
            "**Discriminatory zone** is 1500-2000 IU/L traditionally, up to 3500 IU/L per ACOG.",
            "Serum **progesterone is not recommended** by NICE to locate the pregnancy.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Ruptured ectopic: **resuscitate and operate together**; bleeding stops only at surgery.",
            "Two **16G cannulae**, crossmatch 4 units, warmed crystalloid and early O-negative blood.",
            "**Laparotomy**, clamp the mesosalpinx, then salpingectomy; laparoscopy if stable or expert.",
            "Use **autotransfusion** of shed intraperitoneal blood where bank blood is unavailable.",
            "Give **anti-D 50 microgram** within 72 hours if Rh negative.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Expectant**: pain-free, mass under 35 mm, no heartbeat, hCG 1500 or less and falling.",
            "**Methotrexate**: hCG under 1500 (choice up to 5000), mass under 35 mm, no heartbeat.",
            "**Surgery**: significant pain, mass 35 mm or more, heartbeat, or hCG 5000 or more.",
            "Methotrexate **50 mg/m2 IM**; a **15% hCG fall from day 4 to day 7** means success.",
            "**Salpingectomy** if the other tube is healthy; **salpingotomy** if it is damaged.",
            "No methotrexate in **heterotopic pregnancy, breastfeeding** or instability.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Caesarean scar pregnancy**: treat it, never watch it, never do a blind D&C.",
            "**Interstitial**: methotrexate or cornual resection with blood ready.",
            "**Heterotopic** after IVF: salpingectomy or local potassium chloride, never systemic methotrexate.",
            "**Abdominal**: leave an adherent placenta in place and follow hCG.",
            "NICE gives **anti-D** only after surgery; ACOG and Indian practice give it to all Rh-negative ectopics.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Positive UPT with pain and no confirmed IUP: **refer the same day** to an FRU.",
            "Weekly **hCG until under 5 IU/L** after methotrexate or salpingotomy.",
            "Avoid **conception for 3 months** after methotrexate; avoid NSAIDs, alcohol and folate meanwhile.",
            "Recurrence is about **10%**; book an **early TVS at 6-7 weeks** next time.",
            "Prevent by treating **STIs**, stopping smoking and excluding ectopic before abortion pills.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in ectopic pregnancy",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Methotrexate single dose", "50 mg/m2 IM day 1", "hCG day 4 and 7; repeat if fall under 15%", "Stomatitis, liver enzymes up; not with IUP, breastfeeding, instability"],
            ["Methotrexate two-dose", "50 mg/m2 IM days 0 and 4", "hCG day 4 and 7", "As single dose; for higher hCG"],
            ["Methotrexate multi-dose", "1 mg/kg IM days 1, 3, 5, 7", "Until hCG falls 15%", "More toxicity; needs folinic acid"],
            ["Folinic acid", "0.1 mg/kg IM days 2, 4, 6, 8", "With multi-dose only", "Rescues marrow and mucosa"],
            ["Anti-D immunoglobulin", "50 microgram (250 IU) IM", "Once within 72 hours", "Rh-negative; Indian practice, NICE 2026 gives none to 11+6 weeks"],
            ["Paracetamol", "1 g oral 6-hourly, max 4 g/day", "As needed", "Avoid NSAIDs with methotrexate"],
          ],
        },
        {
          heading: "Choosing treatment for a stable tubal ectopic (NICE NG126)",
          columns: ["Feature", "Expectant", "Methotrexate", "Surgery"],
          rows: [
            ["Pain", "None", "No significant pain", "Significant pain"],
            ["hCG (IU/L)", "1500 or less, falling", "Under 1500 (choice to 5000)", "5000 or more"],
            ["Mass", "Under 35 mm", "Under 35 mm", "35 mm or more"],
            ["Heartbeat", "Absent", "Absent", "Present"],
          ],
        },
        {
          heading: "Differential diagnosis of pain in early pregnancy",
          columns: ["Condition", "Pregnancy test", "Clue", "Scan"],
          rows: [
            ["Tubal ectopic", "Positive", "Unilateral pain, dark spotting", "Empty uterus, adnexal mass, free fluid"],
            ["Miscarriage", "Positive", "Central cramps, heavier bleeding", "Intrauterine sac or products"],
            ["Ruptured corpus luteum", "Either", "Luteal phase, sudden pain", "Ovarian cyst, haemoperitoneum"],
            ["Ovarian torsion", "Usually negative", "Sudden pain with vomiting", "Enlarged ovary, poor flow"],
            ["Appendicitis", "Negative", "Migratory pain, fever", "Non-compressible appendix"],
          ],
        },
      ],
      remember: [
        "No UPT, no diagnosis: test every woman with RIF pain before blaming the appendix.",
        "NICE numbers: 1500, 5000, 35 mm and heartbeat decide expectant, methotrexate or surgery.",
        "Methotrexate works if hCG falls 15% from day 4 to day 7.",
        "Isthmic ruptures early, interstitial ruptures late and bleeds worst.",
        "Shock plus positive test: resuscitate on the way to theatre, no PV.",
        "Scar pregnancy: treat it, never watch it, never blind D&C.",
        "Heterotopic after IVF: never systemic methotrexate.",
      ],
    },
  },
};

export default revision;
