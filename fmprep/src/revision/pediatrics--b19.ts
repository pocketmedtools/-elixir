import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"pediatrics-newborn-examination": {
    checked: "2026-12",
    updated: [
      "AAP 2025: oximetry pass needs 95% or more in both right hand and foot; one repeat, not two.",
      "WHO 2022 postnatal care: hearing and eye screening for all newborns; stay at least 24 hours.",
      "SRS 2023: neonatal mortality 19 per 1000 live births, infant mortality 25.",
    ],
    master: {
      heading: "Master revision table - Newborn examination and discharge check",
      columns: ["Heading", "What to write"],
      rows: [
        ["When", "Quick look at birth, full examination **within 24 hours**, discharge check, again at **6 weeks**."],
        ["History", "Maternal illness and serology, scan, **breech**, membranes over 18 hours, family hip, eye, heart, hearing disease."],
        ["Vitals", "HR **110-160**, RR **30-60**, temperature **36.5-37.5 degrees C**, refill under 3 seconds."],
        ["Head", "Caput crosses sutures; cephalhaematoma does not; **subgaleal bleed is an emergency**."],
        ["Eyes", "Equal bright **red reflex**; white, absent or unequal needs an eye specialist in days."],
        ["Heart", "Tongue colour, murmur, **both femoral pulses**; coarctation can pass oximetry."],
        ["Oximetry", "After 24 hours, room air: **95% in both sites, difference 3% or less**; one repeat; under 90% fails at once."],
        ["Hips", "**Barlow** dislocates, **Ortolani** reduces; ultrasound at 6 weeks for breech or family history."],
        ["Genitalia and anus", "Both testes, urethral opening, patent anus; bilateral impalpable testes means exclude **CAH**."],
        ["Spine", "Simple dimple under 5 mm and within 2.5 cm of anus is normal."],
        ["Weight", "Loss up to 7% usual; **10% or more** needs sodium, glucose, bilirubin; regain by day 10-14."],
        ["Before home", "BCG, OPV, hepatitis B, vitamin K, bilirubin, hearing, heel prick at 48-72 hours."],
        ["Follow-up", "48-72 hours after discharge; **HBNC** days 3, 7, 14, 21, 28, 42; 6-week check."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Pulse oximetry screen (AAP 2025)",
        steps: [
          { label: "Well baby, 24 hours or older, room air", detail: "Right hand and either foot" },
          { label: "Any reading under 90%?", tone: "decision", detail: "Yes: immediate fail" },
          { label: "Both 95% or more, difference 3% or less?", tone: "good", detail: "Yes: pass" },
          { label: "90-94% or difference over 3%", tone: "decision", detail: "Repeat once after 1 hour" },
          { label: "Still not a pass: fail", tone: "warn", detail: "Examine, look for sepsis and lung disease, echocardiogram" },
          { label: "Pass does not exclude coarctation", tone: "warn", detail: "Feel the femoral pulses" },
        ],
      },
      {
        kind: "flow",
        heading: "Ready to go home?",
        steps: [
          { label: "At least 24 hours old with stable vitals" },
          { label: "Two or more good feeds, urine and stool passed", tone: "decision" },
          { label: "Weight loss under 10% and jaundice acceptable", tone: "decision" },
          { label: "Examination and screens complete", detail: "Heart, hips, eyes, hearing, oximetry" },
          { label: "Birth doses given and on the MCP card", detail: "BCG, OPV, hepatitis B, vitamin K" },
          { label: "Danger signs taught, review in 48-72 hours", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Who needs referral, and how fast",
        root: "Abnormal finding in a newborn",
        arms: [
          { label: "Now", tone: "warn", steps: ["Failed oximetry or weak femorals", "Green vomiting, absent anus", "Subgaleal bleed", "Ambiguous genitalia"] },
          { label: "Within days", tone: "decision", steps: ["Abnormal red reflex", "Positive Ortolani", "Fixed clubfoot", "Cleft palate"] },
          { label: "Planned", tone: "good", steps: ["Hip ultrasound at 6 weeks for breech", "Undescended testis by 6 months", "Soft murmur in a well baby: early review"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Examine every baby **within 24 hours** and again before discharge.", "Keep mother and baby at least **24 hours** after a normal birth.", "Neonatal mortality in India is **19 per 1000** live births (SRS 2023).", "Look again at **6 weeks**: some heart and hip disease appears late."] },
        { title: "Causes and risk factors", points: ["**Breech** and family history raise the risk of hip dysplasia.", "Maternal **diabetes** raises heart, spine and glucose problems.", "Polyhydramnios suggests **gut atresia**.", "Vacuum birth raises the risk of **subgaleal bleed**.", "Family retinoblastoma or cataract needs an early specialist eye check."] },
        { title: "Clinical features", points: ["Normal: **acrocyanosis**, milia, erythema toxicum, dermal melanocytosis.", "Normal: breast buds and a small vaginal bleed from **maternal oestrogen**.", "Not normal: **blue tongue**, vesicles, petechiae, jaundice in 24 hours.", "Meconium should pass by **24-48 hours** and urine by 48 hours."] },
        { title: "Examination", points: ["Observe first; keep **hips and Moro for last**.", "HR 110-160, RR 30-60, temperature 36.5-37.5 degrees C.", "**Red reflex** must be bright and equal in both eyes.", "Feel the **palate** with a finger.", "Compare **femoral** and right brachial pulses.", "Check anus, spine, testes and urethral opening.", "**Barlow** pushes out; **Ortolani** brings back."] },
        { title: "Differential diagnosis", points: ["**Caput** crosses sutures and goes in 1-2 days.", "**Cephalhaematoma** stays within sutures and may cause jaundice.", "**Subgaleal** swelling is boggy and can cause shock.", "Asymmetric Moro: **Erb palsy** or fractured clavicle."] },
        { title: "Investigations", points: ["Oximetry pass: **95% in hand and foot**, difference 3% or less.", "One repeat only; **under 90%** fails at once.", "Hearing: OAE or AABR, with the **1-3-6** rule.", "Heel prick at **48-72 hours** for TSH, 17-OHP and G6PD.", "Hip ultrasound from **6 weeks** for breech or family history."] },
        { title: "Treatment - first line", points: ["Give BCG, OPV zero, hepatitis B and **vitamin K**.", "HBsAg-positive mother: add **immunoglobulin 0.5 mL** within 12 hours.", "Weight loss 7-10%: watch a feed and reweigh in **24 hours**.", "Loss of **10% or more**: check sodium, glucose and bilirubin.", "Start vitamin D **400 IU** daily."] },
        { title: "Complications and red flags", points: ["**Green vomit** is volvulus until proved otherwise.", "Weak **femorals** suggest coarctation.", "Bilateral impalpable testes: exclude **adrenal hyperplasia**.", "White reflex: exclude **retinoblastoma** and cataract."] },
        { title: "Referral and follow-up", points: ["First review is **48-72 hours** after discharge.", "**HBNC** visits: days 3, 7, 14, 21, 28 and 42.", "Refer undescended testis by **6 months**.", "Clubfoot goes to a **Ponseti** clinic in 1-2 weeks.", "Teach danger signs and give a contact number."] },
        { title: "Latest updates", points: ["**AAP 2025**: both limbs must be 95% or more, with one repeat.", "**WHO 2022**: hearing and eye screening for every newborn."] },
      ],
      tables: [
        {
          heading: "Birth doses",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Vitamin K1", "1 mg IM (0.5 mg under 1000 g)", "Once at birth", "Local pain"],
            ["BCG", "0.05 mL intradermal", "Once at birth", "Ulcer then scar is normal"],
            ["Hepatitis B vaccine", "0.5 mL IM thigh", "Within 24 hours", "Not in the buttock"],
            ["Oral polio vaccine", "2 drops oral", "Zero dose, up to 15 days", "Avoid in immunodeficiency"],
            ["Hepatitis B immunoglobulin", "0.5 mL IM other thigh", "Within 12 hours if mother positive", "Always with vaccine"],
            ["Vitamin D3", "400 IU oral daily", "To 1 year", "Teach exact drops"],
          ],
        },
        {
          heading: "Scalp swellings",
          columns: ["Feature", "Caput", "Cephalhaematoma", "Subgaleal"],
          rows: [["Crosses sutures", "Yes", "No", "Yes"], ["Onset", "Birth", "Hours to day 2", "Hours, enlarging"], ["Danger", "None", "Jaundice", "Shock"], ["Action", "Reassure", "Do not aspirate", "Blood and intensive care"]],
        },
        {
          heading: "Weight loss and action",
          columns: ["Loss", "Action"],
          rows: [["Under 7%", "Reassure and support feeding"], ["7-10%", "Correct feeding, reweigh in 24 hours"], ["10% or more", "Assess, blood tests, feeding plan"], ["Not at birth weight by day 14", "Full review"]],
        },
      ],
      remember: ["**Barlow = Back out; Ortolani = On again.**", "**95-95-3** is the oximetry pass.", "Most missed: **femorals, palate, anus, spine, red reflex**.", "Caput **Crosses**; cephalhaematoma is **Confined**.", "**1-3-6** for hearing.", "Clunk matters; click usually does not."],
    },
  },
};

export default revision;
