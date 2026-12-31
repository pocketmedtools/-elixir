import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "infectious-fever-fever-returning-traveller",
  title: "Fever in the Returning Traveller",
  oneLiner: "**Fever in a returning traveller is malaria until excluded**: any fever after travel to an endemic area needs a **same-day malaria smear and rapid test**, a differential built from **place, incubation period and exposure** (malaria, dengue and typhoid lead the list), early **isolation for viral haemorrhagic fever risk**, and treatment that takes account of drug resistance where the infection was acquired.",
  frequency: "less-common",
  keywords: [
    "returning traveller",
    "imported malaria",
    "travel history",
    "incubation period",
    "falciparum malaria",
    "dengue",
    "enteric fever",
    "XDR typhoid",
    "artesunate",
    "artemether-lumefantrine",
    "chikungunya",
    "rickettsia",
    "African tick-bite fever",
    "Katayama fever",
    "viral haemorrhagic fever",
    "GeoSentinel",
    "VFR traveller",
    "NS1 antigen",
    "eosinophilia",
    "leptospirosis"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "This topic covers **fever starting during travel or after return**, whether from abroad or from another Indian state; vaccines and chemoprophylaxis are in the Travel medicine topic. [Standard teaching]",
        "In the largest GeoSentinel analysis of **24,920 ill returned travellers, 28% had fever** as a reason for seeking care. [GeoSentinel 2007]",
        "**Malaria was the commonest specific cause, found in 21%** of those with fever. [GeoSentinel 2007]",
        "In travellers from every region except sub-Saharan Africa and Central America, **dengue was diagnosed more often than malaria**. [GeoSentinel 2006]",
        "Enteric fever is concentrated in travel to **South Asia**, so in India it is a local as well as an imported disease. [Standard teaching]",
        "**Everyday infections** - influenza, COVID-19, pneumonia, UTI and gastroenteritis - remain common, and up to a quarter of fevers never get a specific diagnosis. [Standard teaching]",
        "In Indian practice think of **workers returning from Africa or the Gulf, students, pilgrims, soldiers, and labourers returning from malarious forest districts**. [Standard teaching]"
      ]
    },
    {
      heading: "Causes and risk factors",
      points: [
        "**Three leading causes**: malaria, dengue and enteric fever; together with respiratory infection and acute diarrhoea they explain most cases. [Standard teaching]",
        "**Visiting friends and relatives (VFR)** carries high risk because of longer, rural stays, untreated water and little prophylaxis. [Standard teaching]",
        "**Lost partial immunity**: a migrant who has lived away from an endemic area can develop severe malaria on a home visit. [Standard teaching]",
        "**Mosquito exposure**: Anopheles bites from dusk to dawn (malaria); Aedes bites in daytime (dengue, chikungunya, Zika). [Standard teaching]",
        "**Food and water**: enteric fever, hepatitis A and E, amoebic liver abscess, brucellosis from raw milk. [Standard teaching]",
        "**Fresh water and soil**: leptospirosis, schistosomiasis, melioidosis. **Ticks and mites**: rickettsial infection and scrub typhus. [Standard teaching]",
        "**Severe disease** is likelier in pregnancy, young children, older people, asplenia, diabetes and immunosuppression. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism - why incubation and fever pattern help",
      points: [
        "**Falciparum** parasites mature in the liver for about 1-2 weeks and then multiply in blood; infected red cells **stick to capillary walls**, causing cerebral malaria, acidosis and AKI. [Standard teaching]",
        "**Vivax and ovale** leave dormant **hypnozoites** in the liver, so fever can start months after travel despite correct prophylaxis. [Standard teaching]",
        "In **dengue**, plasma leaks at about **day 3-7, as the fever falls**; danger therefore begins when the patient looks better. [Standard teaching]",
        "**Salmonella Typhi** multiplies inside macrophages before entering the blood, giving an incubation of 1-3 weeks and a slowly rising fever. [Standard teaching]",
        "**Prophylaxis or partial treatment** can delay symptoms and lower the parasite count, giving false-negative first tests. [Standard teaching]",
        "**Eosinophilia** is caused by tissue-migrating worms, not by malaria, dengue or typhoid. [Standard teaching]"
      ]
    },
    {
      heading: "Classification by incubation period",
      points: [
        "**Short, under 14 days**: dengue, chikungunya, influenza, COVID-19, travellers' diarrhoea, rickettsial infection, falciparum malaria, leptospirosis. [Standard teaching]",
        "Dengue, other arboviral infections, influenza and travellers' diarrhoea have **incubation of up to 2 weeks, usually shorter**. [CDC Yellow Book]",
        "**Medium, 2-6 weeks**: malaria, typhoid, viral hepatitis, acute HIV and leishmaniasis. [CDC Yellow Book]",
        "**Long, over 6 weeks**: vivax or ovale malaria, tuberculosis, visceral leishmaniasis, amoebic liver abscess, brucellosis, hepatitis B. [Standard teaching]",
        "**Rule out by dates**: fever beginning **more than 14 days after leaving** a dengue area is not dengue; more than **21 days** after exposure makes viral haemorrhagic fever very unlikely. [Standard teaching]",
        "Malaria should be considered in any ill person who was in an endemic area **within the past year**. [CDC Yellow Book]",
        "Count both ways: first possible exposure gives the longest incubation, and last exposure gives the shortest. [Standard teaching]"
      ]
    },
    {
      heading: "History - the travel questions",
      points: [
        "**Where exactly**: countries, states, transit stops, rural or urban, altitude, and type of accommodation. [Standard teaching]",
        "**When**: date of arrival, date of leaving, and date the fever began - write these as a timeline. [Standard teaching]",
        "**What was done**: bites, fresh water, caves, animals, raw food or milk, sex, tattoos, injections, hospital care, funerals and sick contacts. [Standard teaching]",
        "**What protection**: vaccines, bed net, antimalarial name, missed doses and whether it was continued after return. [Standard teaching]",
        "**Host**: pregnancy, asplenia, HIV, diabetes, medicines, drug allergy and previous malaria. [Standard teaching]",
        "**Fever pattern** is unreliable: early falciparum fever is irregular, and absence of 48-hour cycles never excludes malaria. [Standard teaching]",
        "**Localising symptoms**: cough, diarrhoea, dysuria, headache, retro-orbital pain, severe joint pain, rash, jaundice, bleeding. [Standard teaching]",
        "Ask about **medicines already taken**, especially antibiotics, NSAIDs, steroids and incomplete antimalarial courses. [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "**Vital signs first**: respiratory rate, BP and pulse pressure, oxygen saturation, capillary refill, urine output, glucose and mental state.",
        "**Jaundice with fever**: falciparum malaria, leptospirosis, viral hepatitis, typhoid or sepsis.",
        "**Rash**: blanching erythema with islands of sparing (dengue), rose spots (typhoid), petechiae (dengue, meningococcus, VHF), maculopapular (measles, chikungunya, acute HIV).",
        "**Eschar**: search the groin, axillae, waist and scalp. Several eschars suggest **African tick-bite fever**; a single one suggests scrub typhus or Indian tick typhus.",
        "**Splenomegaly**: malaria, typhoid, visceral leishmaniasis, brucellosis. **Tender liver**: dengue, hepatitis, amoebic abscess.",
        "**Conjunctival suffusion and calf tenderness** suggest leptospirosis; swollen painful small joints suggest chikungunya.",
        "**Relative bradycardia, coated tongue and abdominal tenderness** support typhoid but are not specific.",
        "Look for **neck stiffness, bleeding points, pleural effusion or ascites**, and a normal cause such as tonsillitis, pneumonia or cellulitis."
      ]
    },
    {
      heading: "Differential diagnosis by region",
      points: [
        "**Sub-Saharan Africa**: falciparum malaria first, then African tick-bite fever, dengue, schistosomiasis, typhoid; meningococcus and VHF in outbreak areas. [Standard teaching]",
        "**South-East Asia**: dengue, chikungunya, malaria, scrub typhus, leptospirosis, **melioidosis**. [Standard teaching]",
        "**South Asia**: enteric fever, dengue, vivax malaria, chikungunya, hepatitis A and E, scrub typhus. [Standard teaching]",
        "**Latin America and Caribbean**: dengue, chikungunya, Zika, Oropouche virus, vivax malaria, histoplasmosis. [Standard teaching]",
        "**Middle East**: brucellosis, MERS, meningococcal disease after pilgrimage, respiratory viruses. [Standard teaching]",
        "**Within India**: malaria from forested Odisha, Chhattisgarh, Jharkhand and the North-East; kala-azar from Bihar; Kyasanur forest disease from the Western Ghats; Nipah exposure in Kerala. [Standard teaching]",
        "Exclude **non-infective causes**: pulmonary embolism after a long flight, drug fever and heat illness. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Everyone the same day**: malaria rapid test **and** thick and thin smear, CBC, creatinine, electrolytes, LFT, glucose, urine test, chest X-ray if chest signs, and **two sets of blood cultures before antibiotics**. [Standard teaching]",
        "Consider malaria in every ill patient back from the tropics in the last year, **especially the last 3 months**, and get the result the same day. [UKHSA 2026]",
        "One negative film is not enough: **examine films daily for 3 days** while looking for other causes. [UKHSA 2026]",
        "**Rapid antigen test**: HRP2 detects falciparum but can stay positive for weeks after cure and can miss gene-deleted strains; smear gives species and **parasite count**. [Standard teaching]",
        "**Dengue**: NS1 antigen or RT-PCR up to **day 5**; IgM ELISA after day 5. IgM cross-reacts with other flaviviruses and may follow vaccination. [Standard teaching]",
        "**Enteric fever**: **blood culture** is the test of choice; bone marrow culture has the highest yield. Do not diagnose from a single Widal. [Standard teaching]",
        "**Clues in the CBC**: low platelets (malaria, dengue, rickettsia); rising haematocrit (dengue leak); neutrophilia (bacterial, leptospirosis, amoebic abscess); **eosinophilia** (worms, acute schistosomiasis). [Standard teaching]",
        "**Second line by clue**: scrub typhus IgM, leptospira IgM or PCR, HIV antigen-antibody test, hepatitis serology, liver ultrasound, stool tests, and respiratory PCR. [Standard teaching]",
        "If VHF is possible, **isolate and call before drawing or sending blood**, because samples endanger laboratory staff. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management - safe first steps",
      points: [
        "**Triage in four questions**: Is the patient sick? Is VHF or another high-risk contagious disease possible? Could it be malaria? What else fits the dates and exposures? [Standard teaching]",
        "**Outpatient care is suitable only if** malaria tests are negative, vital signs are normal, fluids are tolerated and review within 24 hours is certain. [Standard teaching]",
        "Give **paracetamol 500 mg-1 g every 6 hours, maximum 3 g/day**, fluids and rest. **Avoid aspirin and NSAIDs** until dengue is excluded. [Standard teaching]",
        "**Do not give blind antibiotics** to a stable patient before cultures; do not start steroids. [Standard teaching]",
        "If undifferentiated fever continues and rickettsial disease or leptospirosis is likely, give **doxycycline 100 mg twice daily for 7 days** after cultures. [Standard teaching]",
        "**Safety-net**: return for vomiting, bleeding, abdominal pain, drowsiness, breathlessness, little urine or persistent fever; repeat malaria test next day. [Standard teaching]",
        "Report **malaria, dengue, chikungunya and other notifiable diseases** through the local health authority and IDSP/IHIP. [Standard teaching]"
      ]
    },
    {
      heading: "Treatment of malaria acquired while travelling",
      points: [
        "**Treat where the parasite came from, not only where the patient is**: resistance patterns differ between Africa, South-East Asia and India. [Standard teaching]",
        "**Uncomplicated falciparum**: **artemether-lumefantrine 80/480 mg twice daily for 3 days** with fatty food (adult 35 kg or more; doses at 0, 8, 24, 36, 48 and 60 hours). [Standard teaching]",
        "Indian policy uses **artesunate plus sulfadoxine-pyrimethamine** outside the North-East for locally acquired falciparum; it is a poor choice for infection from **Africa or South-East Asia**, where SP resistance is common. [Standard teaching]",
        "**Admit most adults with imported falciparum** for the first 24 hours, because patients without immunity can worsen quickly; repeat the parasite count daily. [Standard teaching]",
        "**Vivax**: chloroquine **25 mg base/kg over 3 days** (adult 600, 600, 300 mg base); use an ACT if acquired in Indonesia, Papua or another chloroquine-resistant area. [Standard teaching]",
        "**Radical cure**: primaquine **0.25 mg/kg daily for 14 days** (adult 15 mg) in Indian policy after G6PD assessment; strains from Oceania and South-East Asia often need 0.5 mg/kg daily. Not in pregnancy. [Standard teaching]",
        "**Severe malaria**: **IV artesunate 2.4 mg/kg at 0, 12 and 24 hours, then daily** (3 mg/kg in children under 20 kg), for at least 24 hours, followed by a full ACT course. [Standard teaching]",
        "If the patient took prophylaxis, **do not treat with the same drug**; check haemoglobin at days 7, 14 and 28 after artesunate for delayed haemolysis. [Standard teaching]"
      ]
    },
    {
      heading: "Treatment of dengue, typhoid and other causes",
      points: [
        "**Dengue without warning signs**: oral fluids, paracetamol and daily review with CBC until 48 hours after the fever settles. [Standard teaching]",
        "WHO 2025 advises **protocol-based oral fluids and paracetamol**, avoiding **NSAIDs whatever the severity**. [WHO Arboviral Guideline 2025]",
        "**Warning signs** (abdominal pain, repeated vomiting, bleeding, fluid collection, lethargy, enlarged liver, rising haematocrit with falling platelets) need admission and careful isotonic fluid. [Standard teaching]",
        "**No prophylactic platelets**: transfuse for active significant bleeding; corticosteroids do not help. The Indian national guideline still allows them below 10,000 without bleeding. [WHO Arboviral Guideline 2025; NVBDCP 2014]",
        "**Uncomplicated enteric fever**: **azithromycin 500 mg-1 g daily for 7 days**, or cefixime 20 mg/kg/day for 14 days if the strain is likely to be susceptible. [Standard teaching]",
        "**Severe enteric fever**: **ceftriaxone 2 g IV daily for 10-14 days**. For travel to **Pakistan** or failure of ceftriaxone suspect **XDR typhoid**: meropenem 1 g IV 8-hourly, with or without azithromycin. [Standard teaching]",
        "**Rickettsial infection and scrub typhus**: doxycycline 100 mg twice daily for 7 days; rapid response in 48 hours supports the diagnosis. [Standard teaching]",
        "**Acute schistosomiasis** needs specialist advice: steroids for symptoms, then praziquantel after the acute stage. **Amoebic liver abscess**: metronidazole 800 mg three times daily for 7-10 days, then a luminal agent. [Standard teaching]"
      ]
    },
    {
      heading: "Emergency and inpatient care",
      points: [
        "**Admit** if there is altered consciousness, shock, breathlessness, bleeding, jaundice, AKI, severe vomiting, falciparum malaria, pregnancy, infancy, or uncertain follow-up. [Standard teaching]",
        "**Severe malaria criteria** include coma, repeated seizures, prostration, acidosis, glucose under **40 mg/dL**, Hb under **7 g/dL** in adults, creatinine over **3 mg/dL**, bilirubin over 3 mg/dL with high parasitaemia, shock, bleeding, pulmonary oedema, or parasitaemia over **10%**. [Standard teaching]",
        "Give the **first artesunate dose before transfer**; check glucose every 4 hours and give fluids cautiously because of ARDS risk. [Standard teaching]",
        "**Septic shock with no diagnosis**: cultures and malaria tests, then within 1 hour **ceftriaxone 2 g IV plus doxycycline 100 mg**, adding artesunate if malaria cannot be excluded quickly. [Standard teaching]",
        "Use **meropenem** if melioidosis, XDR typhoid or recent foreign hospital care is likely; isolate and screen for resistant organisms. [Standard teaching]",
        "**VHF possible**: single room, closed door, trained staff in full PPE, minimum tests, and inform the district surveillance officer at once. Still test for malaria, the commonest treatable mimic. [Standard teaching]",
        "**Fever with rash and neck stiffness**: ceftriaxone 2 g IV immediately and droplet precautions. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups",
      points: [
        "**Pregnancy**: malaria is more severe and may hide in the placenta. IV artesunate is used in every trimester; artemether-lumefantrine is acceptable for uncomplicated falciparum. **No primaquine or doxycycline.** [Standard teaching]",
        "Ask pregnant travellers and their partners about **Zika areas**, and arrange specialist testing and fetal ultrasound. [Standard teaching]",
        "**Children** become ill faster, with convulsions, low glucose and anaemia; give weight-based doses. [Standard teaching]",
        "**Older people and those with diabetes** may have pneumonia, UTI or sepsis with little fever. [Standard teaching]",
        "**Asplenia**: severe malaria, pneumococcus and meningococcus; give early ceftriaxone. [Standard teaching]",
        "**Immunosuppressed travellers** need early admission and testing for TB, fungi and Strongyloides; do not give steroids before considering **Strongyloides**. [Standard teaching]",
        "**Limited resources**: smear, rapid malaria test, CBC, glucose and urine test can safely sort most patients at a primary health centre. [Standard teaching]"
      ]
    },
    {
      heading: "Complications, follow-up and referral",
      points: [
        "**Delayed diagnosis of falciparum malaria** is the main avoidable cause of death; patients can deteriorate within 24 hours. [Standard teaching]",
        "**Typhoid**: bowel bleeding or perforation in week 2-3, encephalopathy and relapse 1-3 weeks after treatment. [Standard teaching]",
        "**Dengue**: shock, severe bleeding, liver failure; recovery fatigue can last weeks. [Standard teaching]",
        "**Vivax relapse** may occur weeks to months later, so repeat the smear with any new fever for at least a year. [Standard teaching]",
        "**Expected response**: malaria fever should fall in 48-72 hours; typhoid in about 4-7 days; scrub typhus in 48 hours. Recheck the diagnosis if not. [Standard teaching]",
        "**Refer to infectious diseases** for fever over 7 days without cause, treatment failure, resistant infection, schistosomiasis, leishmaniasis or suspected VHF. [Standard teaching]",
        "Offer **HIV, hepatitis B and syphilis tests** after sexual or blood exposure, and repeat after the window period. [Standard teaching]"
      ]
    },
    {
      heading: "Prevention, public health and latest updates",
      points: [
        "At follow-up, plan the next trip: vaccines, bite avoidance, food and water care, and **antimalarial prophylaxis taken after return as directed**. [Standard teaching]",
        "Tell every traveller: **'Any fever in the year after travel to a malaria area - say you travelled.'** [Standard teaching]",
        "**Protect the community**: mosquito nets during the first week of dengue or chikungunya and prompt malaria treatment reduce local spread. [Standard teaching]",
        "Screen companions with the same exposure, and tell food handlers with typhoid to stay off work until cleared. [Standard teaching]",
        "**WHO 2025** published the first combined clinical guideline for **dengue, chikungunya, Zika and yellow fever**, useful when the virus is not yet known. [WHO Arboviral Guideline 2025]",
        "**UKHSA 2026** keeps malaria first for any illness within a year of tropical travel, with films repeated daily for 3 days. [UKHSA 2026]",
        "India's NCVBDC programme still uses **chloroquine plus 14-day primaquine** for vivax; shorter 7-day primaquine is a WHO option after G6PD testing. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Opening line**: 'Fever after travel is malaria until three sets of tests are negative.'",
        "**Structure every answer**: place, dates, exposure, protection, host, examination, tests, isolate, treat, notify.",
        "**Classic stem**: man back 10 days from Nigeria with fever, jaundice, drowsiness and low platelets - severe falciparum malaria, IV artesunate now.",
        "**Discriminators**: rising haematocrit suggests dengue; step-ladder fever with constipation or diarrhoea suggests typhoid; eschar suggests rickettsia; eosinophilia suggests worms.",
        "**Common mistakes**: accepting one negative smear, giving diclofenac injections, using Widal alone, stopping vigilance when dengue fever falls, and forgetting primaquine.",
        "**Viva**: 'Which dates rule out dengue?' - onset more than 14 days after leaving the endemic area."
      ]
    }
  ],
  tables: [
    {
      heading: "Malaria, dengue and typhoid compared",
      columns: [
        "Feature",
        "Malaria",
        "Dengue",
        "Enteric fever"
      ],
      rows: [
        [
          "Usual incubation",
          "Falciparum 7-30 days; vivax up to a year",
          "3-14 days",
          "6-30 days"
        ],
        [
          "Fever",
          "Irregular early; rigors",
          "Sudden, high, 2-7 days",
          "Gradual rise, sustained"
        ],
        [
          "Clues",
          "Spleen, jaundice, anaemia",
          "Retro-orbital pain, rash, bleeding",
          "Abdominal pain, constipation or diarrhoea, rose spots"
        ],
        [
          "CBC",
          "Low platelets, anaemia",
          "Low WBC and platelets, high haematocrit",
          "Normal or low WBC"
        ],
        [
          "Best test",
          "Smear and rapid test, repeated",
          "NS1 or PCR to day 5, then IgM",
          "Blood culture before antibiotics"
        ],
        [
          "Danger time",
          "Any time; within 24 hours",
          "When fever falls, day 3-7",
          "Weeks 2-3"
        ],
        [
          "Key treatment",
          "ACT; IV artesunate if severe",
          "Fluids and paracetamol",
          "Azithromycin or ceftriaxone"
        ]
      ]
    },
    {
      heading: "Incubation period and likely cause",
      columns: [
        "Time from exposure",
        "Think of",
        "Less likely or excluded"
      ],
      rows: [
        [
          "Under 14 days",
          "Dengue, chikungunya, influenza, COVID-19, rickettsia, falciparum, leptospirosis",
          "Vivax relapse, kala-azar, TB"
        ],
        [
          "2-6 weeks",
          "Malaria, typhoid, hepatitis A and E, acute HIV, acute schistosomiasis",
          "Dengue, chikungunya, influenza"
        ],
        [
          "Over 6 weeks",
          "Vivax or ovale malaria, TB, kala-azar, amoebic abscess, brucellosis",
          "Dengue, rickettsia, VHF"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Artemether-lumefantrine",
          "80/480 mg oral at 0, 8, 24, 36, 48, 60 hours with fatty food",
          "3 days",
          "QT prolongation; interaction with rifampicin"
        ],
        [
          "Artesunate",
          "2.4 mg/kg IV at 0, 12, 24 hours then daily",
          "At least 24 hours, then full ACT",
          "Delayed haemolysis: Hb on days 7, 14, 28"
        ],
        [
          "Chloroquine",
          "600, 600, 300 mg base oral on days 1, 2, 3",
          "3 days",
          "Itching, nausea; resistance by region"
        ],
        [
          "Primaquine",
          "15 mg base oral daily",
          "14 days for vivax radical cure",
          "Haemolysis in G6PD deficiency; not in pregnancy"
        ],
        [
          "Azithromycin",
          "500 mg-1 g oral daily",
          "7 days for uncomplicated typhoid",
          "Nausea, QT prolongation"
        ],
        [
          "Ceftriaxone",
          "2 g IV daily",
          "10-14 days for severe typhoid",
          "Allergy, biliary sludge; fails in XDR typhoid"
        ],
        [
          "Doxycycline",
          "100 mg oral or IV twice daily",
          "7 days for rickettsia or leptospirosis",
          "Oesophagitis, photosensitivity; avoid in pregnancy when possible"
        ]
      ]
    },
    {
      heading: "Exposure and what it suggests",
      columns: [
        "Exposure",
        "Disease",
        "Test"
      ],
      rows: [
        [
          "Night bites, rural Africa",
          "Falciparum malaria",
          "Smear and rapid test"
        ],
        [
          "Day bites, city",
          "Dengue, chikungunya, Zika",
          "NS1, PCR, IgM"
        ],
        [
          "Lake or river water",
          "Leptospirosis, acute schistosomiasis",
          "Leptospira PCR or IgM; eosinophils, serology"
        ],
        [
          "Safari grass, ticks",
          "African tick-bite fever",
          "Eschar PCR or serology; treat early"
        ],
        [
          "Raw milk",
          "Brucellosis",
          "Blood culture, agglutination test"
        ],
        [
          "Street food, unsafe water",
          "Typhoid, hepatitis A and E",
          "Blood culture, LFT, IgM"
        ],
        [
          "Sick contacts, funerals, bats",
          "VHF or Nipah",
          "Isolate and call public health first"
        ]
      ]
    },
    {
      heading: "Where to treat",
      columns: [
        "Setting",
        "Patient"
      ],
      rows: [
        [
          "Home with 24-hour review",
          "Normal vital signs, negative malaria tests, drinking well, reliable support"
        ],
        [
          "Ward",
          "Falciparum malaria, dengue warning signs, jaundice, vomiting, pregnancy, child or older person"
        ],
        [
          "ICU or high dependency",
          "Shock, coma, acidosis, ARDS, severe bleeding, renal failure"
        ],
        [
          "Isolation unit",
          "Possible VHF, Nipah, MERS, measles or meningococcal disease"
        ]
      ]
    }
  ],
  redFlags: [
    "Drowsiness, confusion, seizure or neck stiffness",
    "Systolic BP under 90 mmHg, narrow pulse pressure or cold limbs",
    "Breathlessness, oxygen saturation under 94% or respiratory rate over 24",
    "Bleeding, purpura or petechiae",
    "Jaundice, dark urine or falling urine output",
    "Falciparum malaria, or any malaria in pregnancy or a child",
    "Persistent vomiting or severe abdominal pain, especially as fever falls",
    "Contact with a VHF, Nipah or MERS case or outbreak area within 21 days"
  ],
  pearls: [
    "**Malaria first, malaria again**: one negative film excludes nothing.",
    "**Place, period, practice, protection, patient** - the 5 Ps of travel history.",
    "**Over 14 days after leaving = not dengue.**",
    "**Dengue kills when the fever falls; malaria kills when nobody asks about travel.**",
    "**Eosinophilia means worms**, not malaria.",
    "**Treat malaria by where it was caught.** SP combinations are a poor choice for African falciparum.",
    "**Pakistan plus typhoid = think XDR.**",
    "**Isolate before you investigate** if VHF is possible."
  ],
  mcqs: [
    {
      id: "infectious-fever-fever-returning-traveller-q1",
      stem: "A 32-year-old engineer returned from Nigeria 9 days ago. He has fever for 3 days, jaundice and drowsiness; platelets are 48,000/uL and the rapid test is positive for P. falciparum. What is the best immediate treatment?",
      options: [
        "Oral artesunate plus sulfadoxine-pyrimethamine",
        "IV artesunate 2.4 mg/kg",
        "Oral chloroquine and primaquine",
        "IV ceftriaxone while awaiting blood culture"
      ],
      answer: 1,
      explanation: "Drowsiness and jaundice indicate severe falciparum malaria, for which IV artesunate at 0, 12 and 24 hours is the treatment of choice. Oral drugs are unsafe in severe disease, chloroquine resistance is widespread, and ceftriaxone alone would delay life-saving treatment.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-fever-returning-traveller-q2",
      stem: "A woman develops fever 24 days after leaving Thailand. Which diagnosis is effectively excluded by the dates?",
      options: [
        "Vivax malaria",
        "Typhoid fever",
        "Acute HIV infection",
        "Dengue"
      ],
      answer: 3,
      explanation: "Dengue has a maximum incubation of about 14 days, so onset 24 days after the last exposure excludes it. Vivax malaria may appear months later, and typhoid and acute HIV both commonly start 2-6 weeks after exposure.",
      difficulty: "easy"
    },
    {
      id: "infectious-fever-fever-returning-traveller-q3",
      stem: "A returned traveller has fever and one negative malaria smear. She is stable. What is the correct approach to malaria?",
      options: [
        "Repeat films daily up to 3 days while seeking other causes",
        "Exclude malaria and give cefixime",
        "Give primaquine as a therapeutic trial",
        "Repeat the smear only if rigors occur every 48 hours"
      ],
      answer: 0,
      explanation: "Early or partly treated infection may have too few parasites to see, so films are repeated daily for 3 days. Blind cefixime hides typhoid, primaquine alone does not treat acute malaria, and a regular 48-hour fever pattern is often absent.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-fever-returning-traveller-q4",
      stem: "A man returning from Karachi has culture-proven typhoid. Fever persists after 6 days of ceftriaxone. What is the most appropriate change while sensitivities are awaited?",
      options: [
        "Ciprofloxacin",
        "Higher-dose cefixime",
        "Meropenem",
        "Chloramphenicol"
      ],
      answer: 2,
      explanation: "XDR Salmonella Typhi from Pakistan is resistant to third-generation cephalosporins, fluoroquinolones and older first-line drugs, but remains susceptible to carbapenems and usually azithromycin. The other choices are all likely to fail.",
      difficulty: "moderate"
    },
    {
      id: "infectious-fever-fever-returning-traveller-q5",
      stem: "A safari tourist returns with fever, headache, tender groin nodes and three black-crusted skin lesions. Malaria tests are negative. What is the likely diagnosis and treatment?",
      options: [
        "Cutaneous anthrax; ceftriaxone",
        "African tick-bite fever; doxycycline",
        "Dengue; fluids only",
        "Cutaneous leishmaniasis; miltefosine"
      ],
      answer: 1,
      explanation: "Multiple eschars with regional nodes after contact with bush grass are typical of African tick-bite fever due to Rickettsia africae, which responds to doxycycline. Dengue has no eschar, leishmaniasis is a slow ulcer without acute fever, and anthrax is rarer and usually a single painless oedematous lesion.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "infectious-fever-fever-returning-traveller-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 35-year-old man has high fever 10 days after returning from West Africa. Discuss your approach to diagnosis and management in a primary care setting.",
      openingLines: [
        "Fever in a returned traveller is malaria until excluded, and falciparum malaria can kill within 24 hours.",
        "My approach is to assess severity, consider isolation, test for malaria the same day and then use place, dates and exposure for the differential."
      ],
      answer: [
        {
          heading: "Immediate assessment",
          points: [
            "Airway, breathing, circulation, glucose, consciousness and bleeding.",
            "Ask about VHF outbreak area or contact within 21 days; isolate if yes."
          ]
        },
        {
          heading: "History and examination",
          points: [
            "Five Ps: place, period, practice, protection, patient.",
            "Jaundice, spleen, rash, eschar, neck stiffness and calf tenderness."
          ]
        },
        {
          heading: "Differential diagnosis",
          points: [
            "Falciparum malaria, dengue, typhoid, African tick-bite fever, leptospirosis, meningitis, influenza, acute HIV; VHF if exposed."
          ]
        },
        {
          heading: "Investigations",
          points: [
            "Malaria rapid test and smear, **daily for 3 days** if negative.",
            "CBC, creatinine, LFT, glucose, blood cultures, NS1, urine and chest X-ray."
          ]
        },
        {
          heading: "Management",
          points: [
            "Uncomplicated falciparum: artemether-lumefantrine for 3 days, with observation.",
            "Severe: **IV artesunate 2.4 mg/kg at 0, 12, 24 hours**, then daily and full ACT.",
            "Paracetamol; no NSAIDs until dengue excluded."
          ]
        },
        {
          heading: "Referral and public health",
          points: [
            "Admit for danger signs; give first artesunate dose before transfer.",
            "Notify; check companions."
          ]
        },
        {
          heading: "Follow-up and prevention",
          points: [
            "Repeat smear, Hb on days 7, 14, 28 after artesunate; prophylaxis advice for next trip."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: severity, isolation, malaria test, other causes",
        "Incubation period table"
      ],
      markSplit: [
        {
          part: "Severity and travel history",
          marks: 2
        },
        {
          part: "Differential and incubation",
          marks: 2
        },
        {
          part: "Investigations",
          marks: 2
        },
        {
          part: "Management",
          marks: 3
        },
        {
          part: "Notification and prevention",
          marks: 1
        }
      ],
      keywords: [
        "malaria",
        "artesunate",
        "incubation",
        "isolation",
        "blood films"
      ]
    },
    {
      id: "infectious-fever-fever-returning-traveller-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Differentiate malaria, dengue and enteric fever in a febrile returned traveller.",
      openingLines: [
        "All three can start as fever without a focus, so test for malaria in every case.",
        "Incubation, blood count and the specific test separate them."
      ],
      answer: [
        {
          heading: "Clinical differences",
          points: [
            "Malaria: rigors, spleen, jaundice. Dengue: sudden fever, eye pain, rash, bleeding. Typhoid: gradual fever and abdominal symptoms."
          ]
        },
        {
          heading: "Laboratory differences",
          points: [
            "Smear or rapid test; NS1 or IgM with rising haematocrit; blood culture."
          ]
        },
        {
          heading: "Treatment differences",
          points: [
            "ACT or IV artesunate; fluids and paracetamol; azithromycin or ceftriaxone."
          ]
        }
      ],
      mustDraw: [
        "Three-column comparison with incubation, clues, CBC, test and treatment"
      ],
      markSplit: [
        {
          part: "Clinical comparison",
          marks: 2
        },
        {
          part: "Tests",
          marks: 1.5
        },
        {
          part: "Treatment",
          marks: 1.5
        }
      ],
      keywords: [
        "NS1",
        "blood culture",
        "smear",
        "haematocrit"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "CDC Yellow Book: Health Information for International Travel, chapter on Post-Travel Evaluation of the Ill Traveler",
    "WHO Guidelines for clinical management of arboviral diseases: dengue, chikungunya, Zika and yellow fever, 2025",
    "UKHSA Guidelines for malaria prevention in travellers from the UK, 2026",
    "WHO Guidelines for Malaria",
    "Wilson ME et al., Fever in returned travelers: results from the GeoSentinel Surveillance Network, Clinical Infectious Diseases 2007",
    "National Centre for Vector Borne Diseases Control, malaria treatment guidance, MoHFW"
  ]
});

export default topics;
