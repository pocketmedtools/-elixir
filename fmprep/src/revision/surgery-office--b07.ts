import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-tetanus-prophylaxis-wounds": {
    checked: "2026-10",
    updated: [
      "ACIP 2020 (carried into CDC 2024-2025 schedules): Td or Tdap interchangeable for boosters, wound management and catch-up.",
      "CDC immunisation schedules 2025: wound table unchanged - 10 years clean, 5 years tetanus-prone, TIG for unknown or under 3 doses.",
      "MoHFW Td operational guidelines 2018: TT fully replaced by Td for wounds, pregnancy and adolescents.",
      "WHO position paper 2017 and tetanus fact sheet 2023: 6-dose schedule; TIG 500 IU sufficient for treatment.",
      "UKHSA Green Book chapter 30: three-tier wound classification and 5-dose definition of full immunisation noted as a difference.",
      "U-WIN 2024: digital registry to record Td doses given for wounds and pregnancy.",
    ],
    master: {
      heading: "Master revision table - tetanus prophylaxis in wounds",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Wound toilet plus **Td 0.5 mL IM** and, when indicated, **human TIG 250 IU IM** to prevent tetanus after injury."],
        ["Epidemiology", "About **35,000 deaths worldwide (GBD 2019)**; **India MNTE validated May 2015**; adult tetanus persists; **NFHS-5 full immunisation 76.4%**."],
        ["Organism", "**C. tetani**: Gram-positive anaerobe, **drumstick terminal spore**, in soil and dung; spores killed by autoclave 121 C for 15 min."],
        ["Mechanism", "**Tetanospasmin** travels retrogradely, cleaves **synaptobrevin**, blocks **GABA and glycine** release: rigidity, spasms, autonomic storm."],
        ["Tetanus-prone wound", "Over **6 hours**, soil or faeces, **puncture, crush, burn, bite, frostbite**, compound fracture, dead tissue or foreign body."],
        ["Prophylaxis rule", "Clean: Td if unknown, under 3 doses or **10 years+**. Tetanus-prone: Td if **5 years+**; **TIG only if unknown or under 3 doses**."],
        ["Administration", "Same day, **separate syringe, different limb**; complete series 0, 4 weeks, 6-12 months; continue, never restart."],
        ["Special groups", "Immunocompromised: TIG for any tetanus-prone wound; pregnancy: Td safe; under 7 years: DPT; no TIG: **equine ATS 1,500 IU after test dose**."],
        ["Established tetanus", "Trismus first, **risus sardonicus**, opisthotonus, spasms with clear sensorium; **spatula test**; Ablett I-IV."],
        ["Treatment of disease", "ICU, **TIG 500 IU IM**, debridement, **metronidazole 500 mg IV 6-8 hourly 7-10 days**, diazepam, **MgSO4**, airway; start Td."],
        ["Complications", "Arthus reaction from over-boosting; ATS anaphylaxis and serum sickness; disease: laryngospasm, autonomic death, fractures, mortality 10-50%."],
        ["Prevention", "UIP: pentavalent 6-10-14 weeks, DPT 16-24 months and 5-6 years, **Td 10 and 16 years**; Td in pregnancy; clean delivery and cord care."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Wound in the OPD - tetanus decision",
        steps: [
          { label: "Signs of tetanus already? Trismus, dysphagia, spasms", detail: "Yes - admit to ICU, TIG 500 IU, metronidazole", tone: "warn" },
          { label: "Clean and debride the wound", detail: "Saline 50-100 mL per cm; remove foreign body and dead tissue" },
          { label: "Clean minor or tetanus-prone?", detail: "Prone: over 6 h, soil, puncture, crush, burn, bite, dead tissue", tone: "decision" },
          { label: "Documented doses: unknown/under 3, or 3+?", detail: "Uncertain history counts as unknown", tone: "decision" },
          { label: "Years since last dose", detail: "Booster if 10+ (clean) or 5+ (tetanus-prone)", tone: "decision" },
          { label: "Give Td 0.5 mL IM, plus TIG 250 IU if prone and under 3 doses", detail: "Separate syringe, opposite limb; card and recall", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Established tetanus - management ladder",
        steps: [
          { label: "Quiet dark room in HDU/ICU, minimal handling", detail: "Early airway assessment" },
          { label: "Neutralise toxin: human TIG 500 IU IM", detail: "Equine ATS only if TIG unavailable, after test dose" },
          { label: "Remove source: debride wound, metronidazole", detail: "500 mg IV every 6-8 hours for 7-10 days" },
          { label: "Control spasms: diazepam or midazolam", detail: "Add MgSO4 40 mg/kg load, then 2 g/h; Mg 2-4 mmol/L" },
          { label: "Refractory: tracheostomy, paralysis, ventilation", detail: "Ablett grade III-IV", tone: "warn" },
          { label: "Autonomic storm: magnesium, labetalol", detail: "Avoid pure beta-blockers such as propranolol", tone: "warn" },
          { label: "Start Td course before discharge", detail: "Disease gives no immunity", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Td versus tetanus immunoglobulin",
        columns: ["Feature", "Td (toxoid)", "TIG (human immunoglobulin)"],
        rows: [
          ["Type of immunity", "Active, with memory", "Passive, no memory"],
          ["Onset and duration", "Weeks; lasts about 10 years after full series", "Immediate; lasts about 4 weeks"],
          ["Dose", "0.5 mL IM deltoid", "250 IU IM prophylaxis; 500 IU treatment"],
          ["Indication", "Unknown or under 3 doses, or interval passed", "Tetanus-prone and unknown or under 3 doses; immunocompromised"],
          ["Main adverse effect", "Arthus reaction if over-boosted", "Rare hypersensitivity; no test dose"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Tetanus prophylaxis** is wound toilet plus Td and, when needed, tetanus immunoglobulin.",
            "**Tetanus** is a toxin disease: rigidity and reflex spasms with a clear sensorium.",
            "India achieved **maternal and neonatal tetanus elimination** in May 2015.",
            "Adult tetanus still occurs in farm workers, the **elderly** and after unsafe abortion.",
            "India replaced **TT with Td** in the programme from 2018-19.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**C. tetani** is a Gram-positive anaerobe with a **drumstick** terminal spore.",
            "Spores live in **soil, dust and dung**; autoclaving at 121 C for 15 minutes kills them.",
            "Anaerobic wounds let spores germinate: **dead tissue, foreign body, crush, pus**.",
            "Hidden portals: **otitis media**, dental infection, unsafe abortion, umbilical stump, injection drug use.",
            "Risk is highest with **no or incomplete vaccination**, age over 60 and immunosuppression.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Tetanospasmin** travels by retrograde axonal transport to the spinal cord and brainstem.",
            "It cleaves **synaptobrevin**, blocking **GABA and glycine** release from inhibitory interneurons.",
            "**Trismus** comes first because the shortest nerves are reached first.",
            "Bound toxin cannot be neutralised, so **TIG must be early**.",
            "A protective antitoxin level is **0.01 IU/mL**; the disease itself gives **no immunity**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Clean minor wound**: recent, superficial, clean, no dead tissue.",
            "**Tetanus-prone**: over 6 hours, soil or faeces, puncture, crush, burn, bite, frostbite, dead tissue.",
            "UK adds **high-risk tetanus-prone**: heavy soil or manure, extensive dead tissue, delayed surgery.",
            "Disease forms: **generalised, localised, cephalic** (facial palsy) and **neonatal**.",
            "**Ablett grades I-IV**: mild trismus up to severe autonomic storm.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Record time, place and mechanism of injury, and **documented** vaccination dates.",
            "Uncertain vaccination history is treated as **unknown**.",
            "Ask about prior **Arthus reaction**, anaphylaxis, immunosuppression and diabetes.",
            "Established tetanus: **trismus, risus sardonicus, opisthotonus**, board-like abdomen.",
            "**Spatula test**: the patient bites the spatula instead of gagging.",
            "Labile BP, tachycardia and sweating mean **autonomic storm**.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Dental or peritonsillar abscess**: local swelling and pain, no generalised rigidity.",
            "**Drug dystonia**: settles within minutes with IV promethazine or benztropine.",
            "**Strychnine**: jaw relaxes between spasms; confirm by toxicology.",
            "**Hypocalcaemia**: carpopedal spasm, Chvostek and Trousseau signs, low calcium.",
            "**Meningitis** has fever, altered sensorium and abnormal CSF.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Clean, irrigate and **debride**; leave dirty wounds open for delayed closure.",
            "Clean wound: **Td 0.5 mL IM** if unknown, under 3 doses, or **10 years or more**.",
            "Tetanus-prone wound: Td if **5 years or more**; add **TIG 250 IU** only if unknown or under 3 doses.",
            "Give Td and TIG with **separate syringes in different limbs**.",
            "Use **TIG 500 IU** for wounds over 24 hours, heavy contamination, burns or weight over 90 kg.",
            "Complete the series at **4 weeks and 6-12 months**; continue, never restart.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Admit any suspected tetanus to a **quiet ICU room**; protect the airway early.",
            "Give **TIG 500 IU IM** and debride the wound.",
            "**Metronidazole 500 mg IV 6-8 hourly** for 7-10 days; penicillin may worsen spasms.",
            "Control spasms with **diazepam** and **magnesium sulphate**; ventilate if refractory.",
            "Treat autonomic storm with magnesium or labetalol; **avoid propranolol** alone.",
            "Start **Td** before discharge because the disease gives no immunity.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Immunocompromised**: give TIG for any tetanus-prone wound regardless of doses.",
            "**Pregnancy**: Td-1 and Td-2 four weeks apart, or one booster; TIG is safe.",
            "**Children under 7 years** get DPT, not Td.",
            "No human TIG: **equine ATS 1,500 IU** after a sensitivity test, with adrenaline ready.",
            "**Animal bites** need both tetanus and rabies decisions.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer same day for **trismus, dysphagia or spasms** after any wound.",
            "Refer wounds needing **formal debridement**, open fractures and deep hand injuries.",
            "Give a **vaccination card** and record in U-WIN where available.",
            "Warn to return for **jaw stiffness or spasms** within 3 weeks.",
            "Avoid **over-boosting** fully immunised people; check the card first.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for tetanus prophylaxis and treatment",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Td", "0.5 mL IM deltoid", "Single booster, or 0, 4 weeks, 6-12 months; then every 10 years", "Local pain, Arthus reaction if over-boosted; no use after anaphylaxis"],
            ["Tdap", "0.5 mL IM deltoid", "Once at 10-12 years; each pregnancy at 27-36 weeks (ACIP)", "As Td; avoid after pertussis-vaccine encephalopathy"],
            ["Human TIG", "250 IU IM prophylaxis; 500 IU IM treatment or heavy contamination", "Single dose, separate site", "Rare hypersensitivity; safe in pregnancy"],
            ["Equine ATS", "1,500 IU IM after sensitivity test", "Single dose, only if TIG unavailable", "Anaphylaxis, serum sickness at 7-12 days"],
            ["Metronidazole", "500 mg IV every 6-8 hours", "7-10 days", "Metallic taste, disulfiram-like reaction"],
            ["Magnesium sulphate", "40 mg/kg IV load, then 2 g/h", "Until spasms controlled; Mg 2-4 mmol/L", "Areflexia, respiratory depression; antidote calcium gluconate"],
          ],
        },
        {
          heading: "Wound management decision table (CDC/ACIP, MoHFW)",
          columns: ["Previous doses", "Clean minor wound", "Tetanus-prone wound"],
          rows: [
            ["Unknown or under 3", "Td; no TIG", "Td plus TIG 250 IU"],
            ["3 or more, last under 5 years", "Nothing", "Nothing"],
            ["3 or more, last 5-10 years", "Nothing", "Td booster; no TIG"],
            ["3 or more, last 10 years or more", "Td booster", "Td booster; no TIG"],
            ["Immunocompromised", "Td as per history", "Td as per history plus TIG"],
          ],
        },
        {
          heading: "Differential diagnosis of trismus and rigidity",
          columns: ["Condition", "Discriminating feature", "Clue"],
          rows: [
            ["Tetanus", "Trismus first, reflex spasms, clear sensorium", "Spatula test; normal CSF"],
            ["Dental or peritonsillar abscess", "Local swelling, no generalised rigidity", "Fluctuant mass"],
            ["Drug dystonia", "Oculogyric crisis, torticollis", "Rapid response to antihistamine IV"],
            ["Strychnine poisoning", "Jaw relaxes between spasms", "Toxicology"],
            ["Hypocalcaemic tetany", "Carpopedal spasm", "Low calcium, Chvostek sign"],
          ],
        },
      ],
      remember: [
        "**10 for clean, 5 for dirty** - booster interval in years.",
        "**TIG only when doses are unknown or under 3** and the wound is tetanus-prone.",
        "**Separate syringe, separate limb, same day.**",
        "**Td, not TT** in India since 2018-19; DPT under 7 years.",
        "Series is **continued, never restarted**.",
        "Tetanus survivors are **not immune** - vaccinate them.",
        "**Metronidazole over penicillin**; penicillin is a GABA-A antagonist.",
        "Tetanospasmin cuts **synaptobrevin**; botulinum blocks acetylcholine release.",
      ],
    },
  },
};

export default revision;
