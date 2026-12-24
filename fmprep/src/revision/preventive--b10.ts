import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-hand-hygiene-infection-control": {
    checked: "2026-10",
    updated: [
      "USPHS 2025 occupational HIV guideline: dolutegravir- or bictegravir-based PEP, shorter follow-up",
      "WHO 2024 HIV PEP guideline: community and task-shared delivery of PEP",
      "WHO 2024: infectious respiratory particles replace the droplet and aerosol size cut-off",
      "WHO/UNICEF 2025: first guideline on hand hygiene in community settings",
      "CDC 2020: HCV risk after needle-stick about 0.2%; no HCV PEP",
    ],
    master: {
      heading: "Infection prevention and control - whole answer in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Measures that stop avoidable infection in patients, staff and visitors"],
        ["Burden", "HAI in 7 of 100 (rich countries) and 15 of 100 (poorer countries) acute-care patients; up to 70% preventable"],
        ["Standard precautions", "Every patient: hands, PPE, sharps, cough hygiene, cleaning, sterilising, linen, waste, asepsis"],
        ["5 moments", "Before patient, before procedure, after fluid, after patient, after surroundings"],
        ["Technique", "Alcohol rub 20-30 s; soap and water 40-60 s if dirty or C. difficile"],
        ["Added precautions", "Contact: gloves + gown. Droplet: mask. Airborne: N95 + ventilation"],
        ["PPE order", "On: gown, mask, eyes, gloves. Off: gloves, eyes, gown, mask"],
        ["Spaulding", "Critical: sterilise. Semi-critical: high-level disinfection. Non-critical: clean"],
        ["Autoclave", "121 C, 15 psi, 15-20 min; or 134 C, 3-4 min"],
        ["Needle-stick first aid", "Soap and running water; do not squeeze; report"],
        ["HIV PEP", "TLD once daily x 28 days; best 2 h, limit 72 h"],
        ["HBV", "Responder: nothing. Unvaccinated: HBIG 0.06 mL/kg + vaccine"],
        ["HCV", "No PEP; HCV RNA at 3-6 weeks"],
        ["India", "National IPC guidelines 2020, Kayakalp, NQAS, BMW Rules 2016, HIV Act 2017"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Needle-stick injury - first 72 hours",
        steps: [
          { label: "First aid", detail: "Soap and running water; flush eyes; do not squeeze", tone: "warn" },
          { label: "Report and grade", detail: "Device, depth, visible blood, fluid, time" },
          { label: "Baseline tests, source with consent", detail: "HIV, HBsAg, anti-HBs, anti-HCV, creatinine" },
          { label: "HIV: source positive or unknown?", detail: "TLD now, 28 days; best within 2 h, limit 72 h", tone: "decision" },
          { label: "HBV: immune?", detail: "Anti-HBs 10 or more: nothing. If not: HBIG + vaccine", tone: "decision" },
          { label: "Follow-up", detail: "72 h review; HCV RNA 3-6 weeks; HIV test at 3 months (NACO: 6 weeks, 3 and 6 months)", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Building infection control in a clinic",
        steps: [
          { label: "Hand rub at every point of care", detail: "At least 60% alcohol; sink, soap, towels" },
          { label: "Safe injection corner", detail: "New needle and syringe, sharps box, needle cutter" },
          { label: "Cough corner and ventilation", detail: "Mask, separate queue, open windows" },
          { label: "Clean and sterilise", detail: "Spaulding class; autoclave record" },
          { label: "Protect staff", detail: "Hepatitis B vaccine with anti-HBs; PEP kit" },
          { label: "Audit and feedback", detail: "Compliance % = actions x 100 / opportunities", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which precautions?",
        root: "Every patient: standard precautions, then add by route",
        arms: [
          { label: "Contact", steps: ["Gloves and gown", "MRSA, C. difficile, scabies", "Own equipment"] },
          { label: "Droplet", tone: "decision", steps: ["Surgical mask within 1-2 m", "Influenza, pertussis, meningococcus", "Mask the patient"] },
          { label: "Airborne", tone: "warn", steps: ["N95 with seal check", "TB, measles, varicella", "Ventilated room, door shut"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**IPC** prevents avoidable infection in patients, staff and visitors.",
            "**HAI** appears 48 hours or more after admission and was not incubating before.",
            "HAI affects about **7%** of acute-care patients in rich and **15%** in poorer countries.",
            "Good hand hygiene and simple measures prevent up to **70%**.",
            "Unaided hand hygiene compliance is only about **40%**.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Chain of infection**: agent, reservoir, exit, route, entry, host. Break one link.",
            "**Transient flora** on hands spreads infection; hand hygiene removes it.",
            "**Alcohol** kills most bacteria and enveloped viruses but not spores.",
            "**Soap and friction** wash off spores.",
            "HIV reaches lymph nodes in 2-3 days, so **PEP must start early**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Standard precautions**: every patient, every time.",
            "**Contact**: gloves and gown for MRSA, C. difficile and scabies.",
            "**Droplet**: surgical mask for influenza, pertussis and meningococcus.",
            "**Airborne**: N95 for TB, measles and varicella.",
            "**Spaulding**: critical, semi-critical and non-critical items.",
          ],
        },
        {
          title: "Hand hygiene",
          points: [
            "Two **before**: touching a patient, clean or aseptic procedure.",
            "Three **after**: body fluid risk, touching a patient, touching surroundings.",
            "**Alcohol rub 20-30 seconds** if hands look clean.",
            "**Soap and water 40-60 seconds** if dirty, or after C. difficile.",
            "Thumbs, fingertips and finger webs are often missed.",
            "**Gloves do not replace** hand hygiene.",
          ],
        },
        {
          title: "PPE and injection safety",
          points: [
            "**Put on**: gown, mask, eye protection, gloves.",
            "**Take off**: gloves, eye protection, gown, mask last; then clean hands.",
            "Do a **seal check** each time with an N95.",
            "**One needle, one syringe, one patient, one time.**",
            "Never recap; close the sharps box when **three-quarters full**.",
            "Discard an opened multi-dose vial after **28 days**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Exposed person: **HIV, HBsAg, anti-HBs, anti-HCV**, creatinine, pregnancy test.",
            "Source: HIV, HBsAg and HCV with **consent**; do not test the needle.",
            "Risk per needle-stick: HBV up to **30%**, HCV about **0.2%**, HIV about **0.3%**.",
            "Higher HIV risk: deep injury, visible blood, vessel needle, advanced disease.",
            "Autoclave: chemical indicator in each pack, **spore test weekly**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Wash with **soap and running water**; do not squeeze or use bleach.",
            "**HIV**: TLD once daily for **28 days**; within 2 hours, not after 72 hours.",
            "**HBV responder** (anti-HBs 10 or more): no treatment.",
            "**HBV unvaccinated**: HBIG 0.06 mL/kg and vaccine, best within 24 hours.",
            "**HCV**: no prophylaxis; test and treat early.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnant worker**: TLD, hepatitis B vaccine and HBIG can be used.",
            "**Rifampicin**: dolutegravir 50 mg twice daily.",
            "**HBsAg-positive worker**: stopping TLD can cause a hepatitis flare.",
            "**CKD**: get advice on tenofovir, but do not delay the first dose.",
            "**Sick staff** stay home: influenza until 24 hours without fever.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **72 hours**, then **HIV test at 3 months** (NACO: 6 weeks, 3 and 6 months).",
            "**HCV RNA at 3-6 weeks**, anti-HCV at 4-6 months.",
            "Use condoms and **do not donate blood** until cleared.",
            "Fever and rash at 2-6 weeks: test for **acute HIV**.",
            "Cluster after injections: stop, keep vials, **inform the district unit**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**USPHS 2025**: dolutegravir- or bictegravir-based PEP and shorter follow-up.",
            "**WHO 2024**: PEP may be given by trained non-doctor staff in the community.",
            "**WHO 2024**: 'infectious respiratory particles' replace the old size cut-off.",
            "**WHO/UNICEF 2025**: first guideline on community hand hygiene.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs and vaccines after exposure",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["TLD", "300/300/50 mg oral once daily", "28 days", "Nausea, insomnia, kidney; separate antacid and iron"],
            ["HBIG", "0.06 mL/kg IM", "Once, best within 24 h", "Different site from vaccine"],
            ["Hepatitis B vaccine", "20 microgram IM deltoid", "0, 1, 6 months", "Sore arm; check anti-HBs"],
            ["Td", "0.5 mL IM", "Once if due", "Local pain"],
            ["Ciprofloxacin (meningococcus)", "500 mg oral", "Single dose", "Ceftriaxone 250 mg IM in pregnancy"],
            ["Azithromycin (pertussis)", "500 mg, then 250 mg oral once daily", "5 days", "QT prolongation"],
          ],
        },
        {
          heading: "HBV, HCV and HIV after a needle-stick",
          columns: ["Point", "HBV", "HCV", "HIV"],
          rows: [
            ["Risk", "6-30%", "0.2% (older 1.8%)", "0.23-0.3%"],
            ["Vaccine", "Yes", "No", "No"],
            ["Prophylaxis", "HBIG + vaccine", "None", "TLD 28 days"],
            ["Time limit", "24 h best, 7 days", "None", "2 h best, 72 h"],
          ],
        },
        {
          heading: "Spaulding classification",
          columns: ["Class", "Example", "Process"],
          rows: [
            ["Critical", "Suture set", "Sterilise: 121 C, 15-20 min"],
            ["Semi-critical", "Speculum, laryngoscope", "High-level: glutaraldehyde 2%, 20 min; or autoclave"],
            ["Non-critical", "Stethoscope, BP cuff", "Clean, 70% alcohol"],
          ],
        },
      ],
      remember: [
        "**5 moments = 2 before + 3 after.**",
        "**2 hours, 72 hours, 28 days** for HIV PEP.",
        "**Rule of 3**: HBV 30%, HCV 3%, HIV 0.3%; newer HCV figure is 0.2%.",
        "**GO MEGa**: Gown On, Mask, Eye, Gloves.",
        "**Gloves off first, respirator off last.**",
        "**Clean before you kill.**",
        "Bleach from 5% stock: **1 + 9 gives 0.5%**, 1 + 4 gives 1%.",
        "**Semmelweis 1847**; World Hand Hygiene Day is 5 May.",
      ],
    },
  },
};

export default revision;
