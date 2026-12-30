import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-vaccine-hesitancy-aefi": {
    checked: "2026-10",
    updated: [
      "WHO SAGE COVID-19 roadmap 2023-2024: further dose 6-12 months after last only for high-priority groups",
      "WHO TAG-CO-VAC 2025: JN.1 or LP.8.1 monovalent antigen",
      "U-WIN national rollout 2024 for UIP registration and due-list tracking",
      "WHO BeSD framework 2022 and IA2030 zero-dose focus for hesitancy measurement",
      "AstraZeneca Vaxzevria withdrawn worldwide May 2024",
      "ICMR 2023 and ICMR/AIIMS 2025: no link between COVID-19 vaccination and sudden deaths in young adults",
    ],
    master: {
      heading: "Vaccine hesitancy, AEFI and COVID-19 vaccination on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Hesitancy definition", "Delay in acceptance or refusal despite availability of services (SAGE 2014)"],
        ["Models", "3Cs: confidence, complacency, convenience; 5Cs add calculation, collective responsibility (Betsch 2018)"],
        ["Herd immunity", "HIT = 1 - 1/R0; measles about 95%; no herd immunity for tetanus"],
        ["Communication", "Presumptive recommendation, motivational interviewing, CASE, truth sandwich, never miss an opportunity"],
        ["AEFI definition", "Any untoward medical occurrence after immunisation, not necessarily caused by the vaccine (WHO/CIOMS 2012)"],
        ["AEFI by cause", "Product, quality defect, immunisation error, ISRR, coincidental"],
        ["India grading", "Minor, severe, serious (death, hospitalisation, disability, life-threatening, cluster, concern)"],
        ["Reporting", "Minor: monthly HMIS; serious/severe: DIO within 24 h on CRF; PCIF in 7 days; FCIF after district review"],
        ["Causality", "WHO 2019: A1-A4 consistent, B indeterminate, C coincidental, unclassifiable"],
        ["Anaphylaxis", "Adrenaline 1 mg/mL 0.01 mg/kg IM thigh, max 0.5 mg; repeat in 5 min; observe 30 min after every dose"],
        ["COVID-19 vaccines", "Covishield 12-16 wk, Covaxin 4-6 wk, Corbevax, ZyCoV-D (DNA), iNCOVACC (nasal), GEMCOVAC (mRNA)"],
        ["COVID-19 safety", "TTS (vector, anti-PF4), myocarditis (mRNA), GBS; defer 3 months after infection"],
        ["Challenges", "Scale, digital divide, supply, hesitancy, drop-out, wastage, equity; Har Ghar Dastak"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Serious AEFI: from session site to causality",
        steps: [
          { label: "Serious or severe AEFI recognised", detail: "Treat first: anaphylaxis gets adrenaline IM", tone: "warn" },
          { label: "Notify DIO within 24 hours", detail: "Case Reporting Form; retain vials in cold chain" },
          { label: "Preliminary investigation", detail: "PCIF within 7 days; samples to CDL Kasauli if quality suspected" },
          { label: "District AEFI committee review", detail: "Records, autopsy, lab results; FCIF", tone: "decision" },
          { label: "State/National causality assessment", detail: "WHO 2019: A, B, C or unclassifiable" },
          { label: "Corrective action and communication", detail: "Training for errors; open briefing to family and media", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Anaphylaxis at the vaccination site",
        steps: [
          { label: "Recognise: stridor, wheeze, hypotension, urticaria", detail: "Usually within 30 min", tone: "warn" },
          { label: "Supine, legs raised, call for help, airway", detail: "Oxygen if available" },
          { label: "Adrenaline 1 mg/mL IM anterolateral thigh", detail: "0.01 mg/kg; max 0.5 mg adult, 0.3 mg child; repeat every 5 min", tone: "decision" },
          { label: "IV access and fluid bolus", detail: "NS or RL 20 mL/kg" },
          { label: "Second-line drugs", detail: "Chlorpheniramine, hydrocortisone - never instead of adrenaline" },
          { label: "Refer and observe 12-24 h; report as serious AEFI", detail: "Biphasic reaction risk", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "Collapse after vaccination: anaphylaxis or faint?",
        columns: ["Feature", "Anaphylaxis", "Vasovagal / ISRR"],
        rows: [
          ["Onset", "Minutes after injection", "Before or at injection"],
          ["Pulse", "Fast and weak", "Slow"],
          ["Skin", "Urticaria, flushing, angioedema", "Pale, sweaty"],
          ["Airway", "Stridor or wheeze", "Normal"],
          ["Lying flat", "No recovery", "Quick recovery"],
          ["Treatment", "Adrenaline IM", "Reassure, lie flat"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Vaccine hesitancy**: delay in acceptance or refusal of vaccines despite available services (SAGE 2014).",
            "WHO named hesitancy one of **ten threats to global health** in 2019.",
            "India full immunisation **76.4%** in NFHS-5; about 1.6 million zero-dose children in 2023.",
            "**AEFI**: any untoward medical occurrence after immunisation; causation not assumed.",
            "**Herd immunity threshold** = 1 - 1/R0; measles needs about 95% immune.",
            "Herd immunity does **not** protect against tetanus.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**3Cs**: confidence, complacency, convenience.",
            "**5Cs** (Betsch 2018) add calculation and collective responsibility; convenience becomes constraints.",
            "**BeSD** (WHO 2022): thinking and feeling, social processes, motivation, practical issues.",
            "Indian drivers: fever fear, **infertility rumours**, distrust, lost wages, migration.",
            "A badly handled serious AEFI damages **confidence** more than the event.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Local reactions** come from innate inflammation; aluminium vaccines given SC cause nodules.",
            "**Anaphylaxis** is IgE to gelatin, PEG or polysorbate; about 1 per million doses.",
            "**TTS** after vector vaccines: anti-PF4 antibodies activate platelets, like HIT without heparin.",
            "**Myocarditis** after mRNA vaccines: young males, second dose, within a week.",
            "**ISRR**: stress reaction to injection; syncope, hyperventilation, mass psychogenic illness.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "By cause: **product, quality defect, immunisation error, ISRR, coincidental**.",
            "**Immunisation errors** are preventable: non-sterile injection, wrong diluent, stale measles vaccine.",
            "India grading: **minor, severe, serious**.",
            "**Serious**: death, hospitalisation, disability, life-threatening, cluster or community concern.",
            "A **cluster** usually means immunisation error or ISRR, not the vaccine.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**HHE**: limp, pale, unresponsive within 48 hours of DTP; not a contraindication to more doses.",
            "**BCG adenitis**: node over 1.5 cm; aspirate if fluctuant, never incise.",
            "Febrile seizure 6-12 days after MR; thrombocytopenia about 1 in 30 000.",
            "**TTS** signs 4-42 days after dose: severe headache, seizures, leg swelling, petechiae.",
            "Anaphylaxis versus faint: **fast pulse and urticaria** versus slow pulse and pallor.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Report serious AEFI to **DIO within 24 hours** on the CRF.",
            "**PCIF within 7 days**; FCIF after district committee review.",
            "Keep suspect vials cold; send to **CDL Kasauli** if quality defect suspected; autopsy in deaths.",
            "**Causality** (WHO 2019): A consistent, B indeterminate, C coincidental, unclassifiable.",
            "Suspected TTS: platelets under 150 000 and **D-dimer** over 4 times normal; CT or MR venography.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**AEFI kit** at every session; observe all recipients for 30 minutes.",
            "Anaphylaxis: **adrenaline 0.01 mg/kg IM** in the thigh, maximum 0.5 mg; repeat every 5 minutes.",
            "Antihistamine and hydrocortisone are **second-line only**.",
            "Fever: **paracetamol 15 mg/kg** when needed, not routinely before vaccination.",
            "Syncope: lie flat; vaccinate adolescents **seated**.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Covishield **12-16 weeks** apart; Covaxin 4-6 weeks; precaution dose at 6 months.",
            "Covaxin for 15-18 years (January 2022); **Corbevax** for 12-14 years (March 2022).",
            "**ZyCoV-D**: first DNA vaccine; **iNCOVACC**: first intranasal; **GEMCOVAC**: Indian mRNA.",
            "Pregnant women eligible from **July 2021**; lactating women from May 2021.",
            "Defer **3 months** after COVID-19 recovery or monoclonal antibody therapy.",
            "TTS: **no heparin, no platelets**; give IVIG 1 g/kg for 2 days and fondaparinux.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Use a **presumptive recommendation** and motivational interviewing for hesitant parents.",
            "**CASE**: corroborate, about me, science, explain and advise.",
            "Use the **truth sandwich**: fact, myth once, why wrong, fact again.",
            "Track drop-outs with ASHA due lists and **U-WIN** reminders.",
            "Document refusal and revisit; never dismiss the family from care.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO SAGE 2023-24**: further COVID-19 dose 6-12 months after last, only for high-priority groups.",
            "**WHO 2025**: JN.1 or LP.8.1 antigen for updated vaccines.",
            "**U-WIN** national rollout 2024 for all UIP vaccines.",
            "AstraZeneca **withdrew Vaxzevria** worldwide in May 2024.",
            "**ICMR 2023**: no excess sudden deaths in young adults after COVID-19 vaccination.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for AEFI",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Adrenaline 1 mg/mL", "0.01 mg/kg IM thigh; max 0.5 mg adult, 0.3 mg child", "Repeat every 5 min", "Tachycardia; first-line in anaphylaxis"],
            ["NS or RL", "20 mL/kg IV", "Repeat if hypotensive", "Overload in heart disease"],
            ["Chlorpheniramine", "0.2 mg/kg IV/IM; adult 10 mg", "Single dose", "Sedation; second-line"],
            ["Hydrocortisone", "4 mg/kg IV; adult 200 mg", "Single dose", "Slow onset; second-line"],
            ["Paracetamol", "15 mg/kg oral", "6-hourly as needed, 1-2 days", "No routine prophylaxis"],
            ["IVIG (TTS)", "1 g/kg IV", "2 days", "Avoid heparin and platelet transfusion"],
          ],
        },
        {
          heading: "AEFI by cause",
          columns: ["Category", "Example", "Preventable"],
          rows: [
            ["Vaccine product", "BCG adenitis, TTS, VAPP", "No"],
            ["Quality defect", "Incompletely inactivated lot", "Yes"],
            ["Immunisation error", "Abscess, TSS from stale MR, wrong diluent", "Yes"],
            ["ISRR", "Syncope, mass psychogenic illness", "Partly"],
            ["Coincidental", "Pneumonia, SIDS", "Not applicable"],
          ],
        },
        {
          heading: "India AEFI reporting",
          columns: ["Grade", "Example", "Timeline"],
          rows: [
            ["Minor", "Fever, local pain", "Monthly HMIS"],
            ["Severe", "Febrile seizure, HHE, recovered anaphylaxis", "DIO within 24 h; PCIF 7 days"],
            ["Serious", "Death, hospitalisation, cluster, community concern", "DIO within 24 h; PCIF 7 days; FCIF; causality"],
          ],
        },
      ],
      remember: [
        "**PQ ESC**: Product, Quality, Error, Stress, Coincidence.",
        "**HIT = 1 - 1/R0**: measles 95%, polio about 80-85%.",
        "Serious AEFI: **24 hours** to DIO, **7 days** for PCIF.",
        "Never discard the **suspect vial**.",
        "Stale reconstituted measles vaccine causes **toxic shock syndrome**.",
        "TTS: **anti-PF4**; no heparin, give IVIG.",
        "First DNA vaccine **ZyCoV-D**; first nasal **iNCOVACC**.",
      ],
    },
  },
  "preventive-biomedical-waste": {
    checked: "2026-10",
    updated: [
      "BMW Rules 2016 with 2018 and 2019 amendments still operative in 2026",
      "BMW Amendment Rules 2018: bar-coding, chlorinated plastic phase-out by 27 March 2019, one-time authorisation for non-bedded HCF",
      "Jan Vishwas Act 2023 and EP (Adjudication of Penalties) Rules 2024: monetary penalties replace imprisonment",
      "WHO health-care waste fact sheet 2024: 85% non-hazardous; promote non-burn technology",
      "NACO 2021 PEP: TDF + 3TC + DTG for 28 days",
    ],
    master: {
      heading: "Biomedical waste management on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Waste from diagnosis, treatment or immunisation of humans or animals, research, health camps"],
        ["Law", "BMW Management Rules 2016 (MoEFCC, EP Act 1986), amended 2018 and 2019; SPCB is prescribed authority"],
        ["Hazard", "85% non-hazardous, 15% hazardous; needlestick HBV 6-30%, HCV 0.2% (older 1.8%), HIV 0.3%"],
        ["Yellow", "Anatomical, soiled, expired drugs, chemical, linen, pre-treated lab waste: incinerate"],
        ["Red", "Tubing, catheters, urine bags, syringes without needles, gloves: autoclave, shred, recycle"],
        ["White", "Sharps in translucent puncture-proof box: autoclave, shred or encapsulate"],
        ["Blue", "Glass vials, ampoules, metal implants: disinfect, recycle"],
        ["Key numbers", "48 h storage, 75 km CBWTF, Form IV by 30 June, records 5 years, committee at 30 beds"],
        ["Incinerator", "Primary 800 ± 50 °C, secondary 1050 ± 50 °C, 2 s residence"],
        ["Autoclave", "121 °C, 15 psi, 60 min (gravity) or 45 min (vacuum)"],
        ["2018 amendment", "Bar codes; chlorinated bags and gloves phased out by 27 March 2019"],
        ["Needlestick", "Wash; PEP TDF + 3TC + DTG 28 days within 2-72 h; HBIG if non-immune"],
        ["Clinic duties", "Authorisation, CBWTF contract, bins, training, hepatitis B vaccination, register, annual report"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Waste journey in a family clinic",
        steps: [
          { label: "Generation at point of care", detail: "Injection, dressing, lab corner" },
          { label: "Segregate at source into 4 colours", detail: "Yellow, red, white, blue; general waste separate", tone: "decision" },
          { label: "Label, bar code, fill to three-quarters", detail: "Biohazard or cytotoxic symbol" },
          { label: "Store in secure area", detail: "Not beyond 48 hours", tone: "warn" },
          { label: "Hand over to CBWTF vehicle", detail: "Manifest signed; register updated" },
          { label: "Treatment and disposal at CBWTF", detail: "Incinerate, autoclave and shred, recycle, landfill ash", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Needlestick injury",
        steps: [
          { label: "Wash with soap and running water", detail: "Do not squeeze, scrub or apply bleach", tone: "warn" },
          { label: "Report and assess exposure and source", detail: "Source HIV, HBsAg, anti-HCV with consent", tone: "decision" },
          { label: "HIV PEP if indicated", detail: "TDF + 3TC + DTG, within 2 h, max 72 h, 28 days" },
          { label: "HBV protection", detail: "Non-immune: HBIG 0.06 mL/kg plus vaccine" },
          { label: "Follow-up tests", detail: "HIV at 6 weeks, 3 and 6 months (WHO 2024: 3 months); HBV, HCV" },
          { label: "Record in accident register", detail: "Form I for major accidents; fix the cause", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Which bin? The four colours",
        root: "Biomedical waste at point of generation",
        arms: [
          { label: "Yellow", tone: "warn", steps: ["Anatomical and soiled waste", "Expired and cytotoxic drugs", "Incinerate or plasma pyrolysis"] },
          { label: "Red", tone: "neutral", steps: ["Tubing, catheters, gloves", "Syringes without needles", "Autoclave, shred, recycle"] },
          { label: "White", tone: "decision", steps: ["Needles, blades, fixed-needle syringes", "Puncture-proof translucent box", "Autoclave, shred or encapsulate"] },
          { label: "Blue", tone: "good", steps: ["Glass vials and ampoules", "Metal implants", "Disinfect and recycle"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Biomedical waste**: from diagnosis, treatment, immunisation, research or health camps.",
            "**BMW Rules 2016** by MoEFCC under EP Act 1986; amended **2018** and 2019.",
            "Applies to every occupier, including a **single-doctor clinic** and camps.",
            "About **85%** of healthcare waste is non-hazardous; 15% hazardous.",
            "Radioactive waste, batteries and e-waste have **separate rules**.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Needlestick risk: **HBV 6-30%**, HCV 0.2% (older 1.8%), HIV 0.3%.",
            "Burning chlorinated plastic releases **dioxins and furans**.",
            "Unsegregated waste allows **resale** of used syringes and gloves.",
            "At risk: nurses, waste handlers, **rag pickers**, community near dumps.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Yellow**: anatomical, soiled, expired drugs, chemical, linen, pre-treated lab waste.",
            "**Red**: tubing, catheters, urine bags, syringes without needles, gloves.",
            "**White**: needles, blades, fixed-needle syringes in translucent puncture-proof box.",
            "**Blue**: glass vials, ampoules and metal implants in marked cardboard box.",
            "Lab cultures and blood bags are **pre-treated on site** before yellow.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Segregate at source**, by the person who generates the waste.",
            "Cut the needle into **white**; syringe barrel into red; swab into yellow.",
            "Fill bags to **three-quarters**, label with biohazard symbol and bar code.",
            "Store securely **no more than 48 hours**; hand to CBWTF vehicle.",
            "Liquid waste and spills: **1-2% sodium hypochlorite**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Incinerator**: primary 800 ± 50 °C, secondary 1050 ± 50 °C, 2 seconds.",
            "**Autoclave**: 121 °C, 15 psi, 60 minutes gravity or 45 minutes vacuum.",
            "Red waste is autoclaved, shredded and **recycled**, never incinerated.",
            "Cytotoxic drugs: return to maker or incinerate above **1200 °C**.",
            "**Deep burial** only in remote areas without CBWTF, with SPCB approval.",
            "Incinerator ash goes to a **secured landfill**.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Needlestick: **wash with soap and water**; no squeezing or bleach.",
            "HIV PEP **TDF + 3TC + DTG** for 28 days, within 2 hours, maximum 72.",
            "Non-immune to HBV: **HBIG 0.06 mL/kg** plus vaccine series.",
            "No HCV PEP; **follow-up testing** and early DAA treatment.",
            "Spill: absorbent, **1% hypochlorite** 10-20 minutes, clean periphery inward.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Home insulin users: sharps in a **rigid capped bottle**, returned to clinic.",
            "**COVID-19** waste: double-layered bags and dedicated bins (CPCB 2020).",
            "Replace **mercury** thermometers; use a mercury spill kit.",
            "Dental amalgam is handled separately, **not incinerated**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "**SPCB authorisation** (Form II) and CBWTF agreement before opening.",
            "Daily register; keep records **5 years**.",
            "**Form IV annual report** by 30 June; Form I for accidents.",
            "Train staff yearly; **hepatitis B and tetanus** vaccine for all handlers.",
            "**30 or more beds**: BMW committee meeting every 6 months.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**2018 amendment**: bar codes and chlorinated bag and glove phase-out by March 2019.",
            "One-time authorisation for **non-bedded** clinics.",
            "**Jan Vishwas Act 2023**: monetary penalties replace imprisonment under EP Act.",
            "**Kayakalp, NQAS and IPHS 2022** score BMW compliance.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs after needlestick exposure",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["TDF + 3TC + DTG", "300 mg + 300 mg + 50 mg orally once daily", "28 days, start within 72 h", "Nausea, insomnia; check renal function"],
            ["HBIG", "0.06 mL/kg IM", "Single dose within 24 h", "Separate site from vaccine"],
            ["Hepatitis B vaccine", "20 microgram IM deltoid", "0, 1, 6 months", "Check anti-HBs after series"],
            ["Td", "0.5 mL IM", "Single dose if due", "Local reaction"],
          ],
        },
        {
          heading: "Colour coding",
          columns: ["Colour", "Waste", "Treatment"],
          rows: [
            ["Yellow", "Anatomical, soiled, drugs, chemical", "Incineration or plasma pyrolysis"],
            ["Red", "Tubing, catheters, gloves, syringes without needles", "Autoclave, shred, recycle"],
            ["White", "Needles, blades", "Autoclave, shred or encapsulate"],
            ["Blue", "Glass vials, ampoules, implants", "Disinfect, recycle"],
          ],
        },
        {
          heading: "Key numbers",
          columns: ["Item", "Value"],
          rows: [
            ["Maximum storage", "48 hours"],
            ["CBWTF coverage radius", "75 km"],
            ["Annual report (Form IV)", "30 June"],
            ["Record retention", "5 years"],
            ["Committee required", "30 beds or more"],
            ["Incinerator chambers", "800 and 1050 °C, 2 s"],
          ],
        },
      ],
      remember: [
        "**Yellow burns, Red recycles, White sharps, Blue glass.**",
        "**48-75-30**: hours, kilometres, June.",
        "Segregation at source is the **most important step**.",
        "Red is **never incinerated**.",
        "Never recap; **cut the needle** at the point of use.",
        "PEP within **2 hours**, latest 72, for **28 days**.",
      ],
    },
  },
  "preventive-essential-obstetric-care-fru": {
    checked: "2026-10",
    updated: [
      "WHO Trends in Maternal Mortality 2025: global MMR 197 (2023)",
      "SRS Special Bulletin 2019-21: India MMR 93",
      "E-MOTIVE trial 2023 and WHO 2023 PPH roadmap: calibrated drape and first-response bundle",
      "WHO/FIGO/ICM consolidated PPH guideline 2025: bundle, tranexamic acid, heat-stable carbetocin",
      "IPHS 2022: BEmOC at 24x7 PHC, CEmOC with obstetric HDU at FRU",
      "Extended PMSMA 2022 and MPDSR for high-risk tracking and death audit",
    ],
    master: {
      heading: "EmOC, FRUs, JSY and JSSK on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Essential vs emergency care", "Essential for all pregnancies; EmOC for the 15% with life-threatening complications"],
        ["Burden", "Global MMR 197 (2023); India 93 (SRS 2019-21); SDG under 70 by 2030"],
        ["Causes (India)", "Haemorrhage 38%, sepsis 11%, abortion 8%, hypertension 5%, obstructed labour 5%"],
        ["Three delays", "Deciding, reaching, receiving care (Thaddeus and Maine 1994)"],
        ["BEmOC (7)", "Antibiotics, uterotonics, anticonvulsants, manual removal, retained products, assisted delivery, neonatal resuscitation"],
        ["CEmOC (9)", "BEmOC plus caesarean section and blood transfusion"],
        ["Benchmark", "5 EmOC per 500 000 with at least 1 CEmOC"],
        ["Delivery points", "L1 SC/PHC normal delivery; L2 24x7 PHC BEmOC; L3 FRU CEmOC"],
        ["FRU", "24 h CS, newborn care, blood storage; obstetrician/EmOC MO, anaesthetist/LSAS MO, paediatrician"],
        ["JSY (2005)", "Cash; LPS rural ₹1400 + ASHA ₹600; HPS rural ₹700 + ₹600; home delivery ₹500"],
        ["JSSK (2011)", "Free delivery, CS, drugs, diagnostics, diet 3/7 days, blood, transport both ways; infants to 1 year"],
        ["Transport", "102 free for pregnant women and sick infants; 108 emergencies; pre-referral MgSO4, oxytocin, antibiotics"],
        ["Indicators", "CS 5-15%, case fatality under 1%, met need 100%; MPDSR"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Three delays and the programme that answers each",
        steps: [
          { label: "Complication arises in pregnancy or labour", detail: "15% of women, mostly unpredictable", tone: "warn" },
          { label: "Delay 1: deciding to seek care", detail: "Danger-sign awareness, birth preparedness, ASHA, JSY", tone: "decision" },
          { label: "Delay 2: reaching a facility", detail: "102/108 free ambulance (JSSK), birth waiting homes", tone: "decision" },
          { label: "Delay 3: receiving adequate care", detail: "Functional BEmOC at 24x7 PHC, CEmOC at FRU", tone: "decision" },
          { label: "Woman survives", detail: "Audit with MPDSR; LaQshya and SUMAN for quality", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Levels of obstetric care",
        steps: [
          { label: "L1: sub-centre / PHC", detail: "Normal delivery, AMTSL, pre-referral MgSO4 and antibiotics" },
          { label: "L2: 24x7 PHC (BEmOC)", detail: "7 signal functions; MO and 3 staff nurses" },
          { label: "L3: FRU (CEmOC)", detail: "Plus CS and blood transfusion; NBSU/SNCU", tone: "decision" },
          { label: "District hospital / medical college", detail: "Obstetric HDU/ICU, SNCU, blood bank", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "JSY versus JSSK",
        columns: ["Feature", "JSY", "JSSK"],
        rows: [
          ["Launched", "12 April 2005", "1 June 2011"],
          ["Type", "Conditional cash transfer", "Free service entitlements"],
          ["Who", "All in LPS; BPL/SC/ST in HPS", "All pregnant women and sick infants in public facilities"],
          ["Benefit", "₹1400 rural LPS mother; ASHA incentive", "Free delivery, CS, drugs, tests, diet, blood, transport"],
          ["Home delivery", "₹500 to BPL women", "Not applicable"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Essential obstetric care** is for all; **EmOC** treats the 15% with complications.",
            "**Signal functions** classify facilities; each must be done in the last 3 months.",
            "Global **MMR 197** (2023); India **93** (SRS 2019-21).",
            "Institutional delivery **88.6%** in NFHS-5.",
            "SDG target: MMR **below 70** by 2030.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "India: **haemorrhage 38%**, sepsis 11%, abortion 8%, hypertension 5%, obstructed labour 5%.",
            "**Three delays**: deciding, reaching and receiving care.",
            "High risk: age under 18 or over 35, **Hb under 7**, previous CS, parity 4 or more.",
            "Every pregnancy is at risk; **access to EmOC** matters more than risk scoring.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**BEmOC (7)**: antibiotics, uterotonics, anticonvulsants, manual removal, retained products, assisted delivery, neonatal resuscitation.",
            "**CEmOC (9)**: BEmOC plus **caesarean section and blood transfusion**.",
            "Benchmark: **5 EmOC per 500 000**, at least 1 CEmOC.",
            "Delivery points: **L1** normal delivery, **L2** BEmOC, **L3** FRU CEmOC.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Danger signs: **bleeding**, fits, severe headache, fever, reduced fetal movements.",
            "Labour over 12 hours or partograph past the **action line**: refer.",
            "**Shock index** of 1 or more in PPH: transfuse and refer.",
            "Severe pre-eclampsia: **BP 160/110** or more with symptoms.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "AMTSL: **oxytocin 10 IU IM** within 1 minute; misoprostol 600 microgram orally if no oxytocin.",
            "PPH bundle: massage, oxytocin infusion, **tranexamic acid 1 g IV** within 3 hours, fluids.",
            "Eclampsia: **Pritchard MgSO4** 4 g IV plus 10 g IM, then 5 g IM 4-hourly.",
            "Check **knee jerk, RR 16 and urine 30 mL/h**; antidote calcium gluconate 1 g.",
            "Sepsis: **ampicillin, gentamicin, metronidazole** IV till afebrile 48 hours.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**FRU**: 24-hour CS, newborn care and blood storage.",
            "Staff: obstetrician or **EmOC-trained MO**, anaesthetist or **LSAS-trained MO**, paediatrician.",
            "About **1 FRU per 5 lakh** population.",
            "Refractory PPH: **balloon tamponade**, NASG, then surgery.",
            "**Pre-referral care**: IV line, oxytocin, MgSO4 loading, antibiotics, referral slip.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**JSY** (2005): cash; LPS rural mother ₹1400, ASHA ₹600.",
            "HPS rural mother ₹700; urban LPS ₹1000; **home delivery ₹500** for BPL.",
            "**JSSK** (2011): free delivery, CS, drugs, diagnostics, blood, **diet 3 or 7 days**.",
            "JSSK transport **home to facility, referral and drop back**; sick infants up to 1 year.",
            "**102** free ambulance; 108 for all emergencies.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "UN indicators: **CS 5-15%**, case fatality under 1%, met need 100%.",
            "**MPDSR**: every maternal death notified in 24 hours and reviewed.",
            "**LaQshya** for labour room quality; **SUMAN** for zero denial of care.",
            "**PMSMA** on the 9th of every month; extended PMSMA for high-risk women.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**E-MOTIVE 2023**: calibrated drape plus bundle cut severe PPH outcomes by about 60%.",
            "**WHO/FIGO/ICM 2025** PPH guideline endorses bundle, tranexamic acid, heat-stable carbetocin.",
            "**IPHS 2022**: BEmOC at 24x7 PHC, CEmOC with obstetric HDU at FRU.",
            "**WHO 2025**: global maternal mortality progress has stalled since 2016.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in EmOC",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Oxytocin", "10 IU IM; PPH 10-40 IU in 1 L IV", "Until uterus firm", "No IV bolus; water intoxication"],
            ["Misoprostol", "600 microgram oral", "Single dose", "Shivering, fever"],
            ["Tranexamic acid", "1 g IV over 10 min", "Repeat once after 30 min", "Only within 3 h of birth"],
            ["MgSO4 (Pritchard)", "4 g IV + 10 g IM, then 5 g IM 4-hourly", "24 h", "Check reflexes, RR, urine"],
            ["Calcium gluconate", "1 g IV over 10 min", "Single dose", "Antidote for MgSO4"],
            ["Labetalol", "20 mg IV, then 40-80 mg", "Max 300 mg", "Avoid in asthma"],
          ],
        },
        {
          heading: "Signal functions",
          columns: ["Function", "BEmOC", "CEmOC"],
          rows: [
            ["Parenteral antibiotics, uterotonics, anticonvulsants", "Yes", "Yes"],
            ["Manual removal of placenta, removal of retained products", "Yes", "Yes"],
            ["Assisted vaginal delivery, neonatal resuscitation", "Yes", "Yes"],
            ["Caesarean section", "No", "Yes"],
            ["Blood transfusion", "No", "Yes"],
          ],
        },
        {
          heading: "JSY cash",
          columns: ["Area", "LPS mother / ASHA", "HPS mother / ASHA"],
          rows: [
            ["Rural", "₹1400 / ₹600", "₹700 / ₹600"],
            ["Urban", "₹1000 / ₹400", "₹600 / ₹400"],
            ["Home delivery (BPL)", "₹500", "₹500"],
          ],
        },
      ],
      remember: [
        "**7 + 2 = 9**: BEmOC plus CS and blood make CEmOC.",
        "**AUA-MRAN**: Antibiotics, Uterotonics, Anticonvulsants, Manual removal, Retained products, Assisted delivery, Neonatal resuscitation.",
        "**5 per 5 lakh** with 1 CEmOC.",
        "FRU: **CS, newborn care, blood storage**, all 24 hours.",
        "**JSY cash 2005; JSSK free 2011.**",
        "Three delays: **decide, reach, receive**.",
        "CS **5-15%**; case fatality under **1%**.",
      ],
    },
  },
};

export default revision;
