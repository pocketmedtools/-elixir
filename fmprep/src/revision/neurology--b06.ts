import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-neuropathic-pain": {
    checked: "2026-10",
    updated: [
      "NeuPSIG revised recommendations, Lancet Neurology 2025: TCAs, SNRIs, gabapentinoids first line; topical lidocaine and capsaicin 8% second line; botulinum toxin A and opioids (including tramadol) third line.",
      "ADA Standards of Care 2025: gabapentinoids, SNRIs, TCAs and sodium-channel blockers as initial PDPN drugs; capsaicin 8% patch approved for PDPN of feet.",
      "OPTION-DM (Lancet 2022): combination of two first-line classes for partial responders.",
      "AGS Beers Criteria 2023: avoid amitriptyline in older adults; avoid gabapentinoid plus opioid.",
      "ACIP 2022 recombinant zoster vaccine for immunocompromised adults 19 or older; RZV marketed in India 2023.",
    ],
    master: {
      heading: "Master revision table - neuropathic pain",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Pain caused by a lesion or disease of the somatosensory nervous system** (IASP 2011); peripheral or central"],
        ["Burden", "**7-10%** of population; PDPN in about **1 in 5 diabetics**; India **101 million diabetics** (ICMR-INDIAB 2023), neuropathy **26.1%** (CURES)"],
        ["Causes", "Diabetes, **zoster (PHN)**, radiculopathy, leprosy, B12, alcohol, INH, chemotherapy, HIV, stroke, cord injury, MS"],
        ["Mechanism", "**Nav1.7/1.8** ectopic firing, **TRPV1**, NMDA **wind-up**, **alpha-2-delta** up-regulation, loss of **descending inhibition**"],
        ["Features", "Burning, shooting, electric; **allodynia**, hyperalgesia; sensory loss in the **same territory**"],
        ["Screening", "**DN4 4 or more of 10**; LANSS 12 or more; painDETECT 19 or more; NeuPSIG possible/probable/definite"],
        ["Investigations", "HbA1c, **B12**, TSH, eGFR, LFT; NCS if atypical; **skin biopsy** for small fibre; ECG before TCA"],
        ["First line", "**Pregabalin** 75-300 mg bd, **gabapentin** 1800-3600 mg/day, **duloxetine** 60 mg, **amitriptyline** 10-75 mg nocte"],
        ["Partial response", "**Add** a second first-line class (OPTION-DM 2022), do not switch"],
        ["Second line", "**Lidocaine 5% plaster** 12 h on/off; **capsaicin 8% patch** every 3 months"],
        ["Third line", "Tramadol, strong opioids, **botulinum toxin A**; refractory = pain clinic, **10 kHz SCS**"],
        ["Special groups", "Elderly: avoid amitriptyline; CKD: reduce gabapentinoids, **no duloxetine if CrCl under 30**; TN = **carbamazepine**"],
        ["Prevention", "**RZV 2 doses** at 50 or older; diabetes control; **pyridoxine with INH**; annual foot screen (NP-NCD)"],
        ["Latest updates", "**NeuPSIG 2025** (opioids to third line), **ADA 2025**, OPTION-DM, suzetrigine (Nav1.8) approved for acute pain 2025"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Is this neuropathic pain?",
        steps: [
          { label: "History of a nerve lesion or disease", detail: "Diabetes, zoster, disc, stroke, leprosy", tone: "neutral" },
          { label: "Pain in a neuroanatomical distribution", detail: "Dermatome, nerve, glove-and-stocking", tone: "decision" },
          { label: "DN4 screen", detail: "4 or more of 10 = likely neuropathic", tone: "decision" },
          { label: "Sensory signs in the same area", detail: "Allodynia, pinprick loss = probable", tone: "neutral" },
          { label: "Confirmatory test", detail: "NCS, MRI, skin biopsy = definite", tone: "good" },
          { label: "Exclude red flags", detail: "Progressive weakness, cauda equina, vasculitis", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Drug ladder for neuropathic pain (NeuPSIG 2025)",
        steps: [
          { label: "Treat cause and non-drug care", detail: "Glucose control, B12, foot care, sleep, CBT", tone: "neutral" },
          { label: "First line: gabapentinoid, SNRI or TCA", detail: "Pregabalin 75-300 mg bd; duloxetine 60 mg; amitriptyline 10-75 mg", tone: "good" },
          { label: "Partial response: combine two classes", detail: "OPTION-DM 2022", tone: "decision" },
          { label: "Second line: topical agents", detail: "Lidocaine 5% plaster; capsaicin 8% patch 3-monthly", tone: "neutral" },
          { label: "Third line: tramadol, opioids, botulinum toxin A", detail: "Short term, monitored", tone: "warn" },
          { label: "Pain clinic", detail: "Blocks, spinal cord stimulation", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "PDPN versus PHN versus trigeminal neuralgia",
        columns: ["Feature", "PDPN", "PHN", "Trigeminal neuralgia"],
        rows: [
          ["Distribution", "Symmetrical feet", "One dermatome", "V2/V3 face"],
          ["Pain", "Continuous burning, nocturnal", "Burning with allodynia", "Seconds-long electric shocks"],
          ["Clue", "Long-standing diabetes", "Old zoster scar", "Trigger zones"],
          ["First drug", "Gabapentinoid, duloxetine, TCA", "Lidocaine plaster or gabapentinoid", "Carbamazepine"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Neuropathic pain**: pain from a lesion or disease of the somatosensory nervous system (IASP).",
            "Affects **7-10%** of adults; **PDPN** in about one in five diabetics.",
            "**PHN** is pain lasting **90 days or more** after zoster rash.",
            "India: **101 million** diabetics (ICMR-INDIAB 2023); neuropathy in **26%** (CURES).",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Peripheral**: diabetes, zoster, disc disease, leprosy, B12 deficiency, alcohol, isoniazid, chemotherapy, HIV.",
            "**Central**: stroke (thalamic), spinal cord injury, multiple sclerosis.",
            "**PHN risk**: age over 50, severe acute pain, ophthalmic zoster, immunosuppression.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Sodium channels** (Nav1.7, 1.8) fire ectopically; blocked by lidocaine, carbamazepine, TCAs.",
            "**Alpha-2-delta** calcium channel subunit up-regulated; target of gabapentin and pregabalin.",
            "**NMDA wind-up** causes central sensitisation and allodynia.",
            "**Descending inhibition** lost; SNRIs and TCAs restore it, independent of mood.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Burning, shooting, electric** pain with numbness in the same area.",
            "**Allodynia**: pain from light touch; **hyperalgesia**: excess pain to pinprick.",
            "**DN4** of 4 or more out of 10 suggests neuropathic pain.",
            "Grade certainty with **NeuPSIG**: possible, probable, definite.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**HbA1c, B12, TSH, eGFR**, LFT, CBC for every new case.",
            "**NCS** if asymmetric, motor or rapid; normal in small-fibre neuropathy.",
            "**Skin biopsy** confirms small-fibre neuropathy.",
            "**ECG** before amitriptyline if over 40 or cardiac disease.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Pregabalin** 75 mg twice daily, up to 300 mg twice daily.",
            "**Gabapentin** titrated to 1800-3600 mg a day in three doses.",
            "**Duloxetine** 30 mg for a week, then 60 mg daily.",
            "**Amitriptyline** 10 mg at night, up 10 mg weekly to 25-75 mg.",
            "Judge after **2-4 weeks** at target dose; aim for 30-50% relief.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Partial response: **add** a second first-line class (OPTION-DM 2022).",
            "**Lidocaine 5% plaster** or **capsaicin 8% patch** for focal peripheral pain.",
            "**Tramadol and strong opioids** are third line (NeuPSIG 2025).",
            "Refractory: pain clinic, **spinal cord stimulation**.",
            "**Trigeminal neuralgia**: carbamazepine is first line.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Elderly**: avoid amitriptyline; use lidocaine plaster, low-dose gabapentinoid or nortriptyline.",
            "**CKD**: reduce gabapentinoid doses; avoid duloxetine if CrCl under 30.",
            "**Cardiac disease**: avoid TCAs; **liver disease**: avoid duloxetine.",
            "**Pregnancy**: non-drug care and topical lidocaine first; specialist advice.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Progressive weakness** with pain: think GBS or vasculitis; admit.",
            "**Saddle anaesthesia or retention**: cauda equina, emergency MRI.",
            "**Gabapentinoid misuse** and withdrawal; taper over at least a week.",
            "**TCA overdose**: wide QRS, seizures; give sodium bicarbonate.",
          ],
        },
        {
          title: "Referral, follow-up and latest updates",
          points: [
            "Review every **2-4 weeks** while titrating, then 3-6 monthly.",
            "Refer to pain clinic after **two failed first-line drugs**.",
            "**RZV** two doses at 50 or older prevents zoster and PHN.",
            "**NeuPSIG 2025** moved opioids and botulinum toxin to third line.",
          ],
        },
      ],
      tables: [
        {
          heading: "Neuropathic pain drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pregabalin", "75 mg oral bd, up to 300 mg bd", "Titrate every 3-7 days; review at 2-4 weeks", "Dizziness, weight gain, oedema; renal dose; misuse"],
            ["Gabapentin", "300 mg oral, up to 1800-3600 mg/day in 3 doses", "Titrate over 1-3 weeks; trial up to 8 weeks", "Sedation, ataxia; renal dose"],
            ["Duloxetine", "30 mg oral daily, then 60 mg", "Review at 4 weeks", "Nausea, raised BP, hyponatraemia; avoid CrCl under 30, liver disease"],
            ["Amitriptyline", "10 mg oral at night, up to 75 mg", "Increase weekly; trial 6-8 weeks", "Anticholinergic, QT, falls; avoid elderly, cardiac"],
            ["Lidocaine 5% plaster", "Up to 3 plasters topically", "12 h on, 12 h off", "Local irritation only"],
            ["Capsaicin 8% patch", "Topical, 30-60 min in clinic", "Every 3 months", "Burning at site, transient BP rise"],
            ["Carbamazepine (TN)", "100 mg oral bd, up to 1200 mg/day", "Titrate to effect", "Hyponatraemia, SJS (HLA-B*1502), marrow"],
          ],
        },
        {
          heading: "Neuropathic pain syndromes",
          columns: ["Syndrome", "Pattern", "Clue", "First choice"],
          rows: [
            ["PDPN", "Symmetrical feet", "Night burning", "Gabapentinoid, SNRI or TCA"],
            ["PHN", "One dermatome", "Zoster scar", "Lidocaine plaster or gabapentinoid"],
            ["Radicular", "One root", "Positive SLR", "NSAID, physiotherapy"],
            ["Trigeminal neuralgia", "V2/V3", "Trigger zones", "Carbamazepine"],
            ["Central post-stroke", "Hemibody", "Thalamic stroke", "Amitriptyline or pregabalin"],
          ],
        },
        {
          heading: "Screening tools",
          columns: ["Tool", "Items", "Positive cut-off"],
          rows: [
            ["DN4", "7 symptoms + 3 signs", "4 or more of 10"],
            ["LANSS", "5 symptoms + 2 signs", "12 or more of 24"],
            ["painDETECT", "Self-report", "19 or more"],
            ["NeuPSIG grading", "History, signs, test", "Possible, probable, definite"],
          ],
        },
      ],
      remember: [
        "First line **GAS**: Gabapentinoids, Antidepressants (TCA), SNRIs.",
        "Pregabalin acts on **alpha-2-delta**, not GABA receptors.",
        "Gabapentin works only at **1800-3600 mg/day**.",
        "**Add, don't switch** for partial response (OPTION-DM).",
        "**TN = carbamazepine**.",
        "Frail elderly with PHN: **lidocaine plaster** first.",
        "Gabapentinoids do **not** help acute sciatica (PRECISE 2017).",
      ],
    },
  },
};

export default revision;
