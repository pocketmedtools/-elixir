import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-induction-of-labour": {
    checked: "2026-10",
    updated: [
      "WHO 2022 recommendations on induction of labour at or beyond term: induce at 41 weeks; oral misoprostol 25 microgram 2-hourly preferred; outpatient balloon induction acceptable.",
      "NICE NG207 (2021): offer induction from 41+0 weeks, Bishop more than 6 favourable, oral misoprostol and outpatient induction included.",
      "SOGC Guideline No. 432 (2023): oral misoprostol, balloon catheters and 39-week induction for low-risk nulliparas endorsed.",
      "FIGO 2023 misoprostol dosing chart: 25 microgram doses for live-fetus induction at term.",
      "Cochrane 2020 and SWEPIS 2019: induction at 41 weeks reduces perinatal death; ARRIVE 2018: 39-week induction lowers caesarean.",
    ],
    master: {
      heading: "Master revision table - induction of labour and post-term pregnancy",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Induction of labour** = artificial initiation of contractions before spontaneous onset to achieve vaginal birth; **late-term 41+0 to 41+6**, **post-term 42+0 weeks or more**; augmentation is different (labour already started)."],
        ["Burden", "Post-term **5-10% by LMP, 1-3% with early scan**; about one in three births induced in UK/USA; India caesarean rate **21.5% (NFHS-5)**; unsupervised oxytocin a known cause of rupture."],
        ["Indications", "**41+0 weeks** (WHO 2022, NICE NG207), **PROM at term**, pre-eclampsia at 37 weeks, diabetes 38-39+6 weeks, FGR, oligohydramnios, cholestasis, IUFD, elective 39 weeks (ARRIVE)."],
        ["Contraindications", "Placenta/vasa praevia, transverse lie, cord prolapse, **classical scar or previous rupture**, active herpes, cervical cancer, contracted pelvis; **no misoprostol with a scar**."],
        ["Pathophysiology", "Ripening by **MMPs, hyaluronic acid, IL-8**; prostaglandins both ripen and contract; **oxytocin receptors rise 100-fold** at term; post-term placenta plateaus, giving oligohydramnios, meconium and macrosomia."],
        ["Bishop score", "**Dilatation, effacement, station (0-3), consistency, position (0-2)**, max **13**; **6 or less unfavourable**, more than 6 (NICE) or more than 8 (ACOG) favourable."],
        ["Work-up", "Confirm dates by **CRL scan**, cephalic presentation, placental site; baseline **CTG**, Hb, group; DVP; consent including failed induction."],
        ["Ripening", "**Misoprostol 25 microgram oral 2-hourly** or vaginal 6-hourly; **dinoprostone gel 0.5 mg** 6-hourly (max 3) or **10 mg insert** up to 24 h; **Foley 30-60 mL**, 12-24 h."],
        ["Induction", "**ARM**, then **oxytocin 5 IU in 500 mL (10 mIU/mL)**, start 1-2 mIU/min, increase 1-2 every **30 min** to 3-4 contractions in 10 min; max 20-32 mIU/min."],
        ["Monitoring", "FHR after each dose, **continuous CTG on oxytocin**, contractions every 30 min, Bishop 6-hourly, partograph/LCG from 5 cm; oxytocin **4 h after misoprostol, 6 h after PGE2 gel**."],
        ["Special groups", "**Previous caesarean**: Foley plus oxytocin; IUFD: **mifepristone 200 mg** then misoprostol; PROM: induce or wait 24 h; resource-poor: oral misoprostol or Foley at FRU."],
        ["Complications", "**Tachysystole** (more than 5 in 10 min), rupture, cord prolapse, chorioamnionitis, failed induction, **PPH**, **water intoxication**; post-term: stillbirth, MAS, shoulder dystocia."],
        ["Referral", "Refer at **40-41 weeks** from facilities without caesarean; same day for reduced movements, meconium, oligohydramnios, scar pain."],
        ["Latest updates", "**WHO 2022**, **NICE NG207 2021**, **SOGC 2023**, **FIGO 2023**; evidence from **ARRIVE 2018, SWEPIS 2019, Cochrane 2020**; ACOG recommends induction by 42+0."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Induction protocol, step by step",
        steps: [
          { label: "Confirm indication and gestation", detail: "Early CRL scan dating; written indication" },
          { label: "Exclude contraindications", tone: "warn", detail: "Praevia, transverse lie, classical scar, herpes" },
          { label: "Baseline CTG and Bishop score", tone: "decision", detail: "Reactive CTG; score out of 13" },
          { label: "Bishop 6 or less: ripen the cervix", detail: "Oral misoprostol 25 microgram 2-hourly, PGE2, or Foley 12-24 h" },
          { label: "Bishop more than 6: amniotomy", detail: "Head well applied; note liquor colour" },
          { label: "Oxytocin infusion if no contractions", detail: "10 mIU/mL; 1-2 mIU/min, up every 30 min" },
          { label: "Target 3-4 contractions in 10 min", tone: "good", detail: "Continuous CTG; partograph from 5 cm" },
          { label: "Failed induction or abnormal CTG", tone: "warn", detail: "12-18 h oxytocin after ROM without progress: caesarean" },
        ],
      },
      {
        kind: "ladder",
        heading: "Post-term prevention and management ladder",
        steps: [
          { label: "Date by first-trimester scan", detail: "CRL at 11-13+6 weeks overrides LMP" },
          { label: "Counsel at 39 weeks; membrane sweep", detail: "Sweep at 39-41 weeks; repeatable" },
          { label: "Refer to FRU at 40-41 weeks", detail: "Facility with CTG, blood and caesarean" },
          { label: "Induce at 41+0 weeks", tone: "good", detail: "WHO 2022, NICE NG207; deliver by 42+0" },
          { label: "Declines induction", tone: "decision", detail: "Twice-weekly CTG and DVP" },
          { label: "DVP under 2 cm or abnormal CTG", tone: "warn", detail: "Deliver now: induce or caesarean" },
        ],
      },
      {
        kind: "branch",
        heading: "Choosing the induction method",
        root: "Woman needs induction",
        arms: [
          { label: "Unscarred uterus, unripe cervix", steps: ["Oral misoprostol 25 microgram 2-hourly", "Or vaginal misoprostol 25 microgram 6-hourly", "Or PGE2 gel/insert, or Foley"] },
          { label: "Previous caesarean", tone: "warn", steps: ["No misoprostol", "Foley catheter 12-24 h", "Then ARM and low-dose oxytocin", "Continuous CTG"] },
          { label: "Ripe cervix (Bishop more than 6)", tone: "good", steps: ["Amniotomy", "Oxytocin 1-2 mIU/min", "Increase every 30 min"] },
          { label: "IUFD", steps: ["Mifepristone 200 mg orally", "Misoprostol 24-48 h later", "Coagulation screen if long-standing"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Induction of labour** artificially starts contractions before spontaneous labour, aiming for vaginal birth.",
            "**Augmentation** stimulates contractions in a labour that has already begun.",
            "**Late-term** is 41+0 to 41+6 weeks; **post-term** is 42+0 weeks or more.",
            "Post-term affects **5-10% by LMP** but only 1-3% with early scan dating.",
            "About **one in three births** in the UK and USA follow induction.",
            "Induce only where **CTG, blood and caesarean** are available.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Commonest indication is **late-term pregnancy** at 41 weeks.",
            "Others: **PROM at term**, pre-eclampsia, diabetes, FGR, oligohydramnios, cholestasis, IUFD.",
            "Post-term risk: previous post-term, primigravida, **male fetus**, obesity.",
            "**Wrong dates** is the commonest cause of apparent post-term pregnancy.",
            "Anencephaly and placental sulfatase deficiency prolong pregnancy via the **fetal adrenal axis**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Ripening involves **collagen breakdown by MMPs**, more hyaluronic acid and water, and IL-8.",
            "**Prostaglandins** both soften the cervix and contract the uterus.",
            "**Oxytocin receptors** rise about 100-fold by term, so oxytocin needs a ripe cervix.",
            "Oxytocin half-life is **3-6 minutes**; steady state takes about 40 minutes.",
            "Post-term: placenta plateaus, causing **oligohydramnios, meconium and macrosomia**.",
            "**Clifford syndrome**: dry peeling skin, long nails, meconium staining in post-term babies.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Bishop score**: dilatation, effacement, station, consistency, position; maximum 13.",
            "Score **6 or less** is unfavourable and needs ripening first.",
            "Score **more than 6** (NICE) or more than 8 (ACOG) is favourable.",
            "Methods are **mechanical** (sweep, Foley, ARM) or **pharmacological** (misoprostol, PGE2, oxytocin).",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Confirm dates using the **earliest ultrasound**, which overrides LMP.",
            "Ask about **previous caesarean**, its incision type, and fetal movements.",
            "Check BP, **lie and presentation**, engagement and estimated fetal weight.",
            "Do PV for the Bishop score only after **placenta praevia is excluded**.",
            "A **high, mobile head** risks cord prolapse at amniotomy.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Baseline CTG** before any induction agent; abnormal trace means caesarean.",
            "Ultrasound at 41 weeks: presentation, placenta, **DVP** and fetal weight.",
            "**DVP under 2 cm** or AFI 5 cm or less means deliver.",
            "If induction declined, **twice-weekly CTG and DVP**.",
            "Check **serum sodium** if confused or seizing on long oxytocin.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Membrane sweep** at 39-41 weeks reduces formal induction.",
            "Induce at **41+0 weeks** in uncomplicated, reliably dated pregnancy.",
            "Ripen with **oral misoprostol 25 microgram 2-hourly** (WHO preferred).",
            "Alternatives: **dinoprostone gel 0.5 mg** 6-hourly, 10 mg insert, or Foley balloon.",
            "Ripe cervix: **amniotomy**, then oxytocin if no contractions in 1-2 hours.",
            "**Oxytocin 10 mIU/mL**, start 1-2 mIU/min, increase every 30 minutes.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Use **continuous CTG** once oxytocin is running or contractions start.",
            "Start oxytocin **4 hours after misoprostol**, 6 hours after PGE2 gel.",
            "**Tachysystole**: stop oxytocin, left lateral, IV fluids, terbutaline 0.25 mg SC.",
            "**Failed induction** only after 12-18 hours of oxytocin following membrane rupture.",
            "Suspect **uterine rupture** with scar pain, bleeding, loss of station or bradycardia.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Previous caesarean**: no misoprostol; use Foley, then ARM and oxytocin.",
            "**IUFD**: mifepristone 200 mg, then misoprostol 24-48 hours later.",
            "**PROM at term**: induce now or wait up to 24 hours.",
            "**Pre-eclampsia** at 37 weeks; **diabetes** at 38-39+6 weeks.",
            "Low-resource units: **oral misoprostol or Foley**, but refer to an FRU.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2022**: induce at 41 weeks; oral misoprostol 25 microgram preferred.",
            "**NICE NG207 2021**: induce from 41+0; outpatient induction allowed.",
            "**SOGC 2023**: endorses balloon catheters and 39-week induction for low-risk nulliparas.",
            "**ARRIVE 2018**: 39-week induction lowered caesarean to 18.6% from 22.2%.",
            "**SWEPIS 2019**: waiting to 42 weeks caused excess stillbirths; trial stopped early.",
            "ACOG differs slightly: induction recommended **by 42+0 weeks**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Induction drugs and devices",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Misoprostol oral", "25 microgram orally", "Every 2 hours", "Tachysystole, fever; never with uterine scar"],
            ["Misoprostol vaginal", "25 microgram posterior fornix", "Every 6 hours", "More tachysystole than oral; not with scar"],
            ["Dinoprostone gel", "0.5 mg intracervical", "6-hourly, max 3 doses in 24 h", "Tachysystole; cold chain"],
            ["Dinoprostone insert", "10 mg vaginal, 0.3 mg/h", "Up to 24 hours", "Remove for tachysystole; costly"],
            ["Foley catheter", "16-18 F, 30-60 mL balloon", "12-24 hours", "Discomfort; preferred after caesarean"],
            ["Oxytocin", "5 IU in 500 mL IV, 1-2 mIU/min", "Up 1-2 mIU/min every 30 min; max 20-32", "Tachysystole, rupture, water intoxication, PPH"],
            ["Mifepristone", "200 mg orally once (IUFD)", "Misoprostol 24-48 h later", "Not for live-fetus term induction"],
          ],
        },
        {
          heading: "Bishop score",
          columns: ["Parameter", "0", "1", "2", "3"],
          rows: [
            ["Dilatation (cm)", "Closed", "1-2", "3-4", "5 or more"],
            ["Effacement (%)", "0-30", "40-50", "60-70", "80 or more"],
            ["Station", "-3", "-2", "-1 or 0", "+1 or +2"],
            ["Consistency", "Firm", "Medium", "Soft", "-"],
            ["Position", "Posterior", "Mid", "Anterior", "-"],
          ],
        },
        {
          heading: "Indications and contraindications",
          columns: ["Type", "Examples", "Action"],
          rows: [
            ["Indication - routine", "Uncomplicated pregnancy at 41+0 weeks", "Induce; deliver by 42+0"],
            ["Indication - maternal", "Pre-eclampsia, diabetes, cholestasis", "Induce at 37-39+6 weeks"],
            ["Indication - fetal", "FGR, oligohydramnios, IUFD, PROM", "Induce; timing by cause"],
            ["Contraindication", "Praevia, transverse lie, cord prolapse, classical scar, herpes", "Caesarean"],
            ["Caution", "One lower-segment caesarean", "Foley and oxytocin; no misoprostol"],
          ],
        },
      ],
      remember: [
        "Bishop mnemonic **Call PEDS**: Consistency, Position, Effacement, Dilatation, Station.",
        "**Unripe: ripen. Ripe: rupture and run oxytocin.**",
        "**5 IU in 500 mL = 10 mIU/mL; 1 mIU/min = 6 mL/h.**",
        "**Post-term starts at 42+0**; 41 weeks is late-term.",
        "**No misoprostol for a scarred uterus** in the third trimester.",
        "Oxytocin waits: **4 h misoprostol, 6 h PGE2 gel, 30 min after insert removal**.",
        "Induction at 39-41 weeks does **not** raise caesarean rates.",
      ],
    },
  },
};

export default revision;
