import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-general-anaesthesia-basics": {
    checked: "2026-10",
    updated: [
      "ASA Practice Guidelines for Monitoring and Antagonism of Neuromuscular Blockade 2023: quantitative TOF, ratio at least 0.9, sugammadex preferred for aminosteroid block.",
      "ESAIC guideline on residual neuromuscular blockade 2023: routine quantitative monitoring.",
      "ASA Difficult Airway Practice Guidelines 2022: limited attempts, awake intubation, early invasive airway.",
      "ASA Preoperative Fasting Guideline 2023: carbohydrate clear fluids up to 2 h.",
      "Multisociety GLP-1 receptor agonist guidance 2024: continue in most, 24 h liquid diet, full-stomach precautions if symptomatic.",
      "EU F-gas Regulation 2024/573: desflurane banned from 1 January 2026 except where medically essential.",
    ],
    master: {
      heading: "General anaesthesia and muscle relaxants - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Reversible drug-induced unconsciousness, not rousable by pain; triad hypnosis + analgesia + relaxation; balanced anaesthesia (Lundy)"],
        ["Phases", "Premedication, pre-oxygenation, induction, airway, maintenance, reversal, emergence, recovery"],
        ["Guedel's stages", "I analgesia; II delirium (laryngospasm, vomiting); III surgical, 4 planes; IV medullary paralysis"],
        ["Mechanism", "GABA-A potentiation (propofol, volatiles, thiopentone); NMDA antagonism (ketamine, N2O); spinal cord gives immobility"],
        ["Inhalational agents", "MAC: halothane 0.75, isoflurane 1.15, sevoflurane 2, desflurane 6, N2O 104; low blood:gas means fast onset"],
        ["IV agents", "Propofol 1.5-2.5 mg/kg; thiopentone 3-5 mg/kg; etomidate 0.2-0.3 mg/kg; ketamine 1-2 mg/kg"],
        ["Relaxant classes", "Depolarising: suxamethonium. Non-depolarising: aminosteroids (roc, vec, panc), benzylisoquinoliniums (atracurium, cisatracurium)"],
        ["Suxamethonium", "1-1.5 mg/kg; onset 30-60 s, lasts 5-10 min; plasma cholinesterase; for RSI; hyperkalaemia, MH trigger"],
        ["Rocuronium", "0.6 mg/kg routine, 1.2 mg/kg RSI; 30-60 min; reversed by sugammadex at any depth"],
        ["Monitoring", "Quantitative TOF at adductor pollicis; capnography confirms tube; BIS 40-60 for depth"],
        ["Reversal", "Neostigmine 0.04-0.05 mg/kg + glycopyrrolate at TOF count 2-4; sugammadex 2/4/16 mg/kg; target TOFR at least 0.9"],
        ["Malignant hyperthermia", "RYR1; rising EtCO2 earliest sign; stop triggers, dantrolene 2.5 mg/kg, cool, treat K+"],
        ["Special groups", "CKD/liver: atracurium/cisatracurium; myasthenia resistant to sux; children: atropine before sux"],
        ["Fasting", "Clear fluids 2 h, breast milk 4 h, formula/light meal 6 h, fatty meal 8 h"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Delayed awakening or apnoea after general anaesthesia",
        caption: "Work through the reversible causes in order",
        steps: [
          { label: "Confirm airway, oxygenation and ventilation first", detail: "100% O2, support breathing, check capnography and SpO2", tone: "warn" },
          { label: "Is the patient weak but trying to breathe?", detail: "Jerky, see-saw breaths, cannot lift head - check TOF ratio", tone: "decision" },
          { label: "TOF ratio under 0.9 - residual block", detail: "Give sugammadex or neostigmine-glycopyrrolate; ventilate", tone: "neutral" },
          { label: "Apnoea for hours after suxamethonium only", detail: "Pseudocholinesterase deficiency; sedate and ventilate; dibucaine number", tone: "neutral" },
          { label: "Pinpoint pupils, slow deep breaths, normal power", detail: "Opioid excess - naloxone 40-100 mcg IV titrated", tone: "neutral" },
          { label: "Check glucose, Na+, ABG, temperature, pupils", detail: "Exclude hypoglycaemia, TURP, hypercapnia, hypothermia, stroke", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Reversal of non-depolarising neuromuscular block by depth",
        caption: "Choose the agent and dose by the measured depth of block",
        steps: [
          { label: "Intense block (PTC 0) - wait or sugammadex 16 mg/kg", detail: "Neostigmine will not work; 16 mg/kg for immediate rocuronium rescue", tone: "warn" },
          { label: "Deep block (PTC 1-2, TOF count 0) - sugammadex 4 mg/kg", detail: "Neostigmine unreliable at this depth" },
          { label: "Moderate block (TOF count 2-4) - sugammadex 2 mg/kg or neostigmine", detail: "Neostigmine 0.04-0.05 mg/kg + glycopyrrolate 0.2 mg per mg", tone: "neutral" },
          { label: "Minimal block (TOFR 0.4-0.9) - neostigmine reasonable", detail: "Or sugammadex 2 mg/kg", tone: "neutral" },
          { label: "Confirm TOF ratio at least 0.9 before extubation", detail: "Quantitative monitor, not head lift (ASA 2023)", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Depolarising versus non-depolarising block",
        columns: ["Feature", "Depolarising (suxamethonium)", "Non-depolarising"],
        rows: [
          ["Mechanism", "Agonist, persistent depolarisation", "Competitive antagonist"],
          ["Fasciculations", "Yes", "No"],
          ["TOF / tetanic fade", "Absent (phase I)", "Present"],
          ["Post-tetanic potentiation", "Absent", "Present"],
          ["Anticholinesterase", "Prolongs block", "Reverses block"],
          ["Myasthenia gravis", "Resistant", "Very sensitive"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**General anaesthesia** is reversible, drug-induced loss of consciousness; the patient cannot be roused by pain.",
            "The **triad** is hypnosis, analgesia and muscle relaxation.",
            "**Balanced anaesthesia** gives each part with a separate drug, so each dose is smaller and safer.",
            "Phases: premedication, pre-oxygenation, **induction**, airway, **maintenance**, reversal, emergence, recovery.",
            "The **WHO checklist** (sign in, time out, sign out) lowers surgical mortality.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Guedel's stages**: I analgesia, II delirium, III surgical (4 planes), IV medullary paralysis.",
            "**Stage II** is dangerous: laryngospasm, vomiting, breath-holding, dilated pupils.",
            "Most surgery is done in **stage III plane 2** (fixed eyeballs, corneal reflex lost).",
            "Relaxants are **depolarising** (suxamethonium) or **non-depolarising**.",
            "Non-depolarisers are **aminosteroids** (roc, vec, panc) or **benzylisoquinoliniums** (atracurium, cisatracurium).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Most hypnotics **potentiate GABA-A** chloride currents; ketamine and N2O block **NMDA** receptors.",
            "Low **blood:gas coefficient** means fast onset and offset (sevoflurane, desflurane, N2O).",
            "Low **MAC** means high potency (halothane most potent).",
            "**Suxamethonium** depolarises the end plate persistently, so fasciculation is followed by flaccid paralysis.",
            "**Non-depolarisers** competitively block the receptor; neostigmine raises ACh to outcompete them.",
            "**Diaphragm** is paralysed last and recovers first, so airway muscles may still be weak.",
          ],
        },
        {
          title: "Drugs and doses",
          points: [
            "**Propofol 1.5-2.5 mg/kg** induction; smooth, antiemetic; causes pain on injection and hypotension.",
            "**Thiopentone 3-5 mg/kg**; avoid in porphyria; intra-arterial injection causes gangrene.",
            "**Etomidate 0.2-0.3 mg/kg** is the most cardiostable; causes adrenal suppression.",
            "**Suxamethonium 1-1.5 mg/kg**: fastest on, shortest acting; the classic RSI drug.",
            "**Rocuronium 1.2 mg/kg** is the RSI alternative; reversible by sugammadex.",
            "**Atracurium/cisatracurium**: Hofmann elimination - best in renal and liver failure.",
          ],
        },
        {
          title: "Monitoring and reversal",
          points: [
            "**Capnography** confirms the tube: no trace means wrong place.",
            "**Quantitative TOF** at the adductor pollicis measures depth and recovery.",
            "**Neostigmine 0.04-0.05 mg/kg** (max 5 mg) only at TOF count 2 or more.",
            "Always give **glycopyrrolate 0.2 mg per 1 mg neostigmine** to stop bradycardia.",
            "**Sugammadex 2/4/16 mg/kg** by depth; reverses only rocuronium and vecuronium.",
            "Confirm a measured **TOF ratio of at least 0.9** before extubation, not a head lift.",
          ],
        },
        {
          title: "Inpatient and emergency care",
          points: [
            "**RSI**: pre-oxygenate, induction agent, suxamethonium or rocuronium 1.2 mg/kg, intubate.",
            "**Failed intubation**: limit attempts, oxygenate by supraglottic airway, wake if possible.",
            "**Cannot intubate cannot oxygenate**: scalpel cricothyroidotomy.",
            "**Laryngospasm**: 100% O2, CPAP, jaw thrust, deepen with propofol, then suxamethonium.",
            "**Malignant hyperthermia**: stop triggers, dantrolene 2.5 mg/kg, cool, treat hyperkalaemia.",
            "**PACU discharge** by Aldrete score of 9 or more.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: MAC falls, rapid desaturation, aspiration risk - RSI with uterine displacement.",
            "**Elderly**: reduce doses; risk of postoperative delirium; avoid benzodiazepines.",
            "**Children**: sevoflurane induction; give **atropine before suxamethonium**.",
            "**CKD and liver failure**: use atracurium or cisatracurium.",
            "**Myasthenia**: resistant to suxamethonium, very sensitive to non-depolarisers.",
            "**Burns, crush, paraplegia after 24-72 h**: suxamethonium causes hyperkalaemic arrest.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Suxamethonium**: hyperkalaemia, bradycardia, myalgia, raised IOP/ICP, MH trigger, prolonged apnoea.",
            "**Residual block (TOFR under 0.9)** causes hypoxia, aspiration and reintubation.",
            "**Nitrous oxide** expands air spaces, causes diffusion hypoxia and inactivates vitamin B12.",
            "Earliest sign of **malignant hyperthermia** is a rising EtCO2; hyperthermia is late.",
            "**Awareness under anaesthesia** is commonest with relaxants, caesarean GA and TIVA.",
            "Common minor harms: **PONV**, sore throat, dental and nerve injury.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ASA 2023**: use quantitative TOF, target ratio 0.9, prefer sugammadex for aminosteroid block.",
            "**ASA 2022** difficult airway: awake intubation if predicted, limited attempts, early invasive airway.",
            "**ASA fasting 2023**: carbohydrate clear fluids allowed up to 2 hours.",
            "**GLP-1 agonists 2024**: usually continued, 24 h liquid diet, treat as full stomach if symptomatic.",
            "**EU 2024**: desflurane banned from January 2026 except where essential.",
            "**Sugammadex** reduces contraceptive effect for 7 days - advise barrier method.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for GA, relaxation and reversal",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Propofol", "1.5-2.5 mg/kg IV", "5-10 min", "Pain on injection, hypotension, apnoea; infusion syndrome"],
            ["Suxamethonium", "1-1.5 mg/kg IV", "5-10 min", "Hyperkalaemia, bradycardia, myalgia, MH trigger; avoid in burns and crush"],
            ["Rocuronium", "0.6 mg/kg; 1.2 mg/kg RSI", "30-60 min", "Anaphylaxis; reversed by sugammadex"],
            ["Atracurium / cisatracurium", "0.5 / 0.15-0.2 mg/kg IV", "30-60 min", "Atracurium histamine (avoid in asthma); best in renal/liver failure"],
            ["Neostigmine + glycopyrrolate", "0.04-0.05 mg/kg + 0.2 mg per mg IV", "Peak 10 min", "Bradycardia, secretions; only at TOF count 2+; useless in deep block"],
            ["Sugammadex", "2 / 4 / 16 mg/kg IV", "2-3 min", "Anaphylaxis; not for CrCl under 30; cuts contraceptive effect 7 days"],
          ],
        },
        {
          heading: "Depolarising versus non-depolarising block",
          columns: ["Feature", "Depolarising (suxamethonium)", "Non-depolarising"],
          rows: [
            ["Mechanism", "Agonist, persistent depolarisation", "Competitive antagonist"],
            ["Fasciculations", "Present", "Absent"],
            ["TOF and tetanic fade", "Absent (phase I)", "Present"],
            ["Post-tetanic potentiation", "Absent", "Present"],
            ["Anticholinesterase effect", "Prolongs phase I block", "Reverses block"],
            ["Myasthenia gravis", "Resistant", "Very sensitive"],
          ],
        },
        {
          heading: "Inhalational agents - MAC and solubility",
          columns: ["Agent", "MAC (%)", "Blood:gas", "Note"],
          rows: [
            ["Nitrous oxide", "104", "0.47", "Analgesic, weak hypnotic; expands air spaces; diffusion hypoxia"],
            ["Halothane", "0.75", "2.4", "Most potent; arrhythmias with adrenaline; hepatitis"],
            ["Isoflurane", "1.15", "1.4", "Pungent; cheap maintenance agent"],
            ["Sevoflurane", "About 2", "0.65", "Non-pungent - agent of choice for inhalational induction"],
            ["Desflurane", "About 6", "0.42", "Fastest recovery; pungent; EU ban 2026"],
          ],
        },
      ],
      remember: [
        "**Triad**: hypnosis, analgesia, relaxation - balanced anaesthesia gives each separately.",
        "Guedel: **'All Dogs Sniff Meat'** - Analgesia, Delirium, Surgical, Medullary paralysis.",
        "**Low MAC = high potency; low blood:gas = fast on and off.**",
        "**Sux** = fastest on, shortest off; the only depolariser; dibucaine 80 normal, 20 homozygote deficient.",
        "**Atracurium = Hofmann** - choice in renal and liver failure; avoid in asthma.",
        "**Neostigmine always with glycopyrrolate**, never at TOF count 0; sugammadex reverses only roc and vec.",
        "Adequate reversal is a **measured TOF ratio of 0.9**, not a head lift (ASA 2023).",
        "**Earliest MH sign = rising EtCO2**; dantrolene 2.5 mg/kg; no calcium-channel blockers.",
      ],
    },
  },
};

export default revision;
