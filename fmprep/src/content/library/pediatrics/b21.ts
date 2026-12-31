import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

// BEGIN pediatrics-hfmd-child
topics.push({
  id: "pediatrics-hfmd-child",
  title: "Hand, Foot and Mouth Disease and Viral Exanthems of Toddlers",
  oneLiner: "**Hand, foot and mouth disease (HFMD)** is an acute, highly contagious **enterovirus** infection of young children (mainly **coxsackievirus A16, A6 and enterovirus A71**) with fever, **painful oral ulcers** and a vesicular rash on **hands, feet and buttocks**; it settles in 7-10 days with fluids and pain relief, except the rare **EV-A71 brainstem encephalitis**.",
  frequency: "core",
  keywords: [
    "HFMD",
    "coxsackievirus A16",
    "coxsackievirus A6",
    "enterovirus A71",
    "EV71",
    "herpangina",
    "tomato flu",
    "onychomadesis",
    "eczema coxsackium",
    "roseola infantum",
    "exanthem subitum",
    "HHV-6",
    "Nagayama spots",
    "fifth disease",
    "erythema infectiosum",
    "parvovirus B19",
    "slapped cheek",
    "aplastic crisis",
    "brainstem encephalitis",
    "school exclusion"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**HFMD** is a clinical syndrome of fever, an oral **enanthem** and a peripheral papulovesicular **exanthem** caused by human enteroviruses. It is unrelated to foot-and-mouth disease of cattle. [Standard teaching]",
        "**Age**: most cases are **under 5 years**, with the peak in toddlers. Older children and parents can be infected, often with mild or no symptoms. [Standard teaching]",
        "**Global pattern**: large cyclical epidemics occur in the Asia-Pacific region, where **EV-A71** causes most of the severe disease and deaths. [Standard teaching]",
        "**Indian serotypes**: in a review of 3,332 cases from 2004 to 2019, **CV-A16** was found in 83%, **CV-A6** in 17% and **EV-A71** in 4.1%. [Indian HFMD case review, 2004-2019]",
        "**Indian outbreaks** cluster around the monsoon and post-monsoon months in creches and pre-schools. A CV-A6 strain circulated in the 2022 outbreak, and Delhi-NCR clinics reported a surge in September 2025. [Indian outbreak reports, 2022-2025]",
        "**\"Tomato flu\"**, the name given to a 2022 cluster in Kerala, was HFMD with large red blisters. It is not a new disease. [Standard teaching]",
        "**HFMD is not a mandatory notifiable disease in India**, so its burden is under-counted. Report clusters, neurological cases and deaths to the district surveillance unit all the same. [Standard teaching]",
        "**Other toddler exanthems** in this topic are **roseola infantum** (sixth disease) and **erythema infectiosum** (fifth disease). Measles, rubella and varicella are in the Fever with rash topic. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology, transmission and risk factors",
      points: [
        "**Agents**: enteroviruses are small, **non-enveloped, single-stranded RNA** viruses of the family Picornaviridae. HFMD is mainly caused by **Enterovirus A species: CV-A16, CV-A6, CV-A10 and EV-A71**. [Standard teaching]",
        "**Non-enveloped means hardy**: alcohol hand rub is less reliable, so use **soap and water**. Clean surfaces with a chlorine-based disinfectant. [Standard teaching]",
        "**Spread** is by the **faeco-oral route**, respiratory droplets, saliva, blister fluid and contaminated toys. [Standard teaching]",
        "**Incubation** is usually **3-6 days**. [Standard teaching]",
        "**Infectivity** is highest in the **first week**. The virus is shed from the throat for 1-3 weeks and in **stool for several weeks**, long after the child is well. [Standard teaching]",
        "**Risk factors for infection**: day-care attendance, crowding, poor hand washing at nappy changes, an infected sibling and the warm, humid season. [Standard teaching]",
        "**Risk factors for severe disease**: **EV-A71**, age **under 3 years**, fever for over 3 days, a peak temperature of 39 degrees C or more, lethargy and vomiting. [Standard teaching]",
        "**Repeat attacks** are common. Immunity is specific to the serotype, so one attack does not protect against the others. [Standard teaching]",
        "**Roseola** is caused by **HHV-6B** and less often **HHV-7**, caught from the saliva of healthy older contacts. **Fifth disease** is caused by **parvovirus B19**, spread by respiratory droplets, blood and the placenta. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology: why the rash, the ulcers and the shock",
      points: [
        "**Entry and first viraemia**: the virus replicates in the **tonsils and Peyer patches**, reaches regional nodes and enters the blood. A second viraemia seeds the skin and mucosa. [Standard teaching]",
        "**Skin lesion**: infected keratinocytes die, giving an **intraepidermal vesicle** with a neutrophil and lymphocyte infiltrate. The basement membrane is intact, so lesions **heal without scars**. [Standard teaching]",
        "**Oral pain is the real danger in ordinary HFMD**: ulcers stop the child from drinking, so the child becomes **dehydrated**. [Standard teaching]",
        "**EV-A71 and the brain**: it uses the **SCARB2** receptor and can travel along motor nerves to the **brainstem, medulla and anterior horn cells**. [Standard teaching]",
        "**Sympathetic storm**: damage to medullary vasomotor centres releases catecholamines. The child has **tachycardia, hypertension, sweating, mottling and hyperglycaemia**. [Standard teaching]",
        "**Neurogenic pulmonary oedema**: catecholamine excess, raised pulmonary vascular permeability and left ventricular dysfunction flood the lungs. This is not simple fluid overload, but **fluid boluses make it worse**. [Standard teaching]",
        "**Nail shedding (onychomadesis)** follows a temporary arrest of the nail matrix. It appears **1-2 months later**, is painless and recovers fully. [Standard teaching]",
        "**Roseola**: the rash appears as the fever falls, as viraemia clears. HHV-6 then stays **latent** in monocytes and salivary glands for life. [Standard teaching]",
        "**Parvovirus B19** binds the **P antigen (globoside)** on red cell precursors and stops erythropoiesis for about a week. A normal child does not notice, but one with **short red cell survival** has an aplastic crisis. [Standard teaching]",
        "**Fifth disease rash and joint pain are immune-complex effects**, so the child is usually **no longer infectious once the rash appears**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification: clinical stages of EV-A71 disease",
      points: [
        "**Uncomplicated HFMD** is stage 1: fever, mouth ulcers and rash in an alert child who can drink. Nearly all Indian cases are of this type. [Standard teaching]",
        "**Stage 2, nervous system involvement**: aseptic meningitis, encephalitis with **myoclonic jerks**, ataxia, tremor or acute flaccid paralysis. [Standard teaching]",
        "**Stage 3, cardiopulmonary failure**: it starts with **autonomic dysregulation** (tachycardia, hypertension, cold sweat). Pulmonary oedema or haemorrhage and shock can follow within hours. [Standard teaching]",
        "**Stage 4, convalescence**: survivors of stage 3 may be left with limb weakness, swallowing problems, central hypoventilation or developmental delay. [Standard teaching]",
        "**Atypical HFMD** is mostly due to **CV-A6**. Large blisters extend to the perioral skin, limbs and trunk, and older children and adults are affected. [Standard teaching]",
        "**Eczema coxsackium** is CV-A6 disease concentrated on areas of atopic eczema. It resembles eczema herpeticum. [Standard teaching]",
        "**Herpangina** is the same family of viruses with ulcers confined to the **soft palate, uvula and tonsillar pillars** and no skin rash. [Standard teaching]"
      ]
    },
    {
      heading: "History in the OPD",
      points: [
        "**Typical HFMD story**: 1-2 days of low-grade fever and poor appetite, then drooling, a sore mouth and **refusal to feed**. Spots on the palms and soles follow within a day or two. [Standard teaching]",
        "**Ask about intake and urine first**: number of feeds or drinks, wet nappies and the time of last urine. **No urine for 6-8 hours** suggests dehydration. [Standard teaching]",
        "**Ask about the danger signs**: **sudden jerks or startling as the child falls asleep**, unsteady gait, persistent vomiting, unusual sleepiness, fits, limb weakness or fast breathing. [Standard teaching]",
        "**Ask about fever**: a temperature of 39 degrees C or more, or fever lasting **over 3 days**, is unusual in mild HFMD and needs review. [Standard teaching]",
        "**Ask about contacts**: creche or school cases, siblings, a **pregnant** mother or teacher, a newborn at home, and anyone with leukaemia, thalassaemia or sickle cell disease. [Standard teaching]",
        "**Roseola story**: an infant of **6-24 months** has **3-5 days of high fever** but looks fairly well. The fever stops suddenly and a pink rash appears, often after a visit for a **febrile seizure**. [Standard teaching]",
        "**Fifth disease story**: a child of about **4-10 years** has mild cold symptoms, then bright red cheeks. A lacy rash on the limbs **comes and goes for weeks** with heat, sunlight or exercise. [Standard teaching]",
        "**Drug history matters**: a child given amoxicillin during the fever of roseola is often wrongly labelled **penicillin allergic** when the rash appears. [Standard teaching]",
        "**Immunisation history**: check the MR and varicella doses. An unimmunised child with fever and a maculopapular rash is a **suspected measles case** until tested. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings and what they mean",
      points: [
        "**Mouth in HFMD**: vesicles on a red base quickly become shallow **grey-yellow ulcers of 2-8 mm** on the tongue, buccal mucosa and hard palate. The gums are usually spared. [Standard teaching]",
        "**Skin in HFMD**: **oval, grey vesicles with a red halo**, often lying along the skin lines of palms and soles, plus papules on the buttocks, knees and elbows. They are usually not itchy. [Standard teaching]",
        "**CV-A6 pattern**: larger blisters or crusts around the mouth and on limbs, with peeling of palms and soles later. [Standard teaching]",
        "**Check hydration in every child**: alertness, eyes, tears, tongue, skin pinch, capillary refill and weight. [Standard teaching]",
        "**Look for the EV-A71 signs**: count the **resting heart rate after the fever settles**, measure BP, watch for **myoclonic jerks**, and test gait, neck stiffness and limb power. [Standard teaching]",
        "**Roseola signs**: discrete **rose-pink 2-5 mm macules** on the trunk and neck that blanch and fade in 1-3 days. **Nagayama spots** are red papules on the soft palate, and occipital nodes may be enlarged. [Standard teaching]",
        "**Fifth disease signs**: **slapped cheeks with pallor around the mouth**, then a **reticular (lacy) rash** on the arms and thighs. Look for pallor, jaundice and spleen, which suggest haemolytic disease with aplastic crisis. [Standard teaching]",
        "**Always press the rash**: a **non-blanching** rash with fever is not a simple viral exanthem. Treat as possible meningococcal sepsis or dengue. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Herpetic gingivostomatitis** has higher fever, **swollen bleeding gums**, perioral vesicles and tender neck nodes. The palms and soles are clear. [Standard teaching]",
        "**Varicella** has itchy, thin-walled vesicles in **crops at different stages**, mainly on the trunk and scalp. The palms and soles are usually spared. [Standard teaching]",
        "**Eczema herpeticum** has painful, uniform **punched-out erosions** in a toxic child with eczema. If it cannot be told apart from eczema coxsackium, **give aciclovir and refer**. [Standard teaching]",
        "**Insect bites, scabies and papular urticaria** itch and have no fever or mouth ulcers. Scabies affects the webs, and in infants also the palms and soles. [Standard teaching]",
        "**Measles** has cough, coryza, conjunctivitis and Koplik spots, and the rash appears **while fever is at its highest**. In roseola the rash appears **after the fever has gone**. [Standard teaching]",
        "**Kawasaki disease** has fever of 5 days or more, red eyes without discharge, cracked lips and swollen hands. It **never has vesicles** or discrete mouth ulcers. [Standard teaching]",
        "**Scarlet fever** has a sandpaper rash with sore throat and strawberry tongue. It can mimic slapped cheeks but needs an antibiotic. [Standard teaching]",
        "**Other harmless toddler rashes** include **Gianotti-Crosti syndrome** (monomorphic papules on cheeks, limbs and buttocks) and unilateral laterothoracic exanthem (starts near one axilla). [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and when to do them",
      points: [
        "**Uncomplicated HFMD, roseola and fifth disease are clinical diagnoses**. No blood test is needed in a well child. [Standard teaching]",
        "**Glucose** should be checked at the bedside in any drowsy child or one not feeding. In EV-A71 disease a **high glucose** marks autonomic involvement. [Standard teaching]",
        "**Blood count** helps when the illness is severe or the child is pale. A **raised white count** is a recognised warning feature of severe EV-A71 disease. [Standard teaching]",
        "**Enterovirus RT-PCR** on a **throat swab, vesicle fluid or stool** is for neurological disease, atypical severe rash, deaths and outbreaks. Stool can stay positive for weeks and is weaker proof. [Standard teaching]",
        "**CSF in EV-A71 encephalitis** shows a mild to moderate lymphocytic pleocytosis with normal glucose. **CSF PCR is often negative**, so test throat and stool too. [Standard teaching]",
        "**MRI** typically shows T2 hyperintensity in the **dorsal pons, medulla and midbrain**. Do not delay intensive care to obtain it. [Standard teaching]",
        "**Chest X-ray, ECG, echo and troponin** are needed when there is tachypnoea, persistent tachycardia or poor perfusion. [Standard teaching]",
        "**Aplastic crisis**: **haemoglobin falls and the reticulocyte count is very low (usually under 1%)**. Confirm with B19 IgM or PCR and compare with the child's usual haemoglobin. [Standard teaching]",
        "**Pregnant contact of fifth disease**: send **B19 IgG and IgM**. IgG positive with IgM negative means past immunity and reassurance. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: feeding and pain relief first",
      points: [
        "**Explain and reassure**: ordinary HFMD clears in **7-10 days** and leaves no scars. No antiviral is of proven use. [Standard teaching]",
        "**Pain relief before feeds**: give **paracetamol 15 mg/kg orally every 6 hours** as needed (maximum 60 mg/kg/day), timed about **30 minutes before meals**. [Standard teaching]",
        "**Ibuprofen 5-10 mg/kg every 6-8 hours** is an alternative from 3 months of age. Avoid it if the child is **dehydrated or dengue is possible**. [Standard teaching]",
        "**Aspirin is never given** to a child with a viral illness, because of **Reye syndrome**. [Standard teaching]",
        "**What to feed**: small, frequent, **cool and bland** foods such as curd, cold milk, banana, soft khichdi, custard or ice pops. Avoid citrus, spicy, salty and hot foods. [Standard teaching]",
        "**How to give fluids**: use a cup, spoon or syringe, **5-10 mL every few minutes**. Continue breastfeeding, and offer ORS if intake falls. [Standard teaching]",
        "**Do not use viscous lignocaine in infants and toddlers**. It can be swallowed and cause **seizures and arrhythmia**. Avoid choline salicylate gels in children as well. [Standard teaching]",
        "**No antibiotics, no steroids**. Systemic steroids have been linked with more severe EV-A71 disease. Give an antibiotic only for proven bacterial skin infection. [Standard teaching]",
        "**Skin care**: keep the blisters clean and intact, cut the nails, and use calamine if there is itch. [Standard teaching]",
        "**Safety-net**: review in **24-48 hours** if under 1 year, feeding poorly or still febrile. Give the parents the danger signs in writing. [Standard teaching]"
      ]
    },
    {
      heading: "IPD and emergency care of severe HFMD",
      points: [
        "**Admit** for dehydration, inability to drink, age under 3 months with fever, any neurological sign, persistent tachycardia, breathing difficulty or an immune defect. [Standard teaching]",
        "**Dehydration without neurological signs**: follow Plan B, **ORS 75 mL/kg over 4 hours**, by nasogastric tube if the mouth is too painful. Use IV fluid only if this fails or the child is in shock. [Standard teaching]",
        "**Suspected brainstem disease**: transfer to a **paediatric ICU** early. Monitor heart rate, BP, respiratory rate, SpO2, consciousness and glucose **every hour**. [Standard teaching]",
        "**Restrict fluids to what is needed**: avoid repeated boluses in EV-A71 autonomic disease, because pulmonary oedema develops quickly. Give **small, reassessed volumes** if hypovolaemia is clear. [Standard teaching]",
        "**Early ventilation** is needed for pulmonary oedema, apnoea or a falling Glasgow Coma Scale. Use positive end-expiratory pressure and head-up nursing. [Standard teaching]",
        "**Milrinone 0.25-0.75 microgram/kg/min IV infusion** is used in specialist units for hypertension with cardiac dysfunction. Check for hypotension and arrhythmia. [Standard teaching]",
        "**IVIG 1 g/kg/day for 2 days** has been used in Asian protocols for encephalitis with autonomic signs. The evidence is observational, so it is a **specialist decision**. [Standard teaching]",
        "**Seizures**: **midazolam 0.3 mg/kg buccal (maximum 10 mg)** or 0.1-0.15 mg/kg IV, with airway support. Check glucose at once. [Standard teaching]",
        "**Cover the treatable causes**: until bacterial and herpes infection are excluded, give **ceftriaxone and IV aciclovir** as in the Meningitis and encephalitis topic. [Standard teaching]",
        "**Infection control**: contact and droplet precautions, a single room or cohort, and **soap-and-water hand washing**. [Standard teaching]"
      ]
    },
    {
      heading: "Roseola and fifth disease: what is different in care",
      points: [
        "**Roseola needs only fever comfort and fluids**. No antibiotic, no aciclovir and no isolation are needed once the rash is out and the child is well. [Standard teaching]",
        "**Febrile seizure in roseola** occurs in roughly **10-15%** of cases. Manage it as any febrile seizure (see the Fever and febrile seizures topic). It does not mean encephalitis. [Standard teaching]",
        "**A febrile infant is not labelled \"roseola\" on day 2**. The diagnosis is made **looking back**, once the fever has gone and the rash is out. Until then exclude UTI, meningitis and malaria. [Standard teaching]",
        "**Fifth disease in a healthy child** needs no treatment. Tell parents that the rash may **return with heat or sun for weeks** and that this is not a relapse. [Standard teaching]",
        "**Aplastic crisis** needs same-day admission and **slow packed red cell transfusion, usually 5-10 mL/kg**, with watch for overload. Recovery begins in 7-10 days as antibodies form. [Standard teaching]",
        "**Immunocompromised children** may develop chronic B19 anaemia. A specialist may give **IVIG 400 mg/kg/day for 5 days**. [Standard teaching]",
        "**B19 arthritis** gives symmetrical pain in the hands, wrists and knees, mainly in teenage girls and women. **Ibuprofen** is enough, and it usually settles in weeks. [Standard teaching]",
        "**Papular-purpuric gloves and socks syndrome** is a painful, itchy B19 rash that stops sharply at the wrists and ankles. [Standard teaching]"
      ]
    },
    {
      heading: "Special groups and the exposed contact",
      points: [
        "**Newborns** infected with enterovirus around birth may develop **hepatitis, myocarditis and sepsis-like illness**. Any unwell neonate with a contact history is admitted. [Standard teaching]",
        "**Pregnancy and HFMD**: maternal illness is usually mild. Infection close to delivery is the main concern, so inform the obstetrician and the newborn team. [Standard teaching]",
        "**Pregnancy and parvovirus B19**: infection **before 20 weeks** carries the greatest risk of fetal anaemia, **hydrops fetalis** and fetal loss. B19 does not usually cause malformations. [Standard teaching]",
        "**After confirmed maternal B19 infection**, refer to fetal medicine for serial ultrasound with **middle cerebral artery Doppler**, usually for 8-12 weeks. Intrauterine transfusion can save a hydropic fetus. [Standard teaching]",
        "**Thalassaemia, sickle cell disease, spherocytosis**: siblings are often affected together. Check **haemoglobin and reticulocytes** in all exposed siblings. [Standard teaching]",
        "**Atopic eczema**: expect a florid CV-A6 rash. Continue emollients and look daily for herpes or bacterial infection. [Standard teaching]",
        "**Malnourished toddlers** cannot tolerate days of poor feeding. Weigh them, check glucose and arrange an early review. [Standard teaching]",
        "**Low-resource settings**: a spoon, ORS, paracetamol and clear advice treat almost all cases. **Count pulse and look for jerks**, as neither needs any equipment. [Standard teaching]"
      ]
    },
    {
      heading: "School, creche exclusion and infection control",
      points: [
        "**The practical Indian rule**: keep the child home while there is **fever, drooling, feeling ill or fresh weeping blisters**, usually **5-7 days**. Many schools ask for this. [Standard teaching]",
        "**UK guidance requires no exclusion** for HFMD or slapped cheek in a child who is well enough to attend. [UKHSA 2026]",
        "**Why complete exclusion does not work**: many infected children have no symptoms, and **stool shedding continues for weeks**. Hand hygiene matters more than a long absence. [Standard teaching]",
        "**Fifth disease and roseola**: a child who is well may return, since infectivity is **already over or very low** once the rash appears. [Standard teaching]",
        "**Notify the school of a case** so that **pregnant staff** and children with haemolytic anaemia or low immunity can seek advice. [Standard teaching]",
        "**Wash hands with soap for 20 seconds** after nappy changes and toilet use, and before food. Do not share cups, spoons, towels or toothbrushes. [Standard teaching]",
        "**Disinfect toys and surfaces daily** with a dilute bleach solution during an outbreak, then rinse items that go into the mouth. [Standard teaching]",
        "**Repeated or fatal cases**: consider short closure of the class with the local health authority, and send samples for enterovirus typing. [Standard teaching]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Dehydration** is the commonest complication of HFMD and the usual reason for admission. [Standard teaching]",
        "**Nervous system**: aseptic meningitis, **brainstem encephalitis**, cerebellar ataxia and polio-like paralysis, mostly with **EV-A71**. [Standard teaching]",
        "**Heart and lungs**: myocarditis, **neurogenic pulmonary oedema** and shock. Death can occur within 24 hours of the first autonomic signs. [Standard teaching]",
        "**Skin and nails**: bacterial infection of blisters, peeling of palms and soles, **Beau lines and onychomadesis** 1-2 months later. Nails regrow without treatment. [Standard teaching]",
        "**Prognosis of ordinary HFMD** is excellent. Survivors of cardiopulmonary failure may have lasting motor or developmental problems and need follow-up. [Standard teaching]",
        "**Roseola**: febrile seizures are the main complication. Encephalitis is rare in a healthy child, but **HHV-6 can reactivate** after stem cell transplant. [Standard teaching]",
        "**Fifth disease**: transient aplastic crisis, arthropathy, fetal hydrops and chronic anaemia in immune deficiency. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up, prevention and what is new",
      points: [
        "**Refer the same day** for jerks, ataxia, limb weakness, lethargy, repeated vomiting, tachycardia without fever, breathlessness, cold mottled skin or failure to drink. [Standard teaching]",
        "**Phone or OPD review at 24-48 hours** checks intake, urine, fever and behaviour. **Neurological deterioration usually comes in days 2-5**. [Standard teaching]",
        "**Acute flaccid paralysis in any child under 15** is reported at once for **AFP surveillance**, with two stool samples, even if HFMD seems the cause. [Standard teaching]",
        "**Vaccine**: **inactivated EV-A71 vaccines** are used in China. They do not protect against CV-A16 or CV-A6 and are not part of India's programme. [Standard teaching]",
        "**CV-A6 is increasing in many regions**, so expect widespread blisters and nail shedding, and more infected adults. [HFMD scoping review 2026]",
        "**Exclusion advice has relaxed**: current UK tables list no exclusion for a well child with HFMD. [UKHSA 2026]",
        "**Counsel on future care**: a second attack is possible. Routine vaccines can go ahead as soon as the acute illness is over. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Likely questions**: \"Clinical features and management of HFMD\", \"Differentiate HFMD, herpangina and herpetic gingivostomatitis\", and \"Infant with fever for 4 days followed by rash\". [Standard teaching]",
        "**Start with the virus names and the triad** (fever, oral ulcers, rash on hands, feet and buttocks), then say that **hydration decides admission**. [Standard teaching]",
        "**Marks are lost** for writing antibiotics or aciclovir for HFMD, and for not mentioning **EV-A71 danger signs**. [Standard teaching]",
        "**Common viva trap**: \"When does the rash of roseola appear?\" **When the fever falls**. In measles it appears at the height of fever. [Standard teaching]",
        "**Second trap**: the slapped-cheek child is usually **not infectious** by the time the rash is seen, but the pregnant contact must still be tested. [Standard teaching]",
        "**Third trap**: a well child with a **rash on day 5 of amoxicillin after high fever** may simply have roseola. Do not write \"penicillin allergy\" without assessment. [Standard teaching]",
        "**Family medicine add-on**: include leave for the working parent, hand hygiene at home, advice for the creche and a clear return plan. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Toddler exanthems compared",
      columns: [
        "Feature",
        "HFMD",
        "Roseola infantum",
        "Fifth disease"
      ],
      rows: [
        [
          "Agent",
          "CV-A16, CV-A6, EV-A71",
          "HHV-6B, HHV-7",
          "Parvovirus B19"
        ],
        [
          "Usual age",
          "Under 5 years",
          "6-24 months",
          "4-10 years"
        ],
        [
          "Fever",
          "1-3 days, usually low-grade",
          "3-5 days, high",
          "Absent or mild"
        ],
        [
          "Rash timing",
          "1-2 days after fever starts",
          "As fever falls",
          "After a mild prodrome"
        ],
        [
          "Rash",
          "Oval vesicles on palms, soles, buttocks",
          "Rose-pink macules on trunk and neck",
          "Slapped cheeks, then lacy on limbs"
        ],
        [
          "Mouth",
          "Painful ulcers on tongue and cheeks",
          "Nagayama spots",
          "Normal"
        ],
        [
          "Main worry",
          "Dehydration, EV-A71 encephalitis",
          "Febrile seizure",
          "Aplastic crisis, fetal hydrops"
        ],
        [
          "Exclusion",
          "Until well and fever-free; blisters dry where school asks",
          "Until well",
          "None if well"
        ]
      ]
    },
    {
      heading: "Sore mouth in a toddler: differential diagnosis",
      columns: [
        "Condition",
        "Site of ulcers",
        "Skin",
        "Discriminating feature"
      ],
      rows: [
        [
          "HFMD",
          "Tongue, buccal mucosa, hard palate",
          "Palms, soles, buttocks",
          "Peripheral vesicles, gums spared"
        ],
        [
          "Herpangina",
          "Soft palate, uvula, tonsillar pillars",
          "None",
          "High fever, posterior ulcers only"
        ],
        [
          "Herpetic gingivostomatitis",
          "Gums, tongue, lips",
          "Perioral vesicles",
          "Swollen, bleeding gums"
        ],
        [
          "Aphthous ulcers",
          "Single or few on mobile mucosa",
          "None",
          "No fever, recurrent"
        ],
        [
          "Varicella",
          "Few palatal lesions",
          "Trunk and scalp crops",
          "Lesions at all stages, itch"
        ],
        [
          "Kawasaki disease",
          "No discrete ulcers",
          "Polymorphous, no vesicles",
          "Fever 5 days or more, red eyes, cracked lips"
        ]
      ]
    },
    {
      heading: "Clinical stages of EV-A71 disease and action",
      columns: [
        "Stage",
        "Features",
        "Where to treat",
        "Key action"
      ],
      rows: [
        [
          "1. HFMD or herpangina",
          "Fever, ulcers, rash, alert",
          "Home",
          "Pain relief, fluids, danger-sign advice"
        ],
        [
          "2. Nervous system",
          "Myoclonus, ataxia, vomiting, lethargy, weakness",
          "Hospital with ICU access",
          "Hourly monitoring, exclude bacterial and herpes infection"
        ],
        [
          "3a. Autonomic dysregulation",
          "Tachycardia, hypertension, sweating, mottling, high glucose",
          "Paediatric ICU",
          "Avoid fluid boluses, milrinone and IVIG by specialist"
        ],
        [
          "3b. Cardiopulmonary failure",
          "Pulmonary oedema or haemorrhage, shock",
          "Paediatric ICU",
          "Ventilation with PEEP, inotropes"
        ],
        [
          "4. Convalescence",
          "Weakness, dysphagia, hypoventilation",
          "Rehabilitation",
          "Physiotherapy, feeding and development follow-up"
        ]
      ]
    },
    {
      heading: "Drugs used and drugs to avoid",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Paracetamol",
          "15 mg/kg orally every 6 hours",
          "As needed; maximum 60 mg/kg/day",
          "Liver injury in overdose; check all combined syrups"
        ],
        [
          "Ibuprofen",
          "5-10 mg/kg orally every 6-8 hours, from 3 months",
          "Shortest course, with food",
          "Avoid in dehydration, possible dengue, renal disease"
        ],
        [
          "ORS",
          "75 mL/kg over 4 hours for some dehydration",
          "Then replace losses",
          "Use nasogastric tube if mouth is too painful"
        ],
        [
          "Midazolam",
          "0.3 mg/kg buccal, maximum 10 mg",
          "Once for a seizure of 5 minutes or more",
          "Respiratory depression"
        ],
        [
          "Milrinone",
          "0.25-0.75 microgram/kg/min IV",
          "ICU titration",
          "Hypotension, arrhythmia; reduce in renal failure"
        ],
        [
          "IVIG",
          "1 g/kg/day IV for severe EV-A71 disease",
          "2 days, specialist use",
          "Headache, aseptic meningitis, thrombosis, anaphylaxis"
        ],
        [
          "Viscous lignocaine",
          "Do not use in infants and toddlers",
          "Not applicable",
          "Seizures, arrhythmia, choking"
        ],
        [
          "Aspirin",
          "Do not use",
          "Not applicable",
          "Reye syndrome"
        ]
      ]
    },
    {
      heading: "Investigations: who needs what",
      columns: [
        "Situation",
        "Test",
        "Result that matters"
      ],
      rows: [
        [
          "Well child with typical rash",
          "None",
          "Clinical diagnosis"
        ],
        [
          "Drowsy or not feeding",
          "Bedside glucose, electrolytes",
          "Low from starvation; high in autonomic EV-A71 disease"
        ],
        [
          "Neurological signs",
          "Throat and stool enterovirus PCR, CSF, MRI",
          "Lymphocytic CSF; dorsal brainstem signal"
        ],
        [
          "Fast pulse or breathing",
          "Chest X-ray, ECG, echo, troponin",
          "Pulmonary oedema, left ventricular dysfunction"
        ],
        [
          "Pale child with haemolytic disease",
          "Haemoglobin, reticulocytes, B19 PCR or IgM",
          "Falling haemoglobin with reticulocytes under 1%"
        ],
        [
          "Pregnant contact of fifth disease",
          "B19 IgG and IgM",
          "IgM positive means refer to fetal medicine"
        ]
      ]
    }
  ],
  redFlags: [
    "Myoclonic jerks or repeated startling, especially at the onset of sleep.",
    "Lethargy, irritability, ataxia, seizure or new limb weakness.",
    "Tachycardia after the fever has settled, hypertension, cold sweating or mottled skin.",
    "Fast or laboured breathing, frothy or blood-stained secretions, or low SpO2.",
    "Refusal of all fluids, persistent vomiting, no urine for 6-8 hours or signs of dehydration.",
    "Any unwell neonate or immunocompromised child exposed to enterovirus.",
    "Sudden pallor in a child with thalassaemia, sickle cell disease or spherocytosis.",
    "Non-blanching rash with fever."
  ],
  pearls: [
    "**HFMD treats itself; dehydration does not.** Pain relief 30 minutes before feeds is the key prescription.",
    "**Jerks at sleep onset in a child with HFMD** mean EV-A71 brainstem disease until proved otherwise.",
    "**Roseola: fever goes, rash shows.** Measles: rash comes while fever climbs.",
    "**Gums tell**: spared in HFMD, swollen and bleeding in herpes.",
    "**Nails falling off 1-2 months after HFMD** are harmless and grow back.",
    "**Slapped cheek plus sudden pallor plus low reticulocytes** is an aplastic crisis.",
    "**CV-A6 breaks the rules**: big blisters, wide spread, adults and eczema skin.",
    "**Soap beats alcohol rub** for non-enveloped enteroviruses."
  ],
  mcqs: [
    {
      id: "pediatrics-hfmd-child-q1",
      stem: "A 2-year-old has had fever and mouth ulcers for 3 days, with vesicles on the palms and soles. Her mother says she has sudden jerks when falling asleep. She is sleepy, her temperature is 37.4 degrees C and her heart rate is 178/min. What is the best next step?",
      options: [
        "Send home with paracetamol and review in 48 hours",
        "Give a rapid 40 mL/kg saline bolus on the ward",
        "Start oral aciclovir and exclude from creche",
        "Transfer to a hospital with a paediatric ICU"
      ],
      answer: 3,
      explanation: "Myoclonic jerks, lethargy and tachycardia without fever indicate EV-A71 brainstem and autonomic involvement, which can progress to pulmonary oedema within hours. Home care misses this, large boluses worsen pulmonary oedema, and aciclovir has no action on enteroviruses.",
      difficulty: "moderate"
    },
    {
      id: "pediatrics-hfmd-child-q2",
      stem: "A 10-month-old had 4 days of fever at 39.5 degrees C but played between spikes. The fever stopped today and discrete pink macules appeared on the trunk. What is the most likely diagnosis?",
      options: [
        "Measles",
        "Roseola infantum",
        "Erythema infectiosum",
        "Scarlet fever"
      ],
      answer: 1,
      explanation: "High fever for 3-5 days followed by a rose-pink truncal rash as the fever falls is roseola, caused by HHV-6B or HHV-7. In measles the rash appears at the height of fever with cough, coryza and conjunctivitis. Fifth disease starts with slapped cheeks, and scarlet fever has a sandpaper rash with sore throat.",
      difficulty: "easy"
    },
    {
      id: "pediatrics-hfmd-child-q3",
      stem: "A 7-year-old with sickle cell disease becomes very pale one week after a classmate had red cheeks and a lacy rash. Haemoglobin has fallen from 8 to 4.5 g/dL and reticulocytes are 0.3%. The spleen is not enlarged. What is the cause?",
      options: [
        "Parvovirus B19 aplastic crisis",
        "Acute splenic sequestration",
        "Hyperhaemolytic crisis",
        "Iron deficiency"
      ],
      answer: 0,
      explanation: "A sharp fall in haemoglobin with very low reticulocytes after contact with fifth disease is a B19 aplastic crisis. Splenic sequestration and hyperhaemolysis both have raised reticulocytes, and sequestration also has an enlarging spleen. Iron deficiency does not lower haemoglobin this fast.",
      difficulty: "moderate"
    },
    {
      id: "pediatrics-hfmd-child-q4",
      stem: "Which statement about the care of an 18-month-old with uncomplicated HFMD is correct?",
      options: [
        "Amoxicillin shortens the illness",
        "Prednisolone should be given for mouth pain",
        "Viscous lignocaine should be avoided at this age",
        "Alcohol hand rub is better than soap and water"
      ],
      answer: 2,
      explanation: "Swallowed viscous lignocaine can cause seizures and arrhythmia in infants and toddlers, so it should be avoided. Antibiotics do not act on enteroviruses, systemic steroids have been linked with severe EV-A71 disease, and non-enveloped viruses are removed better by soap and water.",
      difficulty: "easy"
    },
    {
      id: "pediatrics-hfmd-child-q5",
      stem: "Six weeks after a febrile illness with widespread blisters, a 3-year-old's fingernails are separating painlessly from the base. He is well. Which virus and plan fit best?",
      options: [
        "Herpes simplex virus; oral aciclovir",
        "Coxsackievirus A6; reassurance",
        "Parvovirus B19; transfusion",
        "Trichophyton rubrum; oral terbinafine"
      ],
      answer: 1,
      explanation: "Onychomadesis 1-2 months after atypical, widespread HFMD is typical of coxsackievirus A6 and needs only reassurance because the nail matrix recovers. Herpes and parvovirus do not usually cause this picture, and fungal nail disease is slow, thickened and does not shed several nails together.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "pediatrics-hfmd-child-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 2-year-old attending a creche has fever, drooling, refusal to eat and vesicles on the palms and soles. Discuss the causes, clinical features, danger signs, management and advice to the family and the creche.",
      openingLines: [
        "This is hand, foot and mouth disease, a self-limited enterovirus infection caused mainly by coxsackievirus A16, coxsackievirus A6 and enterovirus A71.",
        "Most children need only pain relief and fluids; the physician's task is to find dehydration and the rare EV-A71 brainstem encephalitis."
      ],
      answer: [
        {
          heading: "Cause and spread",
          points: [
            "Enteroviruses: CV-A16, CV-A6, EV-A71",
            "Faeco-oral, droplet and blister-fluid spread; incubation 3-6 days",
            "Stool shedding continues for weeks"
          ]
        },
        {
          heading: "Clinical features",
          points: [
            "Low fever, painful ulcers on tongue and buccal mucosa, gums spared",
            "Oval vesicles on palms, soles and buttocks",
            "CV-A6: widespread blisters, later nail shedding"
          ]
        },
        {
          heading: "Differential diagnosis",
          points: [
            "Herpangina: posterior ulcers, no rash",
            "Herpetic gingivostomatitis: bleeding gums",
            "Varicella: itchy crops on the trunk"
          ]
        },
        {
          heading: "Danger signs",
          points: [
            "Myoclonic jerks, lethargy, ataxia, weakness",
            "Tachycardia without fever, hypertension, mottling, fast breathing",
            "No urine for 6-8 hours, persistent vomiting"
          ]
        },
        {
          heading: "Home management",
          points: [
            "Paracetamol 15 mg/kg every 6 hours, 30 minutes before feeds",
            "Cool bland food, small sips, ORS, breastfeeding",
            "No antibiotic, steroid, aspirin or viscous lignocaine"
          ]
        },
        {
          heading: "Hospital management",
          points: [
            "ORS 75 mL/kg over 4 hours, by nasogastric tube if needed",
            "EV-A71: paediatric ICU, careful fluids, early ventilation, milrinone and IVIG by specialists"
          ]
        },
        {
          heading: "Family and creche advice",
          points: [
            "Home while febrile or unwell; soap hand washing, separate utensils, clean toys",
            "Review at 24-48 hours; warn about nail shedding",
            "Inform pregnant staff; report clusters"
          ]
        }
      ],
      mustDraw: [
        "Flow chart: HFMD at home versus admission versus ICU"
      ],
      markSplit: [
        {
          part: "Definition, cause and spread",
          marks: 2
        },
        {
          part: "Clinical features and differential",
          marks: 2.5
        },
        {
          part: "Danger signs",
          marks: 1.5
        },
        {
          part: "Management",
          marks: 3
        },
        {
          part: "Advice and exclusion",
          marks: 1
        }
      ],
      keywords: [
        "HFMD",
        "EV-A71",
        "coxsackievirus A16",
        "dehydration",
        "myoclonic jerks"
      ]
    },
    {
      id: "pediatrics-hfmd-child-t2",
      paper: "III",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Differentiate roseola infantum from erythema infectiosum.",
      openingLines: [
        "Both are benign viral exanthems of childhood, but they differ in age, relation of rash to fever and who is at risk.",
        "Roseola is caused by HHV-6B or HHV-7; erythema infectiosum is caused by parvovirus B19."
      ],
      answer: [
        {
          heading: "Roseola infantum",
          points: [
            "Age 6-24 months; high fever for 3-5 days",
            "Rose-pink macules on the trunk as fever falls",
            "Nagayama spots; febrile seizure in roughly 10-15%"
          ]
        },
        {
          heading: "Erythema infectiosum",
          points: [
            "Age 4-10 years; little or no fever",
            "Slapped cheeks, then lacy rash that returns with heat or sun",
            "Not infectious once the rash appears"
          ]
        },
        {
          heading: "Who is at risk",
          points: [
            "Roseola: transplant recipients through HHV-6 reactivation",
            "B19: haemolytic anaemia (aplastic crisis) and pregnancy before 20 weeks (hydrops)"
          ]
        },
        {
          heading: "Management",
          points: [
            "Both supportive",
            "B19: transfusion for aplastic crisis; serology and fetal Doppler in pregnancy"
          ]
        }
      ],
      mustDraw: [
        "Comparison table: agent, age, fever, rash, complications"
      ],
      markSplit: [
        {
          part: "Agent, age and fever",
          marks: 1.5
        },
        {
          part: "Rash",
          marks: 1.5
        },
        {
          part: "Complications and management",
          marks: 2
        }
      ],
      keywords: [
        "HHV-6",
        "parvovirus B19",
        "slapped cheek",
        "aplastic crisis"
      ]
    }
  ],
  references: [
    "Nelson Textbook of Pediatrics, 22nd edition, 2024",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "WHO Western Pacific Region: A Guide to Clinical Management and Public Health Response for Hand, Foot and Mouth Disease, 2011",
    "UK Health Security Agency: Health protection in children and young people settings, exclusion table, updated 2026",
    "Park's Textbook of Preventive and Social Medicine (enterovirus and exanthem chapters)"
  ]
});
// END pediatrics-hfmd-child
// BEGIN pediatrics-measles-child
topics.push({
  id: "pediatrics-measles-child",
  title: "Measles: Case Care, Vitamin A and Elimination",
  oneLiner: "**Measles** is a highly contagious **airborne** infection by a **Morbillivirus** causing fever, cough, coryza, conjunctivitis, **Koplik spots** and a descending maculopapular rash; case care is **two age-based doses of vitamin A on consecutive days**, feeding, treatment of complications and isolation until **4 days after rash onset**, and **every fever-rash case is notified and tested** for elimination.",
  frequency: "core",
  keywords: [
    "measles",
    "rubeola",
    "khasra",
    "Morbillivirus",
    "Koplik spots",
    "vitamin A",
    "retinol",
    "MR vaccine",
    "MR campaign",
    "measles-rubella elimination",
    "fever-rash surveillance",
    "IgM",
    "post-exposure prophylaxis",
    "immunoglobulin",
    "SSPE",
    "subacute sclerosing panencephalitis",
    "Radermecker complexes",
    "isoprinosine",
    "immune amnesia",
    "zero-dose child"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Measles** is an acute viral exanthem spread through the **air**. One case infects about **12-18 susceptible people**, so it finds every unvaccinated pocket. [Standard teaching]",
        "**Global trend**: measles deaths fell by **88% between 2000 and 2024**, but large outbreaks have returned because of missed doses. [WHO 2025]",
        "**Coverage needed**: **95% coverage with two doses in every community** is required to stop outbreaks. A high national average can hide unprotected clusters. [WHO 2026]",
        "**India, programme figures for 2024-25**: MR first dose **93.7%** and second dose **92.2%**. [MoHFW data reported 2026]",
        "**India, WHO-UNICEF estimates** are higher, at about **98% and 95%**. The gap between the two sources is itself a useful viva point. [WHO-UNICEF estimates reported 2026]",
        "**India's status**: the regional verification commission in July 2025 still listed India as **endemic for measles and rubella**. [SEA-RVC 2025]",
        "**Who dies**: children **under 5 years**, those with **malnutrition or vitamin A deficiency**, crowded households, HIV or cancer treatment, and pregnant women. [Standard teaching]",
        "**Existing topic link**: the differential of fever with rash, rubella and varicella are in the Fever with rash topic. This topic covers **case care, contacts, SSPE and the programme**. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology, transmission and risk factors",
      points: [
        "**Agent**: an enveloped, negative-sense **single-stranded RNA** virus of the family Paramyxoviridae. There is **one serotype**, so the same vaccine works everywhere. [Standard teaching]",
        "**Reservoir**: humans only, with no animal host and no chronic carrier. This is why **elimination is possible**. [Standard teaching]",
        "**Spread**: respiratory droplets and **airborne particles that remain infectious in room air for up to 2 hours** after the patient leaves. [Standard teaching]",
        "**Incubation**: about **10 days to fever and 14 days to rash** (range 7-21 days). [Standard teaching]",
        "**Infectious period**: **4 days before to 4 days after rash onset**. Immunocompromised children may shed for much longer. [Standard teaching]",
        "**Secondary attack rate** in susceptible household contacts is about **90%**. The second child in a home often has a heavier dose and a more severe illness. [Standard teaching]",
        "**Maternal antibody** protects for the first **6-9 months**. It fades earlier in babies of vaccinated mothers and in preterm babies. [Standard teaching]",
        "**Reasons for missed doses in India**: migration, urban slums, home births, fear of side effects, vaccine refusal and **sessions missed because of a minor illness**. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology: how one virus damages so many organs",
      points: [
        "**Entry**: the virus infects alveolar macrophages and dendritic cells through the **SLAM (CD150)** receptor. They carry it to lymph nodes. [Standard teaching]",
        "**Viraemia**: infected lymphocytes spread it to skin, gut, conjunctiva, lung and brain. It leaves through the **nectin-4** receptor on airway epithelium and is coughed out. [Standard teaching]",
        "**Rash is a sign of immunity**: T cells attack infected endothelial cells. A child with **severe T-cell deficiency may have no rash** and die of giant-cell pneumonia. [Standard teaching]",
        "**Koplik spots** are small areas of epithelial necrosis over inflamed submucosal glands. [Standard teaching]",
        "**Warthin-Finkeldey giant cells** in lymphoid tissue are the classic histology. [Standard teaching]",
        "**Immune amnesia**: the virus kills **memory B and T cells**, so old immunity to other germs is lost. Extra infections and deaths continue for **2-3 years**. [Standard teaching]",
        "**Vitamin A falls sharply** during measles, through poor intake, gut loss and high use. Damaged epithelium of the cornea, gut and airway cannot repair, which leads to **blindness, diarrhoea and pneumonia**. [Standard teaching]",
        "**Why vitamin A works**: it restores epithelium and supports T-cell and antibody responses. It **does not kill the virus** and cannot prevent infection. [Standard teaching]",
        "**SSPE**: a mutated measles virus with a defective **matrix protein** persists in neurons. It spreads from cell to cell for years without forming complete particles. [Standard teaching]"
      ]
    },
    {
      heading: "Classification: IMNCI severity and surveillance class",
      points: [
        "**Severe complicated measles**: any **general danger sign, clouding of the cornea, or deep or extensive mouth ulcers**. Pneumonia and severe dehydration are classified in the same visit. Refer. [Standard teaching]",
        "**Measles with eye or mouth complications**: **pus draining from the eye or mouth ulcers** without the severe signs. Treat at home and review in 2 days. [Standard teaching]",
        "**Measles (now or within the last 3 months)**: none of these signs. Give vitamin A and home care. The **3-month window** counts because immunity stays low. [Standard teaching]",
        "**Clinical stages**: incubation, **prodrome (2-4 days)**, eruptive stage (about 5-6 days) and convalescence. [Standard teaching]",
        "**Modified measles**: a mild, short illness in a child with partial immunity from maternal antibody, immunoglobulin or one vaccine dose. [Standard teaching]",
        "**Surveillance classes**: **laboratory-confirmed**, **epidemiologically linked**, **clinically compatible** (no adequate sample) and **discarded**. [Standard teaching]",
        "**A case is discarded** when a proficient laboratory finds it negative for measles and rubella and it has **no link to a confirmed case**. [MMWR India surveillance report, 2017-2021 data]"
      ]
    },
    {
      heading: "History in the OPD",
      points: [
        "**Prodrome**: 2-4 days of rising fever with **cough, coryza and conjunctivitis**. The child is miserable and avoids light. [Standard teaching]",
        "**Rash**: starts **behind the ears and at the hairline on about day 4 of fever**, and moves down to the feet over 3 days. Fever is highest as the rash appears. [Standard teaching]",
        "**Write down the date of rash onset**. It decides isolation, sample type and contact tracing. [Standard teaching]",
        "**Vaccination**: see the MCP card or U-WIN record. Ask for the **number and dates of MR/MMR doses**, not only \"all vaccines done\". [Standard teaching]",
        "**Exposure 7-21 days before the rash**: another case, travel, a wedding, a migrant site, a hospital visit or a school cluster. [Standard teaching]",
        "**Danger questions**: can the child drink, is there vomiting of everything, fits, drowsiness, fast breathing, noisy breathing, loose stools, ear pain or **poor vision**? [Standard teaching]",
        "**Contacts at home**: infants under 1 year, **pregnant women**, unvaccinated siblings and anyone on chemotherapy, steroids or with HIV. [Standard teaching]",
        "**Fever that returns or persists beyond 3-4 days of rash** suggests a **secondary bacterial infection**. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings and what they mean",
      points: [
        "**Koplik spots**: 1 mm grey-white grains on red mucosa opposite the lower molars. They appear **1-2 days before the rash and vanish 1-2 days after it**, so their absence does not exclude measles. [Standard teaching]",
        "**Rash**: red maculopapules that blanch, join on the face and trunk, turn brown and peel finely. On dark skin, **feel for the rash and look at the brown staining**. [Standard teaching]",
        "**General danger signs**: unable to drink, vomits everything, convulsions, lethargic or unconscious. [Standard teaching]",
        "**Respiratory**: count for a full minute. **Fast breathing is 50/min or more at 2-12 months and 40/min or more at 1-5 years**. Look for indrawing, stridor and SpO2. [Standard teaching]",
        "**Eyes**: use a torch for discharge, **Bitot spots, dryness, corneal haze or ulcer**. Any corneal change is an emergency. [Standard teaching]",
        "**Mouth and ears**: look for ulcers, thrush, necrotic gum disease (noma) and a red, bulging or discharging ear drum. [Standard teaching]",
        "**Nutrition**: weight, oedema and **MUAC (under 11.5 cm is severe acute malnutrition)** at 6-59 months. [Standard teaching]",
        "**Brain**: altered behaviour, neck stiffness, ataxia or focal signs around **days 2-7 of rash** suggest acute encephalitis. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Rubella**: mild fever, tender nodes behind the ears, and a rash that clears in 3 days. It cannot be separated reliably without tests. [Standard teaching]",
        "**Roseola**: the rash appears **after** high fever ends in a well infant. [Standard teaching]",
        "**Dengue**: headache, body pain, flushed or islands-of-white rash, falling platelets. **Cough and coryza are not prominent**. [Standard teaching]",
        "**Scrub typhus and spotted fever**: fever over 5 days, eschar or rash on palms and soles, response to doxycycline. [Standard teaching]",
        "**Kawasaki disease**: fever of 5 days or more, **dry red eyes without discharge**, red cracked lips and swollen hands. Koplik spots and cough favour measles. [Standard teaching]",
        "**Drug rash**: recent antibiotic or antiepileptic, itch, and no prodrome. [Standard teaching]",
        "**Scarlet fever**: sandpaper rash with sore throat, strawberry tongue and no cough. [Standard teaching]",
        "**Vaccine-related rash**: mild fever and rash **7-12 days after MR vaccine**. The child is well, but test and genotype if there was also exposure. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and surveillance samples",
      points: [
        "**Treat first**: vitamin A and referral never wait for laboratory results. A typical case is a clinical diagnosis, but **every case is still sampled for the programme**. [Standard teaching]",
        "**Suspected case in India**: any person with **fever and maculopapular (non-vesicular) rash**, or anyone in whom a health worker suspects measles or rubella. [MMWR India surveillance report, 2017-2021 data]",
        "**Serum for IgM** is adequate when taken within **28 days of rash onset**. [MMWR India surveillance report, 2017-2021 data]",
        "**Throat swab or urine for RT-PCR and genotype** should be taken within **7 days of rash onset**. [MMWR India surveillance report, 2017-2021 data]",
        "**False-negative IgM** is possible in the first **3 days of rash**. If suspicion is strong, use PCR or repeat the serum after day 4. [Standard teaching]",
        "**False-positive IgM** occurs with recent MR vaccine, parvovirus B19, rheumatoid factor and low-prevalence testing. **Genotype A is the vaccine strain**. [Standard teaching]",
        "**Blood count** often shows **leucopenia with lymphopenia**. A rising neutrophil count suggests bacterial infection. [Standard teaching]",
        "**Chest X-ray, glucose, electrolytes and blood culture** are for the child with pneumonia, danger signs or malnutrition. Offer **HIV testing** in severe or prolonged disease. [Standard teaching]",
        "**SSPE tests**: **raised measles IgG in CSF and serum**, and an EEG with **periodic high-voltage complexes every 4-10 seconds (Radermecker complexes)**. [Standard teaching]"
      ]
    },
    {
      heading: "OPD case care and vitamin A",
      points: [
        "**Vitamin A for every child with measles**: **50,000 IU under 6 months, 100,000 IU at 6-11 months, 200,000 IU from 12 months**, orally on **day 1 and day 2**. This is the WHO schedule. [Standard teaching]",
        "**Third dose**: repeat the age dose **2-4 weeks later** if there is any **eye sign of vitamin A deficiency** or severe malnutrition. [Standard teaching]",
        "**Evidence**: two doses of 200,000 IU on consecutive days reduced deaths in **children under 2 years**. A single dose had no clear benefit. [Cochrane review]",
        "**Do not withhold treatment doses** because the child had a routine 6-monthly dose earlier. Record the dose, and warn the family **not to give extra capsules**. [Standard teaching]",
        "**Vitamin A does not prevent measles**, and repeated unsupervised doses cause liver, bone and brain toxicity. [CDC 2026]",
        "**Fever and comfort**: **paracetamol 15 mg/kg every 6 hours** as needed, fluids, dim light and saline nose drops. No aspirin. [Standard teaching]",
        "**Feeding**: continue breastfeeding, give **small energy-dense meals**, and add **one extra meal a day for at least 2 weeks** after recovery. [Standard teaching]",
        "**Eyes and mouth**: clean eyes with boiled cooled water; use **1% tetracycline eye ointment three times daily** for pus. Rinse the mouth with salt water. **Never use steroid eye drops**. [Standard teaching]",
        "**No routine antibiotics**. Treat pneumonia with **amoxicillin 40 mg/kg per dose twice daily for 5 days**, and treat otitis media or dysentery if present. [Standard teaching]",
        "**Diarrhoea**: ORS plus **zinc 20 mg daily for 14 days (10 mg at 2-6 months)**. [Standard teaching]"
      ]
    },
    {
      heading: "IPD and emergency care",
      points: [
        "**Admit** for danger signs, chest indrawing, SpO2 under 90%, stridor at rest, severe dehydration, corneal clouding, extensive mouth ulcers, encephalitis, severe malnutrition or immune deficiency. [Standard teaching]",
        "**Airborne isolation**: single room with the door closed and good outside ventilation. Staff should be **immune and wear N95 respirators**. Never place the child in an open general ward. [Standard teaching]",
        "**Give vitamin A on admission**, repeat on day 2, and write the date of the third dose on the discharge card. [Standard teaching]",
        "**Severe pneumonia**: oxygen to keep SpO2 at 90% or more, **ampicillin 50 mg/kg IV every 6 hours plus gentamicin 7.5 mg/kg once daily**. Use ceftriaxone 80 mg/kg once daily as the alternative. [Standard teaching]",
        "**Suspect Staphylococcus aureus** with empyema, pneumatoceles, skin pus or poor response at 48 hours. Add **cloxacillin 50 mg/kg IV every 6 hours**. [Standard teaching]",
        "**Croup**: keep the child calm, give oxygen, **dexamethasone 0.6 mg/kg once** and nebulised adrenaline for stridor at rest. Look for bacterial tracheitis if toxic. [Standard teaching]",
        "**Encephalitis**: airway, glucose, control of seizures and raised pressure. Give **ceftriaxone and aciclovir until other causes are excluded**. [Standard teaching]",
        "**Corneal ulcer**: **vitamin A today**, antibiotic eye drops, gentle eye shield, and same-day ophthalmology referral. [Standard teaching]",
        "**Ribavirin** is not standard care. It is unproven and is considered only by specialists in severe immunodeficiency. [Standard teaching]",
        "**Monitor** respiratory rate, SpO2, temperature, intake and consciousness every 4 hours, and weight daily. [Standard teaching]"
      ]
    },
    {
      heading: "Contacts: post-exposure prophylaxis",
      points: [
        "**List contacts at the first visit**: everyone who shared the same air from **4 days before to 4 days after** rash onset, including the waiting room for the next 2 hours. [Standard teaching]",
        "**MR/MMR vaccine within 72 hours** of first exposure is the preferred option for eligible susceptible contacts. [CDC 2026]",
        "**Immunoglobulin within 6 days** is for high-risk contacts who cannot be vaccinated. [CDC 2026]",
        "**Dose**: **IM immunoglobulin 0.5 mL/kg (maximum 15 mL)** for infants. Use **IVIG 400 mg/kg** for non-immune pregnant women and severely immunocompromised contacts, whatever their vaccine history. [Standard teaching]",
        "**Infants 6-8 months** in an outbreak or as contacts may receive an early **MR zero dose** within 72 hours. It **does not count**, so give both routine doses later. [Standard teaching]",
        "**Do not give vaccine and immunoglobulin together**, because the antibody inactivates the live virus. After immunoglobulin, delay MR by **6 months (IM dose) or 8 months (IVIG 400 mg/kg)**. [Standard teaching]",
        "**Late contacts, over 72 hours**: vaccinate them anyway. It protects against the next exposure and does no harm if they are already incubating measles. [Standard teaching]",
        "**Watch contacts for 21 days** for fever, cough and rash. They should phone before visiting a clinic. [Standard teaching]"
      ]
    },
    {
      heading: "SSPE: the late killer",
      points: [
        "**Subacute sclerosing panencephalitis** is a fatal, slowly progressive brain infection by persistent measles virus. It appears **about 6-10 years after measles**. [Standard teaching]",
        "**Risk** is greatest after measles in **infancy**, especially under 1 year. Boys are affected more often. **The vaccine does not cause SSPE**; it prevents it. [Standard teaching]",
        "**Stage 1**: falling school marks, personality change and clumsiness. It is easily mistaken for a behaviour or learning problem. [Standard teaching]",
        "**Stage 2**: **periodic myoclonic jerks**, seizures and falls, with loss of intellect. Vision may fail from **chorioretinitis** near the macula. [Standard teaching]",
        "**Stages 3 and 4**: rigidity, coma, autonomic failure, then a vegetative state and death, usually within **1-3 years**. [Standard teaching]",
        "**Diagnosis** uses clinical course, **periodic EEG complexes** and raised **CSF measles antibody**. MRI may be normal early, then shows white matter change and atrophy. [Standard teaching]",
        "**Treatment is not curative**: **isoprinosine 100 mg/kg/day orally (maximum 3 g/day)**, with intrathecal interferon alfa in specialist centres. **Carbamazepine** can reduce the myoclonus. [Standard teaching]",
        "**Family physician's role**: refer early, control seizures, prevent pressure sores and aspiration, support feeding and carers, and arrange disability and palliative care. [Standard teaching]"
      ]
    },
    {
      heading: "Complications, prognosis and special groups",
      points: [
        "**Pneumonia** is the commonest cause of death. It may be viral giant-cell pneumonia or secondary infection by **pneumococcus, Staphylococcus or H. influenzae**. [Standard teaching]",
        "**Common complications**: diarrhoea, **otitis media**, mouth ulcers, laryngotracheobronchitis and weight loss leading to severe malnutrition. [Standard teaching]",
        "**Acute encephalitis** occurs in about **1 in 1,000**. About 10-15% die and a quarter are left with disability such as epilepsy or deafness. [Standard teaching]",
        "**Measles inclusion-body encephalitis** affects **immunosuppressed children 1-6 months** after infection. It causes resistant seizures and is usually fatal. [Standard teaching]",
        "**Malnourished child**: signs may be subtle and **diarrhoea can be profuse**. Follow the severe acute malnutrition steps and the full vitamin A schedule. [Standard teaching]",
        "**HIV or cancer treatment**: rash may be absent and shedding prolonged. **Two previous vaccine doses do not guarantee protection**. [Standard teaching]",
        "**Pregnancy**: higher risk of pneumonia, miscarriage and preterm birth, but **no specific malformation syndrome**. High-dose vitamin A is **avoided** because of teratogenicity. [Standard teaching]",
        "**Newborn of a mother with measles near delivery**: isolate from other babies, give immunoglobulin and observe. Breast milk can be given. [Standard teaching]",
        "**Tuberculosis**: measles can suppress the tuberculin test for **4-6 weeks** and can worsen untreated disease. [Standard teaching]"
      ]
    },
    {
      heading: "MR vaccination, campaigns and safety",
      points: [
        "**Routine schedule in India**: **MR first dose at 9-12 months and second dose at 16-24 months**, 0.5 mL **subcutaneously in the right upper arm**. Missed doses can be given up to 5 years under the programme. [Standard teaching]",
        "**Efficacy** is about **85% for a dose at 9 months** and about **97% after two doses** given at or after 12 months. The second dose is for **non-responders**, not a booster. [Standard teaching]",
        "**Private practice**: the IAP schedule uses **MMR at 9 months, 15 months and 4-6 years**. [Standard teaching]",
        "**Give it despite** mild fever, cough, diarrhoea, malnutrition, antibiotics or **egg allergy**. [Standard teaching]",
        "**Do not give it** in pregnancy, severe immunodeficiency, high-dose steroid treatment or after anaphylaxis to **neomycin, gelatin or a previous dose**. [Standard teaching]",
        "**HIV**: vaccinate unless there is **severe immunosuppression**. Avoid pregnancy for 1 month after a dose, but accidental vaccination is not a reason for termination. [Standard teaching]",
        "**Expected reactions**: fever or mild rash on **days 7-12**. Febrile seizures and temporary low platelets are uncommon. **MR vaccine does not cause autism**. [Standard teaching]",
        "**Vaccine handling**: use the matching diluent, note the time of opening and **discard reconstituted vials after 4 hours**. Contaminated vials have caused fatal **toxic shock syndrome**. [Standard teaching]",
        "**MR campaign (2017-2019)** gave one extra dose to children aged **9 months to under 15 years**, regardless of earlier doses. [Standard teaching]"
      ]
    },
    {
      heading: "Elimination and fever-rash surveillance",
      points: [
        "**Elimination** means no endemic transmission in a defined area for **at least 12 months** with good surveillance. **Verification** needs this to be sustained for **at least 36 months**. [Standard teaching]",
        "**The target has moved**: India missed 2015, 2020 and 2023 and reset it to **2026**. [ThePrint 2025]",
        "**Current outlook**: WHO experts consider India unlikely to meet 2026, with interruption of indigenous measles possible by **2029** and verification by **2032**. [WHO expert view reported 2026]",
        "**National Zero Measles-Rubella Elimination Campaign**: launched in World Immunization Week, 24-30 April 2025, to find and vaccinate missed children. [MoHFW 2025]",
        "**Four pillars**: 95% two-dose coverage, sensitive **case-based laboratory surveillance**, outbreak readiness and community trust. [Standard teaching]",
        "**Duty of the family physician**: notify each fever-rash case **immediately** to the medical officer or surveillance officer, fill the case form and enter it on the government portal. [Standard teaching]",
        "**Quality indicator**: at least **2 discarded non-measles non-rubella cases per 100,000 population each year** shows that the system is looking hard enough. [Standard teaching]",
        "**Outbreak alert**: **5 or more suspected cases in one block or ward within 4 weeks**. [India MR roadmap presentation]",
        "**Outbreak response**: active house-to-house search, vitamin A for cases, samples, contact listing and **rapid MR vaccination of missed children**, usually from 6 or 9 months of age as advised. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up, latest updates and exam angle",
      points: [
        "**Refer urgently** for danger signs, indrawing, stridor, corneal clouding, encephalitis, severe malnutrition or an infant under 6 months with complications. [Standard teaching]",
        "**Review in 2 days**: check breathing, eyes, mouth, ears, hydration and feeding, and confirm the second vitamin A dose. [Standard teaching]",
        "**Review at 2-4 weeks**: weight, vision, ear discharge, third vitamin A dose if due, and catch-up vaccines. [Standard teaching]",
        "**School**: return on the **fifth day after rash onset** if well. Day 0 is the day of rash. [Standard teaching]",
        "**After measles, still give the MR doses due**. They protect against rubella and against a wrong clinical diagnosis. [Standard teaching]",
        "**What changed by 2026**: global deaths are at a historic low, but outbreaks are widespread. The focus is now **zero-dose and one-dose children**. [WHO 2026]",
        "**Likely questions**: \"Complications and management of measles\", \"Vitamin A in measles\", \"Measles elimination strategy\", \"SSPE\" and \"Management of a measles contact\". [Standard teaching]",
        "**Common mistake 1**: writing a single dose of vitamin A. It is **two doses, 24 hours apart**, plus a third for eye signs. [Standard teaching]",
        "**Common mistake 2**: sending IgM on day 1 and discarding the case when it is negative. [Standard teaching]",
        "**Viva trap**: \"Why can measles be eliminated?\" Human-only host, one serotype, no carrier state, recognisable illness and an effective vaccine. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Drugs in measles",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Vitamin A",
          "50,000 IU under 6 months; 100,000 IU at 6-11 months; 200,000 IU from 12 months, orally",
          "Day 1 and day 2; third dose at 2-4 weeks for eye signs",
          "Vomiting, headache, bulging fontanelle; avoid high dose in pregnancy"
        ],
        [
          "Paracetamol",
          "15 mg/kg orally every 6 hours",
          "As needed; maximum 60 mg/kg/day",
          "Liver injury in overdose"
        ],
        [
          "Amoxicillin",
          "40 mg/kg per dose orally twice daily",
          "5 days for pneumonia without danger signs",
          "Rash, diarrhoea; penicillin allergy"
        ],
        [
          "Ampicillin plus gentamicin",
          "50 mg/kg IV every 6 hours plus 7.5 mg/kg once daily",
          "At least 5 days for severe pneumonia, then by response",
          "Kidney and ear toxicity with gentamicin"
        ],
        [
          "Zinc",
          "20 mg daily orally; 10 mg at 2-6 months",
          "14 days with diarrhoea",
          "Vomiting, metallic taste"
        ],
        [
          "Tetracycline 1% eye ointment",
          "Thin line in both lower lids three times daily",
          "Until discharge clears, usually 7 days",
          "Blurred vision; no steroid drops"
        ],
        [
          "Immunoglobulin",
          "0.5 mL/kg IM (maximum 15 mL) or IVIG 400 mg/kg",
          "Once within 6 days of exposure",
          "Pain, anaphylaxis; delays live vaccines"
        ],
        [
          "Isoprinosine",
          "100 mg/kg/day orally in divided doses, maximum 3 g",
          "Long term in SSPE by specialist",
          "Raised uric acid, kidney stones"
        ]
      ]
    },
    {
      heading: "IMNCI classification and action",
      columns: [
        "Class",
        "Signs",
        "Action"
      ],
      rows: [
        [
          "Severe complicated measles",
          "Any general danger sign, corneal clouding, deep or extensive mouth ulcers",
          "Vitamin A, first antibiotic dose, tetracycline ointment if eye involved, refer urgently"
        ],
        [
          "Measles with eye or mouth complications",
          "Pus from the eye or mouth ulcers",
          "Vitamin A, eye ointment, mouth care, review in 2 days"
        ],
        [
          "Measles now or within 3 months",
          "Neither of the above",
          "Vitamin A, feeding advice, danger signs, review"
        ]
      ]
    },
    {
      heading: "Contacts: who gets what",
      columns: [
        "Contact",
        "Within 72 hours",
        "Day 3 to day 6",
        "Note"
      ],
      rows: [
        [
          "Fully vaccinated child",
          "Nothing",
          "Nothing",
          "Watch for 21 days"
        ],
        [
          "Unvaccinated, 9 months or older",
          "MR or MMR vaccine",
          "Vaccinate for future protection",
          "Immunoglobulin if at high risk"
        ],
        [
          "Infant 6-8 months",
          "Early MR dose",
          "IM immunoglobulin 0.5 mL/kg",
          "Early dose is not counted"
        ],
        [
          "Infant under 6 months, mother not immune",
          "IM immunoglobulin 0.5 mL/kg",
          "IM immunoglobulin 0.5 mL/kg",
          "Too young for vaccine"
        ],
        [
          "Non-immune pregnant woman",
          "IVIG 400 mg/kg",
          "IVIG 400 mg/kg",
          "Live vaccine is contraindicated"
        ],
        [
          "Severely immunocompromised",
          "IVIG 400 mg/kg",
          "IVIG 400 mg/kg",
          "Regardless of vaccine history"
        ]
      ]
    },
    {
      heading: "Brain disease after measles",
      columns: [
        "Type",
        "When",
        "Who",
        "Key features",
        "Outcome"
      ],
      rows: [
        [
          "Acute encephalitis",
          "Days 2-7 of rash",
          "About 1 in 1,000 cases",
          "Fever returns, seizures, coma",
          "10-15% die, a quarter disabled"
        ],
        [
          "Acute disseminated encephalomyelitis",
          "About 1-2 weeks after rash",
          "Older children",
          "Multifocal signs, white matter lesions",
          "Often responds to steroids"
        ],
        [
          "Inclusion-body encephalitis",
          "1-6 months",
          "Immunosuppressed",
          "Focal resistant seizures",
          "Usually fatal"
        ],
        [
          "SSPE",
          "About 6-10 years",
          "Measles in infancy",
          "Decline, periodic myoclonus, periodic EEG",
          "Fatal in 1-3 years"
        ]
      ]
    },
    {
      heading: "Samples and timing",
      columns: [
        "Test",
        "When",
        "Meaning"
      ],
      rows: [
        [
          "Serum IgM",
          "Up to 28 days after rash; best from day 4",
          "Positive supports recent infection"
        ],
        [
          "Throat swab or urine RT-PCR",
          "Up to 7 days after rash",
          "Confirms and gives genotype"
        ],
        [
          "IgG pair",
          "2-4 weeks apart",
          "Four-fold rise supports infection"
        ],
        [
          "Genotype",
          "Recent vaccine and possible exposure",
          "Genotype A means vaccine strain"
        ],
        [
          "CSF measles IgG and EEG",
          "Suspected SSPE",
          "Raised antibody; complexes every 4-10 seconds"
        ]
      ]
    }
  ],
  redFlags: [
    "Unable to drink, vomiting everything, convulsions, lethargy or unconsciousness.",
    "Fast breathing with chest indrawing, or SpO2 under 90%.",
    "Stridor at rest or a toxic child with croup.",
    "Corneal clouding, ulcer or sudden loss of vision.",
    "Deep or extensive mouth ulcers, or inability to feed.",
    "Altered behaviour, seizures or ataxia within two weeks of the rash.",
    "Severe dehydration, severe acute malnutrition or age under 6 months with complications.",
    "Measles in a pregnant or immunocompromised contact."
  ],
  pearls: [
    "**50-100-200 (thousand IU), day 1 and day 2**: vitamin A by age under 6 months, 6-11 months, 12 months and over.",
    "**72 hours for vaccine, 6 days for immunoglobulin.**",
    "**4 before and 4 after**: infectious days around the rash.",
    "**3 Cs and a K**: cough, coryza, conjunctivitis and Koplik spots.",
    "**Pneumonia kills early, SSPE kills late.**",
    "**The rash is the immune response**; no rash in a T-cell deficient child is a bad sign.",
    "**Second dose of MR is for the non-responder**, not a booster.",
    "**School marks fall and jerks begin** years after infant measles: order an EEG."
  ],
  mcqs: [
    {
      id: "pediatrics-measles-child-q1",
      stem: "An 8-month-old, unvaccinated, has had measles rash for 2 days. She is feeding well and has no eye signs. What vitamin A should she receive?",
      options: [
        "200,000 IU orally once",
        "50,000 IU orally on day 1 and day 2",
        "100,000 IU orally on day 1 and day 2",
        "100,000 IU orally once every 6 months"
      ],
      answer: 2,
      explanation: "At 6-11 months the measles dose is 100,000 IU on two consecutive days. The 200,000 IU dose is for children of 12 months and over, 50,000 IU is for infants under 6 months, and a 6-monthly dose is routine prophylaxis rather than treatment.",
      difficulty: "easy"
    },
    {
      id: "pediatrics-measles-child-q2",
      stem: "A non-immune woman at 14 weeks of pregnancy was exposed to her nephew with confirmed measles 4 days ago. What is the best prophylaxis?",
      options: [
        "Intravenous immunoglobulin 400 mg/kg",
        "MR vaccine immediately",
        "Vitamin A 200,000 IU for two days",
        "Observation only, as 72 hours have passed"
      ],
      answer: 0,
      explanation: "Immunoglobulin is effective up to 6 days after exposure, and non-immune pregnant women receive the IV form at 400 mg/kg. Live MR vaccine is contraindicated in pregnancy, high-dose vitamin A is teratogenic and does not prevent measles, and observation alone misses the 6-day window.",
      difficulty: "moderate"
    },
    {
      id: "pediatrics-measles-child-q3",
      stem: "A 10-year-old has falling school performance for 6 months and now has repetitive jerks every few seconds. He had measles at 7 months of age. Which finding best supports the diagnosis?",
      options: [
        "Three-per-second spike-and-wave on EEG",
        "Oligoclonal bands with normal measles antibody",
        "Low CSF glucose with neutrophils",
        "Periodic high-voltage EEG complexes with raised CSF measles IgG"
      ],
      answer: 3,
      explanation: "Cognitive decline with periodic myoclonus years after infant measles is SSPE, supported by periodic Radermecker complexes and raised CSF measles IgG. Three-per-second spike-and-wave is childhood absence epilepsy, and low glucose with neutrophils indicates bacterial meningitis.",
      difficulty: "moderate"
    },
    {
      id: "pediatrics-measles-child-q4",
      stem: "A child with fever and maculopapular rash has a negative measles IgM on serum taken on day 1 of the rash. She was exposed to measles 2 weeks ago. What should be done?",
      options: [
        "Discard the case as not measles",
        "Send a throat swab for RT-PCR and repeat the serum after day 4",
        "Wait 28 days and then repeat the IgM",
        "Give MR vaccine and stop follow-up"
      ],
      answer: 1,
      explanation: "IgM may be negative in the first 3 days of rash, so an early negative does not exclude measles in an exposed child. PCR on a throat swab taken within 7 days and a repeat serum after day 4 are appropriate. Discarding needs an adequate negative sample and no epidemiological link.",
      difficulty: "hard"
    },
    {
      id: "pediatrics-measles-child-q5",
      stem: "Which child can safely receive the MR vaccine today?",
      options: [
        "A 12-month-old with mild cough and known egg allergy",
        "A 2-year-old on induction chemotherapy for leukaemia",
        "A 9-month-old given IVIG 2 g/kg last month",
        "A child with anaphylaxis to a previous MR dose"
      ],
      answer: 0,
      explanation: "Mild illness and egg allergy are not contraindications to MR vaccine. Chemotherapy causes severe immunosuppression, recent high-dose IVIG inactivates the live vaccine virus and requires a long delay, and previous anaphylaxis is an absolute contraindication.",
      difficulty: "moderate"
    }
  ],
  theory: [
    {
      id: "pediatrics-measles-child-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "A 14-month-old unvaccinated child from an urban slum has fever, cough, red eyes and a rash for 2 days. Discuss the assessment, complications, management including vitamin A, care of contacts and public health action.",
      openingLines: [
        "This is suspected measles, a notifiable airborne viral infection, in an unvaccinated child.",
        "I would look for danger signs, give vitamin A today and tomorrow, isolate the child, and notify and sample the case."
      ],
      answer: [
        {
          heading: "Assessment",
          points: [
            "3 Cs, Koplik spots, rash from hairline downwards",
            "General danger signs, respiratory rate, SpO2, eyes, mouth, ears",
            "MUAC, hydration and vaccination card"
          ]
        },
        {
          heading: "Complications",
          points: [
            "Pneumonia, diarrhoea, otitis media, croup, mouth ulcers",
            "Keratomalacia, malnutrition, encephalitis 1 in 1,000",
            "Late: SSPE and immune amnesia"
          ]
        },
        {
          heading: "Vitamin A",
          points: [
            "200,000 IU orally on day 1 and day 2 at this age",
            "100,000 IU at 6-11 months; 50,000 IU under 6 months",
            "Third dose at 2-4 weeks for eye signs"
          ]
        },
        {
          heading: "Supportive and specific care",
          points: [
            "Paracetamol, fluids, breastfeeding, extra meal",
            "Amoxicillin 40 mg/kg per dose twice daily for 5 days only if pneumonia",
            "ORS and zinc for diarrhoea; tetracycline ointment for eye pus"
          ]
        },
        {
          heading: "When to refer",
          points: [
            "Danger signs, indrawing, stridor, corneal clouding, deep mouth ulcers",
            "Encephalitis or severe malnutrition; airborne isolation in hospital"
          ]
        },
        {
          heading: "Contacts",
          points: [
            "MR vaccine within 72 hours",
            "Immunoglobulin within 6 days for infants, pregnant and immunocompromised contacts",
            "Watch for 21 days"
          ]
        },
        {
          heading: "Public health action",
          points: [
            "Notify at once; serum within 28 days, throat swab within 7 days",
            "Active search and MR vaccination of missed children",
            "Outbreak alert: 5 or more suspected cases in a block in 4 weeks"
          ]
        }
      ],
      mustDraw: [
        "Vitamin A dose table by age",
        "Flow chart from suspected case to notification and contacts"
      ],
      markSplit: [
        {
          part: "Assessment and diagnosis",
          marks: 2
        },
        {
          part: "Complications",
          marks: 2
        },
        {
          part: "Vitamin A and treatment",
          marks: 3
        },
        {
          part: "Contacts",
          marks: 1.5
        },
        {
          part: "Public health action",
          marks: 1.5
        }
      ],
      keywords: [
        "measles",
        "vitamin A",
        "post-exposure prophylaxis",
        "notification",
        "SSPE"
      ]
    },
    {
      id: "pediatrics-measles-child-t2",
      paper: "III",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on measles-rubella elimination in India.",
      openingLines: [
        "Elimination is the absence of endemic measles and rubella transmission for at least 12 months in the presence of good surveillance.",
        "India reset its target to 2026 after missing earlier dates, and still had endemic transmission at the 2025 regional review."
      ],
      answer: [
        {
          heading: "Why it is possible",
          points: [
            "Human-only host, one serotype, no carrier state, effective vaccine"
          ]
        },
        {
          heading: "Strategies",
          points: [
            "95% coverage with two MR doses at 9-12 and 16-24 months",
            "Campaigns and catch-up for zero-dose children",
            "Case-based laboratory surveillance and outbreak response"
          ]
        },
        {
          heading: "Surveillance",
          points: [
            "Suspected case: fever with maculopapular rash",
            "Serum within 28 days; swab or urine within 7 days",
            "Indicator: 2 or more discarded cases per 100,000 a year"
          ]
        },
        {
          heading: "Barriers and physician's role",
          points: [
            "Migration, slums, refusal, false contraindications",
            "Check every card, notify every fever-rash case, vaccinate missed children"
          ]
        }
      ],
      mustDraw: [
        "Four-pillar diagram: vaccinate, detect, respond, engage"
      ],
      markSplit: [
        {
          part: "Definition and target",
          marks: 1
        },
        {
          part: "Strategies",
          marks: 2
        },
        {
          part: "Surveillance",
          marks: 1.5
        },
        {
          part: "Barriers and role",
          marks: 0.5
        }
      ],
      keywords: [
        "MR vaccine",
        "elimination",
        "case-based surveillance",
        "zero-dose"
      ]
    }
  ],
  references: [
    "Nelson Textbook of Pediatrics, 22nd edition, 2024",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "WHO: Guide for clinical case management and infection prevention and control during a measles outbreak, 2020",
    "WHO: Measles vaccines, position paper, April 2017",
    "MoHFW: Integrated Management of Neonatal and Childhood Illness (IMNCI) training modules",
    "MoHFW: Measles Surveillance and Outbreak Investigation Field Guide",
    "CDC: Clinical Overview of Measles and post-exposure prophylaxis guidance, 2026"
  ]
});
// END pediatrics-measles-child
// BEGIN pediatrics-childhood-cancer-signs
topics.push({
  id: "pediatrics-childhood-cancer-signs",
  title: "Recognising Childhood Cancer Early",
  oneLiner: "**Childhood cancer is rare but largely curable**, and it hides behind common complaints; **pallor with bruising or bone pain, a painless abdominal mass, morning headache with vomiting, a white pupil, a hard or persistent node, or night-time bone pain** needs a full examination, a **same-day blood count with smear** or imaging, and direct referral **before steroids, repeated antibiotics or a local biopsy**.",
  frequency: "core",
  keywords: [
    "childhood cancer",
    "paediatric oncology",
    "acute lymphoblastic leukaemia",
    "ALL",
    "AML",
    "Wilms tumour",
    "nephroblastoma",
    "neuroblastoma",
    "medulloblastoma",
    "brain tumour",
    "osteosarcoma",
    "Ewing sarcoma",
    "retinoblastoma",
    "leukocoria",
    "lymphoma",
    "tumour lysis syndrome",
    "febrile neutropenia",
    "raccoon eyes",
    "diagnostic delay",
    "CureAll"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Childhood cancer** means cancer in children and adolescents, reported as **0-14 or 0-19 years**. Always state the age band when quoting figures. [Standard teaching]",
        "**Global burden**: about **400,000 children aged 0-19 years** develop cancer each year. [WHO fact sheet, Cancer in children]",
        "**The survival gap**: over **80%** are cured in high-income countries but **under 30%** in low- and middle-income countries. [WHO Global Initiative for Childhood Cancer]",
        "**India**: estimates vary, because many children are never diagnosed or registered. Recent reports quote about **50,000-75,000 new cases a year**. [Indian press report, April 2026]",
        "**Chennai's dedicated childhood registry** found an incidence of **136 per million** in 2022-2023, higher than older Indian figures. [Chennai childhood cancer registry, IARC 2025]",
        "**Commonest type in India**: **leukaemia forms nearly half** of childhood cancers in hospital registries. [NCRP hospital registries 2012-2019]",
        "**Share of all cancer**: children make up only about **0.7-4.4%** of cancers in Indian population registries, so a family physician sees very few. [Indian population registry commentary]",
        "**Boys are over-represented** in Indian data. Part of this is biology and part is **girls being brought late or not at all**. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Most children have no known cause**. Parents must be told clearly that **nothing they did caused it** and that it is not contagious. [Standard teaching]",
        "**Childhood cancers are mainly embryonal and blood tumours** arising from developmental errors. Adult-type screening and lifestyle advice do not prevent them. [Standard teaching]",
        "**Inherited predisposition** is found in roughly **10%**. Examples are RB1 (retinoblastoma), TP53 (Li-Fraumeni syndrome), NF1 (optic glioma) and WT1. [Standard teaching]",
        "**Down syndrome** raises the risk of leukaemia about **10-20 times**. Newborns may have transient abnormal myelopoiesis. [Standard teaching]",
        "**Wilms tumour links**: aniridia (**WAGR**), hemihypertrophy and large tongue (**Beckwith-Wiedemann**), and genital anomaly with nephropathy (**Denys-Drash**). [Standard teaching]",
        "**Infection links**: **Epstein-Barr virus** with Burkitt and Hodgkin lymphoma, HIV with lymphoma, and perinatal hepatitis B with liver cancer. [Standard teaching]",
        "**Previous radiotherapy or chemotherapy**, and immune deficiency such as ataxia-telangiectasia, also increase risk. [Standard teaching]",
        "**Examine siblings** when retinoblastoma is found, or when several young relatives have had cancer. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology: why the signs appear",
      points: [
        "**Marrow replacement** in leukaemia and advanced neuroblastoma causes **pallor (red cells), bleeding (platelets) and infection (neutrophils)**. Two of these three together is a strong clue. [Standard teaching]",
        "**Bone pain** in leukaemia comes from blasts expanding the marrow and lifting the periosteum. The child may **limp or refuse to walk while the blood count still looks normal**. [Standard teaching]",
        "**ALL** arises from a lymphoid precursor stopped in maturation. Common favourable changes are **ETV6-RUNX1 and high hyperdiploidy**; BCR-ABL1 is unfavourable but has targeted drugs. [Standard teaching]",
        "**Wilms tumour** develops from persistent embryonic kidney tissue. It grows quietly behind the peritoneum, so the child **looks well** with a large mass. [Standard teaching]",
        "**Neuroblastoma** arises from **neural crest cells** of the adrenal gland and sympathetic chain. It often secretes catecholamines and spreads early to **bone marrow, bone, liver and orbit**. [Standard teaching]",
        "**MYCN amplification** in neuroblastoma marks aggressive disease. Some infant tumours regress on their own. [Standard teaching]",
        "**Most childhood brain tumours after infancy lie in the posterior fossa**. They block the fourth ventricle, causing **hydrocephalus, morning headache, vomiting and ataxia**. [Standard teaching]",
        "**Infants with brain tumours** have open sutures, so the **head enlarges** first and vomiting or irritability is easily blamed on feeding. [Standard teaching]",
        "**Osteosarcoma** appears near **fast-growing metaphyses** at the adolescent growth spurt. **Ewing sarcoma** usually has the **EWSR1-FLI1 fusion, t(11;22)**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification by age and staging",
      points: [
        "**Under 5 years**: ALL, neuroblastoma, Wilms tumour, retinoblastoma, hepatoblastoma and brain tumours. [Standard teaching]",
        "**5-10 years**: ALL, brain tumours, Burkitt and other non-Hodgkin lymphoma, and soft tissue sarcoma. [Standard teaching]",
        "**Adolescents**: Hodgkin lymphoma, osteosarcoma, Ewing sarcoma, germ cell tumours, AML, and thyroid cancer. [Standard teaching]",
        "**WHO index cancers** for tracking progress are **ALL, Burkitt lymphoma, Hodgkin lymphoma, retinoblastoma, Wilms tumour and low-grade glioma**. [Standard teaching]",
        "**ALL risk (NCI)**: standard risk is **age 1 to under 10 years with white cells under 50,000/microlitre**. Response to treatment, measured as **minimal residual disease**, is the strongest guide. [Standard teaching]",
        "**Wilms stages**: I confined to kidney and removed; II beyond kidney but removed; III residual abdominal disease; IV distant spread; **V both kidneys**. [Standard teaching]",
        "**Neuroblastoma (INRG)**: **L1** local without image-defined risk factors, **L2** local with them, **M** metastatic, and **MS** metastatic to skin, liver or marrow under 18 months. [Standard teaching]",
        "**Brain tumours** are graded by WHO histology and molecular type, not by the TNM system used in adults. [Standard teaching]"
      ]
    },
    {
      heading: "History in the OPD",
      points: [
        "**The rule of three visits**: a parent returning for a **third time with the same unexplained symptom** needs a fresh history, full examination and a plan, not another syrup. [Standard teaching]",
        "**Trust the parent** who says the child is \"not himself\". Ask about play, school, appetite, sleep and weight. [Standard teaching]",
        "**Blood**: tiredness, nose or gum bleeding, bruises in unusual places, repeated fever, and **night bone pain or limp**. [Standard teaching]",
        "**Abdomen**: swelling noticed at bath time, tight clothes, pain, constipation, **blood in urine** or high BP symptoms. [Standard teaching]",
        "**Brain**: headache that **wakes the child or is worst on waking**, vomiting without diarrhoea, falls, new squint, head tilt, change in behaviour, or falling marks. [Standard teaching]",
        "**Bone**: **persistent pain, at night, on one side, or not linked to activity**. A minor injury often draws attention to it and falsely explains it. [Standard teaching]",
        "**Eye**: white glow in photographs, new squint, or reduced vision. [Standard teaching]",
        "**Hormonal clues**: excess thirst and urine, slow growth or early puberty can come from a tumour near the pituitary. [Standard teaching]",
        "**Systemic symptoms**: fever over 2 weeks, drenching night sweats, itching and weight loss over 10% in 6 months. [Standard teaching]",
        "**Family and past history**: cancer at a young age, Down syndrome, NF1, earlier chemotherapy and HIV. [Standard teaching]"
      ]
    },
    {
      heading: "Examination: a ten-minute cancer check",
      points: [
        "**Undress the child** and plot **weight, height and head circumference**. Compare with old records on the MCP card. [Standard teaching]",
        "**Skin and mucosa**: pallor, petechiae, bruises on the trunk or face, gum swelling, bluish skin nodules, and **six or more cafe-au-lait spots**. [Standard teaching]",
        "**Lymph nodes that worry**: **over 2 cm, hard or rubbery, fixed, growing, lasting over 4-6 weeks**, or **any supraclavicular node**. [Standard teaching]",
        "**Abdomen**: lay the child flat with knees bent and palpate **gently and once**. Repeated pressure may rupture a Wilms tumour. [Standard teaching]",
        "**Liver and spleen** enlargement with pallor or nodes suggests leukaemia or lymphoma. In India, also think of malaria, kala-azar and thalassaemia. [Standard teaching]",
        "**BP must be measured** in every child with an abdominal mass or headache. Wilms tumour raises renin, and neuroblastoma can release catecholamines. [Standard teaching]",
        "**Eyes**: test the **red reflex in both eyes**, eye movements, squint, pupils and fundus. **Raccoon eyes with proptosis** suggest orbital neuroblastoma. [Standard teaching]",
        "**Nervous system**: watch **heel-to-toe walking**, finger-nose test, head tilt, sixth nerve palsy, reflexes and speech. [Standard teaching]",
        "**Limbs and spine**: feel for a warm, firm bony swelling, compare girths, move the joint above and below, and look for limp or **back stiffness**. [Standard teaching]",
        "**Testes**: a painless firm enlargement can be ALL relapse, lymphoma or a germ cell tumour. [Standard teaching]"
      ]
    },
    {
      heading: "Pattern 1: leukaemia and lymphoma",
      points: [
        "**ALL peaks at 2-5 years**. The usual picture over days to weeks is **pallor, fever, bruising, bone pain and enlarged liver, spleen or nodes**. [Standard teaching]",
        "**AML clues**: gum swelling, skin deposits, a mass (chloroma) and severe bleeding with DIC in the promyelocytic type. [Standard teaching]",
        "**Do not be reassured by a normal total count**. Blasts may be few, so ask for a **manual smear** and look at all three cell lines. [Standard teaching]",
        "**ITP or leukaemia?** In ITP the child is **well, with isolated low platelets** and no pallor, bone pain, nodes or splenomegaly. Any other feature means marrow examination. [Standard teaching]",
        "**JIA or leukaemia?** **Night pain, pain out of proportion to swelling, low or low-normal counts and high LDH** favour leukaemia. [Standard teaching]",
        "**Steroids given without a smear** can hide ALL, delay the diagnosis and worsen risk assignment. They can also trigger tumour lysis. [Standard teaching]",
        "**Mediastinal mass**: cough, breathlessness **worse lying flat**, facial swelling or distended neck veins. **Do not sedate or lay the child flat**. [Standard teaching]",
        "**Burkitt lymphoma** doubles in a day or two. It presents as a jaw or abdominal mass, or as **intussusception in a child over about 5 years**. [Standard teaching]",
        "**Hodgkin lymphoma** causes painless rubbery neck nodes, with or without fever, sweats and weight loss. In India it is often **treated as tuberculosis without biopsy**. [Standard teaching]"
      ]
    },
    {
      heading: "Pattern 2: abdominal masses, Wilms tumour and neuroblastoma",
      points: [
        "**Any abdominal mass in a child is cancer until imaging shows otherwise**. Check first for a full bladder and faeces that indent, but do not wait weeks to see if it goes. [Standard teaching]",
        "**Wilms tumour**: usual age **2-5 years, well child, smooth firm flank mass**, often not crossing the midline. Hypertension occurs in about a quarter and haematuria in a similar share. [Standard teaching]",
        "**Neuroblastoma**: usually **under 5 years, ill child, hard irregular mass that crosses the midline**, with bone pain, pallor or fever. [Standard teaching]",
        "**Special signs of neuroblastoma**: raccoon eyes, **Horner syndrome**, watery diarrhoea (VIP secretion), cord compression and **opsoclonus-myoclonus (\"dancing eyes, dancing feet\")**. [Standard teaching]",
        "**Hepatoblastoma**: usually under 3 years, right upper abdominal mass, **very high alpha-fetoprotein** for age. [Standard teaching]",
        "**Other causes**: hydronephrosis, multicystic or polycystic kidney, splenomegaly, ovarian germ cell tumour, Burkitt lymphoma and abdominal tuberculosis. [Standard teaching]",
        "**UK advice**: a child with an unexplained abdominal lump, or unexplained blood in the urine, should see a specialist **within 2 days**. [NICE NG12 public information]",
        "**Do not needle a suspected Wilms tumour** in a district hospital. It can upstage the tumour, so biopsy decisions belong to the oncology team. [Standard teaching]"
      ]
    },
    {
      heading: "Pattern 3: brain, eye, bone and soft tissue",
      points: [
        "**Brain tumours are the commonest solid tumours of childhood**. Types include low-grade glioma, **medulloblastoma**, ependymoma, craniopharyngioma and diffuse midline glioma. [Standard teaching]",
        "**Suspect a brain tumour** when headache or vomiting lasts **over 2 weeks**, or when there is **any abnormal neurological sign, new squint or change in gait**. [Standard teaching]",
        "**Persistent vomiting on waking** without diarrhoea is not \"acidity\". Examine gait and fundi before giving another antiemetic. [Standard teaching]",
        "**A normal neurological examination on one day does not end the search**. Recheck within 1-2 weeks if symptoms continue. [Standard teaching]",
        "**White pupil (leukocoria)** is **retinoblastoma until proved otherwise**. Most are found before 5 years. It needs ophthalmology within days, although UK guidance sets a 2-week limit for an absent red reflex. [NICE surveillance report 2021]",
        "**Osteosarcoma**: adolescent with pain and swelling at the **distal femur, proximal tibia or proximal humerus**. X-ray shows **sunburst** reaction and **Codman triangle**. [Standard teaching]",
        "**Ewing sarcoma**: shaft of long bones or pelvis, with **onion-skin** reaction. **Fever and high ESR imitate osteomyelitis**. [Standard teaching]",
        "**Bone pain or swelling without a clear cause** needs an X-ray within **2 days**. [NICE NG12 public information]",
        "**Rhabdomyosarcoma**: painless growing lump, proptosis, long-standing nasal or ear discharge with a polyp, or a grape-like vaginal mass. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis: common label versus cancer",
      points: [
        "**\"Growing pains\"** are in both legs, in the evening, gone by morning, with a normal examination. **One-sided, morning or persistent pain, limp or swelling is not growing pain**. [Standard teaching]",
        "**\"Nutritional anaemia\"** does not cause bruising, bone pain or big spleen. No reticulocyte response **after 2-4 weeks of iron taken properly** needs review. [Standard teaching]",
        "**\"Tuberculous lymph node\"** needs proof by **NAAT and cytology or biopsy**. Failure to shrink on treatment means repeat excision biopsy. [Standard teaching]",
        "**\"Viral fever\" beyond 2 weeks** needs a count, smear, cultures and a wider search, including malaria, enteric fever, TB and kala-azar. [Standard teaching]",
        "**\"Migraine\"** is supported by family history, complete recovery between attacks and a normal examination. New, worsening, occipital or waking headache is not typical. [Standard teaching]",
        "**\"Constipation\"** can be the first sign of a pelvic or spinal tumour, especially with **urinary retention, back pain or leg weakness**. [Standard teaching]",
        "**\"Squint\"** in a child needs a red reflex and fundus examination, not only spectacles. [Standard teaching]",
        "**Infectious mononucleosis** also gives fever, nodes and spleen. Atypical lymphocytes are varied in shape, whereas blasts look alike, but **a pathologist should confirm**. [Standard teaching]",
        "**Child abuse and bleeding disorders** are the other causes of unexplained bruises. A count and coagulation tests come first. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations: what to order today and what to leave",
      points: [
        "**Same-day tests**: **complete blood count with manual smear and reticulocytes**, ESR or CRP, urea, creatinine, electrolytes, urine dipstick and BP. [Standard teaching]",
        "**UK rule for leukaemia signs**: very urgent full blood count **within 48 hours**. Two weeks of tonic first is not acceptable. [NICE NG12]",
        "**When leukaemia is likely**, add **uric acid, potassium, phosphate, calcium, LDH**, coagulation, blood group and a **chest X-ray** for a mediastinal mass. [Standard teaching]",
        "**Abdominal mass**: **ultrasound with Doppler the same day or next day**. It shows the organ, solid or cystic nature and tumour in the renal vein or vena cava. [Standard teaching]",
        "**Tertiary imaging**: contrast CT or MRI of abdomen, with chest CT for Wilms tumour. Neuroblastoma needs **MIBG scan and marrow**. [Standard teaching]",
        "**Tumour markers**: urine **VMA and HVA** for neuroblastoma, **alpha-fetoprotein** for hepatoblastoma and germ cell tumours, and **beta-hCG** for germ cell tumours. [Standard teaching]",
        "**Brain**: **MRI with contrast** is best. Use urgent **CT** for coma, vomiting with papilloedema or when MRI is not available. **No lumbar puncture before imaging**. [Standard teaching]",
        "**Bone**: X-ray in **two views including the joint**. A normal X-ray with persistent pain needs MRI. [Standard teaching]",
        "**Final proof**: marrow morphology with **immunophenotyping and genetics**, or a planned core or excision biopsy at the treating centre. [Standard teaching]",
        "**Avoid**: fine-needle aspiration as the only test for lymphoma, biopsy through a poorly placed incision, and repeated scans that delay referral. [Standard teaching]"
      ]
    },
    {
      heading: "First actions in primary care",
      points: [
        "**Stabilise, speak and send**: treat the emergency, tell the family, and call the receiving unit yourself. [Standard teaching]",
        "**Do not give steroids** for unexplained fever, nodes, joint pain, purpura or wheeze with a wide mediastinum until the smear and X-ray are seen. [Standard teaching]",
        "**Fever with possible leukaemia or low neutrophils** is an emergency. Give a **broad-spectrum IV antibiotic within 60 minutes**, before transfer if needed. [Standard teaching]",
        "**No intramuscular injections, rectal medicines or rectal temperature** when platelets or neutrophils are low. [Standard teaching]",
        "**Transfusion before referral** only for heart failure, very severe anaemia or bleeding. Transfuse **slowly**, and seek advice if the white count is above 100,000, because **viscosity rises**. [Standard teaching]",
        "**Pain**: **paracetamol 15 mg/kg every 6 hours**. For severe pain, **oral morphine 0.1-0.2 mg/kg every 4 hours** for children over 1 year, with a laxative. **Avoid NSAIDs and aspirin** when platelets are low or unknown. [Standard teaching]",
        "**Vomiting**: ondansetron 0.15 mg/kg (maximum 8 mg), but do not let relief of vomiting delay the brain scan. [Standard teaching]",
        "**How to tell parents**: use a private room, both parents if possible, and simple words. \"I am worried this could be a serious blood disease, including cancer. It is **often curable**, and we should go today.\" [Standard teaching]",
        "**Referral letter**: symptom dates, weight, BP, drugs already given (**especially steroids**), test results, smear slide, images and your phone number. [Standard teaching]"
      ]
    },
    {
      heading: "Emergencies: hospital care",
      points: [
        "**Tumour lysis syndrome**: high potassium, phosphate and uric acid with low calcium. It is common in **Burkitt lymphoma, T-cell ALL and very high white counts**. [Standard teaching]",
        "**Preventing tumour lysis**: IV fluid **2.5-3 L/m2/day without potassium**, urine output chart, and **allopurinol 10 mg/kg/day in three doses**. Check bloods every 6-8 hours. [Standard teaching]",
        "**Rasburicase 0.2 mg/kg IV once daily** is for high risk or established tumour lysis. **Test for G6PD deficiency first**, as it causes haemolysis. Routine alkalinisation is no longer advised. [Standard teaching]",
        "**Febrile neutropenia**: fever of 38 degrees C or more with neutrophils under **500/microlitre**. Give **piperacillin-tazobactam 100 mg/kg (piperacillin part) IV every 8 hours, maximum 4 g**, or cefepime 50 mg/kg every 8 hours, maximum 2 g. [Standard teaching]",
        "**Raised intracranial pressure**: head up 30 degrees, airway, **3% saline 3-5 mL/kg** or mannitol 0.5-1 g/kg IV, and urgent neurosurgery. [Standard teaching]",
        "**Dexamethasone 0.15 mg/kg every 6 hours (maximum 4 mg per dose)** reduces swelling around a known brain tumour. Avoid it if lymphoma is likely and the child is stable. [Standard teaching]",
        "**Spinal cord compression**: back pain, leg weakness, altered sensation or bladder change. Arrange **MRI of the whole spine the same day**. Hours decide whether the child walks again. [Standard teaching]",
        "**Superior mediastinal syndrome**: sit upright, give oxygen, avoid sedation, and call anaesthesia, ICU and oncology together. [Standard teaching]",
        "**Very high white count (over 100,000)**: careful fluids, no diuretics, avoid unnecessary red cell transfusion, and watch for stroke and respiratory failure. [Standard teaching]"
      ]
    },
    {
      heading: "Treatment outlook and care shared with the family physician",
      points: [
        "**ALL** treatment has induction, consolidation, delayed intensification and maintenance, lasting about **2-2.5 years**. Cure exceeds **85-90%** in the best centres. [Standard teaching]",
        "**Maintenance** uses daily oral **mercaptopurine** and weekly **methotrexate**. A daily methotrexate error can kill, so check the label and dose at each visit. [Standard teaching]",
        "**Wilms tumour**: surgery plus chemotherapy, with radiotherapy for selected stages. Survival is about **90%** in localised favourable disease. [Standard teaching]",
        "**Neuroblastoma** ranges from observation in some infants to intensive chemotherapy, surgery, transplant, radiotherapy and anti-GD2 antibody in high-risk disease. [Standard teaching]",
        "**Bone sarcoma**: chemotherapy before and after **limb-saving surgery**. Cure is far less likely once lung metastases are present. [Standard teaching]",
        "**Fever at home during chemotherapy**: go to hospital **at once**, and do not try oral antibiotics first. [Standard teaching]",
        "**Infection contacts**: varicella or measles exposure needs a same-day call for immunoglobulin or aciclovir advice. [Standard teaching]",
        "**Vaccines**: **no live vaccines during chemotherapy**, and wait at least 3-6 months after it ends as the oncologist advises. Give household members influenza and MR vaccines, but avoid oral polio vaccine at home. [Standard teaching]",
        "**Nutrition and schooling** matter. Give Pneumocystis prophylaxis as prescribed, track weight, and help the child return to school. [Standard teaching]"
      ]
    },
    {
      heading: "Why diagnosis is late, and how to shorten it",
      points: [
        "**Diagnosis interval is the largest part of delay in India**, more than the time parents take to seek care. [InPOG-ACC-16-02]",
        "**One Indian centre** found a median patient delay of 14 days, referral interval of 14 days and **total time to diagnosis of 41 days** in 111 children. [Mangalore retrospective study]",
        "**Doctor factors**: the disease is rare, symptoms are common, the child is not undressed, and **each visit is treated as a new illness**. [Standard teaching]",
        "**Family factors**: distance, cost, loss of wages, belief that cancer is always fatal, use of alternative medicine, and **lower priority for girls**. [Standard teaching]",
        "**System factors**: no smear review, slow imaging, several referrals in a chain and few paediatric cancer units outside large cities. [Standard teaching]",
        "**Tumour factors**: deep tumours such as pelvic Ewing sarcoma and low-grade brain tumours grow slowly and give vague symptoms. [Standard teaching]",
        "**Treatment abandonment** is a major cause of avoidable death. Predict it by asking about travel, lodging, siblings, debt and beliefs. [Standard teaching]",
        "**Practical fixes**: flag repeat visits, get a smear the same day, refer directly to a centre with paediatric oncology, and **telephone to confirm arrival within 48 hours**. [Standard teaching]",
        "**Money**: register early for **Ayushman Bharat PM-JAY** or the state scheme, and link the family to the hospital social worker and parent groups. [Standard teaching]"
      ]
    },
    {
      heading: "Follow-up of survivors, programmes and exam angle",
      points: [
        "**Late effects**: heart failure after **anthracyclines or chest radiotherapy**, growth and thyroid problems, infertility, kidney disease, hearing loss after cisplatin, and second cancers. [Standard teaching]",
        "**Yearly survivor check**: growth, puberty, BP, urine protein, heart symptoms with planned echo, thyroid, hearing, mood, school progress, and tobacco avoidance. [Standard teaching]",
        "**Survivorship passport**: the family should hold a one-page record of diagnosis, drug totals, radiotherapy field and surgery. [Standard teaching]",
        "**WHO Global Initiative for Childhood Cancer (2018)**: aims for **at least 60% survival by 2030** and less suffering for all, through the **CureAll** framework. [WHO Global Initiative for Childhood Cancer]",
        "**Survival tracking**: WHO now has a report on measuring survival to push for equity. India still lacks **one national childhood cancer registry**. [Indian scoping review 2024]",
        "**No mass screening** is advised for healthy children. Early diagnosis depends on **alert parents and clinicians** and quick referral. [Standard teaching]",
        "**Prevention that works**: hepatitis B vaccine, HPV vaccine for later cancers, and genetic counselling with eye checks in retinoblastoma families. [Standard teaching]",
        "**Likely questions**: \"Early warning signs of childhood cancer\", \"Differentiate Wilms tumour and neuroblastoma\" and \"Child with pallor and purpura\". [Standard teaching]",
        "**Marks are lost** for starting steroids before a smear, for repeated palpation of a mass and for leaving out counselling and financial help. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Warning sign, likely cancer and first step",
      columns: [
        "Warning sign",
        "Think of",
        "First test",
        "Referral time"
      ],
      rows: [
        [
          "Pallor, bruising, bone pain, large spleen",
          "Leukaemia",
          "Blood count, manual smear, reticulocytes",
          "Same day if blasts or low cell lines"
        ],
        [
          "Painless abdominal mass",
          "Wilms tumour, neuroblastoma",
          "BP, urine dipstick, ultrasound",
          "Within 2 days"
        ],
        [
          "Waking headache, vomiting, ataxia, squint",
          "Brain tumour",
          "Fundus, MRI (CT if unstable)",
          "Same day"
        ],
        [
          "White pupil or new squint",
          "Retinoblastoma",
          "Red reflex, dilated eye examination",
          "Within days"
        ],
        [
          "Persistent or night bone pain, swelling",
          "Osteosarcoma, Ewing sarcoma, leukaemia",
          "X-ray in two views, blood count",
          "X-ray within 2 days"
        ],
        [
          "Node over 2 cm for 4-6 weeks, or supraclavicular",
          "Lymphoma, TB",
          "Blood count, chest X-ray, biopsy",
          "Within days; same day if breathless"
        ],
        [
          "Back pain with weak legs or urinary retention",
          "Cord compression",
          "MRI whole spine",
          "Immediate"
        ]
      ]
    },
    {
      heading: "Wilms tumour versus neuroblastoma",
      columns: [
        "Feature",
        "Wilms tumour",
        "Neuroblastoma"
      ],
      rows: [
        [
          "Origin",
          "Embryonic kidney",
          "Neural crest: adrenal, sympathetic chain"
        ],
        [
          "Usual age",
          "2-5 years",
          "Under 5 years, often under 2"
        ],
        [
          "Child",
          "Well",
          "Ill, pale, irritable, in pain"
        ],
        [
          "Mass",
          "Smooth, flank, often one side",
          "Hard, irregular, crosses midline"
        ],
        [
          "Urine",
          "Haematuria in some",
          "Raised VMA and HVA"
        ],
        [
          "Calcification",
          "Uncommon",
          "Common, fine stippled"
        ],
        [
          "Effect on kidney",
          "Arises within and distorts it",
          "Pushes it from outside"
        ],
        [
          "Spread",
          "Lungs, local nodes, renal vein",
          "Marrow, bone, liver, orbit, skin"
        ],
        [
          "Links",
          "WAGR, Beckwith-Wiedemann, Denys-Drash",
          "Opsoclonus-myoclonus, Horner syndrome"
        ],
        [
          "Outlook",
          "Excellent in most",
          "Very good to poor, by age, stage and MYCN"
        ]
      ]
    },
    {
      heading: "Common label versus cancer",
      columns: [
        "Common label",
        "What fits the benign label",
        "What should make you doubt it"
      ],
      rows: [
        [
          "Growing pains",
          "Both legs, evening, normal by morning",
          "One side, limp, swelling, daytime or night waking"
        ],
        [
          "ITP",
          "Well child, isolated low platelets",
          "Pallor, low neutrophils, nodes, spleen, bone pain"
        ],
        [
          "Juvenile arthritis",
          "Morning stiffness, swollen joint",
          "Night pain, low counts, high LDH"
        ],
        [
          "Tuberculous node",
          "Positive NAAT, matted nodes",
          "Rubbery node, negative tests, no response"
        ],
        [
          "Migraine",
          "Family history, well between attacks",
          "Waking headache, ataxia, squint, worsening"
        ],
        [
          "Osteomyelitis",
          "Acute fever, response to antibiotics",
          "Mass, onion-skin reaction, poor response"
        ],
        [
          "Constipation",
          "Soft abdomen, faeces that indent",
          "Fixed mass, urinary retention, leg weakness"
        ]
      ]
    },
    {
      heading: "Emergency and supportive drugs",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Piperacillin-tazobactam",
          "100 mg/kg (piperacillin part) IV every 8 hours, maximum 4 g",
          "First dose within 60 minutes; review at 48-72 hours",
          "Penicillin allergy, low potassium"
        ],
        [
          "Allopurinol",
          "10 mg/kg/day orally in 3 doses",
          "Start before chemotherapy, stop when lysis risk ends",
          "Rash; reduce in renal failure; reduce mercaptopurine dose"
        ],
        [
          "Rasburicase",
          "0.2 mg/kg IV once daily",
          "Usually 1-5 days by response",
          "Contraindicated in G6PD deficiency; anaphylaxis"
        ],
        [
          "3% saline",
          "3-5 mL/kg IV over 10-20 minutes",
          "Repeat by response and sodium",
          "High sodium, fluid overload"
        ],
        [
          "Dexamethasone",
          "0.15 mg/kg every 6 hours, maximum 4 mg per dose",
          "Brain tumour swelling only, specialist advice",
          "Can mask lymphoma or leukaemia"
        ],
        [
          "Oral morphine",
          "0.1-0.2 mg/kg every 4 hours, over 1 year",
          "Titrate to pain; give a laxative",
          "Drowsiness, constipation, slow breathing"
        ],
        [
          "Ondansetron",
          "0.15 mg/kg orally or IV, maximum 8 mg",
          "Up to every 8 hours",
          "Constipation, long QT"
        ]
      ]
    },
    {
      heading: "Investigations and their meaning",
      columns: [
        "Test",
        "Suggestive result",
        "Caution"
      ],
      rows: [
        [
          "Blood count and smear",
          "Two low cell lines, or blasts",
          "Total count may be normal"
        ],
        [
          "Reticulocytes",
          "Low in marrow failure",
          "High in haemolysis or bleeding"
        ],
        [
          "LDH and uric acid",
          "High with rapid cell turnover",
          "Not specific"
        ],
        [
          "Urine VMA and HVA",
          "Raised in most neuroblastomas",
          "Normal does not exclude it"
        ],
        [
          "Alpha-fetoprotein",
          "Very high in hepatoblastoma",
          "Naturally high in infancy"
        ],
        [
          "Chest X-ray",
          "Wide mediastinum",
          "Do before sedation or steroids"
        ],
        [
          "Limb X-ray",
          "Sunburst, Codman triangle, onion-skin",
          "Early film may be normal"
        ]
      ]
    }
  ],
  redFlags: [
    "Blasts on a smear, or two or more low blood cell lines.",
    "Fever of 38 degrees C or more with neutrophils under 500/microlitre.",
    "Breathlessness lying flat, facial swelling or a wide mediastinum.",
    "Waking headache with vomiting, ataxia, squint, papilloedema or drowsiness.",
    "Back pain with leg weakness, sensory change or urinary retention.",
    "Any solid abdominal mass, especially with hypertension or haematuria.",
    "White pupil, sudden squint, proptosis or raccoon eyes.",
    "Bleeding with severe pallor or a white count above 100,000/microlitre."
  ],
  pearls: [
    "**Smear before steroid.** One steroid course can hide leukaemia.",
    "**Three visits, one symptom**: stop, undress, re-examine and test.",
    "**Wilms: well child. Neuroblastoma: not a well child.**",
    "**Raccoon eyes** without injury mean neuroblastoma until proved otherwise.",
    "**Vomiting on waking plus ataxia** is a posterior fossa tumour, not gastritis.",
    "**White pupil in a photograph** is retinoblastoma until an eye specialist says otherwise.",
    "**Palpate once, scan today, refer tomorrow** for an abdominal mass.",
    "**A normal white count does not exclude leukaemia.**",
    "**Childhood cancer is curable**: say so in the first conversation, as fear drives abandonment."
  ],
  mcqs: [
    {
      id: "pediatrics-childhood-cancer-signs-q1",
      stem: "A 4-year-old has had leg pain at night for 5 weeks, pallor and low-grade fever. Knees are mildly tender without swelling. Haemoglobin is 7.8 g/dL, total white count 6,200, platelets 88,000. What should be done next?",
      options: [
        "Start prednisolone for juvenile arthritis",
        "Give iron and folic acid and review in 4 weeks",
        "Review a manual smear and refer the same day for marrow examination",
        "Reassure as growing pains"
      ],
      answer: 2,
      explanation: "Two low cell lines with night bone pain suggest acute leukaemia, even when the total white count is normal, so an urgent smear and marrow examination are needed. Steroids before diagnosis can mask leukaemia, iron does not explain low platelets, and growing pains do not cause anaemia.",
      difficulty: "moderate"
    },
    {
      id: "pediatrics-childhood-cancer-signs-q2",
      stem: "A playful 3-year-old has a smooth, firm left flank mass found while bathing. BP is above the 95th percentile and urine shows red cells. What is the most likely diagnosis?",
      options: [
        "Wilms tumour",
        "Neuroblastoma",
        "Hepatoblastoma",
        "Splenomegaly from malaria"
      ],
      answer: 0,
      explanation: "A smooth flank mass in a well child with hypertension and haematuria is typical of Wilms tumour. Neuroblastoma usually occurs in an ill child with a hard irregular mass crossing the midline, hepatoblastoma lies in the right upper abdomen, and a malarial spleen does not cause haematuria with hypertension.",
      difficulty: "easy"
    },
    {
      id: "pediatrics-childhood-cancer-signs-q3",
      stem: "An 18-month-old has bruising around both eyes without injury, proptosis, irritability and a hard abdominal mass crossing the midline. Which test best supports the diagnosis?",
      options: [
        "Serum alpha-fetoprotein",
        "Urine VMA and HVA",
        "Serum beta-hCG",
        "Heterophile antibody test"
      ],
      answer: 1,
      explanation: "Raccoon eyes, proptosis and an irregular midline mass indicate metastatic neuroblastoma, which usually produces raised urinary catecholamine metabolites VMA and HVA. Alpha-fetoprotein marks hepatoblastoma, beta-hCG marks germ cell tumours, and the heterophile test is for infectious mononucleosis.",
      difficulty: "moderate"
    },
    {
      id: "pediatrics-childhood-cancer-signs-q4",
      stem: "A 9-year-old with neck nodes becomes breathless when lying flat. Chest X-ray shows a wide anterior mediastinum. Which action is most dangerous?",
      options: [
        "Keeping him sitting upright",
        "Giving oxygen by mask",
        "Checking uric acid and potassium",
        "Sedating him to lie flat for a CT scan"
      ],
      answer: 3,
      explanation: "An anterior mediastinal mass can completely compress the airway when a child is laid flat or sedated, causing cardiac or respiratory arrest. Sitting upright and oxygen are the correct first measures, and tumour lysis tests are needed because T-cell lymphoma or leukaemia is likely.",
      difficulty: "hard"
    },
    {
      id: "pediatrics-childhood-cancer-signs-q5",
      stem: "A 14-year-old footballer has had pain above the right knee for 7 weeks, now at night, with a firm swelling. What is the most appropriate first step?",
      options: [
        "Local steroid injection",
        "X-ray in two views within 2 days",
        "Four weeks of rest and ibuprofen",
        "Incision and drainage at the district hospital"
      ],
      answer: 1,
      explanation: "Persistent night pain and swelling at the distal femur in an adolescent suggests osteosarcoma and needs a very early X-ray, followed by referral. Steroid injection and prolonged rest delay diagnosis, and a badly placed incision can spread tumour and prevent limb-saving surgery.",
      difficulty: "easy"
    }
  ],
  theory: [
    {
      id: "pediatrics-childhood-cancer-signs-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "core",
      question: "Discuss the early warning signs of childhood cancer, the reasons for delayed diagnosis in India and the role of the family physician in evaluation and referral.",
      openingLines: [
        "Childhood cancer is uncommon but largely curable, and early recognition with direct referral is the family physician's main contribution.",
        "Leukaemia is the commonest type in India, and the largest delay occurs between first medical contact and diagnosis."
      ],
      answer: [
        {
          heading: "Burden",
          points: [
            "About 400,000 children a year worldwide",
            "Cure over 80% in high-income and under 30% in low- and middle-income countries"
          ]
        },
        {
          heading: "Warning signs by system",
          points: [
            "Blood: pallor, bruising, bone pain, large spleen",
            "Abdomen: painless mass, haematuria, hypertension",
            "Brain: waking headache, vomiting, ataxia, squint",
            "Eye: white pupil; bone: night pain and swelling; nodes over 2 cm or supraclavicular"
          ]
        },
        {
          heading: "Reasons for delay",
          points: [
            "Doctor: rarity, vague symptoms, no full examination, steroids or repeated antibiotics",
            "Family: cost, distance, fear, gender bias",
            "System: no smear review, chain referrals, few centres"
          ]
        },
        {
          heading: "Evaluation",
          points: [
            "History with three-visit rule; undress; BP, nodes, abdomen once, red reflex, gait",
            "Blood count with smear, ultrasound, X-ray or MRI by sign"
          ]
        },
        {
          heading: "Immediate care and referral",
          points: [
            "Smear before steroid; antibiotic within 60 minutes for febrile neutropenia",
            "Call the paediatric oncology unit, send slide and images, confirm arrival"
          ]
        },
        {
          heading: "Shared care and support",
          points: [
            "Counselling that cancer is often curable",
            "PM-JAY registration, prevention of abandonment",
            "Fever advice, vaccines, survivor follow-up"
          ]
        }
      ],
      mustDraw: [
        "Table: warning sign, likely cancer, first test and referral time"
      ],
      markSplit: [
        {
          part: "Burden",
          marks: 1
        },
        {
          part: "Warning signs",
          marks: 3
        },
        {
          part: "Reasons for delay",
          marks: 2
        },
        {
          part: "Evaluation and referral",
          marks: 3
        },
        {
          part: "Support and follow-up",
          marks: 1
        }
      ],
      keywords: [
        "warning signs",
        "leukaemia",
        "Wilms tumour",
        "diagnostic delay",
        "referral",
        "PM-JAY"
      ]
    },
    {
      id: "pediatrics-childhood-cancer-signs-t2",
      paper: "III",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Differentiate Wilms tumour from neuroblastoma.",
      openingLines: [
        "Both are embryonal tumours that present as an abdominal mass in children under 5 years.",
        "Wilms tumour arises from the kidney in a well child; neuroblastoma arises from neural crest tissue in a child who is often ill."
      ],
      answer: [
        {
          heading: "Clinical",
          points: [
            "Wilms: well, smooth flank mass, haematuria, hypertension",
            "Neuroblastoma: ill, hard irregular mass across the midline, bone pain, raccoon eyes"
          ]
        },
        {
          heading: "Investigations",
          points: [
            "Wilms: mass within the kidney, renal vein extension, chest CT",
            "Neuroblastoma: stippled calcification, raised VMA and HVA, MIBG scan, marrow"
          ]
        },
        {
          heading: "Associations and spread",
          points: [
            "Wilms: WAGR, Beckwith-Wiedemann, Denys-Drash; lungs",
            "Neuroblastoma: opsoclonus-myoclonus, Horner syndrome; marrow, bone, liver"
          ]
        },
        {
          heading: "Treatment and outlook",
          points: [
            "Wilms: surgery and chemotherapy, usually excellent",
            "Neuroblastoma: risk-based, worse with metastasis over 18 months and MYCN amplification"
          ]
        }
      ],
      mustDraw: [
        "Two-column comparison table"
      ],
      markSplit: [
        {
          part: "Clinical features",
          marks: 2
        },
        {
          part: "Investigations",
          marks: 1.5
        },
        {
          part: "Associations, treatment and outlook",
          marks: 1.5
        }
      ],
      keywords: [
        "nephroblastoma",
        "neuroblastoma",
        "VMA",
        "WAGR",
        "MYCN"
      ]
    }
  ],
  references: [
    "Nelson Textbook of Pediatrics, 22nd edition, 2024",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "WHO: CureAll framework, Global Initiative for Childhood Cancer, 2021",
    "NICE guideline NG12: Suspected cancer, recognition and referral, 2015 with later updates",
    "Children's Cancer and Leukaemia Group (UK): Referral guidance for suspected cancer in children and young people, 2021",
    "National Cancer Registry Programme, ICMR-NCDIR reports on childhood cancer in India"
  ]
});
// END pediatrics-childhood-cancer-signs
export default topics;
