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
"neurology-stroke-young": {
    checked: "2026-12",
    updated: [
      "AHA scientific statement 2024: antithrombotic for at least 3-6 months in cervical dissection",
      "ACR/EULAR 2023: new antiphospholipid syndrome classification criteria",
      "SCOPE pooled analysis: PASCAL grade decides who gains from PFO closure",
    ],
    master: {
      heading: "Stroke in the young in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Stroke at about 18-45 years; state your cut-off"],
        ["Indian share", "About 10-30% of hospital strokes, not a national figure"],
        ["Five boxes", "Heart, artery, blood, veins, genes; drugs in all"],
        ["Ask", "Neck pain, fever, breathlessness, miscarriage, puerperium, pill, drugs"],
        ["Examine", "All pulses, both arm BP, murmur, Horner, livedo, fundus"],
        ["Tier 1", "CT with CTA, MRI, ECG, echo, CBC, ESR, HIV, VDRL"],
        ["Tier 2", "Bubble echo, APLA, homocysteine with B12, ANA"],
        ["Tier 3", "CSF, angiography, gene tests, thrombophilia on a clue"],
        ["Rheumatic MS", "Warfarin INR 2-3, penicillin, valvotomy; no DOAC"],
        ["Dissection", "Antiplatelet or anticoagulant for 3-6 months, re-image"],
        ["APS", "Repeat antibodies at 12 weeks; warfarin INR 2-3"],
        ["PFO", "Close if probable or possible cause, not if unlikely"],
        ["After", "No oestrogen, plan pregnancy, work, mood, UDID"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Finding the cause",
        steps: [
          { label: "Young adult with focal deficit", detail: "Glucose, CT with CTA; treat as any acute stroke" },
          { label: "Headache, seizure, puerperium or pill?", detail: "Yes: MR or CT venography now", tone: "decision" },
          { label: "Fever or murmur?", detail: "Blood cultures and echo; no lysis if endocarditis", tone: "warn" },
          { label: "Tier 1 for all", detail: "MRI, ECG, echo, ESR, lipids, HbA1c, HIV, VDRL" },
          { label: "Cause found?", detail: "Yes: treat it. No: go to tier 2", tone: "decision" },
          { label: "Tier 2", detail: "Bubble echo, APLA, homocysteine with B12, ANA" },
          { label: "Tier 3 on a clue only", detail: "CSF, angiography, gene tests, thrombophilia" },
        ],
      },
      {
        kind: "branch",
        heading: "Treatment by cause",
        root: "Young stroke with a cause",
        arms: [
          { label: "Heart", steps: ["Rheumatic MS: warfarin INR 2-3", "Endocarditis: antibiotics, surgery", "PFO: closure if probable or possible"] },
          { label: "Artery", steps: ["Dissection: antithrombotic 3-6 months", "Vasculitis: exclude TB, then steroid", "Moyamoya: bypass surgery"] },
          { label: "Blood", steps: ["APS: warfarin INR 2-3", "Sickle: exchange transfusion, HbS under 30%", "B12 deficiency: B12 plus folic acid"] },
          { label: "Veins", steps: ["Enoxaparin 1 mg/kg twice daily", "Then an oral anticoagulant", "Avoid oestrogen"] },
        ],
      },
      {
        kind: "compare",
        heading: "Four causes that present with headache",
        columns: ["Feature", "Dissection", "Venous clot", "RCVS"],
        rows: [
          ["Headache", "One-sided neck or eye pain", "Progressive over days", "Repeated thunderclap"],
          ["Clue", "Partial Horner", "Papilloedema, seizure", "Postpartum, vasoactive drug"],
          ["Test", "CTA or fat-suppressed MRI", "MR or CT venography", "CTA, repeat at 12 weeks"],
          ["Treatment", "Antithrombotic 3-6 months", "Enoxaparin", "Stop trigger, nimodipine"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Stroke at about **18-45 years**; some studies use 50.",
            "About **10-30%** of strokes in Indian hospital series are in the young.",
            "**No cause is found** in about one-third.",
            "Ordinary risk factors such as **hypertension and smoking** are still common.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Heart**: rheumatic mitral stenosis, endocarditis, cardiomyopathy, PFO.",
            "**Artery**: dissection, vasculitis, TB or syphilis, moyamoya, RCVS.",
            "**Blood**: antiphospholipid syndrome, sickle cell disease.",
            "**Veins**: cerebral venous thrombosis after delivery or on the pill.",
            "**Genes and metabolism**: homocystinuria, Fabry disease, CADASIL, MELAS.",
            "**Drugs**: tobacco, alcohol binge, cocaine, amphetamine, cannabis.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Neck pain** in recent days suggests dissection.",
            "**Miscarriage or low platelets** suggests antiphospholipid syndrome.",
            "**Headache with seizure** suggests venous thrombosis.",
            "**Fever with a murmur** suggests endocarditis.",
            "**Repeated thunderclap headache** suggests RCVS.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Feel **all pulses** and measure BP in **both arms**.",
            "**Partial Horner** with neck pain is carotid dissection.",
            "Listen for the **mid-diastolic murmur** with the patient on the left side.",
            "Look for **livedo, splinters, oral ulcers and angiokeratoma**.",
            "Check the fundus for **papilloedema**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Tier 1**: CT with CTA, MRI, ECG, echo, ESR, lipids, HbA1c, HIV, VDRL.",
            "**Tier 2**: bubble echo, antiphospholipid antibodies, homocysteine with B12, ANA.",
            "**Tier 3**: CSF, angiography and gene tests only with a clue.",
            "Repeat positive antiphospholipid tests after **12 weeks**.",
            "Protein C and S on day 1 are **often falsely low**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Lysis and thrombectomy follow the **usual adult criteria**.",
            "Give **aspirin** until the cause is known, if there is no bleed.",
            "Rheumatic mitral stenosis with AF: **warfarin INR 2-3**, never a DOAC.",
            "Dissection: antiplatelet or anticoagulant for **3-6 months**.",
            "Venous thrombosis: **enoxaparin 1 mg/kg twice daily**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Arterial antiphospholipid syndrome: **warfarin**, and avoid DOACs.",
            "**PFO closure** cuts recurrent stroke when the PFO is a probable or possible cause.",
            "Do not close a PFO graded **unlikely**; it adds atrial fibrillation.",
            "Vasculitis: exclude **TB and syphilis**, then steroid with cyclophosphamide.",
            "High homocysteine: give **B12 with folic acid**; proof of fewer strokes is weak.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: think of eclampsia, venous clot, RCVS and cardiomyopathy.",
            "**Contraception**: no oestrogen; use copper IUD or a progestogen-only method.",
            "**Sickle disease**: exchange transfusion to HbS under 30%.",
            "**Children**: heart disease, moyamoya, varicella, TB meningitis.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Young brains swell with no spare space: watch for **malignant MCA oedema**.",
            "**Absent pulse with deficit**: aortic dissection or Takayasu arteritis.",
            "Endocarditis with stroke: **no lysis**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Admit **every** young stroke or TIA.",
            "Review at 2 weeks, 6 weeks and 3 months, then every 6 months.",
            "Ask about **work, driving, mood, sex and money**.",
            "Prevent it: rheumatic prophylaxis, tobacco control, BP checks from **age 18**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Aspirin", "75-150 mg oral daily", "Long term; 3-6 months or more in dissection", "GI bleeding"],
            ["Warfarin", "5 mg oral start, INR 2-3", "Lifelong in rheumatic AF or APS", "Bleeding, teratogenic"],
            ["Enoxaparin", "1 mg/kg SC twice daily", "Until oral drug is stable", "Reduce in CKD"],
            ["Benzathine penicillin", "1.2 million units IM", "Every 3-4 weeks", "Anaphylaxis"],
            ["Folic acid plus B12", "5 mg oral plus 1000 micrograms", "Load, then maintain", "Never folic acid alone"],
          ],
        },
        {
          heading: "Clue, cause, test",
          columns: ["Clue", "Cause", "Test"],
          rows: [
            ["Neck pain, partial Horner", "Dissection", "CTA or fat-suppressed MRI"],
            ["Breathless, murmur, AF", "Rheumatic mitral stenosis", "Echo"],
            ["Miscarriage, long aPTT", "Antiphospholipid syndrome", "Three antibodies, twice"],
            ["Seizure, puerperium", "Venous thrombosis", "MR venography"],
            ["Missing pulse, high ESR", "Takayasu arteritis", "CT or MR angiography"],
            ["TIA on hyperventilation", "Moyamoya", "MRA"],
          ],
        },
        {
          heading: "PFO by PASCAL grade",
          columns: ["Grade", "Closure"],
          rows: [
            ["Probable", "Yes, net benefit"],
            ["Possible", "Yes, net benefit in most"],
            ["Unlikely", "No, more AF without fewer strokes"],
          ],
        },
      ],
      remember: [
        "**Heart, artery, blood, veins, genes** - five boxes.",
        "**Painful Horner** is carotid dissection.",
        "**Long aPTT with clots** is antiphospholipid syndrome.",
        "**No DOAC** in rheumatic mitral stenosis or arterial APS.",
        "**One in four** healthy people has a PFO.",
        "**TB and syphilis before steroids.**",
        "**Echo and pulses** find the Indian causes.",
      ],
    },
  },
