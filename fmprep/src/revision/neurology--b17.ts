import type { RevisionSet } from "./index";

const revision: RevisionSet = {
"neurology-stroke-thrombolysis-thrombectomy": {
    checked: "2026-12",
    updated: [
      "AHA/ASA 2026: tenecteplase or alteplase accepted within 4.5 hours",
      "AHA/ASA 2026: contraindications graded; DOAC within 48 hours now relative",
      "AHA/ASA 2026: thrombectomy widened to larger cores and basilar occlusion",
      "TRACE-III 2024: late tenecteplase helped when thrombectomy was not available",
      "India: licensed tenecteplase stroke dose is 0.2 mg/kg; panel asked for a local trial of 0.25 mg/kg in January 2024",
    ],
    master: {
      heading: "Thrombolysis and thrombectomy in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Aim", "Reopen the artery and save the penumbra; time is brain"],
        ["Clock", "Starts at last known well, not discovery"],
        ["Before lysis", "Glucose and non-contrast CT; other tests must not delay"],
        ["Eligible", "Disabling deficit, under 4.5 h, no blood on CT"],
        ["Tenecteplase", "0.25 mg/kg bolus, max 25 mg; Indian licensed dose 0.2 mg/kg"],
        ["Alteplase", "0.9 mg/kg, max 90 mg; 10% bolus, 90% over 60 min"],
        ["Absolute no", "Blood, endocarditis, aortic dissection, intra-axial tumour, severe coagulopathy"],
        ["Thrombectomy 0-6 h", "ICA or M1, NIHSS 6 or more, ASPECTS 3-10"],
        ["Thrombectomy 6-24 h", "Selected ICA or M1; basilar with NIHSS 10 or more"],
        ["BP", "Under 185/110 before; under 180/105 for 24 h after"],
        ["After-care", "15-min checks, no antithrombotic 24 h, repeat scan, aspirin"],
        ["Bleed", "Stop drug, CT, cryoprecipitate 10 units"],
        ["Angio-oedema", "Airway, methylprednisolone 125 mg, antihistamine, adrenaline"],
        ["Referral", "Drip and ship; never wait for a response"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From door to needle",
        caption: "Aim for under 60 minutes, ideally 30",
        steps: [
          { label: "Sudden focal deficit", detail: "Last known well, NIHSS, weight, anticoagulants" },
          { label: "Capillary glucose", detail: "Correct if under 70 mg/dL and re-examine", tone: "warn" },
          { label: "Non-contrast CT with CT angiography", detail: "Within 20-25 minutes of arrival" },
          { label: "Blood on CT?", detail: "Yes: haemorrhage pathway. No: continue", tone: "decision" },
          { label: "Disabling and under 4.5 h?", detail: "Non-disabling: dual antiplatelet therapy", tone: "decision" },
          { label: "BP under 185/110", detail: "Labetalol 10-20 mg IV or nicardipine 5-15 mg/h" },
          { label: "Tenecteplase bolus or alteplase", detail: "0.25 mg/kg (India label 0.2) or 0.9 mg/kg", tone: "good" },
          { label: "Large clot: thrombectomy now", detail: "Do not wait for a drug response", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "The 24 hours after lysis",
        steps: [
          { label: "0-2 hours: check every 15 minutes", detail: "BP under 180/105, GCS, tongue" },
          { label: "2-8 hours: check every 30 minutes", detail: "Nil by mouth until swallow screen" },
          { label: "8-24 hours: check hourly", detail: "Glucose 140-180 mg/dL, pneumatic compression" },
          { label: "Headache, vomiting or falling GCS", detail: "Stop drug, urgent CT, cryoprecipitate 10 units", tone: "warn" },
          { label: "24 hours: repeat CT or MRI", detail: "No bleed: start aspirin 150-300 mg", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Tenecteplase and alteplase",
        columns: ["Feature", "Tenecteplase", "Alteplase"],
        rows: [
          ["Dose", "0.25 mg/kg, max 25 mg", "0.9 mg/kg, max 90 mg"],
          ["Method", "Single bolus", "10% bolus, 90% over 60 min"],
          ["Half-life", "About 20 min", "About 5 min"],
          ["Transfer", "Easy: no infusion running", "Needs a pump in the ambulance"],
          ["India", "Licensed stroke dose 0.2 mg/kg", "Standard 0.9 mg/kg"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Lysis** dissolves the clot; **thrombectomy** pulls it out through a catheter.",
            "The aim is to save the **penumbra**, not the dead core.",
            "About **1.9 million neurons** die each minute in a large stroke.",
            "Lysis reduces **disability**, not early death.",
            "The clock starts at **last known well**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**0-4.5 hours**: lysis after plain CT.",
            "**4.5-9 hours or wake-up**: lysis only with MRI or perfusion mismatch.",
            "**Up to 24 hours**: lysis only in selected patients who cannot get thrombectomy.",
            "**0-6 hours**: thrombectomy for ICA or M1 clot with ASPECTS 3-10.",
            "**6-24 hours**: thrombectomy in selected patients, and for basilar clot.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Disabling** means it stops work, walking, eating or talking.",
            "**Aphasia or hemianopia** alone can be disabling with a low NIHSS.",
            "Gaze deviation, neglect or aphasia with arm weakness suggests a **large-vessel clot**.",
            "Drowsiness with diplopia or quadriparesis suggests **basilar occlusion**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Only **glucose and plain CT** are essential before lysis in most patients.",
            "Add **CT angiography** from arch to vertex in the same sitting.",
            "**ASPECTS** starts at 10; subtract 1 for each affected region.",
            "Wait for platelets and INR only if a **bleeding tendency** is suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Bring BP **under 185/110** with labetalol or nicardipine.",
            "**Tenecteplase 0.25 mg/kg** bolus, maximum 25 mg.",
            "The Indian licensed stroke dose is **0.2 mg/kg**; follow the label and protocol.",
            "**Alteplase 0.9 mg/kg**, maximum 90 mg, 10% as bolus.",
            "**Non-disabling** stroke: dual antiplatelet therapy, not lysis.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Give lysis and arrange **thrombectomy together**.",
            "Never wait to see if the drug works.",
            "Basilar clot: treat within **24 hours** if NIHSS is 10 or more.",
            "Distal and non-dominant M2 clots showed **no benefit** from thrombectomy.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Keep BP **under 180/105** for 24 hours.",
            "Check every **15 minutes for 2 hours**, then every 30 minutes for 6 hours, then hourly.",
            "**No antithrombotic for 24 hours**; repeat the scan before aspirin.",
            "Swallow screen before any food, drink or tablet.",
            "Do not push systolic BP **under 140**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Headache, vomiting or falling GCS means **brain haemorrhage** until CT.",
            "Give **cryoprecipitate 10 units**; aim for fibrinogen of at least 150 mg/dL.",
            "Tongue swelling is **angio-oedema**, commoner with ACE inhibitors.",
            "Large MCA stroke with drowsiness: refer for **hemicraniectomy within 48 hours**.",
            "Never lyse with **aortic dissection or endocarditis**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "At the clinic: no aspirin, no BP lowering, send with a **timed note**.",
            "**Spoke** gives lysis; **hub** gives advice and thrombectomy.",
            "Himachal Pradesh runs 2 hubs and **17 spokes** with free tenecteplase.",
            "Aim for **door-in-door-out within 90 minutes**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "AHA/ASA **2026** replaced the 2018 and 2019 documents.",
            "**DOAC within 48 hours** is now a relative contraindication.",
            "Children from 28 days may be considered for **alteplase** at expert centres.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tenecteplase", "0.25 mg/kg IV, max 25 mg (India label 0.2 mg/kg)", "Single bolus", "Brain bleed, angio-oedema"],
            ["Alteplase", "0.9 mg/kg IV, max 90 mg", "10% bolus, rest over 60 min", "Stop if headache or low GCS"],
            ["Labetalol", "10-20 mg IV", "Repeat once", "Asthma, heart block"],
            ["Nicardipine", "5-15 mg/h IV", "Titrate every 5-15 min", "Tachycardia"],
            ["Cryoprecipitate", "10 units IV", "Until fibrinogen 150 mg/dL or more", "Transfusion reaction"],
            ["Aspirin", "150-300 mg", "From 24 h after lysis", "Only after clear scan"],
          ],
        },
        {
          heading: "Contraindications by grade",
          columns: ["Grade", "Examples", "Action"],
          rows: [
            ["Absolute", "Blood on CT, endocarditis, aortic dissection, intra-axial tumour", "No lysis"],
            ["Relative", "DOAC within 48 h, stroke within 3 months, recent surgery or GI bleed", "Discuss with hub"],
            ["Correctable", "BP over 185/110, low glucose", "Correct and re-check"],
            ["Not a bar", "Age over 80, aspirin use, INR 1.7 or less", "Treat"],
          ],
        },
        {
          heading: "BP numbers",
          columns: ["Situation", "Limit"],
          rows: [
            ["Before lysis or thrombectomy", "Under 185/110"],
            ["24 h after", "Under 180/105"],
            ["No reperfusion", "Treat only over 220/120"],
          ],
        },
      ],
      remember: [
        "**185 before, 180 after, 220 if neither.**",
        "**Glucose, CT, needle** - in that order.",
        "Tenecteplase is one push; alteplase is **10% then 90%**.",
        "**Drip and ship**, do not drip and wait.",
        "**24 hours**: no antithrombotic, then scan, then aspirin.",
        "**ACE inhibitor plus lysis**: watch the tongue.",
        "Wake-up stroke: the clock starts at **bedtime**.",
      ],
    },
  },
};

export default revision;
