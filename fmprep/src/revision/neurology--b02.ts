import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-neurocysticercosis": {
    checked: "2026-10",
    updated: [
      "WHO Guidelines on Management of Taenia solium Neurocysticercosis 2021: albendazole for 1-2 viable cysts, add praziquantel for more than 2, steroids, neuroendoscopy for ventricular cysts",
      "IDSA/ASTMH 2017: MRI plus CT for classification; albendazole plus steroids for single enhancing lesions; AED taper after 6 months seizure-free if lesion resolved",
      "Revised Del Brutto diagnostic criteria 2017 used in place of the 2001 criteria",
      "MHRA 2024 valproate restriction reflected in AED choice for young patients",
    ],
    master: {
      heading: "Master revision table - neurocysticercosis and ring-enhancing lesions",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "CNS infection by the larva (**cysticercus cellulosae**) of **Taenia solium**; acquired from **eggs** in human faeces, not from pork; commonest preventable cause of acquired epilepsy in India."],
        ["Epidemiology", "WHO: **2.56-8.3 million** with NCC, **30% of epilepsy** in endemic areas; India hyperendemic (UP, Bihar, Punjab, Odisha); **SCG is the commonest Indian form**."],
        ["Life cycle", "Man = definitive host (taeniasis from undercooked pork); pig = intermediate; man = accidental intermediate host (cysticercosis from eggs) - **vegetarians get NCC**."],
        ["Pathophysiology", "Viable cyst is silent; **dying cyst provokes inflammation and oedema** at grey-white junction, causing focal seizures; calcified cysts trigger seizures through intermittent oedema."],
        ["Classification", "Parenchymal vs extraparenchymal (ventricular, subarachnoid racemose, spinal, ocular); **Escobar stages**: vesicular, colloidal vesicular, granular nodular, calcified."],
        ["Clinical features", "**Seizures 70-90%** (focal, may generalise); headache; raised ICP and hydrocephalus in ventricular/subarachnoid disease; Bruns syndrome; subcutaneous nodules; visual loss."],
        ["Diagnostic criteria", "**Rajshekhar SCG**: seizures, no raised ICP or progressive deficit, single round lesion **20 mm or less**, no midline shift; **Del Brutto 2017**: absolute, neuroimaging, clinical/exposure criteria."],
        ["REL differential", "SCG vs **tuberculoma** (over 20 mm, irregular, shift, lipid peak) vs **abscess** (DWI restriction) vs toxoplasma (HIV, basal ganglia) vs glioma/metastasis (high choline); **MAGIC DR**."],
        ["Investigations", "Contrast CT first; **MRI with DWI/MRS** preferred; serum **EITB** (50-60% sensitive for single lesion); **fundoscopy**; CXR, HIV, CBC, LFT; household stool for Taenia."],
        ["Antiparasitic therapy", "**Albendazole 15 mg/kg/day** (max 1200 mg) **7-14 days**; add **praziquantel 50 mg/kg/day** if more than 2 viable cysts; **none** for calcified-only or encephalitis."],
        ["Steroids and surgery", "**Prednisolone 1 mg/kg/day or dexamethasone 0.1 mg/kg/day** before and with cysticidal drug; **neuroendoscopy** for ventricular cysts, shunt for hydrocephalus, surgery first for ocular cysts."],
        ["AED duration", "AED for all with seizures; SCG: taper after **6 months seizure-free** if resolved without calcification; calcified or persistent: about **2 years seizure-free**."],
        ["Follow-up", "Imaging every **6 months** until resolution; retreat persisting cysts; CBC and LFT if albendazole over 14 days; seizure diary, contraception."],
        ["Prevention", "Treat carriers (**niclosamide 2 g**), hand hygiene, sanitation (Swachh Bharat), meat inspection, **TSOL18 pig vaccine**, oxfendazole for pigs - One Health, WHO NTD roadmap 2030."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Single ring-enhancing lesion with seizure - work-up",
        steps: [
          { label: "First seizure: stabilise, start an antiseizure drug", detail: "Levetiracetam 500 mg BD or carbamazepine 200 mg BD", tone: "neutral" },
          { label: "Contrast CT or MRI: single REL", detail: "Check size, shape, oedema, midline shift, scolex", tone: "decision" },
          { label: "Rajshekhar criteria met?", detail: "Round, 20 mm or less, no shift, no raised ICP, no progressive deficit", tone: "decision" },
          { label: "Yes: treat as SCG", detail: "Fundoscopy, then albendazole 15 mg/kg/day 7-14 days with prednisolone 1 mg/kg/day", tone: "good" },
          { label: "No: atypical lesion", detail: "MRI DWI/MRS, CXR, HIV, ESR; consider tuberculoma, abscess, tumour", tone: "warn" },
          { label: "Repeat imaging at 6 months", detail: "Resolved, no calcification: taper AED; calcified: continue about 2 years", tone: "neutral" },
        ],
      },
      {
        kind: "ladder",
        heading: "NCC treatment by category",
        steps: [
          { label: "Calcified only", detail: "No cysticidal drug; AED if seizures", tone: "neutral" },
          { label: "Single enhancing lesion", detail: "Albendazole 7-14 days plus steroid; AED", tone: "neutral" },
          { label: "1-2 viable cysts", detail: "Albendazole 15 mg/kg/day 10-14 days plus steroid", tone: "neutral" },
          { label: "More than 2 viable cysts", detail: "Albendazole plus praziquantel 50 mg/kg/day 10-14 days plus steroid", tone: "decision" },
          { label: "Ventricular cyst or hydrocephalus", detail: "Neuroendoscopic removal or shunt before any drug", tone: "warn" },
          { label: "Subarachnoid racemose or encephalitis", detail: "Racemose: months of therapy with high-dose steroid; encephalitis: steroid and mannitol, no cysticidal drug", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "SCG, tuberculoma and abscess",
        columns: ["Feature", "SCG", "Tuberculoma", "Pyogenic abscess"],
        rows: [
          ["Patient", "Child or young adult, seizures", "Fever, weight loss, deficit", "Fever, ear, sinus, dental or cardiac source"],
          ["Size and shape", "20 mm or less, round, thin ring", "Over 20 mm, irregular, conglomerate", "Smooth capsule, thin medial wall"],
          ["Mass effect", "Mild oedema, no shift", "Marked oedema, midline shift", "Oedema, may shift"],
          ["MRI clue", "Scolex (hole with a dot)", "T2 hypointense core", "Restricted diffusion in core"],
          ["MRS", "Lactate, alanine, succinate", "Lipid peak, raised choline", "Amino acids 0.9 ppm"],
          ["Treatment", "Albendazole plus steroid, AED", "ATT 2HRZE + 10HRE plus steroid", "Ceftriaxone plus metronidazole 6-8 weeks, aspirate if over 2.5 cm"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Neurocysticercosis** is brain infection by the larva of the pork tapeworm **Taenia solium**.",
            "It comes from swallowing **eggs** from a human carrier, so **vegetarians are at risk**.",
            "Eating undercooked pork gives **taeniasis**, the adult gut worm, not NCC.",
            "WHO: NCC causes about **30% of epilepsy** in endemic areas.",
            "The **solitary cysticercus granuloma** is the commonest form in India.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "A **living cyst** hides from immunity and causes few symptoms.",
            "A **dying cyst** leaks antigen and causes inflammation and oedema, which trigger focal seizures.",
            "Albendazole kills cysts and **worsens inflammation**, so steroids are given with it.",
            "**Calcified** cysts still cause seizures through bouts of surrounding oedema.",
            "Ventricular cysts block CSF and cause **hydrocephalus**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Parenchymal** (commonest, best outcome) versus **extraparenchymal**: ventricular, subarachnoid, spinal, ocular.",
            "**Escobar stages**: vesicular, colloidal vesicular, granular nodular, nodular calcified.",
            "The ring-enhancing SCG is the **colloidal vesicular** stage.",
            "**Rajshekhar SCG**: seizures, no raised ICP, single round lesion **20 mm or less**, no midline shift.",
            "**Del Brutto 2017**: absolute, neuroimaging and clinical/exposure criteria; a scolex is absolute.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Focal seizures** in 70-90%, often a first seizure in a young person.",
            "Morning headache, vomiting and papilloedema suggest **raised ICP**.",
            "Fainting with head movement suggests a **fourth-ventricular cyst** (Bruns syndrome).",
            "Look for **subcutaneous nodules** and do **fundoscopy** for eye cysts.",
            "Examination between seizures is usually **normal** in SCG.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Tuberculoma**: over 20 mm, irregular, midline shift, lipid peak on MRS.",
            "**Abscess**: restricted diffusion in the core, thin medial wall, a septic source.",
            "**Toxoplasma**: HIV, multiple basal ganglia lesions, eccentric target sign.",
            "**Glioma or metastasis**: thick irregular ring, high choline, older patient.",
            "Remember **MAGIC DR** for ring-enhancing lesions.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Contrast CT** first; it shows calcification best.",
            "**MRI with DWI and MRS** shows the scolex and separates mimics.",
            "**EITB serology** is specific but misses about half of single lesions.",
            "Do **fundoscopy**, chest X-ray, HIV test, CBC and LFT before treatment.",
            "Check **stool of household members** for Taenia eggs.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Start an **antiseizure drug** in every patient with seizures.",
            "SCG: **albendazole 15 mg/kg/day** in two doses for 7-14 days.",
            "Give **prednisolone 1 mg/kg/day** or dexamethasone starting before albendazole.",
            "More than 2 viable cysts: add **praziquantel 50 mg/kg/day**.",
            "**No cysticidal drug** for calcified-only disease or cysticercal encephalitis.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Status epilepticus: **lorazepam**, then levetiracetam, fosphenytoin or valproate.",
            "Encephalitis: **dexamethasone and mannitol**, never albendazole.",
            "Hydrocephalus: **neuroendoscopic cyst removal** or shunt first.",
            "Ocular cyst: **surgery before** any cysticidal drug.",
            "Abscess: **ceftriaxone plus metronidazole** for 6-8 weeks; aspirate if over 2.5 cm.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Repeat imaging at **6 months** and until the lesion resolves.",
            "Taper AED after **6 months seizure-free** if the lesion resolved without calcification.",
            "If **calcified**, continue the AED for about 2 years seizure-free.",
            "Avoid albendazole in **pregnancy**; avoid valproate in young women.",
            "Prevent spread: treat carriers with **niclosamide**, sanitation, hand washing, pig vaccination.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2021** issued its first NCC guideline, matching IDSA on albendazole and praziquantel.",
            "**IDSA/ASTMH 2017** advises MRI plus CT and treating single enhancing lesions.",
            "**Del Brutto 2017** criteria dropped CSF and added cyst migration and resolution.",
            "**WHO NTD roadmap 2030** pushes One Health control of T. solium.",
          ],
        },
      ],
      tables: [
        {
          heading: "NCC drugs at a glance",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Albendazole", "15 mg/kg/day oral in 2 doses, max 1200 mg", "7-14 days", "Seizures from cyst death, hepatitis, leucopenia; avoid in pregnancy"],
            ["Praziquantel", "50 mg/kg/day oral in 3 doses", "10-14 days, with albendazole", "Levels lowered by steroids, phenytoin, carbamazepine"],
            ["Prednisolone", "1 mg/kg/day oral", "Before and through cysticidal course, then taper", "Hyperglycaemia; screen for Strongyloides and TB"],
            ["Dexamethasone", "0.1 mg/kg/day; 8-24 mg/day IV in encephalitis", "As needed for oedema", "Raises albendazole levels; infection"],
            ["Levetiracetam", "500 mg BD, up to 1.5 g BD", "6 months to 2 years seizure-free", "Irritability, low mood; reduce in CKD"],
            ["Niclosamide", "2 g oral single dose, chewed", "Single dose for carriers", "Mild GI upset; safe in undiagnosed NCC"],
          ],
        },
        {
          heading: "Ring-enhancing lesion - quick differential",
          columns: ["Lesion", "Key clinical clue", "Key imaging clue"],
          rows: [
            ["SCG", "Young, seizures, normal exam", "20 mm or less, round, scolex, no shift"],
            ["Tuberculoma", "Fever, weight loss, deficit", "Over 20 mm, irregular, shift, lipid peak"],
            ["Abscess", "Septic source, fever", "DWI restriction, thin medial wall"],
            ["Toxoplasma", "HIV, CD4 under 100", "Multiple, basal ganglia, target sign"],
            ["Glioblastoma", "Older, progressive deficit", "Thick nodular ring, high choline"],
            ["Metastasis", "Known cancer", "Multiple at grey-white junction"],
          ],
        },
        {
          heading: "Escobar stages",
          columns: ["Stage", "Imaging", "Treat with cysticidal drug?"],
          rows: [
            ["Vesicular", "Cyst with scolex, no enhancement", "Yes, with steroid"],
            ["Colloidal vesicular", "Ring enhancement with oedema", "Yes, with steroid"],
            ["Granular nodular", "Nodular enhancement", "Optional"],
            ["Nodular calcified", "Calcified dot", "No"],
          ],
        },
      ],
      remember: [
        "NCC from eggs, taeniasis from pork - vegetarians are not spared.",
        "Hole with a dot = cyst with scolex = definitive NCC.",
        "Fundus before albendazole; steroid before albendazole.",
        "No cysticidal drug for calcified-only disease or encephalitis.",
        "MRS: lipid = TB, amino acids = abscess, choline = tumour.",
        "Calcification means a longer antiseizure course.",
        "MAGIC DR lists ring-enhancing lesions.",
      ],
    },
  },
};

export default revision;
