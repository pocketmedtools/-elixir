import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-zero-dose-u-win": {
    checked: "2026-12",
    updated: [
      "WHO-UNICEF WUENIC July 2026: India about 0.68-0.70 million zero-dose children in 2025, down from 0.91 million in 2024",
      "NFHS-6 (2023-24, released May 2026): fully vaccinated by card 87.1%, up from 83.8%",
      "MoHFW February 2026: 11.05 crore children and 3.75 crore pregnant women registered on U-WIN",
      "Zero Dose Implementation Plan 2024: 143 districts in 11 states",
      "IMI 5.0 (2023): all districts, upper age raised to 5 years",
    ],
    master: {
      heading: "Master revision table - Zero-dose children, Mission Indradhanush and U-WIN",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Zero-dose** = no first DTP-containing dose (no Penta-1), even if birth doses given"],
        ["Related terms", "Under-immunised = DTP-1 but no DTP-3. Left-out = never entered. Drop-out = did not finish"],
        ["Burden", "World 13.5 million (2025). India about **0.7 million** (2025), 0.91 million (2024)"],
        ["Coverage", "NFHS-6 card-based **87.1%**; service data 98.4% (January 2026). Name the source"],
        ["Who is missed", "Slums, kilns, nomads, remote hamlets, vacant sub-centres, refusal, migration"],
        ["Mission Indradhanush", "December 2014; catch-up of **due routine doses** for children and pregnant women"],
        ["IMI 5.0", "2023, all districts, up to **5 years**, measles-rubella focus"],
        ["ZIP 2024", "143 districts, 11 states, 11 activities; repairs the routine system"],
        ["Micro-plan", "Map, head count, compare, due list, session plan, logistics, communication, review"],
        ["Beneficiaries", "Births = population x birth rate / 1000; pregnant women = births + 10%"],
        ["Drop-out rate", "(Penta-1 - Penta-3) / Penta-1 x 100; **over 10% is high**"],
        ["U-WIN", "Pregnant women and children 0-17 years; QR certificate, SMS, ABHA, offline mode"],
        ["Clinic role", "Card at every visit, no false contraindication, all due doses together, never restart"],
        ["Monitoring", "House checks after sessions, names not percentages, HMIS against surveys"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Finding zero-dose children: the micro-plan",
        caption: "Sub-centre level; repeat the head count about every 6 months",
        steps: [
          { label: "Map every settlement", detail: "Include kilns, slums, construction sites, nomads" },
          { label: "House-to-house head count", detail: "ASHA and Anganwadi worker; children under 5 and pregnant women" },
          { label: "Does the list match the expected number?", detail: "Births = population x birth rate / 1000", tone: "decision" },
          { label: "If short: search unlisted areas", detail: "Do not report coverage on a short list", tone: "warn" },
          { label: "Make the due list by name", detail: "Vaccine due, date, phone; enter on U-WIN" },
          { label: "Hold the session", detail: "All due vaccines, four messages, 30 minutes watch" },
          { label: "Visit those who did not come", detail: "Reason code, home visit, new date", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Low coverage: access or utilisation?",
        root: "Check Penta-1 coverage and drop-out rate",
        arms: [
          { label: "Penta-1 low", tone: "warn", steps: ["Access problem", "New sites and outreach", "Fill vacant posts", "Head count of new areas"] },
          { label: "Penta-1 high, drop-out over 10%", tone: "decision", steps: ["Utilisation problem", "Due list and SMS reminders", "Explain mild effects", "Regular, polite sessions"] },
          { label: "Penta-1 high, drop-out under 10%", tone: "good", steps: ["Maintain", "Look for hidden pockets"] },
        ],
      },
      {
        kind: "compare",
        heading: "Mission Indradhanush, pulse polio and ZIP",
        columns: ["Point", "Mission Indradhanush", "Pulse polio", "ZIP 2024"],
        rows: [
          ["Target", "Missed children and pregnant women", "All children under 5", "Zero-dose children in 143 districts"],
          ["Vaccines", "Whatever routine dose is due", "bOPV only", "Routine vaccines"],
          ["Check record?", "Yes, always", "No, every child gets drops", "Yes, tracked by name"],
          ["Nature", "Time-limited rounds", "National or regional day", "System repair"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Zero-dose child**: no first dose of a DTP-containing vaccine. In India, no **pentavalent-1**.",
            "BCG and OPV at birth do **not** change this label.",
            "**Under-immunised**: has DTP-1 but not DTP-3.",
            "World 2025: **13.5 million** zero-dose children. India: about **0.7 million**.",
            "NFHS-6: full vaccination by card **87.1%**. Service data say 98.4%. Always name the source.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Place**: slum, kiln, construction site, nomadic camp, remote hamlet.",
            "**Service**: vacant sub-centre, missed sessions, wrong timing.",
            "**Family**: poverty, home birth, low schooling, migration.",
            "**Belief**: fear of fever, rumours, elder refusing.",
            "**Doctor**: false contraindications such as cold, mild fever or malnutrition.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Left-out** means never entered: an **access** problem.",
            "**Drop-out** means did not finish: a **utilisation** problem.",
            "**Drop-out rate** = (Penta-1 minus Penta-3) divided by Penta-1, times 100.",
            "Over **10%** is high.",
            "Low Penta-1 with high drop-out is category 4: **highest priority**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "The key survey is the **house-to-house head count** by ASHA and Anganwadi worker.",
            "**Expected births** = population times birth rate divided by 1000.",
            "**Pregnant women** = births plus 10%.",
            "Population 5,000, birth rate 20: 100 births, about **8 infants due each month**.",
            "Far fewer names than expected means **missed houses**. Search again.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Mission Indradhanush** (December 2014) gives **due routine doses** to missed children and pregnant women.",
            "**IMI 5.0** (2023): all districts, up to **5 years**, measles-rubella focus.",
            "**ZIP 2024**: 143 districts in 11 states.",
            "Micro-plan order: **map, count, compare, list, session, follow, review**.",
            "Use evening or mobile sessions for workers.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**U-WIN** records each dose for pregnant women and children from birth to 17 years.",
            "It gives a QR certificate, SMS reminders, ABHA link and **offline entry**.",
            "A migrant child can take the next dose **anywhere in India**.",
            "**eVIN** tracks stock and temperature, not children.",
            "Never refuse a vaccine because there is **no phone or registration**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Migrants**: vaccinate at source, in transit and at destination.",
            "**Preterm babies**: vaccinate at chronological age.",
            "**Over 1 year, never vaccinated**: start DPT, OPV and MR; do not start pentavalent, PCV, rotavirus or BCG.",
            "**Severe immunodeficiency**: specialist advice before live vaccines.",
            "**Refusal**: listen, answer one real fear, return with a trusted person.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Anaphylaxis** after a vaccine: IM adrenaline at once.",
            "Throat membrane or swollen neck: suspect **diphtheria**, notify and refer.",
            "Fever with rash in a low-coverage area: suspect **measles**, look for a cluster.",
            "Floppy weakness under 15 years: report as **AFP** the same day.",
            "Death or cluster after a session: **serious AEFI**; keep the vials.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Ask for the **card at every visit**, and check brothers and sisters.",
            "**Never restart** a series. Continue after counting valid doses.",
            "Give **all due vaccines in one visit** and watch for 30 minutes.",
            "Check about 20 houses after a drive.",
            "Discuss **names, not percentages**, each month.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "July 2026: India about **0.7 million** zero-dose children, down from 0.91 million.",
            "May 2026: **NFHS-6** fact sheets released.",
            "February 2026: about **14.8 crore** people registered on U-WIN.",
          ],
        },
      ],
      tables: [
        {
          heading: "Vaccines and medicines at a catch-up session",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pentavalent (start under 1 year)", "0.5 mL IM thigh", "3 doses, 4 weeks apart", "Fever, sore thigh; not after anaphylaxis"],
            ["DPT (1-7 years)", "0.5 mL IM", "3 doses, 4 weeks apart, then booster", "Use Td from 7 years"],
            ["bOPV", "2 drops oral", "Up to 5 years", "Avoid in severe immunodeficiency"],
            ["Measles-rubella", "0.5 mL subcutaneous", "2 doses, 4 weeks apart or more", "Avoid in severe immunodeficiency, pregnancy"],
            ["Vitamin A", "1 lakh IU at 9-12 months, then 2 lakh IU oral", "Every 6 months to 5 years", "Vomiting; check last date"],
            ["Adrenaline 1:1000", "0.01 mL/kg IM thigh, up to 0.3 mL in a child", "Repeat in 5 minutes if needed", "First drug in anaphylaxis"],
          ],
        },
        {
          heading: "Left-out, drop-out and refusal",
          columns: ["Type", "Record", "Action"],
          rows: [
            ["Zero-dose / left-out", "No Penta-1", "Head count, outreach, home visit"],
            ["Drop-out", "Penta-1 but no Penta-3", "Due list, call, resume series"],
            ["Missed opportunity", "Came sick, dose due", "Card check, same-day vaccine"],
            ["Refusal", "Visited but not vaccinated", "Listen, trusted person, revisit"],
          ],
        },
        {
          heading: "Digital tools",
          columns: ["Tool", "Tracks"],
          rows: [
            ["U-WIN", "Child and pregnant woman, dose by dose"],
            ["eVIN", "Vaccine stock and temperature"],
            ["HMIS", "Monthly totals by facility"],
            ["TrackVac", "Zero-dose children in 143 districts"],
          ],
        },
      ],
      remember: [
        "**No DTP-1 = zero-dose.**",
        "**U-WIN tracks the child, eVIN tracks the vial.**",
        "Access is **Penta-1**; utilisation is **drop-out**.",
        "**Map, Count, Compare, List, Session, Follow, Review.**",
        "Coverage over 100% means a **wrong denominator**.",
        "**Resume, never restart.**",
        "Mission Indradhanush gives due doses; pulse polio gives drops to **all** under 5.",
      ],
    },
  },

  "preventive-polio-endgame": {
    checked: "2026-12",
    updated: [
      "GPEI strategy extension (October 2024): certify WPV1 eradication by end-2027 and cVDPV2 elimination by end-2029",
      "WHO March 2025: no IPV booster needed after a three-dose IPV primary series started at 6 weeks or later",
      "WHO February 2026: second nOPV2 product, made by Biological E in India, prequalified",
      "NCDC July 2026: VPD surveillance integration guideline; NPSN work moves to IDSP by 31 March 2027",
      "WHO update August 2026: WPV1 cases in 2026 were 32 in Afghanistan and 10 in Pakistan up to 11 August",
    ],
    master: {
      heading: "Master revision table - Polio surveillance, vaccines and endgame",
      columns: ["Heading", "What to write"],
      rows: [
        ["Virus", "Enterovirus, types 1, 2, 3; only **wild type 1** still circulates (Pakistan, Afghanistan)"],
        ["Spread", "Faecal-oral; man only host; incubation 7-14 days; 1 in 200 infections paralysed"],
        ["Site of damage", "Anterior horn cell: asymmetric, flaccid, areflexic, **sensation normal**"],
        ["AFP definition", "Sudden floppy weakness **under 15 years**, or any age if polio suspected"],
        ["Stool", "2 samples, 24 hours apart, within **14 days**, below 8 degrees C, laboratory in 3 days"],
        ["Follow-up", "**60 days** for residual paralysis; then confirmed, compatible or discarded"],
        ["Indicators", "Non-polio AFP rate 2 or more per 100,000 under 15; stool adequacy 80% or more"],
        ["Environment", "Sewage testing finds virus before paralysis appears"],
        ["bOPV", "Types 1 and 3; birth, 6, 10, 14 weeks, booster 16-24 months; 2 drops"],
        ["fIPV", "0.1 mL intradermal at 6 weeks, 14 weeks, 9-12 months; only type 2 cover"],
        ["VDPV", "10 or more changes for types 1, 3; **6 or more for type 2**; circulating, immunodeficiency, ambiguous"],
        ["Pulse polio", "One OPV dose to **all** under 5 the same day; extra to routine doses"],
        ["India", "Last wild case 13 January 2011; certified 27 March 2014"],
        ["Endgame", "WPV1 by 2027, cVDPV2 by 2029, then stop bOPV everywhere and keep IPV"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "AFP case: from clinic to classification",
        steps: [
          { label: "Sudden floppy weakness, under 15 years", detail: "Report the syndrome, whatever the cause" },
          { label: "Is breathing or swallowing weak?", detail: "If yes: ICU, airway, nil by mouth", tone: "warn" },
          { label: "Phone the district the same day", detail: "Investigation within 48 hours" },
          { label: "Two stool samples", detail: "24 hours apart, within 14 days, 8-10 g each" },
          { label: "Reverse cold chain", detail: "Below 8 degrees C; laboratory within 3 days" },
          { label: "Virus found?", detail: "Culture, PCR, VP1 sequencing", tone: "decision" },
          { label: "Examine again at 60 days", detail: "Residual weakness? Expert group classifies" },
          { label: "Confirmed, compatible or discarded", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Poliovirus isolated: what is it?",
        root: "Compare the VP1 gene with the Sabin strain",
        arms: [
          { label: "Wild", tone: "warn", steps: ["Global emergency notice under IHR", "Large OPV rounds quickly"] },
          { label: "Vaccine-derived (6+ changes type 2; 10+ types 1, 3)", tone: "warn", steps: ["Circulating: respond as for wild virus", "Immunodeficiency-related: test immunity, use IPV", "Ambiguous: keep looking"] },
          { label: "Sabin-like", tone: "good", steps: ["Common after recent OPV", "Paralysis with it may be VAPP: expert review"] },
        ],
      },
      {
        kind: "ladder",
        heading: "The endgame ladder",
        steps: [
          { label: "Stop wild type 1", detail: "Pakistan and Afghanistan; certify by end-2027" },
          { label: "Stop cVDPV2", detail: "nOPV2 campaigns plus IPV; certify by end-2029" },
          { label: "Lock up virus stocks", detail: "Laboratory and factory containment", tone: "warn" },
          { label: "Withdraw bOPV everywhere on one date", detail: "Ends VAPP and new vaccine-derived virus", tone: "decision" },
          { label: "Continue IPV and surveillance", detail: "Next strategy covers 10 years after withdrawal", tone: "good" },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Polio** destroys anterior horn cells and causes flaccid paralysis with normal sensation.",
            "Only **wild type 1** remains, in **Pakistan and Afghanistan**.",
            "2025: 52 wild cases, 31 in Pakistan and 21 in Afghanistan.",
            "India: last wild case **13 January 2011**; certified **27 March 2014**.",
            "**1 in 200** infections causes paralysis; 5-10% of the paralysed die.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Spread is **faecal-oral**. Man is the only host.",
            "Virus grows in the tonsils and Peyer's patches, then reaches **motor neurons**.",
            "Patchy damage explains **asymmetric** weakness.",
            "**Gut IgA** stops spread. **Serum antibody** stops paralysis.",
            "An IM injection during incubation can **provoke paralysis** in that limb.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Over 90% of infections give **no symptoms**.",
            "Paralysis is **asymmetric, proximal, with fever at onset**, and peaks in a few days.",
            "**Bulbar polio**: nasal voice, choking, pooled secretions.",
            "**Post-polio syndrome**: new weakness 15 years or more later. It is not infectious.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**GBS**: symmetric, ascending, tingling, no fever at onset.",
            "**Transverse myelitis**: sensory level and bladder trouble.",
            "**Traumatic neuritis**: foot drop after a buttock injection.",
            "**Hypokalaemia**: check potassium and ECG in every case.",
            "**Pseudoparalysis**: painful limb but reflexes present.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**AFP**: sudden floppy weakness under **15 years**, or any age if polio is suspected.",
            "Report the **same day**, even if you think it is GBS.",
            "**Two stools, 24 hours apart, within 14 days**, by reverse cold chain.",
            "Examine again at **60 days**.",
            "Good system: non-polio AFP rate **2 or more per 100,000**, stool adequacy **80%** or more.",
            "**Sewage testing** can find virus before any paralysis.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Admit** and watch breathing and swallowing.",
            "Rest, warm packs, paracetamol, splints. **No IM injections or massage.**",
            "**No antiviral** works. IVIG helps GBS, not polio.",
            "Later: physiotherapy, callipers, surgery for contractures.",
          ],
        },
        {
          title: "Prevention and programmes",
          points: [
            "**bOPV** (types 1 and 3): birth, 6, 10, 14 weeks and 16-24 months.",
            "**fIPV** 0.1 mL intradermal: 6 weeks, 14 weeks, 9-12 months. Only cover for type 2.",
            "**Pulse polio**: one dose to every child under 5 on one day, extra to routine doses.",
            "**nOPV2** is for type 2 outbreaks only.",
            "2026 national pulse polio day was **28 June**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Immunodeficiency**: no OPV for the patient or household. Use IPV.",
            "**Travellers from affected countries**: dose 4 weeks to 12 months before leaving.",
            "**Pregnancy**: only if risk is real; IPV preferred.",
            "Mild fever or diarrhoea is **not** a reason to miss drops.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Weak cough, fast shallow breathing: **ICU**.",
            "Choking or nasal voice: **bulbar** weakness, nil by mouth.",
            "Sensory level or retention: **cord compression** until MRI is clear.",
            "**VAPP** is a single rare event. **cVDPV** spreads because coverage is low.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "Targets: certify **WPV1 by 2027** and **cVDPV2 by 2029**.",
            "Indian surveillance moves from **NPSN to IDSP** by 31 March 2027.",
            "A second **nOPV2**, made in India, was prequalified in February 2026.",
            "Meghalaya 2024 was a **vaccine-derived** case, not wild polio.",
          ],
        },
      ],
      tables: [
        {
          heading: "Polio vaccines",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["bOPV (1, 3)", "2 drops oral", "Birth, 6, 10, 14 weeks, 16-24 months, pulse rounds", "Rare VAPP; not in immunodeficiency"],
            ["fIPV (1, 2, 3)", "0.1 mL intradermal", "6 weeks, 14 weeks, 9-12 months", "Local swelling"],
            ["IPV full dose", "0.5 mL IM", "3 primary doses and boosters by schedule", "Severe allergy to an earlier dose"],
            ["nOPV2", "2 drops oral", "Outbreak rounds only", "Not a routine vaccine"],
          ],
        },
        {
          heading: "Acute flaccid paralysis: main causes",
          columns: ["Cause", "Pattern", "Sensation", "Clue"],
          rows: [
            ["Polio", "Asymmetric, proximal", "Normal", "Fever at onset, few vaccine doses"],
            ["Guillain-Barre", "Symmetric, ascending", "Tingling", "High CSF protein, few cells"],
            ["Transverse myelitis", "Both legs", "Sensory level", "Early urine retention"],
            ["Traumatic neuritis", "One leg", "Pain", "Recent buttock injection"],
            ["Hypokalaemia", "Symmetric, sudden", "Normal", "Low potassium, repeated attacks"],
          ],
        },
        {
          heading: "Vaccine virus terms",
          columns: ["Term", "Meaning"],
          rows: [
            ["VAPP", "Single case of paralysis from vaccine virus"],
            ["cVDPV", "Changed vaccine virus spreading in a community"],
            ["iVDPV", "Long shedding by an immunodeficient person"],
            ["aVDPV", "Source not clear"],
          ],
        },
      ],
      remember: [
        "**2-24-14-60**: 2 stools, 24 hours apart, within 14 days, review at 60 days.",
        "**Polio in four A's**: Acute, Asymmetric, Areflexic, Absent sensory loss.",
        "**bOPV = 1 and 3.** Type 2 cover comes only from IPV.",
        "**OPV protects the community, IPV protects the child.**",
        "**Report the syndrome, not the diagnosis.**",
        "A high non-polio AFP rate means **good surveillance**.",
        "cVDPV comes from **too few** vaccinated children, not too many drops.",
      ],
    },
  },

};

export default revision;
