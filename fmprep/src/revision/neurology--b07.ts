import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-cerebral-venous-thrombosis": {
    checked: "2026-10",
    updated: [
      "AHA Scientific Statement on CVT (Stroke 2024): MRI/MRV or CTV for diagnosis, LMWH even with haemorrhage, DOACs reasonable after acute phase.",
      "ACTION-CVT (Neurology 2022): DOACs had similar recurrence and fewer major bleeds than warfarin.",
      "RE-SPECT CVT (JAMA Neurology 2019): dabigatran 150 mg bd as safe as warfarin.",
      "TO-ACT (JAMA Neurology 2020): endovascular treatment gave no benefit; reserved for deterioration despite anticoagulation.",
      "VITT management (AHA 2024): IVIG and non-heparin anticoagulant; no heparin or platelets.",
      "ESO/EAN guideline 2017 remains the European standard: LMWH over UFH, no steroids, no routine antiseizure prophylaxis.",
    ],
    master: {
      heading: "Master revision table - cerebral venous thrombosis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Thrombosis of **dural venous sinuses and/or cerebral veins**; **0.5-1% of strokes**; 1.3-1.6 per 100,000 a year"],
        ["Who", "**75% women**, median age 37; India: **puerperal CVT**, 10-20% of strokes in the young"],
        ["Causes", "**Puerperium**, pregnancy, **OCP**, thrombophilia, **APS**, anaemia, dehydration, otomastoiditis, TB meningitis, cancer, VITT"],
        ["Mechanism", "Venous back-pressure gives **oedema, venous infarct, haemorrhage**; blocked arachnoid granulations give **raised ICP**"],
        ["Sites", "**Transverse 86%**, superior sagittal 62%, straight 18%, deep 11% (ISCVT)"],
        ["Features", "**Headache 90%** (progressive), **seizures 40%**, focal deficit 40%, papilloedema, VI palsy, encephalopathy"],
        ["Imaging", "NCCT: **cord sign, dense triangle** (normal in 30%); CECT: **empty delta**; **MRI + MRV** or CTV confirms"],
        ["D-dimer", "**Cannot exclude** CVT - false negative about 10%"],
        ["Acute treatment", "**Enoxaparin 1 mg/kg SC 12-hourly even with haemorrhage**; UFH if surgery likely or CrCl under 30"],
        ["Maintenance", "**Warfarin INR 2-3** or **dabigatran 150 mg bd**; 3-12 months provoked, indefinite if recurrent or severe thrombophilia"],
        ["Do not", "**No steroids**, no routine antiseizure prophylaxis, no routine thrombectomy, no DOAC in pregnancy or APS"],
        ["Severe", "Mannitol bridge, **decompressive craniectomy** for herniation"],
        ["Pregnancy", "LMWH throughout, **6 weeks postpartum**, total 6 months; future pregnancy with prophylactic LMWH"],
        ["Prognosis", "About **80% recover**; mortality about 8%; worse: male, over 37, coma, deep CVT, haemorrhage, infection, cancer"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected CVT - diagnostic pathway",
        steps: [
          { label: "Young or postpartum woman with progressive headache", detail: "Plus seizure, focal sign, papilloedema or drowsiness", tone: "neutral" },
          { label: "Same-day referral to a CT/MRI centre", detail: "Glucose, head up 30 degrees, treat seizures", tone: "warn" },
          { label: "Non-contrast CT", detail: "Cord sign, dense triangle, haemorrhagic infarct; normal in 30%", tone: "decision" },
          { label: "MRV or CT venography", detail: "Sinus filling defect confirms; SWI for cortical veins", tone: "decision" },
          { label: "Bloods before heparin", detail: "Platelets, PT/aPTT, renal function, pregnancy test, APS antibodies", tone: "neutral" },
          { label: "Diagnosis confirmed: start LMWH", detail: "Enoxaparin 1 mg/kg SC 12-hourly, even with haemorrhage", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder in CVT",
        steps: [
          { label: "Anticoagulation for all", detail: "LMWH 5-15 days, then warfarin INR 2-3 or dabigatran 150 mg bd", tone: "good" },
          { label: "Treat seizures and raised ICP", detail: "Levetiracetam; acetazolamide 250-500 mg bd; therapeutic LP for vision", tone: "neutral" },
          { label: "Osmotherapy as a bridge", detail: "Mannitol 20% 0.25-1 g/kg IV", tone: "decision" },
          { label: "Deterioration despite anticoagulation", detail: "Endovascular thrombectomy at expert centre only", tone: "warn" },
          { label: "Impending herniation", detail: "Decompressive hemicraniectomy - life-saving", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "CVT versus arterial ischaemic stroke",
        columns: ["Feature", "CVT", "Arterial stroke"],
        rows: [
          ["Patient", "Young woman, postpartum, OCP", "Older, vascular risk factors"],
          ["Onset", "Gradual over days", "Sudden, maximal at onset"],
          ["Headache and seizures", "Headache 90%, seizures 40%", "Headache uncommon, seizures under 5%"],
          ["Imaging", "Crosses arterial territories, haemorrhagic, bilateral", "One arterial territory"],
          ["Treatment", "Anticoagulation even with bleed", "Thrombolysis or thrombectomy, antiplatelets"],
          ["Outcome", "About 80% recover well", "More disability"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**CVT** is a clot in the dural venous sinuses or cerebral veins.",
            "It causes **0.5-1% of strokes** and mainly affects young women.",
            "About **75%** are women; median age is about 37 years.",
            "In India the **puerperium** is the commonest setting, often 1-3 weeks after delivery.",
            "About **80% recover well**; overall mortality is about 8%.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Hormonal**: pregnancy, puerperium, combined oral contraceptives, HRT.",
            "**Thrombophilia**: factor V Leiden, prothrombin mutation, protein C, S or antithrombin deficiency, APS.",
            "**Local**: otitis media, mastoiditis, sinusitis, meningitis including TB, head injury.",
            "**Systemic**: anaemia, dehydration, cancer, myeloproliferative disease, Behcet, nephrotic syndrome.",
            "**VITT** after adenoviral COVID vaccine: CVT with low platelets.",
            "More than one risk factor is present in about 40%.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Blocked veins raise venous pressure, causing **oedema, venous infarct and haemorrhage**.",
            "Blocked sinuses stop CSF absorption, causing **raised intracranial pressure**.",
            "Venous infarcts **cross arterial territories** and are often bilateral and haemorrhagic.",
            "The bleed comes from back-pressure, so **heparin is still given**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Headache in 90%**, usually progressive over days; thunderclap in about 10%.",
            "**Seizures in 40%**, much commoner than in arterial stroke.",
            "Focal deficit, **papilloedema**, VI nerve palsy, confusion or coma.",
            "**Transverse sinus** is the commonest site (86%), then superior sagittal (62%).",
            "**Cavernous sinus**: fever, proptosis, chemosis, painful ophthalmoplegia after facial infection.",
            "Deep vein thrombosis gives drowsiness and coma, the worst outlook.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Plain CT**: cord sign, dense triangle sign; normal in about 30%.",
            "**Contrast CT**: empty delta sign in the superior sagittal sinus.",
            "**MRI with MR venography** is the test of choice; CT venography is equally good.",
            "**D-dimer cannot exclude CVT**; false negatives occur in about 10%.",
            "Check **platelets** before heparin; test for antiphospholipid antibodies.",
            "Inherited thrombophilia tests are unreliable during acute phase and anticoagulation.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Start **LMWH enoxaparin 1 mg/kg SC 12-hourly** as soon as diagnosis is confirmed.",
            "Give heparin **even if there is haemorrhage**.",
            "Use **UFH** if surgery is likely or creatinine clearance is under 30.",
            "Treat seizures with **levetiracetam**; no prophylaxis in patients without seizures.",
            "Raised ICP: head up, **mannitol** bridge, acetazolamide; **craniectomy** for herniation.",
            "**No steroids**; thrombectomy only if worsening despite anticoagulation.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Switch to **warfarin (INR 2-3)** or **dabigatran 150 mg bd** after 5-15 days.",
            "Treat **3-12 months** if provoked by a transient factor.",
            "Treat **indefinitely** if recurrent CVT or severe thrombophilia.",
            "Use **warfarin in APS**; DOACs raise recurrence there.",
            "**Stop oestrogen for life**; offer IUCD or progestogen-only methods.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: LMWH throughout and 6 weeks postpartum, at least 6 months in total.",
            "**Breastfeeding**: LMWH and warfarin are safe; avoid DOACs.",
            "**Future pregnancy** is allowed, with prophylactic LMWH antenatally and postpartum.",
            "**VITT**: IVIG 1 g/kg for 2 days, non-heparin anticoagulant, no platelets.",
            "**Septic CVT**: antibiotics and ENT source control as well.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer every suspected CVT the **same day** to a centre with venous imaging.",
            "Repeat **MRV or CTV at 3-6 months**, or sooner if symptoms return.",
            "Check **visual fields and acuity** while papilloedema persists.",
            "Monitor INR on warfarin; renal function and blood count on DOACs.",
            "Screen for **headache, fatigue, depression and cognitive problems** at follow-up.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA 2024 statement** replaced the 2011 statement and accepts DOACs after the acute phase.",
            "**ACTION-CVT 2022**: DOACs had fewer major bleeds than warfarin.",
            "**TO-ACT 2020**: routine thrombectomy gave no benefit.",
            "**VITT** is now a recognised CVT subtype needing non-heparin treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in CVT",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Enoxaparin", "1 mg/kg SC 12-hourly", "5-15 days acute; whole pregnancy plus 6 weeks", "Bleeding, HIT; adjust if CrCl under 30"],
            ["Unfractionated heparin", "IV infusion, aPTT 1.5-2.5 times control", "If surgery likely or severe CKD", "Bleeding, HIT; protamine reverses"],
            ["Warfarin", "Orally, adjusted to INR 2-3", "3-12 months or indefinite", "Bleeding, interactions, teratogenic; drug of choice in APS"],
            ["Dabigatran", "150 mg orally twice daily", "3-12 months", "Not in pregnancy, APS or CrCl under 30"],
            ["Levetiracetam", "40-60 mg/kg IV load; 500-1500 mg bd", "Only after seizures; review at 6-12 months", "Mood change, irritability"],
            ["Acetazolamide", "250-500 mg orally bd", "Weeks, for threatened vision", "Paraesthesia, acidosis, renal stones"],
          ],
        },
        {
          heading: "Postpartum headache - what else it could be",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["CVT", "Progressive headache, seizure, papilloedema", "MRV or CTV"],
            ["Eclampsia", "High BP, proteinuria", "BP, urine protein"],
            ["PRES", "Cortical blindness, high BP", "MRI posterior oedema"],
            ["RCVS", "Recurrent thunderclap headaches", "CTA/MRA beading"],
            ["Postdural puncture headache", "Better lying flat", "Clinical"],
            ["SAH", "Thunderclap, neck stiffness", "CT, LP"],
          ],
        },
        {
          heading: "Imaging signs of CVT",
          columns: ["Sign", "Modality", "Meaning"],
          rows: [
            ["Cord sign", "Plain CT", "Hyperdense thrombosed cortical vein"],
            ["Dense triangle sign", "Plain CT", "Hyperdense clot in superior sagittal sinus"],
            ["Empty delta sign", "Contrast CT", "Filling defect with enhancing sinus walls"],
            ["Absent flow", "MR venography", "Occluded sinus"],
            ["Blooming", "SWI or T2* MRI", "Clot in sinus or cortical vein"],
          ],
        },
      ],
      remember: [
        "**Young woman + headache + seizure + bleed** across arterial territories = CVT.",
        "**Heparin even with haemorrhage** - the most tested fact.",
        "**Normal CT and normal D-dimer do not exclude CVT.**",
        "**Empty delta** on contrast CT; **cord sign** on plain CT.",
        "No **IIH** label without venous imaging.",
        "No **steroids**, no routine prophylaxis, no routine thrombectomy.",
        "After CVT: **no oestrogen ever**; future pregnancy with prophylactic LMWH.",
      ],
    },
  },
};

export default revision;
