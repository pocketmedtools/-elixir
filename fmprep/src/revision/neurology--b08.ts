import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "neurology-myasthenia-gravis": {
    checked: "2026-10",
    updated: [
      "International Consensus Guidance for MG 2020 update (Neurology 2021): thymectomy for AChR-positive generalised MG aged 18-50; eculizumab and rituximab for refractory disease.",
      "Complement C5 inhibitors ravulizumab (FDA 2022) and zilucoplan (FDA/EMA 2023) added for AChR-positive generalised MG.",
      "FcRn inhibitors: efgartigimod SC (2023), rozanolixizumab (FDA 2023, EMA 2024; AChR and MuSK), nipocalimab (FDA 2025, from age 12).",
      "German DGN S2k guideline 2022 with 2025 revision: treatment goals, early escalation to biologics in highly active MG.",
      "Edrophonium no longer a routine test; cell-based assays recommended for seronegative MG.",
    ],
    master: {
      heading: "Master revision table - myasthenia gravis",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Autoimmune postsynaptic NMJ disease** (AChR, MuSK, LRP4 antibodies) with **fatigable weakness** of ocular, bulbar, limb and respiratory muscles; no sensory loss, normal pupils and reflexes."],
        ["Epidemiology", "Prevalence **150-250 per million**; bimodal - **women 20-40, men 60-80**; ocular onset 50-60%, of whom 50-80% generalise within 2 years; no Indian national registry."],
        ["Antibodies", "**AChR 85% generalised, 50% ocular**; **MuSK** 40% of AChR-negative generalised (IgG4, bulbar); LRP4 1-3%; rest seronegative."],
        ["Thymus", "**Hyperplasia ~65%** of early-onset AChR MG; **thymoma 10-15%** of all MG - CT chest in every patient."],
        ["Pathophysiology", "Complement damage, receptor internalisation and blockade lower the **safety factor**; **presynaptic rundown** on repeated firing gives fatigability and RNS decrement; cold improves transmission."],
        ["Classification", "**MGFA I** ocular, **II** mild, **III** moderate, **IV** severe, **V** intubated; a = limb, b = bulbar/respiratory; track with **MG-ADL** (2-point change meaningful)."],
        ["Clinical features", "Ptosis, diplopia, evening worsening, nasal speech, fatigable chewing, dysphagia, **myasthenic snarl**, proximal and neck weakness, dyspnoea."],
        ["Bedside signs", "Sustained upgaze 60 s, **curtain sign**, **Cogan lid twitch**, peek sign, arm abduction time, single-breath count; **pupils spared**."],
        ["Investigations", "**Ice-pack test** (2 mm in 2-5 min); AChR then MuSK/LRP4; **RNS 3 Hz decrement over 10%**; **SFEMG jitter** (most sensitive); CT chest; TFT; TB, HBV, TPMT before immunotherapy."],
        ["Treatment - first line", "**Pyridostigmine 30-60 mg 4-6 hourly**; **prednisolone start 10-20 mg, raise 5 mg every 3-5 days to 1 mg/kg**, taper to alternate-day minimum."],
        ["Treatment - escalation", "**Azathioprine 2-3 mg/kg/day**, **mycophenolate 1-1.5 g BD**, tacrolimus, methotrexate; **thymectomy** (thymoma; AChR+ generalised 18-50); refractory - **rituximab, C5 inhibitors, FcRn inhibitors**."],
        ["Crisis", "Respiratory failure; **20/30/40 rule** (FVC under 20 mL/kg, NIF weaker than -30, MEP under 40); BiPAP early; **IVIg 2 g/kg** or **PLEX x5**; withhold pyridostigmine; steroids; treat infection."],
        ["Special groups", "Pregnancy: worse in 1st trimester and post-partum; **no magnesium**, no MMF/methotrexate; **neonatal MG 10-20%**; elderly - early steroid-sparing; renal impairment - reduce pyridostigmine."],
        ["Drugs to avoid", "**Aminoglycosides, fluoroquinolones, macrolides, magnesium, beta-blockers**, quinine, chloroquine, D-penicillamine, checkpoint inhibitors, botulinum toxin."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Suspected myasthenia gravis - diagnostic work-up",
        steps: [
          { label: "Fatigable ptosis, diplopia or bulbar weakness?", detail: "Pupils normal, reflexes and sensation normal", tone: "decision" },
          { label: "Check breathing and swallowing first", detail: "Single-breath count under 20, FVC falling, choking - admit now", tone: "warn" },
          { label: "Bedside fatigability and ice-pack test", detail: "Sustained upgaze 60 s; ice 2-5 min, 2 mm or more improvement" },
          { label: "AChR binding antibody", detail: "Negative: MuSK, then LRP4 and cell-based assays", tone: "decision" },
          { label: "RNS 3 Hz or SFEMG if seronegative", detail: "Decrement over 10%; increased jitter" },
          { label: "CT chest and baseline tests", detail: "Thymoma 10-15%; TFT, glucose, TB, HBV, TPMT" },
          { label: "Confirmed MG - classify by MGFA and treat", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder in generalised MG",
        steps: [
          { label: "Pyridostigmine", detail: "30-60 mg every 4-6 h; glycopyrrolate for muscarinic effects" },
          { label: "Prednisolone, low and slow", detail: "10-20 mg/day, up by 5 mg every 3-5 days to 1 mg/kg" },
          { label: "Steroid-sparing agent", detail: "Azathioprine 2-3 mg/kg/day or mycophenolate 1-1.5 g BD" },
          { label: "Thymectomy", detail: "All thymomas; AChR-positive generalised aged 18-50", tone: "good" },
          { label: "Refractory: rituximab or biologics", detail: "Rituximab (MuSK); C5 inhibitors (AChR+); FcRn inhibitors", tone: "decision" },
          { label: "Crisis rescue", detail: "IVIg 2 g/kg over 2-5 days or PLEX 5 exchanges; ICU", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Myasthenia gravis versus Lambert-Eaton syndrome",
        columns: ["Feature", "Myasthenia gravis", "Lambert-Eaton syndrome"],
        rows: [
          ["Site", "Postsynaptic", "Presynaptic"],
          ["Antibody", "AChR, MuSK, LRP4", "P/Q-type VGCC"],
          ["First muscles", "Ocular and bulbar", "Proximal legs"],
          ["Exercise", "Worsens", "Brief improvement"],
          ["Reflexes", "Normal", "Reduced, return after exercise"],
          ["Autonomic", "Absent", "Dry mouth, constipation, impotence"],
          ["RNS", "Decrement over 10% at 3 Hz", "Increment over 100% at high rate"],
          ["Association", "Thymoma 10-15%", "Small cell lung cancer 50-60%"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Myasthenia gravis** is an autoimmune disease of the postsynaptic neuromuscular junction.",
            "Hallmark is **fatigable weakness**: worse with use and in the evening, better with rest.",
            "Onset is **bimodal**: women aged 20-40 and men aged 60-80.",
            "About **half present with ptosis or diplopia**; most generalise within 2 years.",
            "**Thymoma** is found in 10-15% and thymic hyperplasia in most young AChR-positive patients.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**AChR antibodies** in 85% of generalised and 50% of ocular MG.",
            "**MuSK antibodies** in 40% of AChR-negative generalised MG; bulbar-predominant.",
            "**LRP4** antibodies in a few; the rest are seronegative.",
            "Associated **autoimmune thyroid disease** in 10-15%.",
            "Triggers: **infection**, surgery, pregnancy, rapid steroid taper and NMJ-blocking drugs.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Antibodies destroy, internalise and block receptors, lowering the **safety factor**.",
            "**Presynaptic rundown** with repeated firing explains fatigability and the RNS decrement.",
            "**Cold slows cholinesterase**, which is why the ice-pack test works.",
            "Pyridostigmine keeps acetylcholine in the cleft longer; it treats symptoms, not the disease.",
            "**Pupils are spared** because the iris sphincter is smooth muscle under muscarinic control.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Ptosis** that shifts sides and binocular diplopia that goes on closing one eye.",
            "Bulbar: **nasal speech**, fatigable chewing, dysphagia, nasal regurgitation.",
            "Face: **myasthenic snarl**, weak eye closure; limbs: proximal and neck weakness.",
            "Signs: **sustained upgaze**, curtain sign, Cogan lid twitch, peek sign.",
            "No sensory loss, normal reflexes, normal pupils, no sphincter problems.",
            "**MGFA class**: I ocular, II mild, III moderate, IV severe, V intubated.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Ice-pack test**: 2-5 minutes of ice, 2 mm or more lid rise is positive.",
            "**AChR antibody** first; if negative, MuSK then LRP4 and cell-based assays.",
            "**RNS at 3 Hz**: decrement over 10% is positive.",
            "**Single-fibre EMG** is the most sensitive test, over 95%.",
            "**CT chest** in every patient for thymoma; check thyroid function.",
            "Before immunotherapy: glucose, TB and hepatitis B screen, **TPMT** for azathioprine.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Pyridostigmine** 30-60 mg every 4-6 hours while awake.",
            "Treat cramps and diarrhoea with **glycopyrrolate** or propantheline.",
            "**Prednisolone low and slow**: 10-20 mg, up by 5 mg every 3-5 days.",
            "Target about **1 mg/kg**, then taper slowly to the lowest alternate-day dose.",
            "Protect bones with **calcium and vitamin D**; give a drug-avoid card.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Steroid-sparing: **azathioprine 2-3 mg/kg/day** or mycophenolate 1-1.5 g twice daily.",
            "These take **6-12 months** to work; start them early.",
            "**Thymectomy** for every thymoma and AChR-positive generalised MG aged 18-50.",
            "**MuSK MG**: no thymectomy; **rituximab** works well.",
            "Refractory AChR MG: **complement inhibitors** or **FcRn inhibitors**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Myasthenic crisis** is respiratory failure needing ventilation; infection is the usual trigger.",
            "Monitor **FVC and NIF**; SpO2 falls late and misleads.",
            "**20/30/40 rule**: FVC under 20 mL/kg, NIF weaker than -30, MEP under 40.",
            "Give **IVIg 2 g/kg** over 2-5 days or **plasma exchange** 5 times.",
            "**Withhold pyridostigmine** on the ventilator; start steroids; treat infection.",
            "Cholinergic crisis shows **miosis, secretions, bradycardia** and fasciculations.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: worse in first trimester and post-partum; azathioprine and prednisolone are safe.",
            "**Magnesium sulphate is contraindicated**; use levetiracetam or phenytoin in eclampsia.",
            "**Neonatal MG** in 10-20% of babies; watch for 48-72 hours.",
            "Elderly: early steroid-sparing therapy; reduce pyridostigmine in **renal impairment**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**International Consensus 2020**: thymectomy for AChR-positive generalised MG aged 18-50.",
            "**Ravulizumab** (2022) and **zilucoplan** (2023) joined eculizumab as C5 inhibitors.",
            "**Efgartigimod**, **rozanolixizumab** (2023) and **nipocalimab** (2025) block FcRn.",
            "**DGN 2025**: set treatment goals and escalate early in highly active MG.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in myasthenia gravis",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pyridostigmine", "30-60 mg oral every 4-6 h", "Lasts 3-4 h; long-term as needed", "Cramps, diarrhoea, salivation; cholinergic weakness in excess"],
            ["Prednisolone", "Start 10-20 mg/day, to 1 mg/kg (max 60-80 mg)", "Benefit in 2-4 weeks; taper over months", "Early worsening, diabetes, osteoporosis, cataract"],
            ["Azathioprine", "2-3 mg/kg/day oral", "Onset 6-12 months", "Leukopenia (TPMT), hepatitis, pancreatitis"],
            ["Mycophenolate", "1-1.5 g oral twice daily", "Onset 6-12 months", "Teratogenic, diarrhoea, cytopenia"],
            ["IVIg", "2 g/kg over 2-5 days", "Acts in 5-10 days, lasts 3-6 weeks", "Thrombosis, aseptic meningitis, renal failure"],
            ["Plasma exchange", "5 exchanges over 10-14 days", "Acts in days", "Hypotension, line sepsis, hypocalcaemia"],
            ["Rituximab", "1 g IV x2, two weeks apart", "Repeat on relapse", "Infusion reaction, HBV reactivation"],
            ["Eculizumab / ravulizumab / zilucoplan", "IV or SC per label", "Continuous; AChR-positive only", "Meningococcal infection; vaccinate first"],
            ["Efgartigimod / rozanolixizumab / nipocalimab", "IV or SC cycles per label", "Cyclical or continuous", "Infection, low IgG, headache"],
          ],
        },
        {
          heading: "MGFA clinical classification",
          columns: ["Class", "Description"],
          rows: [
            ["I", "Ocular weakness only"],
            ["II", "Mild generalised weakness"],
            ["III", "Moderate generalised weakness"],
            ["IV", "Severe generalised weakness"],
            ["V", "Intubation needed"],
            ["a / b", "a = limb and axial; b = oropharyngeal and respiratory"],
          ],
        },
        {
          heading: "Differential diagnosis",
          columns: ["Condition", "Clue that separates it"],
          rows: [
            ["Lambert-Eaton syndrome", "Proximal legs, areflexia, autonomic, improves with brief exercise"],
            ["Botulism", "Descending paralysis with dilated pupils"],
            ["Miller Fisher syndrome", "Ophthalmoplegia, ataxia, areflexia; anti-GQ1b"],
            ["Third-nerve palsy", "Fixed ptosis, dilated pupil if compressive"],
            ["Thyroid eye disease", "Proptosis and lid retraction"],
            ["CPEO / oculopharyngeal dystrophy", "Slow, symmetrical, non-fluctuating"],
            ["Bulbar motor neurone disease", "Tongue wasting and fasciculation"],
            ["Elapid snake bite", "Ptosis after bite; cobra responds to neostigmine, krait does not"],
          ],
        },
      ],
      remember: [
        "**Fatigable, fluctuating, pupils spared, reflexes normal** - think MG.",
        "**Ice 2-5 minutes, 2 mm better** - positive ice-pack test.",
        "**3 Hz decrement over 10%** = MG; **increment over 100%** = LEMS.",
        "**CT chest for everyone** - thymoma in 10-15%.",
        "**Prednisolone low and slow** - high starts cause early crisis.",
        "**20/30/40** - FVC, NIF, MEP thresholds for intubation.",
        "**No magnesium, aminoglycoside or fluoroquinolone** in MG.",
        "**MuSK**: bulbar, pyridostigmine-intolerant, no thymectomy, rituximab.",
      ],
    },
  },
};

export default revision;
