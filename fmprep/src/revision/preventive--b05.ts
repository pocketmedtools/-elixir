import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-road-traffic-accidents": {
    checked: "2026-10",
    updated: [
      "WHO Global Status Report on Road Safety 2023: 1.19 million road deaths in 2021, 5% fall since 2010.",
      "MoRTH Road Accidents in India 2025: 5,03,945 accidents and 1,84,769 deaths (2023: 1,72,890).",
      "WHO Global Report on Drowning Prevention 2024: about 300,000 drowning deaths in 2021.",
      "MoRTH Cashless Treatment of Road Accident Victims Scheme 2025 (PM RAHAT since 2026): Rs 1.5 lakh per victim for 7 days.",
      "Bharat NCAP crash-test ratings in force from October 2023.",
      "Bharatiya Nyaya Sanhita 2023 Section 106 replaces IPC 304A; hit-and-run clause 106(2) held in abeyance (2024).",
      "MoRTH child pillion rule (February 2023): helmet and harness for ages 9 months-4 years, 40 km/h cap.",
      "USPSTF 2024 falls prevention: exercise for at-risk adults 65 and over (grade B).",
    ],
    master: {
      heading: "Master revision table - Accidents and injury prevention",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Accident** = unpremeditated event resulting in recognisable damage; **injury** = damage from acute exposure to **energy** beyond tolerance, or lack of a vital element (oxygen, heat). Injuries are **predictable and preventable**."],
        ["Global burden", "Injuries **4.4 million deaths/year (8%)**; road deaths **1.19 million (2021)**; leading killer at **5-29 years**; **92% in LMICs**; over half are **vulnerable road users** (WHO GSRRS 2023)."],
        ["Indian burden", "**MoRTH 2025: 5,03,945 accidents, 1,84,769 deaths** (2023: 1,72,890); two-wheelers about **45%**, pedestrians about **20%**; two-thirds aged **18-45**; over-speeding about **70%** of deaths."],
        ["Classification", "By **intent** (unintentional, intentional); by **place** (road, domestic, occupational, railway, recreational, agricultural); by **mechanism** (ICD-11); severity by **AIS/ISS** (ISS above 15 = major trauma) and **GCS**."],
        ["Risk factors", "**Agent = energy** (KE = half m v squared). **Host**: young male, **alcohol**, phone, fatigue, epilepsy, hypoglycaemia, poor vision. **Vehicle**: maintenance, overloading, two-wheelers. **Environment**: mixed traffic, no footpaths, black spots, weak enforcement."],
        ["Mechanism", "5% more speed gives about **20% more fatal crashes**; pedestrian death risk **under 20% at 50 km/h, 60% at 80 km/h**; **trimodal deaths**: minutes, golden hour, days-weeks."],
        ["Haddon matrix", "**3 phases** (pre-event, event, post-event) x **4 factors** (host, vehicle, physical, socio-economic environment); phases = **primary, secondary, tertiary prevention**; Runyan added **value criteria**."],
        ["Haddon's 10 strategies", "Prevent hazard, reduce amount, prevent release, modify release, **separate in time/space**, **separate by barrier**, modify hazard, **make host resistant**, counter damage, **rehabilitate**."],
        ["Prevention - 4 Es", "**Education, Enforcement, Engineering, Emergency care**; **Safe System / Vision Zero**; Decade of Action **2021-2030 - halve deaths**; helmet cuts head injury **69%**, belt cuts front-seat deaths **45-50%**."],
        ["Indian law", "**MV (Amendment) Act 2019**: drink driving Rs 10,000; helmet Rs 1,000 + 3-month disqualification; **Section 134A Good Samaritan**; **Section 162 cashless golden hour**; **Section 185 limit 30 mg/100 mL**; hit-and-run Rs 2 lakh death."],
        ["Emergency care", "**108/112**; **xABCDE**; **tranexamic acid 1 g IV over 10 min + 1 g over 8 h within 3 h**; intubate GCS 8 or less; permissive hypotension except head injury; cefazolin 2 g within 1 h for open fracture."],
        ["Other injuries", "**Drowning** 300,000/year (barriers, creches, swimming over 6); **burns** (cool water 20 min, LPG); **falls** in elderly (exercise; no vitamin D for falls); **snakebite** NAP-SE 2024 halve deaths by 2030."],
        ["Latest updates", "**PM RAHAT 2026 (cashless scheme of 2025: Rs 1.5 lakh, 7 days)**; Bharat NCAP 2023; BNS 2023 Section 106; child pillion rule 2023; WHO drowning report 2024; MoRTH 2025 data."],
        ["Exam one-liners", "Agent of injury is **energy**; engineering and enforcement beat **education alone**; draw the **filled 3 x 4 matrix**; five child killers - **road, drowning, burns, falls, poisoning**."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Road crash victim - from scene to definitive care",
        steps: [
          { label: "Bystander makes scene safe and calls 108 or 112", detail: "Protected as a Good Samaritan under Section 134A" },
          { label: "Control external bleeding, open airway", detail: "Direct pressure or tourniquet; protect the cervical spine" },
          { label: "Primary survey xABCDE at nearest facility", detail: "eFAST, chest and pelvis X-ray, glucose", tone: "decision" },
          { label: "Shock or major bleeding?", detail: "Tranexamic acid 1 g IV within 3 hours; blood 1:1:1; permissive hypotension", tone: "warn" },
          { label: "GCS 8 or less or unequal pupils", detail: "Intubate, SpO2 above 94%, SBP 100-110 or more, CT head, neurosurgery", tone: "warn" },
          { label: "Definitive care at trauma centre", detail: "Cashless up to Rs 1.5 lakh for 7 days (PM RAHAT)", tone: "good" },
          { label: "Rehabilitation and follow-up", detail: "Physiotherapy, PTSD screen, fitness to drive, UDID certificate" },
        ],
      },
      {
        kind: "ladder",
        heading: "Hierarchy of road safety measures - weakest to strongest",
        caption: "Measures that do not rely on human behaviour protect most people.",
        steps: [
          { label: "Education alone", detail: "Posters, Road Safety Month - weakest when used alone", tone: "warn" },
          { label: "Enforcement of behaviour", detail: "Breath testing, speed cameras, helmet and belt laws with fines" },
          { label: "Safer vehicles", detail: "Airbags, ABS, Bharat NCAP ratings, speed governors" },
          { label: "Safer roads and speeds", detail: "Medians, footpaths, crash barriers, black spot correction, 30 km/h zones" },
          { label: "Safe System design", detail: "Vision Zero: no human error should end in death", tone: "good" },
        ],
      },
      {
        kind: "branch",
        heading: "Haddon matrix phases and the level of prevention",
        root: "Road traffic injury",
        arms: [
          {
            label: "Pre-event = primary prevention",
            steps: ["Driver training, sobriety, eye test", "Brakes, lights, ABS", "Road design, lighting", "Speed and drink-driving laws"],
          },
          {
            label: "Event = secondary prevention",
            tone: "decision",
            steps: ["Helmet and seat belt worn", "Airbags, crashworthiness", "Crash barriers, forgiving roadsides", "Helmet and child restraint laws"],
          },
          {
            label: "Post-event = tertiary prevention",
            tone: "good",
            steps: ["First aid, bleeding control", "Easy extrication", "108 ambulance, trauma centres", "Good Samaritan law, cashless care, rehabilitation"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Accident**: an unpremeditated event resulting in recognisable damage.",
            "**Injury**: tissue damage from acute exposure to **energy** beyond the body's tolerance.",
            "Injuries are **predictable and preventable**; experts prefer the word crash to accident.",
            "Global road deaths **1.19 million in 2021**; leading cause of death at ages **5-29**.",
            "India 2025: **1,84,769 road deaths** and 5,03,945 accidents (MoRTH); 1,72,890 deaths in 2023.",
            "Two-wheeler riders about **45%** and pedestrians about **20%** of Indian road deaths.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Agent** is energy; kinetic energy rises with the **square of speed**.",
            "**Speed**: 5% higher average speed gives about 20% more fatal crashes.",
            "**Alcohol**: Indian legal limit **30 mg per 100 mL** blood; WHO advises 0.05 g/dL.",
            "**Host**: young male, mobile phone, fatigue, epilepsy, hypoglycaemia, poor vision, sedatives.",
            "**Environment**: mixed traffic, no footpaths, poor lighting, black spots, weak enforcement.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "By **intent**: unintentional or intentional (self-directed, interpersonal, collective).",
            "By **place**: road, domestic, occupational, railway, recreational and agricultural.",
            "**ISS above 15** means major trauma; GCS 8 or less means severe head injury.",
            "**Trimodal deaths**: minutes (prevention only), golden hour (trauma care), days to weeks (sepsis).",
            "Five **child killers**: road injury, drowning, burns, falls and poisoning.",
          ],
        },
        {
          title: "Haddon matrix",
          points: [
            "**Three phases**: pre-event, event and post-event.",
            "**Four factors**: host, vehicle and equipment, physical environment, socio-economic environment.",
            "Phases match **primary, secondary and tertiary** prevention.",
            "**Runyan 1998** added value criteria: effectiveness, cost, freedom, equity, stigma, feasibility.",
            "Haddon's **ten countermeasures** include separate by barrier and make the host more resistant.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Call **108 or 112**; control bleeding; protect the cervical spine.",
            "**xABCDE** primary survey: catastrophic bleeding first, then airway, breathing, circulation, disability, exposure.",
            "**Tranexamic acid** 1 g IV over 10 minutes within 3 hours, then 1 g over 8 hours.",
            "**Td** if last dose over 5 years for tetanus-prone wounds; add HTIG 250 IU if unimmunised.",
            "Burns: **cool running water 20 minutes**; no ice, ghee or toothpaste.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Intubate for **GCS 8 or less**; keep SpO2 above 94% and systolic BP 100-110 or more.",
            "**Permissive hypotension** until bleeding control, except in head injury.",
            "Open fracture: **cefazolin 2 g IV within 1 hour**, splint, debride within 12-24 hours.",
            "Burns resuscitation: **Parkland 4 mL/kg/% TBSA**, half in the first 8 hours.",
            "Never delay treatment for police formalities (**Parmanand Katara 1989**).",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Children** 9 months-4 years on a two-wheeler need helmet, harness and 40 km/h cap.",
            "**Drowning**: fence ponds, cover wells, creches for under-fives, swimming lessons after 6.",
            "**Elderly falls**: strength and balance exercise; vitamin D does not prevent falls.",
            "**Pregnancy**: lap belt below the bump; left tilt after 20 weeks; anti-D if Rh-negative.",
            "**Fitness to drive**: stop driving with uncontrolled epilepsy, recurrent hypoglycaemia or syncope.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Refer for GCS under 13, flail chest, pelvic fracture, burns above 15% or spinal deficit.",
            "Follow up for **PTSD**, post-concussion symptoms, return to work and driving.",
            "**Rehabilitation** is tertiary prevention: physiotherapy, prosthesis, UDID disability certificate.",
            "Programme indicators: deaths per lakh population, helmet use rate, **108 response time**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**Prevention 4 Es**: education, enforcement, engineering and emergency care.",
            "**Safe System / Vision Zero**: design roads so no human error is fatal.",
            "**Decade of Action 2021-2030** aims to halve road deaths and injuries.",
            "**PM RAHAT** (cashless scheme 2025): up to Rs 1.5 lakh per victim for 7 days.",
            "**Good Samaritan** protection under Section 134A; golden-hour cashless care under Section 162.",
            "**Bharat NCAP** (2023) gives crash-test star ratings to cars.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in injury care",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Tranexamic acid", "1 g IV over 10 min, then 1 g infusion", "Second gram over 8 hours; start within 3 hours", "Harmful after 3 hours; thrombosis caution"],
            ["Td", "0.5 mL IM deltoid", "Single booster; full course if unimmunised", "Local pain; Arthus reaction if too frequent"],
            ["Human tetanus immunoglobulin", "250 IU IM (500 IU if over 24 h old, heavily contaminated or burns)", "Single dose, different site", "Local pain; rare allergy"],
            ["Paracetamol", "1 g orally or IV every 6 hours", "Maximum 4 g/day; 3-5 days", "Liver toxicity in overdose or alcohol use"],
            ["Morphine", "0.1 mg/kg IV, titrated in 1-2 mg steps", "Until pain controlled", "Respiratory depression, hypotension; keep naloxone ready"],
            ["Cefazolin", "2 g IV within 1 hour (3 g if over 120 kg)", "8-hourly up to 72 hours", "Allergy: clindamycin 600 mg IV instead"],
          ],
        },
        {
          heading: "Haddon matrix for road traffic injury",
          columns: ["Phase", "Host", "Vehicle", "Physical environment", "Social environment"],
          rows: [
            ["Pre-event", "Training, sobriety, eye test", "Brakes, lights, ABS", "Medians, lighting, footpaths", "Speed and drink-driving laws"],
            ["Event", "Helmet, seat belt, child restraint", "Airbags, crashworthiness", "Crash barriers, forgiving roadsides", "Helmet and belt laws"],
            ["Post-event", "First aid, victim's health", "Easy extrication, fire-safe fuel tank", "108 ambulance, trauma centres", "Good Samaritan law, cashless care, rehabilitation"],
          ],
        },
        {
          heading: "Classification of accidents",
          columns: ["Basis", "Types", "Example"],
          rows: [
            ["Intent", "Unintentional; intentional", "Toddler drinks kerosene; pesticide self-poisoning"],
            ["Place", "Road, domestic, occupational, railway, recreational", "Domestic burns from kerosene stoves"],
            ["Mechanism", "Transport, falls, drowning, burns, poisoning, bites", "Snakebite about 58,000 deaths a year in India"],
            ["Severity", "AIS, ISS, GCS", "ISS above 15 is major trauma"],
          ],
        },
      ],
      remember: [
        "**Agent of injury = energy** (Gibson 1961, Haddon 1968).",
        "**Haddon = 3 x 4**: three phases against host, vehicle, physical and social environment.",
        "**Pre-event, event, post-event** = primary, secondary, tertiary prevention.",
        "**4 Es**: Education, Enforcement, Engineering, Emergency care.",
        "**Helmet 69/42**: head injury down 69%, death down 42%.",
        "**134A, 162, 185**: Good Samaritan, cashless golden hour, drink driving.",
        "**Trimodal deaths**: minutes, golden hour, days.",
        "Engineering and enforcement beat **education alone**.",
      ],
    },
  },
};

export default revision;
