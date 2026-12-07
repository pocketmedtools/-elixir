import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-pilonidal-sinus": {
    checked: "2026-10",
    updated: [
      "ASCRS Clinical Practice Guideline for Pilonidal Disease 2019 (current): off-midline drainage, no routine antibiotics, avoid midline closure",
      "German S3 guideline on pilonidal disease 2020 update: minimally invasive pit excision for limited disease, off-midline flaps for extensive or recurrent disease",
      "Laser hair removal added as a post-operative adjunct (ASCRS 2019, low-moderate evidence)",
    ],
    master: {
      heading: "Pilonidal sinus on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Acquired hair-containing sinus of the natal cleft, lined by granulation tissue, opening through midline pits"],
        ["Epidemiology", "About 26/100,000; male:female 3-4:1; age 15-30; 'jeep driver's disease'"],
        ["Risk factors", "Hirsute, obese, deep cleft, prolonged sitting, poor hygiene, family history"],
        ["Pathogenesis", "Karydakis triad: hair, force, vulnerability; foreign-body granuloma; secondary infection"],
        ["Classification", "Tezel I pits, II abscess, III limited, IV extensive, V recurrent"],
        ["Clinical features", "Abscess at upper cleft or chronic discharge; midline pits with hair; lateral cephalad opening"],
        ["Must examine", "DRE and proctoscopy to exclude fistula-in-ano"],
        ["Differentials", "Fistula-in-ano, hidradenitis, furuncle, Crohn's, TB sinus, sacral dimple in infants"],
        ["Investigations", "Clinical; glucose; culture if complicated; USG/MRI if complex; histology if long-standing"],
        ["Abscess", "Off-midline I&D under LA; antibiotics only for cellulitis, sepsis, diabetes, immunosuppression"],
        ["Chronic limited", "Pit picking, Gips trephine, EPSiT, laser"],
        ["Extensive or recurrent", "Off-midline flap: Karydakis, Bascom cleft lift, Limberg; avoid midline closure"],
        ["Prevention", "Hair removal (shave or laser), hygiene, weight loss, breaks from sitting"],
        ["Complications", "Recurrence, wound breakdown, rarely squamous cell carcinoma"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Natal cleft swelling or discharge",
        caption: "From presentation to the right treatment",
        steps: [
          { label: "Young man with pain or discharge at the upper cleft", detail: "Look for midline pits with hair tufts", tone: "neutral" },
          { label: "DRE and proctoscopy", detail: "Internal opening means fistula-in-ano, not pilonidal", tone: "decision" },
          { label: "Asymptomatic pits only?", detail: "Observe; hair removal and hygiene", tone: "good" },
          { label: "Fluctuant tender swelling: abscess", detail: "Off-midline I&D under LA", tone: "warn" },
          { label: "Chronic discharging sinus", detail: "Refer for definitive surgery after 4-6 weeks", tone: "decision" },
          { label: "Hard, ulcerated, bleeding long-standing sinus", detail: "Biopsy for squamous cell carcinoma", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder by extent of disease",
        steps: [
          { label: "Hair removal, hygiene, weight loss", detail: "All patients, including asymptomatic pits", tone: "good" },
          { label: "Off-midline incision and drainage", detail: "Acute abscess; antibiotics only if cellulitis or sepsis", tone: "neutral" },
          { label: "Pit picking or Gips trephine", detail: "Limited disease; day care under LA", tone: "neutral" },
          { label: "EPSiT or laser ablation", detail: "Minimally invasive; long-term data limited", tone: "decision" },
          { label: "Laying open or excision, secondary healing", detail: "Low recurrence; 6-8 weeks to heal", tone: "neutral" },
          { label: "Off-midline flap", detail: "Karydakis, Bascom cleft lift, Limberg: extensive or recurrent", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Pilonidal sinus vs fistula-in-ano vs hidradenitis",
        columns: ["Feature", "Pilonidal sinus", "Fistula-in-ano", "Hidradenitis"],
        rows: [
          ["Site", "Natal cleft, 4-8 cm above anus", "Within 5 cm of anal verge", "Axilla, groin, perineum"],
          ["Key sign", "Midline pits with hair", "Internal opening in anal canal", "Bridged scars, multiple nodules"],
          ["Tract direction", "Cephalad", "Toward anal canal", "Interconnected sinuses"],
          ["Test", "Clinical", "Proctoscopy, MRI", "Clinical, Hurley stage"],
          ["Treatment", "Drainage, pit excision, flap", "Fistulotomy, seton", "Medical, then excision"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Pilonidal sinus** is an acquired hair-containing sinus in the natal cleft.",
            "It opens through **midline pits** 4-8 cm above the anus.",
            "Commonest in **young hirsute men** aged 15-30; male:female about 3-4:1.",
            "Called **jeep driver's disease** after World War II soldiers.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Karydakis triad**: loose hair, force that inserts it, and vulnerable skin.",
            "Risks: **obesity**, deep cleft, hirsutism, prolonged sitting, poor hygiene, family history.",
            "Interdigital sinus is the **barber's** occupational disease.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Hair enters **root first** into enlarged follicles and cannot back out.",
            "It causes a **foreign-body granuloma**, then infection forms an abscess.",
            "Pus tracks **cephalad in 90%** and opens laterally.",
            "Midline wounds heal badly from **friction, moisture and tension**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Tezel I** asymptomatic pits; **II** acute abscess; **III** limited disease.",
            "**Tezel IV** extensive disease; **V** recurrent disease.",
            "Complex disease needs an **off-midline flap**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Abscess: painful swelling at the upper cleft, worse on **sitting**.",
            "Chronic sinus: intermittent **discharge** staining clothes.",
            "Sign: midline pits with a **tuft of hair**; lateral secondary opening.",
            "Always do **DRE and proctoscopy** to exclude fistula-in-ano.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Diagnosis is **clinical**; check blood glucose.",
            "Pus culture only for complicated or recurrent abscess.",
            "**Ultrasound or MRI** for complex disease or suspected fistula.",
            "Send histology of long-standing tracts to exclude **carcinoma**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Asymptomatic pits: **no surgery**, only hair removal and hygiene.",
            "Abscess: **off-midline incision and drainage** under local anaesthesia.",
            "Antibiotics only for **cellulitis, sepsis, diabetes or immunosuppression**.",
            "Shave or use depilatory cream around the wound **weekly**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Limited chronic disease: **pit picking**, Gips trephine, EPSiT or laser.",
            "Extensive or recurrent: **Karydakis, Bascom cleft lift or Limberg** flap.",
            "**Avoid primary midline closure**; it has the highest recurrence.",
            "Laying open heals in **6-8 weeks** but recurs rarely.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Recurrence, wound breakdown, seroma and flap necrosis.",
            "Hard ulcerated chronic sinus may be **squamous cell carcinoma**.",
            "Crepitus or skin necrosis suggests **necrotising infection**.",
            "Sacral dimple in an infant is **dysraphism**; never probe it.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer chronic, recurrent or suspicious sinuses for **definitive surgery**.",
            "Review drained abscess at **48-72 hours**, then weekly.",
            "Continue **hair removal** after healing; laser epilation helps.",
            "Follow for **5 years**, when most recurrences appear.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for pilonidal disease",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1-2%", "Max 3 mg/kg plain, 7 mg/kg with adrenaline", "Single procedure", "Toxicity; field block around pus"],
            ["Amoxicillin-clavulanate", "625 mg oral TDS", "5-7 days if cellulitis", "Diarrhoea, rash, cholestasis"],
            ["Cephalexin plus metronidazole", "500 mg QID plus 400 mg TDS oral", "5-7 days", "GI upset; avoid alcohol"],
            ["Clindamycin", "300-450 mg oral QID", "5-7 days", "C. difficile colitis"],
            ["Ceftriaxone plus metronidazole", "1-2 g IV daily plus 500 mg IV 8-hourly", "Until sepsis settles", "Allergy"],
            ["Ibuprofen", "400 mg oral 8-hourly", "3-5 days", "Gastritis, avoid in CKD"],
          ],
        },
        {
          heading: "Tezel classification",
          columns: ["Type", "Description", "Treatment"],
          rows: [
            ["I", "Asymptomatic pits", "Observe"],
            ["II", "Acute abscess", "Off-midline I&D"],
            ["III", "Pits plus one lateral opening", "Pit picking, trephine, EPSiT"],
            ["IV", "Extensive, many openings", "Off-midline flap or laying open"],
            ["V", "Recurrent", "Off-midline flap"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Fistula-in-ano", "Opening near anus, internal opening", "Proctoscopy, MRI"],
            ["Hidradenitis suppurativa", "Axilla and groin, bridged scars", "Clinical"],
            ["Furuncle", "Single follicle, necrotic core", "Clinical"],
            ["Perianal Crohn's", "Multiple fistulae, diarrhoea", "Colonoscopy"],
            ["Squamous cell carcinoma", "Hard ulcerated chronic sinus", "Biopsy"],
          ],
        },
      ],
      remember: [
        "**Acquired**, not congenital: hair roots point inward.",
        "**Hair, force, vulnerability** - Karydakis triad.",
        "Midline pits, **lateral cephalad** secondary opening.",
        "Drain **off the midline**; never close in the midline.",
        "Flaps to name: **Karydakis, Bascom, Limberg**.",
        "**DRE first** - exclude fistula-in-ano.",
        "Asymptomatic pits: **leave alone**.",
      ],
    },
  },
};

export default revision;
