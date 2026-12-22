import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-obstetric-ultrasound": {
    checked: "2026-10",
    updated: [
      "ISUOG mid-trimester scan guideline (updated) 2022: outflow tracts part of the standard cardiac screen",
      "ISUOG 11-14-week scan guideline (updated) 2023: structured early anatomy checklist with NT",
      "ISUOG FGR guideline 2020 and RCOG Green-top 31 (2024): Delphi FGR definition and risk-based growth surveillance",
      "SMFM Consult Series 57 (2021): isolated EIF and choroid plexus cyst in low-risk women are normal variants",
      "FIGO 2021: universal transvaginal cervical length screening with vaginal progesterone for a short cervix",
      "NICE NG126 (updated 2023): miscarriage criteria CRL 7 mm without heartbeat, MSD 25 mm without embryo",
    ],
    master: {
      heading: "Ultrasound in pregnancy - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Non-ionising real-time imaging for viability, dating, number, anomalies, placenta, growth, liquor; regulated by PCPNDT Act"],
        ["Burden and programme", "WHO: one scan before 24 weeks; PMSMA free scans on the 9th; NFHS-5 sex ratio at birth 929"],
        ["Safety", "ALARA; TI 0.7 or less; avoid pulsed Doppler in first trimester; TVS safe even in praevia"],
        ["First trimester", "Sac 5 weeks, yolk sac 5.5, heartbeat 6-6.5 weeks on TVS; miscarriage CRL 7 mm no FH, MSD 25 mm no embryo"],
        ["Dating", "CRL 7-13+6 weeks; redate if more than 5 days (under 9 weeks) or 7 days (9-13+6); EDD never changed later"],
        ["11-14 weeks", "NT at CRL 45-84 mm; 3.5 mm or more abnormal; combined test detects 85-90% T21; chorionicity lambda vs T"],
        ["Anomaly scan", "18-22 weeks (18-20 in India); ISUOG survey with four-chamber and outflow tracts; biometry; placenta; cervix"],
        ["Soft markers", "Isolated EIF and CPC normal if low-risk; nuchal fold 6 mm, absent nasal bone: offer cfDNA or invasive test"],
        ["Growth and liquor", "EFW Hadlock, error 10-15%; SGA under 10th centile; SDP under 2 cm oligo, 8 cm or more poly"],
        ["Doppler", "UA only in high risk; AEDF/REDF admit; MCA PI, CPR, DV; MCA PSV over 1.5 MoM fetal anaemia"],
        ["Placenta and cervix", "Low-lying under 20 mm from os, recheck 32 and 36 weeks; PAS signs over scar; cervix 25 mm or less short"],
        ["PCPNDT", "Registration, signage, Form F for every woman, records 2 years, monthly report, no sex disclosure, MBBS six-month training"],
        ["Penalties", "3 years and Rs 10,000 first; 5 years and Rs 50,000 repeat; SMC removal 5 years then permanent; woman presumed compelled"],
        ["Latest", "ISUOG 2022 and 2023, ISUOG FGR 2020, RCOG GTG 31 2024, SMFM 2021, FIGO 2021, NICE NG126 2023"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "First-trimester scan: location, viability and dating",
        steps: [
          { label: "Positive UPT with pain or bleeding, or booking scan", detail: "TVS preferred before 10 weeks" },
          { label: "Intrauterine sac seen?", tone: "decision", detail: "Look for yolk sac or embryo to confirm IUP; beware pseudo-sac" },
          { label: "No IUP, hCG above 1500-3500 IU/L or free fluid", tone: "warn", detail: "Suspect ectopic; unstable with free fluid: OT now" },
          { label: "IUP: embryo with heartbeat?", tone: "decision", detail: "CRL 7 mm or more without FH, or MSD 25 mm without embryo: miscarriage" },
          { label: "Below thresholds: repeat in 7-14 days", detail: "Do not intervene on a single uncertain scan" },
          { label: "Viable: date by CRL and assign chorionicity", tone: "good", detail: "Redate if over 5 days (under 9 weeks) or 7 days (9-13+6); book NT at 11-13+6" },
        ],
      },
      {
        kind: "ladder",
        heading: "Scan schedule through pregnancy",
        steps: [
          { label: "6-10 weeks: viability and location", detail: "If pain, bleeding or uncertain dates" },
          { label: "11+0 to 13+6 weeks: dating and NT", detail: "CRL 45-84 mm; NT 3.5 mm or more abnormal; chorionicity" },
          { label: "18-22 weeks: anomaly scan", detail: "Anatomy, biometry, placenta, liquor, cervical length 25 mm or less short" },
          { label: "32 weeks: indicated follow-up", tone: "decision", detail: "Low-lying placenta TVS, growth in high risk, SUA, UTD" },
          { label: "Third trimester growth and Doppler if high risk", tone: "warn", detail: "FGR, PIH, diabetes, twins, reduced movements; UA AEDF admit" },
          { label: "36 weeks: presentation and placental position", tone: "good", detail: "Plan ECV for breech; plan mode of birth" },
        ],
      },
      {
        kind: "compare",
        heading: "Dichorionic versus monochorionic twins on ultrasound",
        columns: ["Feature", "Dichorionic", "Monochorionic"],
        rows: [
          ["Best time", "11-14 weeks", "11-14 weeks"],
          ["Membrane junction", "Lambda (twin-peak) sign", "T-sign"],
          ["Placentas", "Two, or fused", "One shared"],
          ["Dividing membrane", "Thick, four layers", "Thin, two layers"],
          ["Scan frequency", "Every 4 weeks from 20 weeks", "Every 2 weeks from 16 weeks"],
          ["Specific risk", "Growth discordance", "TTTS, selective FGR, TAPS"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Obstetric ultrasound** confirms viability and location, dates pregnancy, counts fetuses, screens anomalies, and checks placenta, growth and liquor.",
            "**WHO 2016**: one scan before 24 weeks for every woman.",
            "**PMSMA** offers free scans on the 9th of every month in India.",
            "**Safety**: follow ALARA, keep thermal index 0.7 or less, avoid pulsed Doppler in the first trimester.",
            "Routine **third-trimester scans** in low-risk women do not improve outcome.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Early scan** at 6-10 weeks for location, viability and number.",
            "**NT scan** at 11+0 to 13+6 weeks, CRL 45-84 mm.",
            "**Anomaly scan** at 18-22 weeks, ideally 18-20 weeks in India.",
            "**Growth and Doppler scans** in the third trimester only when indicated.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Sac** at 5 weeks, yolk sac 5.5 weeks, heartbeat by 6-6.5 weeks on TVS.",
            "**Miscarriage**: CRL 7 mm or more without heartbeat, or MSD 25 mm or more without embryo.",
            "**Dating**: CRL is most accurate; redate if over 5 days before 9 weeks or over 7 days at 9-13+6 weeks.",
            "Never change an **EDD** fixed by an early scan; a small later fetus means growth restriction.",
            "**NT** 3.5 mm or more needs counselling, invasive test offer and fetal echo.",
            "**Chorionicity**: lambda sign dichorionic, T-sign monochorionic.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Anomaly survey** includes brain, face, spine, four-chamber heart, outflow tracts, stomach, kidneys, bladder, limbs and cord.",
            "**Ventriculomegaly** is an atrial width of 10 mm or more.",
            "**Isolated EIF** or choroid plexus cyst with low-risk screening is a normal variant.",
            "**Nuchal fold** 6 mm or more or absent nasal bone needs cfDNA or invasive testing.",
            "**Echogenic bowel** needs CMV, toxoplasma, cystic fibrosis testing and growth follow-up.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Low-lying placenta** under 20 mm from os: repeat TVS at 32 and 36 weeks.",
            "**Short cervix** 25 mm or less: vaginal progesterone 200 mg nightly until 36 weeks.",
            "**Oligohydramnios** by SDP under 2 cm: check membranes, growth and Doppler.",
            "**Polyhydramnios** SDP 8 cm or more: OGTT, detailed anatomy and infection screen.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**EFW** by Hadlock has 10-15% error; SGA is below the 10th centile.",
            "**UA Doppler** is useful only in high-risk pregnancy such as FGR.",
            "**AEDF or REDF** in the umbilical artery means admission to a tertiary unit.",
            "**MCA PSV** over 1.5 MoM suggests moderate to severe fetal anaemia.",
            "**Placenta accreta** signs over a scar: lacunae, lost clear zone, bladder line interruption, hypervascularity.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Monochorionic twins**: scan every 2 weeks from 16 weeks for TTTS.",
            "**Pregestational diabetes**: targeted anomaly scan with fetal echo, then growth scans every 4 weeks.",
            "**Obesity**: plan anomaly scan at 20-22 weeks; document limited views.",
            "**Late booker**: date by HC and FL with wide error; label suboptimally dated.",
            "**POCUS** answers number, heartbeat, presentation, placenta and liquor; it is still under PCPNDT.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer **structural anomaly** or NT 3.5 mm or more to fetal medicine within a week.",
            "**Beyond 24 weeks**, termination for substantial anomaly needs the state Medical Board.",
            "Same-day referral for **reversed flow**, anhydramnios, vasa praevia or bleeding praevia.",
            "Record EDD and findings on the **MCP card** and RCH portal.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**PCPNDT Act**: register machine, display board, fill Form F, keep records 2 years.",
            "**Penalty**: 3 years and Rs 10,000 first offence; 5 years and Rs 50,000 repeat.",
            "**Medical Council** suspends on charges, removes 5 years on conviction, permanently on repeat.",
            "**MBBS doctors** need six-month training under the 2014 Rules to scan.",
            "**ISUOG 2022 and 2023** updated mid-trimester and 11-14 week scan standards.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and agents linked to ultrasound findings",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vaginal micronised progesterone (short cervix)", "200 mg vaginally at night", "From diagnosis (16-24 weeks) until 36 weeks", "Vaginal discharge, irritation; not effective in twins"],
            ["Low-dose aspirin (high pre-eclampsia risk on screening)", "150 mg orally at night", "From 12-16 weeks until 36 weeks", "Stop at 36 weeks; avoid in active bleeding or allergy"],
            ["Betamethasone (planned early delivery for FGR or praevia)", "12 mg IM, two doses 24 hours apart", "One course, 24-34 weeks", "Transient hyperglycaemia; fall in fetal heart rate variability"],
            ["Magnesium sulphate for neuroprotection (delivery under 32 weeks)", "4 g IV over 20-30 minutes, then 1 g/hour", "Until birth or 24 hours", "Check reflexes, respiration, urine output; antidote calcium gluconate"],
            ["Anti-D immunoglobulin (Rh-negative, procedure or bleed)", "250-300 micrograms IM", "Within 72 hours of the sensitising event", "Only if unsensitised Rh-negative; not after alloimmunisation"],
          ],
        },
        {
          heading: "Key ultrasound cut-offs",
          columns: ["Parameter", "Cut-off", "Meaning"],
          rows: [
            ["CRL without heartbeat", "7 mm or more", "Miscarriage confirmed"],
            ["MSD without embryo", "25 mm or more", "Miscarriage confirmed"],
            ["Nuchal translucency", "3.5 mm or more", "Offer invasive testing and fetal echo"],
            ["Lateral ventricle atrium", "10 mm or more", "Ventriculomegaly"],
            ["Placental edge from os", "Under 20 mm", "Low-lying placenta"],
            ["Cervical length", "25 mm or less", "Short cervix"],
            ["Single deepest pocket", "Under 2 cm or 8 cm or more", "Oligohydramnios or polyhydramnios"],
            ["MCA PSV", "Over 1.5 MoM", "Fetal anaemia"],
          ],
        },
        {
          heading: "Soft markers: what to do",
          columns: ["Marker", "Low-risk screening done", "No prior screening"],
          rows: [
            ["Isolated EIF", "Normal variant", "Offer screening"],
            ["Isolated choroid plexus cyst", "Normal variant", "Offer screening; check hands and heart"],
            ["Nuchal fold 6 mm or more", "Offer cfDNA or amniocentesis", "Offer cfDNA or amniocentesis"],
            ["Absent nasal bone", "Offer cfDNA or amniocentesis", "Offer cfDNA or amniocentesis"],
            ["Echogenic bowel", "CMV, toxo, CF tests and growth scan", "Same plus screening"],
            ["Single umbilical artery", "Detailed anatomy, growth scan", "Same plus screening"],
          ],
        },
      ],
      remember: [
        "**CRL is king** for dating; the earliest accurate scan fixes the EDD for good.",
        "**7 and 25**: CRL 7 mm no heartbeat, MSD 25 mm no embryo.",
        "**Lambda two, T one** for chorionicity.",
        "**SDP under 2, over 8** for oligo and poly.",
        "**20 mm from the os** separates low-lying placenta from normal.",
        "**UA Doppler only in high risk**.",
        "**PCPNDT 3 Rs**: Register, Record, Refuse to reveal sex.",
      ],
    },
  },
};

export default revision;
