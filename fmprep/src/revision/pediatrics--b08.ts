import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-neonatal-resuscitation": {
    checked: "2026-10",
    updated: [
      "AHA-AAP Neonatal Resuscitation Guidelines 2025: ventilation-first algorithm, 21% oxygen start at 35 weeks or more retained.",
      "AHA-AAP 2025: delayed cord clamping at least 60 s; intact cord milking reasonable for non-vigorous babies 35-42 weeks; no milking under 28 weeks.",
      "ILCOR CoSTR 2025: PEEP about 5 cm H2O with PPV; no sustained inflations over 5 s in preterms; laryngeal mask for 34 weeks or more.",
      "AHA-AAP 2025: ECG for heart rate during compressions; adrenaline preferably IV/IO, repeat every 3-5 minutes.",
      "HBB 3rd edition 2021 and NSSK: golden minute remains the core of basic resuscitation.",
      "HELIX trial 2021: therapeutic hypothermia not advised in low-resource settings.",
    ],
    master: {
      heading: "Neonatal resuscitation - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Steps that help a newborn who is apnoeic, gasping or has HR under 100/min to breathe and circulate after birth"],
        ["Burden", "10% need help, 5% PPV, under 0.1% compressions or drugs; India NMR 19 (SRS 2021), asphyxia about one in five deaths"],
        ["Programme", "NSSK (MoHFW 2009), IAP NRP FGM, HBB 3e 2021; NBCC at every delivery point, NBSU, SNCU"],
        ["Pathophysiology", "Primary apnoea responds to stimulation; secondary apnoea needs PPV; bradycardia is hypoxic"],
        ["Preparation", "Room 25-28 °C, warmer on, two warm towels, checked bag (240 mL), masks 0 and 1, suction, trained person"],
        ["Assessment", "Term? Tone? Breathing or crying? Yes: skin-to-skin, delayed cord clamping. No: warmer"],
        ["Initial steps (30 s)", "Warm, position (sniffing), clear airway only if needed (mouth then nose), dry, stimulate, reposition"],
        ["Golden minute (60 s)", "Bag and mask, room air, 40-60/min, 20-25 cm H2O, chest rise; MR SOPA if no rise"],
        ["HR decisions", "100 or more: stop gradually; 60-99: ventilate better; under 60 after 30 s effective PPV: compressions 3:1, 100% O2"],
        ["Drugs", "Adrenaline 0.1 mg/mL IV 0.1-0.3 mL/kg every 3-5 min (ET 0.5-1 mL/kg); saline 10 mL/kg"],
        ["Oxygen and SpO2", "21% term, 21-30% preterm; right-hand SpO2 60-65% at 1 min to 85-95% at 10 min"],
        ["Post-resuscitation", "Temperature 36.5-37.5 °C, glucose above 45 mg/dL, Sarnat, seizures, AKI; cooling only in tertiary NICU (HELIX)"],
        ["Stopping", "No HR after all steps: discuss redirecting care at about 20 minutes"],
        ["Follow-up", "SNCU referral, DEIC neurodevelopmental follow-up, team debrief, LaQshya audit"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "NSSK resuscitation flow - the golden minute",
        caption: "Each box is one 30-second cycle; heart rate drives every decision after ventilation starts.",
        steps: [
          { label: "Birth: breathing or crying?", detail: "Yes: dry, skin-to-skin, cord clamp at 1-3 min, breastfeed", tone: "decision" },
          { label: "No: initial steps within 30 s", detail: "Warm, position, clear airway if needed, dry, stimulate, reposition" },
          { label: "Still apnoeic or gasping", tone: "decision", detail: "Gasping is treated like apnoea" },
          { label: "Bag and mask ventilation by 60 s", detail: "Room air, 40-60/min, chest rise; MR SOPA if none", tone: "warn" },
          { label: "Reassess after 30 s: breathing and HR", tone: "decision", detail: "Auscultate 6 s x 10" },
          { label: "HR 100 or more and breathing", detail: "Stop gradually, skin-to-skin, monitor", tone: "good" },
          { label: "HR 60-99: continue PPV, fix technique", detail: "Call for help, prepare referral" },
          { label: "HR under 60: compressions 3:1 and refer", detail: "100% oxygen, intubate or LMA, adrenaline at FRU/SNCU", tone: "warn" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation ladder in neonatal resuscitation",
        steps: [
          { label: "Routine care with mother", detail: "Vigorous term baby; delayed cord clamping 60 s or more", tone: "good" },
          { label: "Initial steps", detail: "Warm, position, dry, stimulate; suction only if blocked" },
          { label: "CPAP or free-flow oxygen", detail: "Breathing but laboured or SpO2 below target" },
          { label: "Positive pressure ventilation", detail: "Apnoea, gasping or HR under 100/min; PEEP 5 cm H2O", tone: "decision" },
          { label: "Alternative airway", detail: "ET tube or LMA (34 weeks or more) if mask fails or before compressions" },
          { label: "Chest compressions 3:1", detail: "HR under 60 after 30 s effective PPV; 100% oxygen", tone: "warn" },
          { label: "Adrenaline and volume", detail: "IV 0.01-0.03 mg/kg every 3-5 min; saline 10 mL/kg", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Basic (NSSK/PHC) versus advanced (NRP/SNCU) resuscitation",
        columns: ["Feature", "NSSK at PHC or sub-centre", "NRP at FRU or SNCU"],
        rows: [
          ["Who", "ANM, staff nurse, medical officer", "Paediatrician, trained NICU nurse, team"],
          ["Airway", "Positioning, mouth then nose suction", "Plus intubation, laryngeal mask"],
          ["Ventilation", "Self-inflating bag, room air", "Bag or T-piece, blended oxygen, PEEP"],
          ["Monitoring", "Chest rise, HR by stethoscope", "Pulse oximetry, ECG, CO2 detector"],
          ["Circulation", "Compressions if trained, then refer", "Compressions, UVC, adrenaline, saline"],
          ["After care", "Warmth, breastfeeding, refer if needed", "Glucose, Sarnat, seizures, cooling in tertiary NICU"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Neonatal resuscitation** helps a newborn who is apnoeic, gasping or has **heart rate under 100/min**.",
            "About **10%** of newborns need some help; under **1 in 1000** need compressions or drugs.",
            "India's **NMR is about 19** per 1000 (SRS 2021); asphyxia causes about one in five deaths.",
            "**NSSK** (MoHFW, 2009) trains staff at every delivery point in basic resuscitation.",
            "The **golden minute**: initial steps by 30 seconds, bag and mask by 60 seconds.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Antenatal**: preterm labour, pre-eclampsia, diabetes, IUGR, abnormal liquor volume, multiple pregnancy.",
            "**Intrapartum**: abnormal fetal heart rate, **meconium**, breech, cord prolapse, abruption, emergency caesarean.",
            "**Maternal drugs**: opioids, magnesium or general anaesthesia depress breathing.",
            "Up to **half** have no risk factor, so a trained person attends **every birth**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Lung aeration** drops pulmonary resistance and starts the newborn circulation.",
            "**Primary apnoea** responds to drying and stimulation.",
            "**Secondary apnoea** follows gasping and needs **PPV**; the two look the same at birth.",
            "Newborn **bradycardia is hypoxic**, so a rising heart rate shows ventilation is working.",
            "**100% oxygen** in term babies raises mortality compared with room air.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Apgar** scores heart rate, breathing, tone, reflex and colour at 1 and 5 minutes.",
            "Apgar **never decides** whether to resuscitate.",
            "ICD-10 asphyxia: **severe** 1-minute Apgar 0-3; **mild-moderate** 4-7.",
            "**Sarnat** HIE: stage 1 hyperalert, stage 2 lethargic with seizures, stage 3 coma and flaccid.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Prepare**: room 25-28 °C, warmer on, two warm towels, checked bag and masks size 0 and 1.",
            "**Vigorous baby**: skin-to-skin, **cord clamping at 1-3 minutes**, breastfeed within 1 hour.",
            "**Initial steps**: warm, position, clear airway only if blocked, dry, stimulate, reposition.",
            "Suction **mouth before nose**, and only when secretions block the airway.",
            "**Bag and mask** with room air at **40-60/min**, pressure for gentle chest rise.",
            "No chest rise: **MR SOPA** - mask, reposition, suction, open mouth, pressure, alternative airway.",
            "**Meconium, non-vigorous**: no routine tracheal suction; ventilate within the first minute.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Reassess after **30 seconds** of effective ventilation by heart rate.",
            "**HR under 60**: compressions **3:1**, two-thumb technique, lower third of sternum, **100% oxygen**.",
            "Intubate or use a **laryngeal mask** before compressions when possible.",
            "**Adrenaline 0.1 mg/mL**: IV **0.1-0.3 mL/kg** every 3-5 minutes; ET 0.5-1 mL/kg.",
            "**Saline 10 mL/kg** over 5-10 minutes for suspected blood loss.",
            "No **bicarbonate or naloxone** in the delivery room.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Under 32 weeks**: plastic wrap without drying, CPAP 5-6 cm H2O, start oxygen 21-30%.",
            "**No cord milking** under 28 weeks; milking may be reasonable for non-vigorous babies 35-42 weeks.",
            "**Diaphragmatic hernia**: no bag and mask; intubate and pass an orogastric tube.",
            "**Stopping**: no heart rate after all steps, discuss at about **20 minutes**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Pneumothorax**: sudden worsening with one-sided reduced air entry.",
            "**HIE** causes seizures, kidney injury, heart dysfunction and PPHN.",
            "Keep glucose **above 45 mg/dL** and temperature 36.5-37.5 °C after resuscitation.",
            "**Cooling** only in tertiary NICUs; HELIX showed harm in low-resource settings.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer to **SNCU** after prolonged PPV, compressions, drugs or encephalopathy.",
            "**Never stop ventilating** during transport; keep the baby warm.",
            "Follow asphyxiated babies at the **DEIC** for development and hearing.",
            "**Debrief** the team and audit each event under LaQshya.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**AHA-AAP 2025**: room air start at 35 weeks or more retained.",
            "**2025**: delay cord clamping at least 60 seconds when no resuscitation is needed.",
            "**ILCOR 2025**: PEEP about 5 cm H2O; no sustained inflations in preterms.",
            "**ECG** is recommended for heart rate during compressions.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in neonatal resuscitation",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxygen", "21% at 35 weeks or more; 21-30% under 35 weeks; 100% with compressions", "Titrate to pre-ductal SpO2 targets", "Hyperoxia injures lung, brain and retina"],
            ["Adrenaline 0.1 mg/mL", "IV/IO 0.1-0.3 mL/kg; ET 0.5-1 mL/kg", "Every 3-5 min while HR under 60", "Never use 1 mg/mL undiluted; IVH, tachyarrhythmia"],
            ["Normal saline", "10 mL/kg IV over 5-10 min", "Repeat once if needed", "Fast infusion in preterms risks IVH"],
            ["10% dextrose", "2 mL/kg IV, then GIR 6-8 mg/kg/min", "Until feeds established", "Avoid 25% dextrose; rebound hypoglycaemia"],
            ["Phenobarbitone", "20 mg/kg IV over 20 min, up to 40 mg/kg", "Maintenance 3-5 mg/kg/day", "Respiratory depression, hypotension"],
          ],
        },
        {
          heading: "Heart-rate decision points",
          columns: ["Finding", "Meaning", "Action"],
          rows: [
            ["Apnoea or gasping after initial steps", "Secondary apnoea likely", "Bag and mask by 60 seconds"],
            ["HR under 100/min", "Inadequate oxygenation", "Start or improve PPV (MR SOPA)"],
            ["HR under 60 after 30 s effective PPV", "Severe hypoxic bradycardia", "Compressions 3:1, 100% oxygen, airway"],
            ["HR under 60 after 60 s compressions", "Failed compressions and ventilation", "Adrenaline IV, consider saline"],
            ["HR 100 or more with breathing", "Recovery", "Stop PPV gradually, post-resuscitation care"],
          ],
        },
        {
          heading: "Baby not responding - differential",
          columns: ["Condition", "Clue", "Action"],
          rows: [
            ["Ineffective ventilation", "No chest rise", "MR SOPA"],
            ["Pneumothorax", "Sudden worsening, one-sided air entry", "Needle thoracocentesis"],
            ["Diaphragmatic hernia", "Scaphoid abdomen, heart sounds on right", "Intubate, orogastric tube, no bag and mask"],
            ["Choanal atresia", "Pink when crying, blue at rest", "Oral airway"],
            ["Hypovolaemia", "Pallor, weak pulses", "Saline 10 mL/kg or O-negative blood"],
            ["Cyanotic CHD or PPHN", "Good HR, low SpO2", "Echocardiography, NICU"],
          ],
        },
      ],
      remember: [
        "**Golden minute**: initial steps by 30 s, bag and mask by 60 s.",
        "**MR SOPA**: Mask, Reposition, Suction, Open mouth, Pressure, Alternative airway.",
        "**Breathe-two-three** gives 40-60 breaths a minute.",
        "Newborn compressions **3:1** - 90 compressions and 30 breaths a minute.",
        "**Room air** for term babies; 100% oxygen only with compressions.",
        "**M before N**: suction mouth before nose.",
        "**Apgar describes**, it never decides resuscitation.",
        "SpO2 targets: **60-65% at 1 minute, 80-85% at 5, 85-95% at 10**.",
      ],
    },
  },
};

export default revision;