"neurology-dysphagia-spasticity-stroke": {
    checked: "2026-12",
    updated: [
      "ESO/ESSD 2021: screen every stroke patient before any food, fluid or tablet",
      "NICE NG236 2023: new recommendations on shoulder pain and spasticity",
      "Cochrane 2021: SSRIs do not improve recovery in people without depression",
      "Journal of Pain 2025: amitriptyline and duloxetine best supported in central post-stroke pain",
    ],
    master: {
      heading: "After stroke: the six S check",
      columns: ["Heading", "What to write"],
      rows: [
        ["Six S", "Swallow, spasm, shoulder, sensation, sadness, sphincter"],
        ["Swallow screen", "Upright and alert: teaspoons, then 90 mL water"],
        ["Fail signs", "Cough, wet voice, drooling, breathlessness"],
        ["Feeding", "Upright, IDDSI texture, mouth care, stay up 30 min"],
        ["Tube", "Nasogastric if unsafe; PEG beyond about 4 weeks"],
        ["Spasticity grade", "Modified Ashworth 0, 1, 1+, 2, 3, 4"],
        ["Focal spasticity", "Botulinum toxin, max 400 units in 3 months"],
        ["General spasticity", "Baclofen 5 mg three times daily, max 80 mg/day"],
        ["Shoulder", "Support arm, never pull, treat the cause"],
        ["Central pain", "Amitriptyline 10 mg at night or duloxetine 30-60 mg"],
        ["Depression", "PHQ-9 of 10 or more: sertraline plus talking therapy"],
        ["Bladder", "Catheter out early, residual, timed voiding"],
        ["Caregiver", "Teach by showing; check their own stress"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Swallow screen before anything by mouth",
        steps: [
          { label: "New stroke: nil by mouth", detail: "Includes tablets", tone: "warn" },
          { label: "Alert and able to sit up?", detail: "No: keep nil by mouth and recheck", tone: "decision" },
          { label: "3 teaspoons, then 90 mL water", detail: "Ask the patient to speak after one minute" },
          { label: "Cough, wet voice or drooling?", detail: "Any sign is a fail; stop", tone: "decision" },
          { label: "Pass: normal or soft diet", detail: "Watch the first meal", tone: "good" },
          { label: "Fail: therapist, FEES or videofluoroscopy", detail: "Nasogastric tube; repeat screen daily", tone: "warn" },
          { label: "Still unsafe beyond 4 weeks", detail: "Discuss PEG and goals of care" },
        ],
      },
      {
        kind: "ladder",
        heading: "Spasticity ladder",
        steps: [
          { label: "Find triggers", detail: "Urine infection, constipation, sore, pain, tight splint" },
          { label: "Position, stretch, splint", detail: "Daily, taught to the caregiver" },
          { label: "Focal: botulinum toxin A", detail: "Up to 400 units in 3 months, then stretch", tone: "good" },
          { label: "General: baclofen or tizanidine", detail: "5 mg three times daily, or 2 mg at night" },
          { label: "Resistant: specialist centre", detail: "Phenol block, intrathecal baclofen, tendon release" },
          { label: "Never stop baclofen suddenly", detail: "Fever, rigidity, hallucinations, seizures", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Painful arm after stroke",
        root: "Examine passive movement, tone, skin and sensation",
        arms: [
          { label: "Flaccid with a gap", steps: ["Subluxation", "Support arm and stimulate muscle"] },
          { label: "Stiff external rotation", steps: ["Capsulitis", "Gentle movement, steroid injection"] },
          { label: "Tight and pulled in", steps: ["Spasticity", "Botulinum toxin, stretching"] },
          { label: "Swollen, sweaty hand", steps: ["Complex regional pain syndrome", "Early movement, short prednisolone course"] },
          { label: "Burning, cold hurts", steps: ["Central post-stroke pain", "Amitriptyline or duloxetine"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Dysphagia** affects more than half of acute stroke patients.",
            "**Shoulder pain** affects 22-47%.",
            "**Depression** affects about one in three in the first year.",
            "Use the **six S check**: swallow, spasm, shoulder, sensation, sadness, sphincter.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Silent aspiration**: throat sensation is lost, so there is no cough.",
            "**Spasticity**: lost inhibition from the brain leaves the stretch reflex overactive.",
            "**Contracture**: the muscle itself shortens, and drugs cannot reverse it.",
            "**Central pain**: damage to the spinothalamic pathway.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Sit the patient up; give teaspoons, then **90 mL water**.",
            "Cough, **wet voice** or drooling means fail.",
            "The **gag reflex** does not prove a safe swallow.",
            "**Fast stretch** finds spasticity; slow stretch finds contracture.",
            "Check the shoulder for a gap, stiffness, swelling and **sensory loss**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**FEES or videofluoroscopy** after a failed screen.",
            "Confirm tube position by **pH 5.5 or below** or X-ray.",
            "Measure **post-void residual**; over 100-150 mL is high.",
            "**PHQ-9 of 10 or more** needs full assessment.",
            "X-ray a very painful shoulder after a **fall**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Swallowing**: upright, right texture, small spoonfuls, mouth care, upright for 30 minutes.",
            "**Thickened fluids** may cut aspiration but leave residue and reduce drinking.",
            "**Spasticity**: remove triggers, stretch and splint.",
            "**Shoulder**: support the arm and never pull it; give paracetamol.",
            "**Central pain**: amitriptyline 10 mg at night or duloxetine 30 mg daily.",
            "**Depression**: sertraline 25-50 mg daily plus talking therapy.",
            "**Bladder**: timed toilet visits every 2-3 hours.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Nasogastric tube** if swallowing is unsafe; PEG beyond about 4 weeks.",
            "**Focal spasticity**: botulinum toxin, up to 400 units in 3 months.",
            "**General spasticity**: baclofen 5 mg three times daily, maximum 80 mg a day.",
            "**Spastic shoulder**: botulinum toxin; capsulitis: steroid injection.",
            "**Retention**: clean intermittent catheterisation every 4-6 hours.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**CKD**: baclofen can cause coma; reduce or avoid.",
            "**Elderly**: half doses, one sedating drug at a time.",
            "**Aphasia**: use an observer mood scale and watch the face for pain.",
            "**Diabetes**: stop short-acting insulin if the tube feed stops.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Fever and fast breathing after feeds: **aspiration pneumonia**.",
            "Fever, rigidity and seizure after missed tablets: **baclofen withdrawal**.",
            "Ask about **suicidal thoughts** every time mood is low.",
            "Swollen arm or calf: exclude **DVT**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **2 weeks, 6 weeks, 3 months and 6 months**.",
            "Refer for repeated pneumonia, focal spasticity, resistant pain or **suicidal thoughts**.",
            "Teach the caregiver by **showing**, then ask them to repeat it.",
            "Help with the **UDID** certificate; give Tele-MANAS 14416 for distress.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESO/ESSD 2021**: nothing by mouth until the swallow screen is passed.",
            "**Cochrane 2021**: do not give SSRIs just to help recovery.",
            "**NICE NG236 2023** updated shoulder pain and spasticity care.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Baclofen", "5 mg oral three times daily, max 80 mg/day", "Titrate every 3 days; taper to stop", "Drowsiness; CKD; withdrawal seizures"],
            ["Tizanidine", "2 mg oral at night, max 36 mg/day", "Titrate slowly", "Low BP, liver; no ciprofloxacin"],
            ["OnabotulinumtoxinA", "IM, up to 400 units in total", "Repeat after 3 months or more", "Weakness, dysphagia"],
            ["Amitriptyline", "10-75 mg oral at night", "Review at 8 weeks", "Retention, falls, arrhythmia"],
            ["Duloxetine", "30-60 mg oral daily", "Review at 8 weeks", "Nausea, BP rise"],
            ["Sertraline", "25-50 mg oral daily, max 200 mg", "About 6 months after recovery", "Low sodium, bleeding"],
          ],
        },
        {
          heading: "Modified Ashworth scale",
          columns: ["Grade", "Finding"],
          rows: [
            ["0", "Normal tone"],
            ["1", "Catch, or resistance at end of range"],
            ["1+", "Catch, then resistance in under half the range"],
            ["2", "Resistance through most of the range"],
            ["3", "Passive movement difficult"],
            ["4", "Rigid"],
          ],
        },
        {
          heading: "Low mood look-alikes",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Depression", "Sad or no interest for 2 weeks", "PHQ-9, SSRI, talking therapy"],
            ["Apathy", "No drive, not sad", "Structured activity"],
            ["Emotionalism", "Sudden crying, mood normal between", "Explain; low-dose SSRI"],
            ["Delirium", "Sudden and fluctuating", "Find the cause"],
          ],
        },
      ],
      remember: [
        "**Six S**: swallow, spasm, shoulder, sensation, sadness, sphincter.",
        "**Tablets are food** until the swallow screen is passed.",
        "**Focal is botulinum, general is baclofen.**",
        "**Never pull the arm; never stop baclofen suddenly.**",
        "**Worse spasm**: check bladder, bowel and skin.",
        "**Burning where numb** is central pain.",
        "**SSRI for mood, not for movement.**",
      ],
    },
  },
};

export default revision;
