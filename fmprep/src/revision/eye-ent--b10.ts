import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "eye-ent-open-angle-glaucoma": {
    checked: "2026-10",
    updated: [
      "NICE NG81 (updated 2022): 360-degree SLT offered first-line for COAG and OHT of 24 mmHg or more.",
      "LiGHT 6-year results (Ophthalmology 2023): about 70% of SLT eyes drop-free, less progression, fewer operations.",
      "USPSTF 2022: I statement for primary-care screening of adults for POAG; case-finding in high-risk groups.",
      "EGS Terminology and Guidelines 5th edition (2020-2021): individual target IOP, 3 fields a year for 2 years, preservative-free drops.",
      "AAO PPP POAG 2020: SLT or PGA as initial therapy; initial 25% IOP reduction.",
      "TAGS (Lancet 2021): primary trabeculectomy reasonable in advanced POAG.",
      "New agents: netarsudil (2017), omidenepag isopropyl (FDA 2022), bimatoprost (2020) and travoprost (2023) intracameral implants.",
    ],
    master: {
      heading: "Master revision table - Primary open-angle glaucoma",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Chronic progressive **optic neuropathy** with disc cupping and nerve-fibre-bundle field loss, **open angle on gonioscopy**, no secondary cause; IOP is a risk factor, not the definition."],
        ["Burden", "76 million glaucoma worldwide (2020), 111.8 million by 2040; **India about 12 million**; Chennai Glaucoma Study POAG 1.62% rural, 3.51% urban, **over 90% undiagnosed**; NBVIS 2019: glaucoma 5.5% of blindness at 50+."],
        ["Risk factors", "**IOP over 21 mmHg** (only modifiable), age over 40, **family history** (2-9 times), thin CCT (555 microns or less), myopia, African ancestry, low perfusion pressure, **steroids**, disc haemorrhage."],
        ["Pathophysiology", "Raised juxtacanalicular trabecular resistance; lamina cribrosa deformation and poor perfusion cause **ganglion cell apoptosis**; poles of disc first, so vertical cup and arcuate defects."],
        ["Classification", "OHT, glaucoma suspect, POAG (high tension), **NTG** (IOP 21 or less), juvenile OAG; **Hodapp** staging: early MD better than -6 dB, moderate -6 to -12, severe worse than -12."],
        ["Symptoms", "Asymptomatic; **frequent change of presbyopic glasses**; poor dark adaptation; late bumping into objects and tunnel vision."],
        ["Disc signs", "**CDR over 0.6 or asymmetry 0.2 or more**, **ISNT** violation, notch, **Drance haemorrhage**, bayoneting, nasalisation, laminar dot sign, RNFL defects in red-free light."],
        ["Field defects", "Paracentral (Bjerrum area), **Roenne nasal step**, Seidel, Bjerrum arcuate, ring, tunnel, **temporal island**; respect the horizontal meridian."],
        ["Investigations", "**Goldmann applanation** (10-21 mmHg), pachymetry, **gonioscopy** (mandatory), dilated disc exam, Humphrey 24-2/10-2, **OCT RNFL** (about 90-100 microns normal)."],
        ["Target IOP", "AAO initial **25% reduction**; EGS 20% early, 30% moderate, 40% or more advanced; every 1 mmHg lowers progression about 10% (EMGT)."],
        ["Drugs", "**Latanoprost 0.005% once at night** first; timolol 0.5% BD, brimonidine 0.2% BD-TDS, dorzolamide 2% TDS, fixed combinations; **acetazolamide** oral short-term only."],
        ["Laser and surgery", "**SLT first-line** (NICE 2022, LiGHT); trabeculectomy with MMC, drainage devices (Ahmed, Aurolab AADI), MIGS; cyclodestruction for refractory eyes."],
        ["Adherence", "Non-adherence 30-80%; one drop, **punctal occlusion 2-3 minutes**, 5 minutes between drops, once-daily regimens, watch the patient instil."],
        ["Follow-up", "4-6 weeks after a change; stable 6-12 months; progressing 1-4 months; **3 fields a year for 2 years** after diagnosis; refer IOP over 21 twice, suspicious disc, RAPD, field loss."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Case-finding POAG in the OPD",
        caption: "Find it before the patient notices it.",
        steps: [
          { label: "Adult over 40 or high-risk person", detail: "Presbyopic refraction, relative with glaucoma, myope, diabetic, steroid user" },
          { label: "Check IOP and look at the disc", detail: "Tonometry; CDR, asymmetry, ISNT rim, haemorrhage" },
          { label: "Torch or van Herick test", detail: "Shallow chamber: think angle closure, refer same week", tone: "warn" },
          { label: "IOP over 21 twice or suspicious disc?", detail: "Either one is enough to refer", tone: "decision" },
          { label: "Ophthalmologist: gonioscopy, CCT, fields, OCT", detail: "Label OHT, suspect, POAG or NTG" },
          { label: "Set target IOP and start treatment", detail: "PGA once at night or 360-degree SLT", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for POAG",
        steps: [
          { label: "Set target IOP", detail: "20-25% lower for early, 40% or more for advanced disease" },
          { label: "SLT or prostaglandin analogue", detail: "Latanoprost 0.005% 1 drop at night; review at 4-6 weeks", tone: "good" },
          { label: "Switch if no response, add if partial", detail: "Timolol 0.5% BD, brimonidine 0.2% BD, dorzolamide 2% TDS", tone: "decision" },
          { label: "Fixed combinations, preservative-free", detail: "Fewer bottles, better adherence" },
          { label: "Trabeculectomy with mitomycin C", detail: "Uncontrolled or advanced disease; early in advanced (TAGS)", tone: "warn" },
          { label: "Drainage device or cyclodestruction", detail: "Failed surgery or refractory eyes" },
        ],
      },
      {
        kind: "compare",
        heading: "OHT, POAG and NTG side by side",
        columns: ["Feature", "Ocular hypertension", "POAG", "Normal tension glaucoma"],
        rows: [
          ["IOP", "Over 21 mmHg", "Over 21 mmHg", "21 mmHg or less"],
          ["Disc", "Normal", "Glaucomatous cupping", "Glaucomatous; disc haemorrhages common"],
          ["Field", "Normal", "Arcuate, nasal step", "Paracentral, close to fixation"],
          ["Angle", "Open", "Open", "Open"],
          ["Treatment", "If IOP 24 or more or high risk", "Target IOP; PGA or SLT", "Lower IOP 30%; avoid night hypotension; image brain if atypical"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**POAG** is a chronic optic neuropathy with disc cupping and field loss, with an open angle.",
            "**IOP** is the main modifiable risk factor, not the definition.",
            "India has about **12 million** glaucoma patients; over **90%** are undiagnosed (Chennai Glaucoma Study).",
            "Glaucoma causes **5.5%** of blindness in Indians over 50 (NBVIS 2019).",
            "Damage is **irreversible**; the aim is to stop further loss.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Age** over 40 and **raised IOP** above 21 mmHg.",
            "**Family history**: first-degree relatives have 2-9 times the risk.",
            "**Thin cornea** 555 microns or less, myopia, African ancestry.",
            "**Steroids** by any route raise IOP in responders.",
            "**Low perfusion pressure** and disc haemorrhage, especially in NTG.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Aqueous made by **ciliary epithelium**, about 2-3 microlitres a minute.",
            "Outflow **trabecular** 80-90%, **uveoscleral** 10-20%.",
            "In POAG trabecular **resistance rises** though the angle is open.",
            "Lamina cribrosa strain and poor blood flow kill **ganglion cells**.",
            "Poles of the disc go first, giving a **vertical cup** and arcuate defects.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Usually **no symptoms** until late.",
            "**Frequent change of reading glasses** after 40 is a classic clue.",
            "Disc: **CDR over 0.6**, asymmetry 0.2 or more, ISNT rule broken.",
            "**Drance haemorrhage**, notching, bayoneting and nasalised vessels.",
            "Fields: paracentral, **nasal step**, arcuate, ring, tunnel, temporal island.",
            "**RAPD** appears when one eye is much worse.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Goldmann applanation** tonometry is gold standard; normal 10-21 mmHg.",
            "**Pachymetry**: a thin cornea makes IOP read falsely low.",
            "**Gonioscopy** is mandatory before calling it open-angle.",
            "**Humphrey 24-2** fields; add 10-2 when fixation is threatened.",
            "**OCT** of nerve fibre layer finds damage before the field fails.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Set a **target IOP**: initial 25% reduction (AAO).",
            "**Latanoprost 0.005%** one drop at night is the usual first drop.",
            "**SLT** is an equal first-line choice (NICE 2022, LiGHT).",
            "Review IOP at **4-6 weeks** after any change.",
            "Avoid **timolol** in asthma, COPD, bradycardia and heart block.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Switch if no effect; **add** if partial effect.",
            "Use **fixed combinations** to cut the number of bottles.",
            "**Trabeculectomy** with mitomycin C if target not met.",
            "Drainage devices, MIGS or **cyclodestruction** for refractory eyes.",
            "**Acetazolamide** tablets only short-term: acidosis, low potassium, stones.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: brimonidine usually preferred, stop before delivery; consider SLT.",
            "**Infants**: never brimonidine under 2 years.",
            "**Elderly**: timolol causes falls, slow pulse and depression.",
            "**CKD**: avoid oral acetazolamide.",
            "**Cost**: generic timolol and latanoprost; Jan Aushadhi; NPCBVI support.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer if **IOP over 21** twice, suspicious disc, RAPD or field loss.",
            "Same day if **IOP over 40** with pain or a red bleb eye.",
            "Fields **3 times a year** for the first 2 years.",
            "Stable patients every **6-12 months**; progressing every 1-4 months.",
            "Check **adherence** and watch the patient put in a drop.",
            "Screen **siblings and children** over 40.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NICE 2022**: SLT first for COAG and OHT of 24 mmHg or more.",
            "**LiGHT 2023**: about 70% drop-free at 6 years after SLT.",
            "**USPSTF 2022**: no population screening; case-find high-risk groups.",
            "**EGS 2020**: individual target IOP and early frequent fields.",
            "New drugs: **netarsudil**, omidenepag, and sustained-release implants.",
          ],
        },
      ],
      tables: [
        {
          heading: "Antiglaucoma drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Latanoprost 0.005%", "1 drop at night, topical", "Lifelong", "Red eye, long lashes, iris darkening, CME, herpes reactivation"],
            ["Timolol 0.5%", "1 drop twice daily", "Lifelong", "Bronchospasm, bradycardia, heart block, masks hypoglycaemia"],
            ["Brimonidine 0.2%", "1 drop two to three times daily", "Lifelong add-on", "Allergy, dry mouth, fatigue; not under 2 years or with MAOI"],
            ["Dorzolamide 2%", "1 drop three times daily", "Lifelong add-on", "Stinging, bitter taste; caution in sulfonamide allergy"],
            ["Acetazolamide", "250 mg orally four times daily", "Short-term only", "Paraesthesia, hypokalaemia, acidosis, stones; avoid in CKD"],
            ["Netarsudil 0.02%", "1 drop at night", "Lifelong add-on", "Red eye, corneal verticillata"],
          ],
        },
        {
          heading: "Classification and severity",
          columns: ["Entity or stage", "Key feature"],
          rows: [
            ["Ocular hypertension", "IOP over 21, normal disc and field"],
            ["Glaucoma suspect", "Suspicious disc, field or IOP, no definite damage"],
            ["POAG", "IOP over 21 with glaucomatous disc and field"],
            ["Normal tension glaucoma", "Same damage with IOP 21 or less"],
            ["Early (Hodapp)", "MD better than -6 dB"],
            ["Moderate", "MD -6 to -12 dB"],
            ["Severe", "MD worse than -12 dB or central point under 15 dB"],
          ],
        },
        {
          heading: "Differential of a cupped disc",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["POAG", "Vertical cup, notch, arcuate field, open angle", "Target IOP"],
            ["Physiological cup", "Large disc, healthy rim, stable", "Baseline OCT, review"],
            ["Angle closure", "Shallow chamber, closed angle", "Laser iridotomy"],
            ["Pseudoexfoliation", "Flaky material on lens, high IOP", "Aggressive IOP lowering"],
            ["Compressive lesion", "Pallor more than cup, vertical-meridian field", "MRI brain"],
          ],
        },
      ],
      remember: [
        "**ISNT**: rim thickest Inferior, then Superior, Nasal, Temporal.",
        "Glaucoma fields respect the **horizontal** meridian; brain lesions the **vertical**.",
        "**PGA once at night** - twice daily works less well.",
        "**One drop, shut the eye, press the corner** for 2-3 minutes.",
        "No **brimonidine** under 2; no **timolol** in asthma or heart block.",
        "**Every 1 mmHg** lowers progression risk about 10% (EMGT).",
        "No gonioscopy, no diagnosis of **open-angle** glaucoma.",
      ],
    },
  },
};

export default revision;
