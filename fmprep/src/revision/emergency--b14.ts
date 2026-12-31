import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "emergency-damage-control-haemorrhage": {
    checked: "2026-12",
    updated: [
      "ATLS 11th edition 2025: xABCDE, external bleeding before airway",
      "AHA/Red Cross First Aid 2024: pressure, then tourniquet or packing",
      "SWiFT and TOWAR 2026: prehospital whole blood not superior to standard care or components",
      "PATCH-Trauma 2025 analysis: tranexamic acid benefit clearest within about 90 minutes",
    ],
    master: {
      heading: "Haemorrhage control on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Stop life-threatening bleeding first: x of xABCDE"],
        ["Sites", "Floor and four more: chest, abdomen, pelvis, long bones"],
        ["Assessment", "Class I-IV; shock index 0.9-1 or more; ABC score 2 or more"],
        ["Pressure", "Exact point, 10 minutes by the clock"],
        ["Junctional wound", "Pack deep, press; Foley balloon for a narrow track"],
        ["Tourniquet", "5-7 cm above, tight until the pulse is lost, time written"],
        ["Tourniquet clock", "Convert within 2 hours if safe; after 6 hours only in a surgical unit"],
        ["Tranexamic acid", "1 g IV over 10 minutes within 3 hours, then 1 g over 8 hours"],
        ["Fluids", "250 mL warm boluses to systolic 80-90 mmHg; not in head injury"],
        ["Massive transfusion", "Near 1:1:1; calcium; fibrinogen over 1.5 g/L"],
        ["Lethal diamond", "Hypothermia, acidosis, coagulopathy, hypocalcaemia"],
        ["Transfer", "Surgeon and blood bank; MIST with tourniquet and drug times"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Severe external bleeding: first five minutes",
        steps: [
          { label: "Gloves, expose, press on the exact point", detail: "10 minutes, call for transfer" },
          { label: "Where is the wound?", detail: "Limb, junction or torso", tone: "decision" },
          { label: "Limb not controlled: tourniquet", detail: "5-7 cm above, pulse lost, write the time", tone: "warn" },
          { label: "Groin, axilla or deep wound: pack and press", detail: "Haemostatic or plain gauze" },
          { label: "Tranexamic acid 1 g IV over 10 minutes", detail: "Only within 3 hours of injury" },
          { label: "Warm patient; 250 mL boluses if systolic under 80", detail: "Head injury: keep 100-110 or more" },
          { label: "Move to surgeon and blood", detail: "Hand over tourniquet and drug times", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Damage control ladder",
        steps: [
          { label: "Direct pressure", detail: "Every wound" },
          { label: "Packing or tourniquet", detail: "By site" },
          { label: "Tranexamic acid and small boluses", detail: "1 g IV; systolic 80-90 mmHg" },
          { label: "Balanced blood 1:1:1 with calcium", detail: "ABC score 2 or more" },
          { label: "Damage control surgery or embolisation", detail: "Then ICU, then definitive repair", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Choose the method by site",
        root: "Life-threatening bleeding",
        arms: [
          { label: "Limb", steps: ["Direct pressure", "Tourniquet if it fails", "Splint the fracture"] },
          { label: "Junctional", steps: ["Deep packing", "Firm pressure", "Foley balloon or theatre"] },
          { label: "Torso or pelvis", tone: "warn", steps: ["Binder for the pelvis", "Do not pack a cavity", "Fast transfer to surgeon"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Bleeding is the leading **preventable** cause of trauma death.", "**xABCDE**: stop exsanguinating bleeding before the airway (ATLS 11, 2025).", "Look for **blood on the floor and four more**: chest, abdomen, pelvis, long bones.", "**Damage control** means stop bleeding, low-normal pressure, early blood and warmth."] },
        { title: "Pathophysiology", points: ["Shock causes acidosis and early **clot breakdown**.", "**Fibrinogen** falls first.", "**Lethal diamond**: hypothermia, acidosis, coagulopathy and low calcium.", "Large saline volumes dilute, cool and dislodge clots.", "A loose tourniquet blocks veins only and increases bleeding."] },
        { title: "Classification that matters", points: ["Class II is 15-30%, class III 31-40%, class IV over 40%.", "**Hypotension is late**, after about 30% loss.", "**Shock index** of 0.9-1 or more suggests major bleeding.", "**ABC score** of 2 or more predicts massive transfusion."] },
        { title: "Examination", points: ["Expose front and back, then cover.", "**Hard signs**: pulsatile bleed, expanding haematoma, bruit, absent pulse.", "**Do not spring the pelvis**.", "Look under the bandage again after every step.", "Hypotension is not due to head injury alone."] },
        { title: "Investigations", points: ["Do not delay control or transfer for tests.", "Send group and cross-match, CBC, INR, lactate and pregnancy test.", "The first haemoglobin may be **normal**.", "Replace fibrinogen under **1.5 g/L** and calcium under **1.1 mmol/L**."] },
        { title: "Treatment - first line", points: ["Press on the exact point for **10 minutes**.", "**Pack** groin, axilla and deep wounds.", "**Tourniquet** 5-7 cm above the wound until the distal pulse is lost.", "Write the time; convert within **2 hours** if safe.", "After **6 hours**, release only in a surgical unit."] },
        { title: "Treatment - next steps", points: ["**Tranexamic acid** 1 g over 10 minutes, then 1 g over 8 hours.", "Start **within 3 hours**; later use increases bleeding deaths.", "Warm crystalloid in **250 mL** boluses to systolic 80-90 mmHg.", "Head injury: keep systolic at least **100-110 mmHg**."] },
        { title: "Inpatient / emergency care", points: ["Red cells, plasma and platelets near **1:1:1**.", "Give calcium and keep the patient warm.", "Target haemoglobin **7-9 g/dL** after control.", "Surgery or embolisation is the real treatment."] },
        { title: "Special groups", points: ["Child: tranexamic acid **15 mg/kg**, maximum 1 g.", "Pregnancy: left tilt, and anti-D if Rh negative.", "Warfarin: vitamin K and prothrombin complex.", "**Snakebite: no tourniquet.**", "Amputated part: moist gauze, sealed bag, on ice water."] },
        { title: "Latest updates", points: ["**SWiFT and TOWAR 2026**: whole blood before hospital was not superior.", "**PATCH-Trauma**: tranexamic acid benefit was clearest within about 90 minutes.", "**AHA 2024**: pressure first, then tourniquet or packing."] },
      ],
      tables: [
        {
          heading: "Drugs in major bleeding",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tranexamic acid", "1 g IV over 10 minutes, then 1 g IV", "Second gram over 8 hours; start within 3 hours", "Hypotension if fast, seizures, renal dose"],
            ["Calcium gluconate 10%", "10-20 mL slow IV", "Repeat by ionised calcium", "Bradycardia; leak damages tissue"],
            ["Cryoprecipitate", "About 10 units IV", "Until fibrinogen is over 1.5 g/L", "Transfusion reaction"],
            ["Vitamin K1", "5-10 mg slow IV", "Repeat by INR", "Anaphylactoid reaction if fast"],
            ["Ketamine", "0.1-0.3 mg/kg slow IV", "Repeat after 10-15 minutes", "Vivid dreams, salivation"],
          ],
        },
        {
          heading: "Class of haemorrhage",
          columns: ["Class", "Loss", "Clue"],
          rows: [
            ["I", "Under 15%", "Nearly normal"],
            ["II", "15-30%", "Narrow pulse pressure"],
            ["III", "31-40%", "Confused, BP falling"],
            ["IV", "Over 40%", "Drowsy, BP low"],
          ],
        },
        {
          heading: "Shock after injury",
          columns: ["Cause", "Neck veins", "Clue"],
          rows: [
            ["Bleeding", "Flat", "Cold, fast pulse"],
            ["Tension pneumothorax", "Distended", "No breath sounds on one side"],
            ["Tamponade", "Distended", "Clear chest"],
            ["Neurogenic", "Flat", "Warm, slow pulse, paralysis"],
          ],
        },
      ],
      remember: ["**x before A.**", "**Press, pack, tie.**", "**High, tight and timed.**", "**1 gram, 10 minutes, 3 hours.**", "**80-90 until control, unless the head is injured.**", "**Blood for blood, not saline.**", "**No tourniquet for snakebite.**"],
    },
  },
  "emergency-ratol-yellow-phosphorus-rodenticides": {
    checked: "2026-12",
    updated: [
      "Kochi criteria (MELD 36 or more, or INR 6 or more with encephalopathy) for urgent transplant listing in yellow phosphorus poisoning",
      "LTSI consensus guidelines (2020): admission, monitoring, plasma exchange and transplant in yellow phosphorus poisoning",
      "Tamil Nadu gazette notification, March 2023: 3% yellow phosphorus banned as a rodenticide",
      "Low-volume plasma exchange now used as a bridge in Indian units, including in children",
    ],
    master: {
      heading: "Rodenticide poisoning on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Groups", "Yellow phosphorus paste; long-acting anticoagulants; metal phosphides"],
        ["Identify", "Ask for the tube, sachet or wrapper; treatment differs completely"],
        ["Yellow phosphorus mechanism", "Protoplasmic poison; liver mitochondria, also kidney and heart; fatal dose about 1 mg/kg"],
        ["Stages", "Gastrointestinal 0-24 h, latent 1-3 days, hepatic day 2-5, outcome"],
        ["Monitoring", "INR and liver tests every 12 hours for at least 72 hours"],
        ["Yellow phosphorus treatment", "No antidote; NAC 150, 50, 100 mg/kg; plasma exchange; no steroids"],
        ["INR rule", "Do not correct with plasma unless bleeding: it is the prognostic marker"],
        ["Transplant", "Kochi criteria: MELD 36 or more, or INR 6 or more with encephalopathy"],
        ["Anticoagulant mechanism", "Blocks vitamin K epoxide reductase; INR rises at 24-48 hours; lasts weeks"],
        ["Anticoagulant treatment", "Vitamin K1 by INR; high oral doses for weeks to months; concentrate if bleeding"],
        ["No prophylaxis", "Vitamin K before the INR is known masks the only early marker"],
        ["Aftercare", "Psychiatric review, means restriction, Tele-MANAS 14416, medico-legal duties"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected rodenticide ingestion",
        steps: [
          { label: "Resuscitate; check glucose, INR and liver tests", detail: "Two lines, fluids, oxygen" },
          { label: "Identify the product from the wrapper", detail: "Paste, grain bait or tablet", tone: "decision" },
          { label: "Paste (yellow phosphorus): admit at least 72 hours", detail: "Normal day 1 tests mean nothing", tone: "warn" },
          { label: "Repeat INR and liver tests every 12 hours", detail: "Start NAC if liver injury appears" },
          { label: "Jaundice or encephalopathy: call the transplant centre", detail: "Kochi criteria for listing", tone: "warn" },
          { label: "Grain bait: INR at 24 and 48 hours", detail: "Vitamin K only if raised or bleeding" },
          { label: "Psychiatric review before discharge", detail: "Means restriction; Tele-MANAS 14416", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation in yellow phosphorus liver injury",
        steps: [
          { label: "Observation with 12-hourly INR", detail: "First 72 hours" },
          { label: "N-acetylcysteine and glucose support", detail: "150, 50, then 100 mg/kg" },
          { label: "ICU care for encephalopathy and kidney injury", detail: "No sedation; mannitol for raised pressure" },
          { label: "Plasma exchange as a bridge", detail: "Low-volume exchange used in Indian units" },
          { label: "Liver transplant", detail: "MELD 36 or more, or INR 6 or more with encephalopathy", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Yellow phosphorus versus superwarfarin",
        columns: ["Feature", "Yellow phosphorus", "Superwarfarin"],
        rows: [
          ["Product", "Paste in a tube", "Coloured grain bait"],
          ["Target", "Liver cell", "Vitamin K recycling"],
          ["Onset", "Latent 1-3 days", "INR up at 24-48 hours"],
          ["Liver enzymes", "High", "Normal"],
          ["Treatment", "Support, NAC, plasma exchange, transplant", "Vitamin K1 for weeks to months"],
          ["Antidote", "None", "Vitamin K1"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Three groups: **yellow phosphorus paste**, **anticoagulant bait**, **metal phosphides**.", "Paste is sold as **Ratol or rat-kill paste**, about **3% yellow phosphorus**.", "It is a leading cause of toxic **acute liver failure** in south India.", "**Always ask for the wrapper**: the treatment differs completely.", "Tamil Nadu banned its use as a rodenticide in **2023**."] },
        { title: "Pathophysiology", points: ["Phosphorus poisons **liver mitochondria**, also kidney and heart.", "Fatal dose is about **1 mg/kg**.", "Falling factor synthesis raises the **INR**; falling glucose output causes **hypoglycaemia**.", "Anticoagulants block **vitamin K epoxide reductase** for weeks.", "**Factor VII falls first**, so the INR rises at 24-48 hours."] },
        { title: "Clinical features", points: ["**Stage 1**: vomiting, burning, **garlic odour**.", "**Stage 2**: latent 1-3 days, the patient looks well.", "**Stage 3**: day 2-5 jaundice, high INR, encephalopathy, kidney injury.", "Hypoglycaemia can mimic encephalopathy: check glucose.", "Anticoagulant poisoning shows only **bleeding**, with a normal liver."] },
        { title: "Differential diagnosis", points: ["Hepatitis A and E, hepatitis B, anti-TB drugs, paracetamol, herbals.", "**Aluminium phosphide**: early shock and acidosis without jaundice.", "Hepatitis E in late pregnancy.", "**High INR with normal enzymes** means an anticoagulant."] },
        { title: "Investigations", points: ["Glucose, INR, liver tests, creatinine, gas with lactate, ECG on arrival.", "Repeat INR and liver tests **12 hourly for 72 hours**.", "Ammonia above about 150-200 micromol/L warns of cerebral oedema.", "Anticoagulant: INR at **24 and 48 hours**.", "A normal 48-hour INR with no symptoms is reassuring."] },
        { title: "Treatment - first line", points: ["Resuscitate; correct **hypoglycaemia** with 25% dextrose, then 10% infusion.", "Charcoal only **within 1 hour** with a protected airway.", "**Admit every paste ingestion for at least 72 hours.**", "No milk, oil or folk remedies.", "Nil by mouth first if vomiting or mouth burns."] },
        { title: "Treatment - next steps", points: ["**No antidote** for phosphorus; give **N-acetylcysteine** 150, 50 then 100 mg/kg.", "**Plasma exchange** can bridge to recovery or transplant.", "**No corticosteroids.**", "Do not correct the INR with plasma unless bleeding.", "Anticoagulant: **vitamin K1 10 mg**, then high oral doses for weeks to months.", "Major bleeding: slow IV vitamin K plus prothrombin complex."] },
        { title: "Complications and red flags", points: ["Encephalopathy grade 2 or more, shrinking liver, rising lactate.", "Acute kidney injury, arrhythmia and infection.", "Bleeding returning when vitamin K is stopped too early.", "**Kochi criteria**: MELD 36 or more, or INR 6 or more with encephalopathy."] },
        { title: "Referral and follow-up", points: ["Telephone the **transplant centre early**, not at grade 4 coma.", "Send records and the product label with the patient.", "Repeat liver tests and weekly INR after discharge.", "**Psychiatric review before discharge**; remove poisons from the home.", "Medico-legal case: preserve the container, inform the police."] },
      ],
      tables: [
        {
          heading: "Drugs in rodenticide poisoning",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["N-acetylcysteine", "150 mg/kg IV in 1 hour, 50 mg/kg in 4 hours, 100 mg/kg in 16 hours", "Continue while liver injury persists", "Anaphylactoid flushing; slow the infusion"],
            ["Vitamin K1 (no bleeding)", "10 mg orally", "Daily, titrated to INR", "Give IV only slowly"],
            ["Vitamin K1 (bleeding)", "10 mg slow IV over 20 minutes", "Repeat 6-12 hourly", "Rapid push causes collapse"],
            ["Vitamin K1 maintenance", "Often 100 mg or more daily, divided", "Weeks to months by weekly INR", "Stopping early allows rebleeding"],
            ["Prothrombin complex", "25-50 IU/kg IV", "Single dose, recheck INR", "Clot risk; only for serious bleeding"],
            ["Dextrose 25%", "50-100 mL IV", "Then 10% infusion", "Check glucose hourly"],
          ],
        },
        {
          heading: "Which rodenticide?",
          columns: ["Poison", "Organ", "Timing", "Treatment"],
          rows: [
            ["Yellow phosphorus", "Liver", "Latent 1-3 days", "No antidote; NAC, plasma exchange, transplant"],
            ["Bromadiolone, brodifacoum", "Clotting", "INR at 24-48 hours, lasts weeks", "Vitamin K1, long course"],
            ["Zinc phosphide", "Shock, acidosis", "Hours", "Supportive"],
            ["Aluminium phosphide", "Heart", "Hours", "Supportive; separate topic"],
          ],
        },
        {
          heading: "Stages and action",
          columns: ["Stage", "Time", "Action"],
          rows: [
            ["Gastrointestinal", "0-24 hours", "Resuscitate, glucose, admit"],
            ["Latent", "1-3 days", "Never discharge; INR 12 hourly"],
            ["Hepatic", "Day 2-5", "NAC, ICU, call transplant centre"],
            ["Outcome", "After day 5", "Recovery or transplant"],
          ],
        },
      ],
      remember: ["**See the wrapper before you treat.**", "**The well patient on day 1 is the dangerous one.**", "**No antidote for phosphorus.**", "**MELD 36 or INR 6 with encephalopathy: Kochi criteria.**", "**INR is a meter, not a target.**", "**No prophylactic vitamin K; check the 48-hour INR.**", "**Superwarfarin: months of vitamin K, not one dose.**", "**Psychiatric review before every discharge.**"],
    },
  },
};

export default revision;
