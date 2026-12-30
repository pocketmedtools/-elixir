import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-outbreak-prone-infections": {
    checked: "2026-12",
    updated: [
      "WHO Disease Outbreak News 2026: Nipah in West Bengal, Kerala and, for the first time, Telangana",
      "WHO mpox living guideline May 2025: covered lesions plus mask at home, rapid ART, contact and droplet precautions",
      "WHO 2025: clade Ib mpox PHEIC ended on 5 September 2025",
    ],
    master: {
      heading: "Master revision table - Nipah, mpox and outbreak-prone infections",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Infections that spread fast from one missed patient; **one Nipah or CCHF case is an outbreak**."],
        ["India 2026", "Nipah in **West Bengal, Kerala and Telangana** (seven confirmed, five deaths by mid-December)."],
        ["Sources", "Nipah - **fruit bats, raw sap, patients**; mpox - skin and sexual contact; CCHF - ticks, livestock blood."],
        ["Pathology", "Nipah binds **ephrin-B2/B3** - vasculitis of brain and lung; mpox seeds lymph nodes, then skin."],
        ["Nipah picture", "Incubation **4-14 days**; fever, headache, confusion, seizures, ARDS; myoclonus, areflexia."],
        ["Mpox picture", "Incubation **3-21 days**; tender nodes, deep umbilicated same-stage lesions, palms, soles, genitals."],
        ["Differential", "Nipah: JE, HSV, malaria, scrub, meningitis. Mpox: chickenpox, syphilis, herpes."],
        ["Tests", "Nipah **RT-PCR of throat swab, blood, urine, CSF**; mpox lesion swab PCR; triple packaging."],
        ["First action", "**Identify, isolate, inform**: mask, single room, PPE, telephone District Surveillance Officer."],
        ["Precautions", "**Contact plus droplet**; N95 and airborne for aerosol procedures; mask off last."],
        ["Treatment", "Nipah supportive; cover meningitis, HSV and scrub. Mpox: pain relief, skin care, **rapid ART if HIV**."],
        ["Contacts", "**21 days** daily monitoring for Nipah and mpox; quarantine high-risk contacts."],
        ["Prevention", "No raw sap or bitten fruit; tick protection; MVA-BN for high-risk people only."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected Nipah in a clinic",
        steps: [
          { label: "Fever plus confusion, seizure or breathlessness", detail: "Ask travel, bats, sap, sick contact, occupation", tone: "decision" },
          { label: "Isolate now", detail: "Mask, single room, one attendant, staff in PPE", tone: "warn" },
          { label: "Telephone the District Surveillance Officer", detail: "Same day; report on IHIP" },
          { label: "Stabilise", detail: "Airway, oxygen, glucose, stop seizures" },
          { label: "Sample through the designated team", detail: "Throat swab, blood, urine, CSF; triple packaging" },
          { label: "Transfer to the isolation hospital", detail: "Pre-informed ambulance" },
          { label: "Line-list and follow contacts", detail: "Daily for 21 days", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Mpox: level of care",
        steps: [
          { label: "Mild, under 25 lesions, no risk factor", detail: "Home: paracetamol, cover lesions, mask", tone: "good" },
          { label: "Painful genital or anal disease", detail: "Sitz bath, lidocaine, stool softener; review 48-72 hours" },
          { label: "Pregnancy, infant or advanced HIV", detail: "Hospital assessment; rapid ART if HIV untreated", tone: "decision" },
          { label: "100 or more lesions, eye, lung, brain or sepsis", detail: "Admit; supportive care; tecovirimat by protocol only", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Mpox versus chickenpox",
        columns: ["Feature", "Mpox", "Chickenpox"],
        rows: [
          ["Nodes", "Tender, prominent", "Few"],
          ["Lesion", "Deep, umbilicated, painful", "Superficial, itchy"],
          ["Stage", "Mostly same", "Mixed"],
          ["Site", "Palms, soles, anogenital, face", "Trunk, scalp"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**One confirmed Nipah case** is treated as an outbreak.",
            "Nipah kills **40-75%** of patients.",
            "In 2026 Nipah was reported from **West Bengal, Kerala and Telangana**.",
            "India's first **clade Ib mpox** case was in Kerala in September 2024.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Nipah**: fruit bats, raw date-palm sap, bitten fruit, and patients' secretions.",
            "**Mpox**: skin-to-skin, sexual and household contact.",
            "**CCHF**: Hyalomma ticks and livestock blood; it spreads in hospitals.",
            "**KFD**: forest ticks and monkey deaths; no spread between people.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Nipah binds **ephrin-B2 and B3** on vessels, neurons and airways.",
            "It causes **vasculitis with microinfarcts** in brain and lung.",
            "Virus left in the brain can cause **late relapse**.",
            "Mpox multiplies in **lymph nodes** before reaching the skin.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Nipah** incubation is 4-14 days: fever, headache, then confusion, seizures and coma.",
            "Myoclonus, areflexia and hypertension with tachycardia suggest **brainstem disease**.",
            "**Encephalitis with ARDS** or a family cluster means Nipah until excluded.",
            "**Mpox** incubation is 3-21 days: tender nodes and deep, umbilicated lesions.",
            "Mpox may show only a few **genital or anal lesions**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "For Nipah, exclude **malaria, meningitis, HSV, scrub typhus and low glucose**.",
            "**Chickenpox** is itchy, superficial and in mixed stages.",
            "**Secondary syphilis** is painless and not vesicular; test for it in mpox.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Nipah RT-PCR**: throat swab, blood, urine and CSF.",
            "Use **triple packaging** and a designated laboratory; warn them first.",
            "An early negative PCR does not exclude Nipah; **repeat it**.",
            "**Mpox PCR**: swab two or more lesions; add HIV and syphilis tests.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Identify, isolate, inform** before any test result.",
            "Use **contact and droplet precautions**; add N95 for aerosol procedures.",
            "Nipah care is **supportive**; no licensed drug or vaccine exists.",
            "Give ceftriaxone, aciclovir and doxycycline until **treatable causes** are excluded.",
            "Mild mpox: paracetamol, clean skin, **covered lesions and a mask** at home.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Nipah: status epilepticus, ARDS, shock and **lasting brain injury**.",
            "Mpox: superinfection, **eye damage**, proctitis, pneumonia and encephalitis.",
            "Admit mpox in **pregnancy, infancy or advanced HIV**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Follow Nipah and mpox contacts daily for **21 days**.",
            "**Quarantine** high-risk Nipah contacts.",
            "Nipah surveillance runs **42 days** after the last case.",
            "Advise no raw sap, no bitten fruit, and **tick protection**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO May 2025**: mild mpox at home with covered lesions and mask.",
            "**Rapid ART** is strongly recommended in untreated HIV with mpox.",
            "**Tecovirimat** did not speed healing in PALM007 or STOMP.",
            "Indian orders on mpox isolation may be **stricter**; follow the current one.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "500-1000 mg oral 6-hourly, maximum 4 g/day", "While needed", "Liver injury in overdose"],
            ["Aciclovir", "10 mg/kg IV 8-hourly", "14-21 days if HSV proven", "Kidney injury; hydrate"],
            ["Ceftriaxone", "2 g IV 12-hourly", "Until meningitis excluded", "Allergy"],
            ["Doxycycline", "100 mg 12-hourly", "7 days", "Use azithromycin in pregnancy"],
            ["Tecovirimat", "600 mg oral 12-hourly with food", "14 days, protocol only", "No healing benefit in trials"],
            ["MVA-BN vaccine", "0.5 mL subcutaneous", "2 doses, 4 weeks apart", "Sore arm; safe in HIV"],
          ],
        },
        {
          heading: "Outbreak infections compared",
          columns: ["Infection", "Source", "Clue", "Spreads between people"],
          rows: [
            ["Nipah", "Fruit bat, sap", "Encephalitis plus ARDS", "Yes"],
            ["Mpox", "Close contact", "Nodes, deep pustules", "Yes"],
            ["CCHF", "Tick, livestock", "Bleeding, high AST", "Yes, by blood"],
            ["KFD", "Forest tick", "Monkey deaths", "No"],
            ["Chandipura", "Sandfly", "Child, rapid coma", "No"],
          ],
        },
        {
          heading: "Precautions and contact days",
          columns: ["Infection", "Precautions", "Contact follow-up"],
          rows: [
            ["Nipah", "Contact + droplet; airborne for procedures", "21 days"],
            ["Mpox", "Contact + droplet", "21 days"],
            ["CCHF", "Contact + droplet; avoid sharps injury", "14 days"],
            ["Avian influenza", "Contact + droplet, N95, eye cover", "10 days"],
          ],
        },
      ],
      remember: [
        "Three I's: **Identify, Isolate, Inform**.",
        "**Isolate the sick, quarantine the exposed**.",
        "Encephalitis + ARDS + cluster = **Nipah**.",
        "Mpox hurts and has nodes; **chickenpox itches**.",
        "**21 days** for Nipah and mpox contacts.",
        "Mask comes off **last, outside the room**.",
      ],
    },
  },
};

export default revision;
