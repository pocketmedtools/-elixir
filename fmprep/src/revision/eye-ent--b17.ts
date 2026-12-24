import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-chalazion-stye": {
    checked: "2026-12",
    updated: [
      "Lotilaner 0.25% drops made first line for Demodex blepharitis, no consensus on tea tree oil (DEPTH consensus 2025; US FDA approval 2023)",
      "Cochrane review of acute internal hordeolum still finds no eligible trials (2017)",
      "Indian series place sebaceous gland carcinoma as the commonest eyelid malignancy (Kaliki 2018; Indian J Ophthalmol 2020)",
    ],
    master: {
      heading: "Stye and chalazion in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Stye**: acute staphylococcal abscess of a lid gland. **Chalazion**: chronic sterile **lipogranuloma** of a blocked meibomian gland"],
        ["Glands", "External stye - **Zeis or Moll**; internal stye and chalazion - **meibomian**"],
        ["Risk factors", "Blepharitis, meibomian dysfunction, rosacea, Demodex, diabetes, rubbing, shared kajal; bortezomib"],
        ["Features", "Stye: days, painful, points at lash line or conjunctiva. Chalazion: weeks, painless, firm, away from margin, skin moves over it"],
        ["Examination", "Vision first, **evert the lid**, check lashes and margin, eye movements, nodes"],
        ["Tests", "None usually; HbA1c if recurrent; **histology if same-site recurrence**, lash loss or older adult; CT if orbital signs"],
        ["First line", "**Hot compress 10-15 min, 3-4 times daily**, lid hygiene; pluck lash of a pointing stye; massage for chalazion"],
        ["Antibiotic", "Chloramphenicol ointment if discharging; co-amoxiclav 625 mg three times daily for 5-7 days only for cellulitis"],
        ["After 4-6 weeks", "**Triamcinolone 0.2 mL of 10 mg/mL** via conjunctiva, or **incision and curettage**"],
        ["Trial at 3 weeks", "Compress 46%, triamcinolone 84%, incision and curettage 87%"],
        ["Incision", "**Vertical on conjunctiva, horizontal on skin**; 2-3 mm from the margin"],
        ["Complications", "Preseptal or orbital cellulitis; astigmatism, amblyopia in children"],
        ["Refer", "Same day: proptosis, painful movement, poor vision. Urgent: lash loss, ulcer, same-site recurrence"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Eyelid lump: from first look to diagnosis",
        steps: [
          { label: "Check vision, eye movements, proptosis", detail: "Any abnormality: orbital cellulitis, admit", tone: "warn" },
          { label: "Is it painful and only days old?", detail: "Yes: hordeolum. No: go on", tone: "decision" },
          { label: "Evert the lid and find the pointing site", detail: "Lash line: external stye. Conjunctiva: internal stye" },
          { label: "Painless, firm, weeks old, skin mobile", detail: "Chalazion", tone: "good" },
          { label: "Lash loss, ulcer, hard, or same-site return?", detail: "Biopsy for sebaceous gland carcinoma", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for chalazion",
        steps: [
          { label: "Hot compress, massage, lid hygiene", detail: "10-15 min, 3-4 times daily for 4-6 weeks", tone: "good" },
          { label: "Triamcinolone injection", detail: "0.2 mL of 10 mg/mL via conjunctiva; repeat once at 2-3 weeks" },
          { label: "Incision and curettage", detail: "Clamp, vertical conjunctival incision, curette, press 5-10 min" },
          { label: "Prevent recurrence", detail: "Daily lid hygiene; doxycycline 100 mg daily for 6-12 weeks if rosacea" },
          { label: "Same-site recurrence", detail: "Full-thickness biopsy, oculoplastic referral", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Stye versus chalazion",
        columns: ["Feature", "Stye", "Chalazion"],
        rows: [
          ["Nature", "Acute bacterial abscess", "Chronic sterile lipogranuloma"],
          ["Pain", "Yes", "No"],
          ["Site", "Lash line or tarsal conjunctiva", "Tarsal plate, away from margin"],
          ["Time", "Days", "Weeks to months"],
          ["Antibiotic", "Only if spreading or discharging", "No role"],
          ["Procedure", "Pluck lash or drain when pointing", "Injection or incision and curettage"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**External stye** is an acute abscess of a lash follicle with its Zeis or Moll gland.",
            "**Internal stye** is an acute abscess of a meibomian gland.",
            "**Chalazion** is a chronic, painless, sterile lipogranuloma of a blocked meibomian gland.",
            "An acute internal stye usually settles in one to two weeks.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Staphylococcus aureus** causes most styes.",
            "Blepharitis, meibomian gland dysfunction, rosacea and Demodex cause recurrence.",
            "Check **diabetes** when styes keep coming back.",
            "Rubbing, dirty hands, shared kajal and lens handling spread the infection.",
            "**Bortezomib** can cause multiple chalazia.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Stye: a blocked duct, trapped bacteria and pus under tension cause **pain**.",
            "Chalazion: meibum leaks into the tarsus and attracts **epithelioid and giant cells**.",
            "It is sterile, so antibiotics do not shrink it but **steroid does**.",
            "**Heat melts meibum** and reopens the duct.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Record **visual acuity first**, then evert the lid.",
            "External stye has a yellow point around a lash.",
            "Chalazion is firm and non-tender, and the skin moves over it.",
            "**Lash loss, ulcer or distorted margin** means biopsy.",
            "Proptosis or painful eye movement means orbital cellulitis.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; most patients need no test.",
            "HbA1c and refraction for recurrent styes.",
            "**Histology** for same-site recurrence, atypical look or solid curettings.",
            "Contrast CT of the orbits if vision or eye movement is affected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Hot compress for 10-15 minutes, 3-4 times daily**; test the heat on the wrist.",
            "Pluck the lash of a pointing external stye; **never squeeze**.",
            "Chalazion: compress, then massage towards the margin for **4-6 weeks**.",
            "Clean the lash line daily with diluted baby shampoo.",
            "Oral co-amoxiclav is only for **spreading cellulitis**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Triamcinolone 0.2 mL of 10 mg/mL** through the conjunctiva; skin injection may leave a pale patch.",
            "**Incision and curettage** for large, old or fibrotic lesions, or when tissue is needed.",
            "Steps: anaesthesia, clamp, evert, vertical cut, curette, press, ointment, pad.",
            "Keep the cut 2-3 mm from the margin to avoid a **notch**.",
            "Do not inject or curette an acutely infected lesion.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Child: a large lesion can cause **astigmatism and amblyopia**; surgery needs general anaesthesia.",
            "Avoid **doxycycline** in pregnancy and under 8 years.",
            "Elderly: keep a **low threshold for biopsy**.",
            "Diabetic with black eschar has mucormycosis, not a stye.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Stye can spread as preseptal and rarely orbital cellulitis.",
            "Chalazion can cause astigmatism, ptosis and a conjunctival granuloma.",
            "**Sebaceous gland carcinoma** mimics recurrent chalazion or one-sided blepharitis.",
            "It formed **53% of 536** eyelid cancers in a Hyderabad series.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: proptosis, painful movement, poor vision, toxicity.",
            "**Within 2 weeks**: lash loss, ulcer, same-site recurrence.",
            "Routine: chalazion persisting after 4-6 weeks of proper compresses.",
            "Review a spreading stye at 48-72 hours.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in stye and chalazion",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Chloramphenicol 1% ointment", "Lid margin 2-3 times daily", "5-7 days", "Blur; avoid if aplastic anaemia history"],
            ["Amoxicillin-clavulanate", "625 mg oral three times daily", "5-7 days", "Diarrhoea; penicillin allergy"],
            ["Doxycycline", "100 mg oral once daily", "6-12 weeks for recurrence", "Not in pregnancy or under 8 years"],
            ["Triamcinolone", "0.2 mL of 10 mg/mL into lesion", "Once, repeat at 2-3 weeks", "Pale thin skin; not if infected"],
            ["Lidocaine 2% with adrenaline", "1-2 mL infiltration", "Once", "Maximum 7 mg/kg"],
          ],
        },
        {
          heading: "Lid lump differential",
          columns: ["Lesion", "Pain", "Key sign", "Action"],
          rows: [
            ["External stye", "Yes", "Points at a lash", "Compress, pluck lash"],
            ["Internal stye", "Severe", "Points on conjunctiva", "Compress, drain if pointing"],
            ["Chalazion", "No", "Firm tarsal nodule", "Compress, injection or I&C"],
            ["Sebaceous carcinoma", "No", "Lash loss, recurrence", "Biopsy"],
            ["Preseptal cellulitis", "Yes", "Whole lid red, eye normal", "Oral antibiotic"],
            ["Orbital cellulitis", "Yes", "Proptosis, limited movement", "Admit, IV, CT"],
          ],
        },
        {
          heading: "Chalazion treatments compared (3-week trial results)",
          columns: ["Treatment", "Resolved", "Choose when"],
          rows: [
            ["Hot compress", "46%", "First step for all"],
            ["Triamcinolone injection", "84%", "Near lacrimal passages, multiple lesions"],
            ["Incision and curettage", "87%", "Large, old, or histology needed"],
          ],
        },
      ],
      remember: [
        "**Stye Stings, Chalazion is Calm.**",
        "**Vertical inside, horizontal outside** for lid incisions.",
        "**46-84-87**: compress, triamcinolone, curettage.",
        "Zeis and Moll make the external stye; meibomian makes the other two.",
        "Same lump, same site, older adult: **biopsy**.",
        "One-sided resistant blepharitis can be sebaceous carcinoma.",
        "Chalazion has no epithelial lining, so it is not a true cyst.",
      ],
    },
  },
};

export default revision;
