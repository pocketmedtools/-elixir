import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-shoulder-dislocation": {
    checked: "2026-10",
    updated: [
      "BESS/BOA traumatic anterior instability pathway 2015 remains the reference pathway (no new major guideline 2023-2026)",
      "Systematic reviews 2017-2023: low-force reduction (FARES, scapular manipulation, external rotation) preferred over Kocher/Hippocratic",
      "Intra-articular lignocaine as alternative to procedural sedation (Cochrane 2011, now standard ED practice)",
      "POCUS accepted to confirm dislocation and reduction (meta-analysis 2017)",
      "Subcritical glenoid bone loss (13.5-17%) and glenoid track concept now guide Bankart vs Latarjet vs remplissage",
      "External-rotation bracing abandoned; short sling 1-3 weeks with early rehabilitation",
    ],
    master: {
      heading: "Master revision table - Shoulder dislocation",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Complete loss of glenohumeral contact; shoulder is the **commonest large joint to dislocate** (about 45-50% of major dislocations)."],
        ["Types", "**Anterior about 95%** (subcoracoid commonest), **posterior 2-4%** (seizure, shock), **luxatio erecta under 1%**."],
        ["Pathoanatomy", "**Bankart** (anteroinferior labrum + IGHL avulsion) in young; **Hill-Sachs** posterolateral head impaction; reverse lesions in posterior; cuff tear in elderly."],
        ["Classification", "Direction; acute/chronic (over 3 weeks)/recurrent; **TUBS vs AMBRI**; **Stanmore polar I-III**."],
        ["Clinical", "**Squared shoulder**, arm abducted + externally rotated, head in deltopectoral groove; **Dugas, Hamilton ruler, Bryant, Callaway**; posterior: cannot externally rotate."],
        ["Nerve check", "**Axillary nerve**: regimental badge sensation + deltoid contraction, documented **before and after** reduction."],
        ["X-ray", "**AP + scapular Y or axillary** before and after; posterior: **light bulb, rim sign over 6 mm, trough line**; CT bone loss, MRI labrum/cuff."],
        ["Analgesia", "IV morphine 0.1 mg/kg or fentanyl 1 microgram/kg, Entonox, **intra-articular lignocaine 1% 10-20 mL**, or ketamine/propofol sedation."],
        ["Reduction", "Low-force: **external rotation, scapular manipulation, FARES, Cunningham, Milch, Stimson**; avoid forceful Kocher/Hippocratic."],
        ["After-care", "Sling **1-3 weeks**, early movement in elderly, avoid abduction-external rotation 6 weeks, cuff/scapular rehab; sport at about 3 months."],
        ["Surgery", "**Arthroscopic Bankart** (recurrence 50%+ to 10-15%); **Latarjet** for bone loss over 20% or **ISIS over 6**; remplissage for off-track Hill-Sachs."],
        ["Complications", "**Recurrence (commonest)**, axillary nerve 5-35% (neurapraxia), cuff tear (elderly), greater tuberosity fracture 15-30%, artery injury, stiffness, arthropathy."],
        ["Referral", "Same day: fracture-dislocation, neurovascular deficit, irreducible, posterior; fast-track: first dislocation under 25, bony Bankart, cuff tear over 40."],
        ["Exam one-liners", "Young recur, old tear the cuff; bilateral posterior = fit or shock; always X-ray before and after."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Acute shoulder dislocation: assessment to after-care",
        steps: [
          { label: "Painful shoulder after fall, sport or seizure", detail: "Arm supported, squared shoulder or locked internal rotation" },
          { label: "Document axillary nerve, pulse, distal nerves", detail: "Regimental badge sensation and deltoid contraction" },
          { label: "Analgesia, then X-ray AP + Y or axillary view", detail: "Morphine 0.1 mg/kg IV or Entonox" },
          { label: "Fracture-dislocation, deficit or posterior?", tone: "decision" },
          { label: "Yes - orthopaedics; reduce under anaesthesia", detail: "Avoid manipulation of neck fractures in clinic", tone: "warn" },
          { label: "No - IAL or sedation, low-force reduction", detail: "Lignocaine 1% 10-20 mL; FARES, scapular, ER" },
          { label: "Re-check nerves and X-ray after reduction" },
          { label: "Sling 1-3 weeks, physiotherapy, review 1-2 weeks", detail: "Over 40 unable to lift arm at 3 weeks - image cuff", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for instability",
        steps: [
          { label: "Older first-time dislocator", detail: "Short sling, early movement, screen for cuff tear" },
          { label: "Atraumatic or muscle-patterning (AMBRI)", detail: "Rehabilitation at least 6 months" },
          { label: "Young first-time traumatic (TUBS)", detail: "Rehab vs early arthroscopic Bankart - shared decision", tone: "decision" },
          { label: "Recurrent with minimal bone loss", detail: "Arthroscopic Bankart repair, remplissage if off-track" },
          { label: "Glenoid loss over 20% or ISIS over 6", detail: "Latarjet coracoid transfer", tone: "warn" },
          { label: "Chronic locked or arthropathy", detail: "Open reduction or arthroplasty", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Anterior vs posterior dislocation",
        columns: ["Feature", "Anterior", "Posterior"],
        rows: [
          ["Frequency", "About 95%", "2-4%"],
          ["Mechanism", "Abduction + external rotation", "Seizure, electric shock"],
          ["Arm position", "Abducted, externally rotated", "Adducted, locked internal rotation"],
          ["Key sign", "Squared shoulder, Dugas positive", "Cannot externally rotate"],
          ["X-ray", "Head below coracoid", "Light bulb, rim sign, trough line"],
          ["Lesions", "Bankart, Hill-Sachs", "Reverse Bankart, reverse Hill-Sachs"],
          ["Pitfall", "Missed fracture before reduction", "Missed diagnosis in about half"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Shoulder** is the commonest large joint to dislocate, about half of all major dislocations.",
            "**Anterior** about 95%, posterior 2-4%, luxatio erecta under 1%.",
            "Peaks in **young men** (sport, crashes) and **older women** (falls).",
            "In India, **neglected dislocations** after bone-setter treatment still present late.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Bankart lesion**: anteroinferior labrum torn off the glenoid; the essential lesion in the young.",
            "**Hill-Sachs lesion**: dent in the posterolateral humeral head from the glenoid rim.",
            "**Axillary nerve** runs under the capsule round the surgical neck, so it is stretched.",
            "Older patients tear the **rotator cuff** instead of the labrum.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Anterior**: subcoracoid, subglenoid, subclavicular, intrathoracic.",
            "**TUBS**: traumatic, unidirectional, Bankart, surgery.",
            "**AMBRI**: atraumatic, multidirectional, bilateral, rehabilitation, inferior capsular shift.",
            "**Chronic** dislocation means unreduced for more than about 3 weeks.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "**Squared-off shoulder**, prominent acromion, arm held abducted and externally rotated.",
            "**Dugas test**: cannot touch opposite shoulder with elbow on chest.",
            "**Hamilton ruler**: ruler touches acromion and lateral epicondyle together.",
            "**Posterior**: arm locked in internal rotation, cannot externally rotate.",
            "Check **regimental badge** sensation and deltoid contraction before and after reduction.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**AP plus Y or axillary view** before and after reduction.",
            "Posterior signs: **light bulb**, rim sign over 6 mm, trough line.",
            "**CT** for glenoid bone loss; **MRI** for labrum and cuff.",
            "**POCUS** confirms dislocation and reduction when X-ray is delayed.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Analgesia** first: IV morphine or fentanyl, or Entonox.",
            "**Intra-articular lignocaine** 1% 10-20 mL works as well as sedation.",
            "Use gentle methods: **external rotation, scapular manipulation, FARES**.",
            "Avoid forceful **Kocher or Hippocratic** methods, especially in the elderly.",
            "**Sling 1-3 weeks**, then cuff and scapular physiotherapy.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Young athletes: **arthroscopic Bankart repair** cuts recurrence to about 10-15%.",
            "**Latarjet** if glenoid bone loss over 20% or ISIS over 6.",
            "**Remplissage** for an off-track Hill-Sachs lesion.",
            "Atraumatic instability: **rehabilitation** for at least 6 months before surgery.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Over 40** unable to lift arm at 3 weeks: image for cuff tear.",
            "**Epilepsy**: control seizures before any stabilisation surgery.",
            "**Pregnancy**: prefer intra-articular lignocaine; avoid deep sedation.",
            "**PHC**: confirm clinically, use no-sedation techniques, then refer for X-ray.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Recurrence** is commonest: 70-90% under 20, 10-15% over 40.",
            "**Axillary nerve** injury 5-35%, usually recovers by 3-6 months.",
            "**Greater tuberosity fracture** 15-30%; iatrogenic neck fracture with force.",
            "**Cold pale hand** or axillary swelling means arterial injury: refer now.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**Same day**: fracture-dislocation, deficit, irreducible, posterior, open.",
            "**Fast-track**: first dislocation under 25, bony Bankart, suspected cuff tear.",
            "Review at **1-2 weeks**, 6 weeks and 3 months; sport at about 3 months.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used for reduction",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Lignocaine 1% intra-articular", "10-20 mL, max 3 mg/kg", "Single; wait 10-15 min", "LA toxicity; avoid infected skin"],
            ["Morphine", "0.1 mg/kg IV titrated", "Repeat to effect", "Respiratory depression, vomiting"],
            ["Fentanyl", "1 microgram/kg IV", "Repeat 0.5 microgram/kg", "Apnoea, chest-wall rigidity"],
            ["Ketamine", "1-1.5 mg/kg IV", "0.5 mg/kg top-up", "Emergence reactions, laryngospasm"],
            ["Propofol", "0.5-1 mg/kg IV", "Small boluses", "Apnoea, hypotension"],
            ["Ibuprofen after reduction", "400 mg TDS oral", "5-7 days", "GI bleed, AKI; avoid in CKD"],
          ],
        },
        {
          heading: "TUBS vs AMBRI",
          columns: ["Feature", "TUBS", "AMBRI"],
          rows: [
            ["Onset", "Traumatic", "Atraumatic"],
            ["Direction", "Unidirectional (anterior)", "Multidirectional"],
            ["Side", "Unilateral", "Often bilateral"],
            ["Lesion", "Bankart", "Lax capsule, no Bankart"],
            ["Treatment", "Surgery often needed", "Rehabilitation; inferior capsular shift if fails"],
          ],
        },
        {
          heading: "Differential of a painful deformed shoulder",
          columns: ["Condition", "Clue", "Test"],
          rows: [
            ["Anterior dislocation", "Squared shoulder, Dugas positive", "AP + Y view"],
            ["Posterior dislocation", "No external rotation, after fit", "Axillary view or CT"],
            ["Proximal humerus fracture", "Elderly, bruising, contour kept", "AP + Y view"],
            ["AC joint dislocation", "Step at AC joint", "Zanca view"],
            ["Rotator cuff tear", "Weak active, full passive", "Ultrasound or MRI"],
          ],
        },
      ],
      remember: [
        "Anterior 95%; posterior after fits and shocks.",
        "Young recur (Bankart), old tear the cuff.",
        "Axillary nerve: regimental badge plus deltoid, before and after.",
        "One AP view misses posterior dislocation; light bulb sign.",
        "IAL 10-20 mL of 1% lignocaine equals sedation.",
        "Gentle methods first; Kocher risks neck fracture.",
        "ISIS over 6 or bone loss over 20%: Latarjet.",
      ],
    },
  },
};

export default revision;
