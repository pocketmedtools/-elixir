import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-clinic-setup-practice-management": {
    checked: "2026-10",
    updated: [
      "NMC Registered Medical Practitioner (Professional Conduct) Regulations 2023 noted as in abeyance; IMC 2002 regulations still apply.",
      "National Medical Register (NMR) portal, August 2024: unique NMR ID for every registered doctor.",
      "Bharatiya Nyaya Sanhita 2023, Section 106(1), in force 1 July 2024, for death by medical negligence.",
      "Uniform Code for Pharmaceutical Marketing Practices (UCPMP) 2024.",
      "Supreme Court 2024 (Veterans Forum v Union of India) on notifying CEA Rule 9 rate ranges.",
      "Four Labour Codes in force from 21 November 2025 (ESI from 10, EPF from 20 employees).",
      "DPDP Rules 2025 (November 2025) for patient data held by clinics.",
      "Section 44ADA presumptive tax limit Rs 75 lakh (Finance Act 2023); AHA 2025 CPR guidelines for staff BLS.",
    ],
    master: {
      heading: "Setting up and managing a family practice - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Planning, organising, staffing, financing and quality control of a practice - safe, accessible, continuing, legal and viable care"],
        ["Indian context", "Private sector gives about two-thirds to three-quarters of outpatient care (NSS 75th round); OOPE 42.7% (NHA 2023-24)"],
        ["Planning", "Community diagnosis, location with access and ramp, zoning, business plan, break-even = fixed costs / (fee - variable cost)"],
        ["Practice models", "Solo, partnership (deed, 1932 Act), LLP/company, polyclinic, trust/NGO, corporate/PPP, public PHC/AAM"],
        ["Doctor's registration", "State Medical Council and NMR ID (2024); registration number on prescriptions; IMC 2002 code (NMC 2023 in abeyance)"],
        ["Clinical Establishments Act 2010", "All clinics incl. single-doctor; provisional 12 months, permanent 5 years; display rates; stabilise emergencies; Rs 50,000 first penalty"],
        ["Other licences", "BMW authorisation (SPCB) and CBWTF; municipal trade, Shops and Establishments, fire NOC; Schedule K or drug licence; PC-PNDT; AERB; RMI for morphine; tax"],
        ["Premises and equipment", "One-way patient flow, private examination couch, chaperone, accessibility (RPwD 2016), basic kit, emergency tray, oxygen, autoclave 121 C 15 psi"],
        ["Staff", "Job description, verification, appointment letter, minimum wage; Labour Codes 2025; ESI 10, EPF 20; POSH IC 10; BLS, BMW, hepatitis B"],
        ["Daily running", "Appointment model (walk-in, wave, Bailey-Welch, open access), reception triage, dispensary FEFO, registers and recall, accounts"],
        ["Emergencies", "Adrenaline 0.5 mg IM, aspirin 300 mg, salbutamol 5 mg neb, 10% dextrose, midazolam 10 mg; transfer protocol; mock drills"],
        ["Bio-medical waste", "Yellow anatomical/soiled/drugs, red recyclable plastics, white sharps, blue glass; 48-hour limit; Form IV by 30 June"],
        ["Medico-legal", "V.P. Shantha 1995; CPA 2019 limits 50 lakh / 2 crore; Jacob Mathew 2005; BNS 106(1); indemnity; complaints; TB, IDSP, POCSO"],
        ["Quality", "KPIs, WHO prescribing indicators, hand hygiene, NABH clinic accreditation, compliance calendar, record retention 2-3-5 years"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Setting up a family practice - step by step",
        caption: "Licences come before the first patient.",
        steps: [
          { label: "Community diagnosis and service plan", detail: "Population, disease burden, competitors, paying capacity", tone: "neutral" },
          { label: "Site, zoning check and business plan", detail: "Ground floor, ramp; break-even calculation", tone: "decision" },
          { label: "Choose practice model and legal form", detail: "Solo, partnership deed, LLP, trust", tone: "decision" },
          { label: "Doctor's registration and NMR ID", detail: "Registration number on every prescription", tone: "neutral" },
          { label: "Register establishment under CEA or state Act", detail: "Provisional 12 months, permanent 5 years", tone: "warn" },
          { label: "BMW authorisation and CBWTF tie-up", detail: "SPCB; colour-coded bins in place", tone: "warn" },
          { label: "Municipal, shops, fire, drug, PC-PNDT, AERB, tax", detail: "Only those that apply to the services offered", tone: "neutral" },
          { label: "Fit-out, equipment, emergency tray, staff training", detail: "BLS, hand hygiene, BMW, hepatitis B vaccine", tone: "neutral" },
          { label: "Open, then monitor KPIs and renewal calendar", detail: "Waiting time, control rates, annual BMW report", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Emergency in the clinic - response ladder",
        caption: "CEA Section 12: every clinic must stabilise an emergency.",
        steps: [
          { label: "Reception triage: red-flag patient to doctor at once", detail: "Chest pain, breathlessness, seizure, collapse, sick infant", tone: "warn" },
          { label: "ABC assessment, oxygen, monitoring", detail: "Target SpO2 94-98% (88-92% in COPD)", tone: "decision" },
          { label: "Specific first drug from the tray", detail: "Adrenaline 0.5 mg IM; aspirin 300 mg; salbutamol 5 mg neb; 10% dextrose 150-200 mL", tone: "neutral" },
          { label: "BLS and AED if cardiac arrest", detail: "High-quality CPR as per AHA 2025", tone: "warn" },
          { label: "Call receiving hospital and 108 ambulance", detail: "Referral note with drugs given and times", tone: "neutral" },
          { label: "Document, debrief and restock tray", detail: "Significant-event analysis", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Bio-medical waste - which bin?",
        columns: ["Container", "Goes in", "Common mistake"],
        rows: [
          ["Yellow bag", "Anatomical, soiled cotton and dressings, expired medicines, chemical waste", "Putting gloves or IV sets here instead of red"],
          ["Red bag", "Recyclable contaminated plastics: gloves, tubing, catheters, needle-free syringes", "Putting soiled cotton here instead of yellow"],
          ["White puncture-proof container", "Needles, lancets, blades, fixed-needle syringes", "Recapping needles or using a cardboard box"],
          ["Blue box", "Broken vials, ampoules, glass slides, metal implants", "Putting glass in the white sharps container"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Practice management**: planning, staffing, financing and quality control so care is safe, continuing, legal and viable.",
            "The **private sector** gives about two-thirds to three-quarters of outpatient care in India (NSS 75th round).",
            "Out-of-pocket spending is **42.7%** of health expenditure (2023-24), so cost per episode matters clinically.",
            "The family physician is a **manager of resources** - McWhinney's ninth principle.",
            "Records, audit, ABDM and telemedicine are covered in their own topics.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Solo practice**: autonomy and continuity, but no cover and full financial risk.",
            "**Group or partnership**: shared costs and cross-cover; needs a written partnership deed.",
            "**LLP or company** protects personal assets, but negligence liability stays with the doctor.",
            "**Polyclinic, corporate chain, PPP, trust clinic and public PHC/AAM** are the other models.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Start with a **community diagnosis**: population, disease burden, providers and paying capacity.",
            "Pick a site with transport, ground-floor access, a **ramp** and zoning permission.",
            "Write a **business plan** with start-up cost, fixed and variable costs and fees.",
            "**Break-even visits** equal fixed costs divided by fee minus variable cost per visit.",
            "Decide services first: each added service brings its own licence and standard.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Doctor: **State Medical Council** registration and an **NMR ID** (portal launched August 2024).",
            "Establishment: **CEA 2010** or the state Act; single-doctor clinics are not exempt.",
            "CEA: provisional registration **12 months**, permanent **5 years**, display rates, stabilise emergencies.",
            "Waste: **BMW authorisation** from the State Pollution Control Board and a CBWTF agreement.",
            "Drugs: **Schedule K** lets you supply your own patients; open sale needs a drug licence and pharmacist.",
            "Ultrasound needs **PC-PNDT** registration; X-ray needs an **AERB** licence; morphine needs **RMI** status.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Plan a one-way **patient flow**: reception, waiting, triage, consultation, procedure room, dispensary.",
            "Examination couch with a **screen and chaperone** policy for intimate examinations.",
            "Keep an **emergency tray**, oxygen, bag-valve-mask and ideally an AED; check weekly.",
            "Autoclave at **121 degrees C, 15 psi, at least 15 minutes**, with indicator strips and a log.",
            "Appointment models: walk-in, fixed, wave, **Bailey-Welch** and **open access**.",
            "Dispensary: licensed purchase, stock register, **FEFO**, labelled packets, NLEM generics.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Recruit with a **job description**, verify registration and give a written appointment letter.",
            "**Labour Codes** in force from 21 November 2025; pay at least the minimum wage.",
            "**ESI** from 10 employees, **EPF** from 20, POSH Internal Committee from 10.",
            "Train staff yearly in **BLS, hand hygiene, BMW** and needle-stick protocol.",
            "Vaccinate staff against **hepatitis B and tetanus**; PEP ideally within 2 hours.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Medical care is a **consumer service** since V.P. Shantha 1995; CPA 2019 now applies.",
            "District Commission up to **Rs 50 lakh**, State up to **Rs 2 crore**, National above that.",
            "**Jacob Mathew 2005**: criminal liability needs gross negligence and a prior expert opinion.",
            "**BNS Section 106(1)**: up to 2 years for death by negligence during a medical procedure.",
            "Hold **indemnity insurance** and a written complaints procedure.",
            "Report **TB to Ni-kshay**, notifiable diseases to IHIP, POCSO cases and medico-legal cases.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Track **KPIs**: waiting time, no-shows, BP and HbA1c control, antibiotic and generic prescribing.",
            "Keep a **compliance calendar**: CEA, BMW Form IV by 30 June, PC-PNDT, insurance renewals.",
            "Retention: **PC-PNDT 2 years, IMC indoor 3 years, BMW 5 years**.",
            "Voluntary **NABH** accreditation exists for allopathic clinics and small healthcare organisations.",
            "Review the **business plan and fees** every year within CEA rate norms.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**NMC 2023** conduct regulations are in abeyance; the **IMC 2002** code still applies.",
            "**UCPMP 2024** restricts pharmaceutical gifts, travel and hospitality to doctors.",
            "**Supreme Court 2024** pressed governments to notify CEA Rule 9 standard rate ranges.",
            "**DPDP Rules 2025** make clinics data fiduciaries with consent and breach-reporting duties.",
            "**Section 44ADA** limit is Rs 75 lakh when cash receipts are 5% or less.",
          ],
        },
      ],
      tables: [
        {
          heading: "Emergency tray drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline 1 mg/mL", "0.5 mg IM adult; 0.01 mg/kg child, max 0.5 mg", "Repeat every 5 minutes if needed", "Tachycardia; never 1 mg/mL as IV bolus"],
            ["Salbutamol", "5 mg nebulised (2.5 mg under 5 years) or 4-10 puffs by spacer", "Every 20 minutes for 1 hour", "Tremor, tachycardia, low potassium"],
            ["Prednisolone", "40-50 mg oral adult; 1-2 mg/kg child, max 40 mg", "5-7 days", "High sugar, mood change"],
            ["Aspirin", "300 mg chewed", "Single dose before transfer", "Active bleeding, true allergy"],
            ["Glyceryl trinitrate", "0.4-0.5 mg sublingual", "Every 5 minutes, up to 3 doses", "Avoid if SBP below 90 or recent PDE-5 inhibitor"],
            ["Dextrose 10%", "150-200 mL IV over 15 minutes", "Recheck after 15 minutes", "Vein irritation, extravasation"],
            ["Midazolam", "10 mg buccal or IM adult; 0.2-0.3 mg/kg child", "Repeat once after 5-10 minutes", "Respiratory depression"],
          ],
        },
        {
          heading: "Licences checklist",
          columns: ["Requirement", "Law", "Authority", "Key number"],
          rows: [
            ["Doctor registration", "NMC Act 2019", "State Medical Council, NMR", "Registration number on prescriptions"],
            ["Establishment", "CEA 2010 or state Act", "District Registering Authority", "12 months provisional, 5 years permanent"],
            ["Bio-medical waste", "BMWM Rules 2016", "State Pollution Control Board", "Annual report by 30 June"],
            ["Drug supply", "Drugs and Cosmetics Rules 1945", "State Drug Controller", "Schedule K for own patients"],
            ["Ultrasound", "PC-PNDT Act 1994", "Appropriate Authority", "Renew 5 years; records 2 years"],
            ["X-ray", "Radiation Protection Rules 2004", "AERB", "Licence before use"],
          ],
        },
        {
          heading: "Practice models compared",
          columns: ["Model", "Main strength", "Main weakness"],
          rows: [
            ["Solo", "Autonomy and personal continuity", "No cover, full risk"],
            ["Partnership / group", "Shared costs and cross-cover", "Disputes; needs a deed"],
            ["Polyclinic", "Specialists under one roof", "Overheads, fragmented care"],
            ["Corporate / PPP", "Capital and systems", "Targets, less autonomy"],
            ["Public PHC / AAM", "Population mandate, free drugs", "Administrative load"],
          ],
        },
      ],
      remember: [
        "Licences: **Doctor, Doors, Dirt, Drugs, Devices, Dues**.",
        "CEA: **12 months, 5 years, Rs 50,000** - and stabilise every emergency.",
        "BMW: **Yellow burns, Red recycles, White pierces, Blue is glass**.",
        "Records: **2 - 3 - 5** years for PC-PNDT, IMC indoor and BMW.",
        "Code in force: **IMC 2002**; NMC 2023 is in abeyance.",
        "**Break-even** = fixed costs / (fee - variable cost per visit).",
        "**Open access**: do today's work today.",
        "Negligence cases: **V.P. Shantha 1995** (consumer) and **Jacob Mathew 2005** (criminal).",
      ],
    },
  },
};

export default revision;
