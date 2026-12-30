import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "dermatology-bullous-disorders",
  title: "Vesiculobullous Disorders: Pemphigus and Pemphigoid",
  oneLiner: "**Pemphigus** is an autoimmune **intraepidermal** blistering disease in which IgG against **desmogleins** separates keratinocytes (acantholysis), giving **flaccid bullae and painful mucosal erosions**; **bullous pemphigoid** is an autoimmune **subepidermal** disease in which IgG against the hemidesmosomal proteins **BP180 and BP230** gives **tense, itchy bullae** in the elderly - both are confirmed by **biopsy plus direct immunofluorescence** and need early specialist care.",
  frequency: "less-common",
  keywords: [
    "pemphigus vulgaris",
    "pemphigus foliaceus",
    "bullous pemphigoid",
    "autoimmune blistering disease",
    "desmoglein",
    "BP180",
    "BP230",
    "acantholysis",
    "Nikolsky sign",
    "Asboe-Hansen sign",
    "Tzanck smear",
    "direct immunofluorescence",
    "rituximab",
    "dexamethasone cyclophosphamide pulse",
    "DCP therapy",
    "clobetasol",
    "doxycycline",
    "dupilumab",
    "gliptin",
    "dermatitis herpetiformis"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Autoimmune blistering diseases** are disorders in which autoantibodies attack the proteins that hold epidermal cells to each other (**pemphigus group**) or the epidermis to the dermis (**pemphigoid group**). [Standard teaching]",
        "**Pemphigus vulgaris (PV)** is the commonest type of pemphigus in India and usually starts between 30 and 50 years, about a decade or more earlier than in Western series. [Standard teaching]",
        "**India**: a questionnaire survey in **Thrissur district, Kerala** estimated pemphigus incidence at **4.4 per million population**; hospital series report pemphigus in **0.09-1.8% of dermatology outpatients**. Good population data are lacking. [IJDVL review 2011]",
        "**Bullous pemphigoid (BP)** is the commonest autoimmune blistering disease in Western countries, chiefly in people **over 70 years**; in Indian clinics pemphigus is seen more often than BP. [Standard teaching]",
        "BP is becoming commoner as populations age and as **gliptin** use rises, so a family physician running a diabetes clinic will meet it. [Standard teaching]",
        "Untreated PV was fatal in most patients before steroids, from sepsis and fluid and protein loss; today deaths are mainly from **infection and treatment toxicity**. [Standard teaching]",
        "**Family physician's role**: recognise the blister pattern, stop a culprit drug, take or arrange the right biopsy, start supportive care, refer early, then share long-term steroid and immunosuppressant monitoring. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Genetic susceptibility**: PV is linked to HLA-DRB1*04:02 and DQB1*05:03, which present desmoglein peptides to T cells. [Standard teaching]",
        "**Drugs causing pemphigus**: thiol drugs (**penicillamine, captopril**), and less often penicillins, cephalosporins and rifampicin. [Standard teaching]",
        "**DPP-4 inhibitors and BP**: a German cohort analysis found odds ratios of about **3.4 for vildagliptin** and **1.6 for sitagliptin**, with the highest likelihood **1-2 years after starting**. [Published cohort 2023]",
        "**Other drugs linked to BP**: loop diuretics, spironolactone, and **PD-1/PD-L1 checkpoint inhibitors**; onset may be months after the first dose. [Standard teaching]",
        "**Neurological disease** (stroke, dementia, Parkinson disease, multiple sclerosis) is strongly associated with BP, because BP180 and BP230 have forms expressed in the nervous system. [Standard teaching]",
        "**Paraneoplastic pemphigus** accompanies non-Hodgkin lymphoma, chronic lymphocytic leukaemia, Castleman disease and thymoma. [Standard teaching]",
        "**Local triggers**: ultraviolet light, radiotherapy, burns, surgery and trauma can localise or unmask disease. [Standard teaching]",
        "**Pregnancy** triggers pemphigoid gestationis, usually in the second or third trimester or just after delivery. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "**Desmosomes** join keratinocytes through desmogleins: **Dsg3** is concentrated in the lower epidermis and mucosa, **Dsg1** in the upper epidermis and is scarce in mucosa. [Standard teaching]",
        "**Desmoglein compensation theory** explains the clinical types: anti-Dsg3 alone gives **mucosal PV**; anti-Dsg3 plus anti-Dsg1 gives **mucocutaneous PV**; anti-Dsg1 alone gives **pemphigus foliaceus**, with superficial skin lesions and a spared mouth. [Standard teaching]",
        "**Acantholysis** follows IgG (mainly IgG4) binding, by steric hindrance and cell signalling that internalises desmogleins; complement is not essential. [Standard teaching]",
        "In PV the split is **suprabasal**: basal cells remain attached to the basement membrane like a **row of tombstones**. The thin roof breaks early, so you see erosions more than blisters. [Standard teaching]",
        "In BP, IgG against the **NC16A domain of BP180** fixes complement, degranulates mast cells and recruits **eosinophils and neutrophils**, whose proteases split the lamina lucida. [Standard teaching]",
        "The BP blister roof is the **full-thickness epidermis**, so it is **tense, survives rubbing and heals without scarring**. IgE and type 2 cytokines (IL-4, IL-13) explain the itch, the eosinophilia and the response to dupilumab. [Standard teaching]",
        "**Loss of barrier** leads to loss of fluid and protein, heat loss and entry of Staphylococcus aureus - the reason extensive disease is treated like a burn. [Standard teaching]",
        "**CD20-positive B cells** are the precursors of antibody-secreting cells; **rituximab** removes them, and antibody titres fall over weeks to months. [Standard teaching]"
      ]
    },
    {
      heading: "Classification",
      points: [
        "Classify by **level of split**: subcorneal, suprabasal or subepidermal. The level predicts the look of the blister. [Standard teaching]",
        "**Subcorneal**: pemphigus foliaceus, bullous impetigo and staphylococcal scalded skin syndrome (toxin cleaves Dsg1), IgA pemphigus. [Standard teaching]",
        "**Suprabasal**: pemphigus vulgaris, its vegetating variant **pemphigus vegetans** (flexures), and paraneoplastic pemphigus. [Standard teaching]",
        "**Subepidermal, autoimmune**: bullous pemphigoid, pemphigoid gestationis, mucous membrane pemphigoid, linear IgA disease, dermatitis herpetiformis, epidermolysis bullosa acquisita (collagen VII). [Standard teaching]",
        "**Non-immune blisters**: friction, burns, insect bites, diabetic bullae, porphyria cutanea tarda, infections, and inherited **epidermolysis bullosa** in infants. [Standard teaching]",
        "**Pemphigus severity**: the S2k guideline separates **mild (PDAI 15 or less)** from **moderate-to-severe (PDAI over 15)**; severe pain and major loss of quality of life also place a patient in the higher group. [German S2k pemphigus 2019]",
        "**BP severity** is judged by body surface involved, number of new blisters per day and itch; a **non-bullous (pre-bullous) stage** is recognised. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "**PV starts in the mouth in more than half of patients**: painful erosions that do not heal for weeks to months, often treated repeatedly as aphthae or candidiasis. [Standard teaching]",
        "Ask about **pain on eating, hoarseness, dysphagia, nose bleeds, red eyes, dysuria and dyspareunia** - each points to another involved mucosa. [Standard teaching]",
        "**PV skin**: blisters that break within a day, leaving raw, painful, slowly enlarging areas; pain is more prominent than itch. [Standard teaching]",
        "**Pemphigus foliaceus**: crusted, scaly 'cornflake' lesions on scalp, face and upper trunk, worse in sun, without mouth ulcers. [Standard teaching]",
        "**BP**: intense **itch for weeks to months** with eczema-like or urticaria-like plaques before the first blister - the stage at which it is most often missed. [Standard teaching]",
        "**Drug history**: gliptins, diuretics, antibiotics, penicillamine, captopril, checkpoint inhibitors, and new drugs in the last 8 weeks (for Stevens-Johnson syndrome). [Standard teaching]",
        "**Dermatitis herpetiformis**: burning itch over elbows, knees and buttocks; ask about diarrhoea, anaemia and gluten. [Standard teaching]",
        "Ask about weight loss and lymph nodes (paraneoplastic), pregnancy, diabetes, hypertension, past TB and hepatitis B before planning steroids. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Flaccid bullae on normal-looking skin**, erosions with peripheral overhanging epidermis and little tendency to heal indicate pemphigus. [Standard teaching]",
        "**Tense bullae, clear or blood-stained, on urticated red or normal skin** over lower abdomen, inner thighs, flexor forearms and flexures indicate BP; mucosa is involved in a minority, usually mildly. [Standard teaching]",
        "**Nikolsky sign**: firm sideways pressure on normal-looking or perilesional skin shears off the epidermis. It is positive in active pemphigus, SJS/TEN and scalded skin syndrome, and negative in BP. [Standard teaching]",
        "**Asboe-Hansen (bulla spread) sign**: pressure on an intact blister extends it - with a sharp angled edge in pemphigus and a rounded edge in subepidermal disease. [Standard teaching]",
        "**Mouth**: ragged erosions on buccal mucosa, palate and gums; **severe haemorrhagic lip crusting** suggests paraneoplastic pemphigus or SJS. [Standard teaching]",
        "**Whole-patient check**: percentage of body surface eroded, temperature, pulse, blood pressure, hydration, weight, smell or pus of secondary infection, conjunctiva and genitalia. [Standard teaching]",
        "**Healing pattern**: PV and BP heal with pigment change but no scar; scarring with milia suggests epidermolysis bullosa acquisita, and conjunctival scarring suggests mucous membrane pemphigoid. [Standard teaching]",
        "**Grouped vesicles, usually already scratched off**, on extensor surfaces suggest dermatitis herpetiformis; a 'string of pearls' ring of blisters suggests linear IgA disease. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**SJS/TEN**: acute, fever, dusky painful skin, two or more mucosae and a new drug within 8 weeks. It evolves over days, not months - see the Drug eruptions topic. [Standard teaching]",
        "**Bullous impetigo**: child, localised, thin-roofed pus-filled blisters with varnish-like crust and Staphylococcus on culture. [Standard teaching]",
        "**Herpes simplex and zoster**: grouped umbilicated vesicles, dermatomal pain in zoster, **multinucleated giant cells** on Tzanck smear. [Standard teaching]",
        "**Bullous insect bite reaction or scabies**: exposed sites, asymmetry, contacts affected; scabies in the elderly can also mimic BP. [Standard teaching]",
        "**Diabetic bulla (bullosis diabeticorum)**: sudden painless tense blister on a normal foot or leg in long-standing diabetes; immunofluorescence is negative. [Standard teaching]",
        "**Oral erosions**: recurrent aphthae heal in 7-14 days, erosive lichen planus shows white lace, and Behcet disease adds genital ulcers and uveitis; PV does none of these. [Standard teaching]",
        "**Itchy eczema or urticaria after 70 years without blisters** may be pre-bullous BP. Weals fixed for more than 24 hours need immunofluorescence. [Standard teaching]",
        "**Bullous lupus and porphyria cutanea tarda** both affect sun-exposed skin; look for ANA in the first and for fragile skin, milia and hepatitis C in the second. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Tzanck smear** (scrape the floor of a fresh blister, Giemsa stain): **acantholytic cells** - rounded, large nucleus, perinuclear halo - support pemphigus in minutes, but do not prove it. [Standard teaching]",
        "**Biopsy 1, histology**: the **edge of a fresh small blister** in formalin. PV shows suprabasal acantholysis; BP shows a subepidermal split with eosinophils. [Standard teaching]",
        "**Biopsy 2, direct immunofluorescence (DIF)**: **perilesional intact skin** (within about 1 cm of a blister) in **Michel medium or normal saline, never formalin**. This is the reference test. [Standard teaching]",
        "**DIF patterns**: PV intercellular IgG and C3 (**fishnet**); BP **linear** IgG and C3 at the basement membrane; dermatitis herpetiformis **granular IgA** in dermal papillae; linear IgA disease linear IgA. [Standard teaching]",
        "**Salt-split skin** separates BP (antibody on the **epidermal roof**) from epidermolysis bullosa acquisita (antibody on the **dermal floor**). [Standard teaching]",
        "**ELISA** for anti-Dsg1, Dsg3, BP180 and BP230 confirms the type; Dsg1 and BP180 levels broadly follow activity and help tapering decisions. [Standard teaching]",
        "**District baseline**: CBC (eosinophilia in BP), glucose or HbA1c, creatinine, electrolytes, albumin, liver tests, urine, pus culture and chest X-ray. [Standard teaching]",
        "**Before immunosuppression**: **HBsAg and anti-HBc**, anti-HCV, HIV, TB screening, pregnancy test; TPMT or NUDT15 (where available) before azathioprine, and **G6PD before dapsone**. [Standard teaching]",
        "**Malignancy search** only when indicated: CT chest and abdomen for suspected paraneoplastic pemphigus, and age-appropriate screening in others. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD and primary care",
      points: [
        "**Step 1**: stop the suspected drug - in a diabetic with BP replace the **gliptin** by another class; do not stop essential drugs without a substitute. [Standard teaching]",
        "**Step 2**: arrange both biopsies before systemic steroid if the patient is stable, and send a photograph with the referral; do not delay treatment in extensive disease. [Standard teaching]",
        "**Skin care**: puncture large tense blisters with a sterile needle and **leave the roof as a dressing**; cover erosions with white soft paraffin and non-adherent gauze; avoid adhesive tape. [Standard teaching]",
        "**Mouth care**: chlorhexidine 0.2% rinse twice daily, lidocaine gel before meals, soft cool diet, and triamcinolone 0.1% oral paste 2-3 times daily; watch for candidiasis. [Standard teaching]",
        "**Localised or mild BP**: **clobetasol propionate 0.05%** to lesions and surrounding skin once or twice daily. High-potency topical steroid is the recommended mainstay in BP whenever feasible. [EADV S2k BP 2022]",
        "**BP when topical whole-body care is not possible**: oral **prednisolone 0.5 mg/kg/day**. [EADV S2k BP 2022] Taper once no new blisters have formed for about 2 weeks. [Standard teaching]",
        "**Doxycycline 100 mg twice daily** is a steroid-sparing choice in frail patients; its place is debated, and the guideline keeps it mainly for those with contraindications to oral steroid. [EADV S2k BP 2022]",
        "**Confirmed PV is not managed alone in primary care**: refer within days, and start prednisolone only in discussion with the dermatologist if access is delayed. [Standard teaching]",
        "**Shared care**: once stable, the family physician monitors blood pressure, glucose, infection, bones, eyes, mood and blood tests, and supports adherence to the taper. [Standard teaching]"
      ]
    },
    {
      heading: "Definitive treatment - specialist care",
      points: [
        "**Moderate-to-severe PV**: **rituximab with a tapering course of corticosteroid** is first line in the European guideline. [EADV S2k pemphigus 2020]",
        "**Rituximab dose**: **1 g IV on day 0 and day 14**, repeated according to relapse or as planned maintenance; premedicate with paracetamol, antihistamine and hydrocortisone or methylprednisolone. [Standard teaching]",
        "**Prednisolone in PV**: usually **1 mg/kg/day** with rituximab, reduced steadily over about 6 months once new lesions stop and old ones heal. [Standard teaching]",
        "**Conventional steroid-sparing drugs**: azathioprine 1-2.5 mg/kg/day or mycophenolate mofetil 2 g/day; they act over 6-12 weeks, so steroid cover is needed. [Standard teaching]",
        "**Dexamethasone-cyclophosphamide pulse (DCP)**, introduced in India in 1984: **dexamethasone 100 mg IV on 3 consecutive days every 28 days, cyclophosphamide 500 mg IV on day 2 and 50 mg orally daily between pulses**. [Indian DCP review]",
        "DCP is now used less because of infertility, bladder toxicity and leucopenia, but remains relevant where rituximab is unaffordable; explain fertility risk first. [Standard teaching]",
        "**Resistant pemphigus**: intravenous immunoglobulin 2 g/kg per cycle over 2-5 days, plasma exchange or immunoadsorption. [Standard teaching]",
        "**Pemphigus foliaceus, mild**: dapsone 50-100 mg/day with topical or oral steroid after a normal G6PD. [Standard teaching]",
        "**Resistant or steroid-dependent BP**: methotrexate, azathioprine or mycophenolate; anti-CD20 therapy or immunoglobulin in resistant disease. [EADV S2k BP 2022]",
        "**Dupilumab** for adult BP: **600 mg SC, then 300 mg every 2 weeks**, with a tapering oral steroid. In the ADEPT trial sustained remission at week 36 was **18.3% versus 6.1%** with placebo. [FDA label 2025]"
      ]
    },
    {
      heading: "Inpatient and emergency care",
      points: [
        "**Admit** for erosions over about 10% of body surface, inability to eat or drink, fever or sepsis, eye or airway symptoms, rapid extension, or a frail patient who cannot be nursed at home. [Standard teaching]",
        "**First hour**: airway, circulation, temperature control, IV access **through intact skin**, bloods with cultures, glucose, pain relief, and photographs of the skin. [Standard teaching]",
        "**Fluids**: replace deficits and losses, aiming for urine output about **0.5 mL/kg/hour**. Losses are smaller than in burns, so the full Parkland volume risks overload. [Standard teaching]",
        "**Barrier nursing** on a non-stick sheet or air mattress, warm room, sterile handling and daily non-adherent dressings. [Standard teaching]",
        "**Infection**: look for fever, pus, foul smell and falling blood pressure; culture and treat for Staphylococcus aureus, and add Gram-negative cover in sepsis. **Do not give routine prophylactic antibiotics.** [Standard teaching]",
        "**Eczema herpeticum-like change** (sudden pain, punched-out erosions) on treated pemphigus means herpes simplex: give aciclovir and take a swab. [Standard teaching]",
        "**Nutrition**: high-protein diet or nasogastric feeding with a soft tube; correct albumin, potassium and anaemia. [Standard teaching]",
        "**Chart daily**: new blisters in 24 hours, body surface eroded, weight, intake and output, glucose 4 times a day while on high-dose steroid. [Standard teaching]",
        "**Venous thrombosis prophylaxis** if immobile; pemphigus and pemphigoid both raise thrombotic risk. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: prednisolone at the lowest effective dose is the mainstay; azathioprine may be continued if needed. **Avoid mycophenolate, cyclophosphamide and methotrexate**, and avoid rituximab unless benefit is clear. [Standard teaching]",
        "**Pemphigoid gestationis** begins as itchy urticated plaques **around the umbilicus**; refer to a joint clinic, as it carries a risk of prematurity and small babies and can recur in later pregnancies. [Standard teaching]",
        "**Neonate of a mother with PV** may have transient blisters from transplacental IgG, clearing within weeks. [Standard teaching]",
        "**Elderly with BP**: prefer topical or low-dose regimens; high-dose steroid adds deaths from infection. Teach a carer to apply creams. [Standard teaching]",
        "**Diabetes**: expect a steroid-induced rise in **post-lunch and evening glucose**; add or raise insulin early, and avoid restarting a gliptin. [Standard teaching]",
        "**Past or latent TB, hepatitis B**: treat active TB first; start entecavir or tenofovir prophylaxis before rituximab in HBsAg-positive patients, and discuss it in isolated anti-HBc positivity. [Standard teaching]",
        "**Strongyloides** is endemic in parts of India: consider ivermectin 200 mcg/kg before prolonged high-dose steroid. [Standard teaching]",
        "**Children**: autoimmune blisters are rare. Think of infection, linear IgA disease and **epidermolysis bullosa** (blisters from birth at sites of friction). [Standard teaching]",
        "**Low-resource setting**: Tzanck smear, histology and a perilesional sample in normal saline sent within 24 hours make diagnosis possible from a district hospital. [Standard teaching]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Infection** is the leading cause of death in pemphigus: skin sepsis, pneumonia, and opportunistic infection on immunosuppression. [Standard teaching]",
        "**Fluid, electrolyte and protein loss**, hypothermia and malnutrition follow extensive erosions and painful mouths. [Standard teaching]",
        "**Steroid harm**: diabetes, hypertension, osteoporosis, avascular necrosis, cataract, myopathy, psychosis and adrenal suppression. [Standard teaching]",
        "**Rituximab harm**: infusion reactions, serious infection, hepatitis B reactivation, late neutropenia, low immunoglobulins and rarely progressive multifocal leucoencephalopathy. [Standard teaching]",
        "**Pemphigus is a relapsing disease over years**; modern treatment has cut mortality to roughly 5-10%, most deaths occurring early or with paraneoplastic disease. [Standard teaching]",
        "**BP usually remits within a few years**, but one-year mortality of roughly 20% or more reflects age, neurological disease and steroid toxicity. [Standard teaching]",
        "**Poor signs**: older age, extensive disease, low albumin, high steroid need, dementia or poor general condition. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up and prevention",
      points: [
        "**Same-day referral**: extensive erosions, fever, eye involvement, stridor or dysphagia, suspected SJS/TEN or paraneoplastic pemphigus. **Within 1 week**: any suspected localised autoimmune blistering disease. [Standard teaching]",
        "**While active**: review every 1-2 weeks for new blisters, erosions, pain, weight and infection; **when controlled**, every 1-3 months. [Standard teaching]",
        "**Disease control** means no new lesions and healing of old ones; that is the point at which steroid taper begins. [Standard teaching]",
        "**Steroid monitoring**: BP and glucose at each visit, HbA1c every 3 months in diabetics, eye check yearly, bone density or fracture risk at baseline. [Standard teaching]",
        "**Bone protection**: calcium and vitamin D, plus a bisphosphonate when prednisolone 7.5 mg/day or more is expected for 3 months or longer in adults at risk. [Standard teaching]",
        "**Azathioprine, mycophenolate, methotrexate**: CBC and liver tests weekly to fortnightly at first, then every 1-3 months. [Standard teaching]",
        "**Vaccines**: inactivated influenza, pneumococcal, COVID-19 and hepatitis B, ideally 4 weeks before rituximab; **no live vaccine** during immunosuppression. [Standard teaching]",
        "**Counselling**: not contagious, not caused by food; never stop steroid suddenly; carry a steroid card; avoid sun, friction and very hot, hard or spicy food with mouth ulcers. [Standard teaching]",
        "**Support**: screen for depression, plan work leave, and link to PM-JAY or state schemes for admission; most drugs can be continued near home. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**Consensus Based Indian Guidelines for PV and PF, January 2025**: the first Indian guideline, reviewed by 19 national experts, covering diagnosis, treatment, monitoring and tapering, because Western advice does not fit Indian comorbidity and resources. [IDOJ 2025]",
        "**EADV pemphigus update 2020**: rituximab moved to **first line for moderate and severe PV**, not merely for steroid failure. [EADV S2k pemphigus 2020]",
        "**EADV BP update 2022**: high-potency topical steroid as mainstay, oral prednisone 0.5 mg/kg/day as the alternative, and doxycycline and dapsone described as controversial. [EADV S2k BP 2022]",
        "**June 2025**: the US FDA approved **dupilumab for adults with BP**, the first targeted drug for this disease. [FDA 2025]",
        "**Adverse effects to know with dupilumab in BP**: arthralgia, conjunctivitis, blurred vision, herpes infections and keratitis. [FDA label 2025]",
        "**Practice change for family physicians**: treat a gliptin as a suspect in any elderly diabetic with new itch and blisters, even 1-2 years after it was started. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic long question**: 'A 45-year-old with oral ulcers for 3 months and flaccid blisters' - give the diagnosis, Nikolsky sign, two biopsies, DIF pattern, prednisolone with rituximab, and monitoring. [Standard teaching]",
        "**Classic short note**: 'Differentiate pemphigus vulgaris from bullous pemphigoid' - draw the table with age, blister, mucosa, Nikolsky, split, antigen, DIF and prognosis. [Standard teaching]",
        "**Common mistake**: putting the DIF sample in formalin. Say 'Michel medium or normal saline' aloud. [Standard teaching]",
        "**Common mistake**: taking the DIF biopsy from the blister itself, which gives a false negative because the antibody has been digested. [Standard teaching]",
        "**Viva**: why does pemphigus foliaceus spare the mouth? Because Dsg3 in mucosa compensates for lost Dsg1. [Standard teaching]",
        "**Viva**: why is the BP blister tense? Because its roof is the full epidermis. [Standard teaching]",
        "**Viva**: what do you check before rituximab? Hepatitis B, hepatitis C, HIV, TB, pregnancy, immunoglobulins, vaccines and active infection. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Pemphigus vulgaris versus bullous pemphigoid",
      columns: [
        "Feature",
        "Pemphigus vulgaris",
        "Bullous pemphigoid"
      ],
      rows: [
        [
          "Usual age",
          "30-50 years in India",
          "Over 60-70 years"
        ],
        [
          "Main symptom",
          "Pain",
          "Itch"
        ],
        [
          "Blister",
          "Flaccid, breaks early, on normal skin",
          "Tense, stays intact, on urticated or normal skin"
        ],
        [
          "Mucosa",
          "Usually involved, often first",
          "Minority, mild"
        ],
        [
          "Nikolsky sign",
          "Positive",
          "Negative"
        ],
        [
          "Target antigen",
          "Desmoglein 3, with or without 1",
          "BP180 and BP230"
        ],
        [
          "Level of split",
          "Suprabasal, intraepidermal",
          "Subepidermal"
        ],
        [
          "Tzanck smear",
          "Acantholytic cells",
          "Eosinophils, no acantholytic cells"
        ],
        [
          "DIF",
          "Intercellular IgG and C3, fishnet",
          "Linear IgG and C3 at basement membrane"
        ],
        [
          "Main treatment",
          "Prednisolone plus rituximab",
          "Potent topical steroid; low-dose prednisolone"
        ]
      ]
    },
    {
      heading: "Classification by level of the split",
      columns: [
        "Level",
        "Disease",
        "Target or cause",
        "Clue"
      ],
      rows: [
        [
          "Subcorneal",
          "Pemphigus foliaceus",
          "Desmoglein 1",
          "Cornflake crusts, mouth spared"
        ],
        [
          "Subcorneal",
          "Bullous impetigo, scalded skin syndrome",
          "Exfoliative toxin cleaves desmoglein 1",
          "Child, Staphylococcus aureus"
        ],
        [
          "Suprabasal",
          "Pemphigus vulgaris",
          "Desmoglein 3",
          "Oral erosions, flaccid bullae"
        ],
        [
          "Suprabasal and interface",
          "Paraneoplastic pemphigus",
          "Plakins and desmogleins",
          "Severe lip and mouth erosions, tumour"
        ],
        [
          "Subepidermal",
          "Bullous pemphigoid",
          "BP180, BP230",
          "Old, itchy, tense bullae"
        ],
        [
          "Subepidermal",
          "Dermatitis herpetiformis",
          "Tissue and epidermal transglutaminase IgA",
          "Coeliac disease, extensor itch"
        ],
        [
          "Subepidermal",
          "Epidermolysis bullosa acquisita",
          "Collagen VII",
          "Trauma sites, scars, milia"
        ]
      ]
    },
    {
      heading: "Immunofluorescence and biopsy guide",
      columns: [
        "Test",
        "Where to sample",
        "Transport",
        "Result to quote"
      ],
      rows: [
        [
          "Histology",
          "Edge of a fresh small blister",
          "10% formalin",
          "Level of split and cell type"
        ],
        [
          "Direct immunofluorescence",
          "Intact perilesional skin within about 1 cm",
          "Michel medium; saline if quick",
          "Fishnet, linear or granular"
        ],
        [
          "Tzanck smear",
          "Floor of a fresh blister",
          "Air-dried slide, Giemsa",
          "Acantholytic or giant cells"
        ],
        [
          "Salt-split skin",
          "Laboratory step on skin or serum",
          "As for DIF",
          "Roof: BP. Floor: EBA"
        ],
        [
          "ELISA",
          "Serum",
          "Plain tube",
          "Dsg1, Dsg3, BP180, BP230 levels"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Clobetasol propionate 0.05%",
          "Topical to lesions once or twice daily; whole-body protocols in BP use up to 30-40 g/day under specialist care",
          "Until no new blisters for 2 weeks, then slow reduction",
          "Atrophy, infection, adrenal suppression; well above the usual 50 g/week limit"
        ],
        [
          "Prednisolone",
          "PV about 1 mg/kg/day; BP 0.5 mg/kg/day oral",
          "Taper after control over months",
          "Diabetes, infection, osteoporosis, psychosis"
        ],
        [
          "Rituximab",
          "1 g IV on day 0 and day 14",
          "Repeat for relapse or planned maintenance",
          "Infusion reaction, infection; screen for hepatitis B"
        ],
        [
          "Azathioprine",
          "1-2.5 mg/kg/day oral",
          "Works in 6-12 weeks",
          "Marrow and liver toxicity; avoid allopurinol"
        ],
        [
          "Mycophenolate mofetil",
          "1 g twice daily oral",
          "Start 500 mg twice daily",
          "Diarrhoea, cytopenia; teratogenic"
        ],
        [
          "Dexamethasone-cyclophosphamide pulse",
          "Dexamethasone 100 mg IV for 3 days; cyclophosphamide 500 mg IV day 2, then 50 mg/day oral",
          "Every 28 days in phases",
          "Infertility, haemorrhagic cystitis, leucopenia"
        ],
        [
          "Doxycycline",
          "100 mg twice daily oral",
          "Months, then taper",
          "Oesophagitis, photosensitivity; avoid in pregnancy"
        ],
        [
          "Dapsone",
          "50-100 mg/day oral",
          "Long term by response",
          "Haemolysis, methaemoglobinaemia; check G6PD"
        ],
        [
          "Dupilumab",
          "600 mg SC, then 300 mg every 2 weeks",
          "With tapering oral steroid",
          "Conjunctivitis, arthralgia, herpes infection"
        ]
      ]
    },
    {
      heading: "Monitoring in shared care",
      columns: [
        "What",
        "When",
        "Action point"
      ],
      rows: [
        [
          "New blisters, erosions, weight",
          "Every 1-2 weeks while active",
          "New lesions: do not taper; call specialist"
        ],
        [
          "BP and glucose",
          "Every visit on steroid",
          "Treat early; adjust insulin for afternoon rise"
        ],
        [
          "CBC and liver tests",
          "Weekly to fortnightly at first, then 1-3 monthly",
          "Falling counts: hold drug and discuss"
        ],
        [
          "HBsAg, anti-HBc",
          "Before rituximab",
          "Positive: antiviral plan first"
        ],
        [
          "Bone and eye",
          "Baseline, then yearly",
          "Bisphosphonate; cataract and glaucoma check"
        ]
      ]
    }
  ],
  redFlags: [
    "Erosions over about 10% of body surface or rapidly spreading blisters",
    "Fever, hypotension, confusion or foul-smelling erosions suggesting sepsis",
    "Unable to eat or drink, dehydration or falling urine output",
    "Red painful eye, photophobia or visual change",
    "Hoarseness, stridor or dysphagia",
    "Dusky painful skin with mucosal erosions after a new drug: treat as SJS/TEN",
    "Severe lip and mouth erosions with weight loss or lymph nodes: suspect paraneoplastic pemphigus",
    "Fever or infection in a patient who has received rituximab or high-dose steroid"
  ],
  pearls: [
    "Pemphigu**S** is **S**uperficial, pemphigoi**D** is **D**eep.",
    "Oral ulcers for more than 3 weeks need a biopsy, not another vitamin B-complex course.",
    "Two biopsies, two bottles: blister edge in formalin, perilesional skin in Michel medium or saline.",
    "Fishnet is pemphigus, line is pemphigoid, granules are dermatitis herpetiformis.",
    "An elderly diabetic with itch and blisters: look for the gliptin on the prescription.",
    "Itch in the elderly can precede BP blisters by months; ask for DIF.",
    "Pain means pemphigus, itch means pemphigoid - a useful first guess, not a rule.",
    "Leave the blister roof on; it is the best dressing.",
    "Screen for hepatitis B before every rituximab course."
  ],
  mcqs: [
    {
      id: "dermatology-bullous-disorders-q1",
      stem: "A 42-year-old woman has painful oral erosions for 3 months and now has flaccid blisters on normal-looking trunk skin. Direct immunofluorescence is most likely to show",
      options: [
        "Linear IgG and C3 along the basement membrane",
        "Granular IgA in the dermal papillae",
        "Intercellular IgG and C3 in the epidermis",
        "Linear IgA along the basement membrane"
      ],
      answer: 2,
      explanation: "Oral erosions followed by flaccid bullae indicate pemphigus vulgaris, in which IgG binds desmogleins between keratinocytes, giving a fishnet pattern. Linear IgG belongs to bullous pemphigoid, granular IgA to dermatitis herpetiformis and linear IgA to linear IgA disease.",
      difficulty: "easy"
    },
    {
      id: "dermatology-bullous-disorders-q2",
      stem: "A 74-year-old man with type 2 diabetes develops intense itch and tense bullae on the thighs 18 months after a new tablet was added. Which drug is the most likely trigger?",
      options: [
        "Vildagliptin",
        "Metformin",
        "Glimepiride",
        "Dapagliflozin"
      ],
      answer: 0,
      explanation: "DPP-4 inhibitors, vildagliptin most of all, are associated with bullous pemphigoid, often 1-2 years after starting. Metformin and glimepiride have no comparable link, and dapagliflozin is known for genital candidiasis and ketoacidosis instead.",
      difficulty: "easy"
    },
    {
      id: "dermatology-bullous-disorders-q3",
      stem: "Which sample is correct for direct immunofluorescence in a suspected autoimmune blistering disease?",
      options: [
        "Floor of an old erosion in formalin",
        "Centre of a large blister in formalin",
        "Blister fluid in a plain sterile tube",
        "Intact perilesional skin in Michel medium"
      ],
      answer: 3,
      explanation: "Immune deposits are best preserved in intact skin next to a lesion and must not be fixed in formalin. Tissue from the blister or erosion often gives a false negative because inflammation digests the deposits, and blister fluid is not used for this test.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-bullous-disorders-q4",
      stem: "A 50-year-old with confirmed moderate-to-severe pemphigus vulgaris has normal screening tests and no active infection. What is the preferred initial treatment?",
      options: [
        "Topical clobetasol alone until remission",
        "Rituximab with a tapering course of prednisolone",
        "Doxycycline with nicotinamide",
        "Dapsone alone after a G6PD test"
      ],
      answer: 1,
      explanation: "The European guideline places rituximab with corticosteroid first line for moderate and severe pemphigus vulgaris. Topical steroid alone suits localised pemphigoid, doxycycline is a steroid-sparing choice in pemphigoid, and dapsone is chiefly used in mild pemphigus foliaceus or dermatitis herpetiformis.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-bullous-disorders-q5",
      stem: "Pemphigus foliaceus spares the oral mucosa because",
      options: [
        "Desmoglein 1 is abundant in the mucosa",
        "Saliva neutralises the antibodies",
        "Mucosal desmoglein 3 compensates for loss of desmoglein 1",
        "The antibody is directed at BP180"
      ],
      answer: 2,
      explanation: "In foliaceus only desmoglein 1 is attacked. Mucosa expresses mainly desmoglein 3 throughout its thickness, so adhesion is maintained. Desmoglein 1 is in fact scarce in mucosa, saliva has no such role, and BP180 is the target in bullous pemphigoid.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "dermatology-bullous-disorders-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 45-year-old man has painful mouth ulcers for 3 months and flaccid blisters over the trunk for 2 weeks. (a) What is the diagnosis and its mechanism? (b) How will you confirm it? (c) How will you manage him in primary care and after referral? (d) What will you monitor?",
      openingLines: [
        "The most likely diagnosis is pemphigus vulgaris, an autoimmune intraepidermal blistering disease caused by IgG against desmoglein 3, with or without desmoglein 1.",
        "It is confirmed by histology and direct immunofluorescence and is treated with corticosteroid plus rituximab under a dermatologist."
      ],
      answer: [
        {
          heading: "Diagnosis and mechanism (2 marks)",
          points: [
            "Oral erosions first, then flaccid bullae on normal skin; Nikolsky sign positive.",
            "Antibody to desmogleins causes suprabasal acantholysis; the thin roof ruptures early."
          ]
        },
        {
          heading: "Differential diagnosis (1 mark)",
          points: [
            "Bullous pemphigoid, SJS/TEN, erosive lichen planus, herpes, paraneoplastic pemphigus."
          ]
        },
        {
          heading: "Confirmation (2 marks)",
          points: [
            "Tzanck smear: acantholytic cells.",
            "Blister-edge biopsy in formalin; perilesional biopsy in Michel medium for DIF showing fishnet IgG and C3.",
            "Anti-Dsg1 and Dsg3 ELISA."
          ]
        },
        {
          heading: "Primary care (2 marks)",
          points: [
            "Assess body surface, fluids, infection, eyes and nutrition; admit if extensive.",
            "Non-adherent dressings, leave blister roof, mouth care, pain relief, urgent referral."
          ]
        },
        {
          heading: "Definitive treatment (2 marks)",
          points: [
            "Prednisolone about 1 mg/kg/day and rituximab 1 g on day 0 and day 14.",
            "Alternatives: azathioprine, mycophenolate, DCP pulse; IVIG if resistant.",
            "Screen first for hepatitis B, HIV, TB and pregnancy."
          ]
        },
        {
          heading: "Monitoring (1 mark)",
          points: [
            "New lesions, infection, BP, glucose, CBC, liver tests, bones and eyes; no live vaccines."
          ]
        }
      ],
      mustDraw: [
        "Diagram of the epidermis showing suprabasal and subepidermal split levels",
        "Table: pemphigus versus pemphigoid"
      ],
      markSplit: [
        {
          part: "Diagnosis and mechanism",
          marks: 2
        },
        {
          part: "Differential",
          marks: 1
        },
        {
          part: "Confirmation",
          marks: 2
        },
        {
          part: "Primary care",
          marks: 2
        },
        {
          part: "Definitive treatment",
          marks: 2
        },
        {
          part: "Monitoring",
          marks: 1
        }
      ],
      keywords: [
        "desmoglein",
        "acantholysis",
        "Nikolsky sign",
        "fishnet",
        "rituximab",
        "prednisolone",
        "hepatitis B screening"
      ]
    },
    {
      id: "dermatology-bullous-disorders-t2",
      paper: "II",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Differentiate pemphigus vulgaris from bullous pemphigoid.",
      openingLines: [
        "Both are antibody-mediated blistering diseases, but the split is intraepidermal in pemphigus and subepidermal in pemphigoid.",
        "The level of the split explains the look of the blister, the Nikolsky sign and the outcome."
      ],
      answer: [
        {
          heading: "Clinical (2 marks)",
          points: [
            "Pemphigus: middle age, painful, flaccid bullae, mouth involved, Nikolsky positive.",
            "Pemphigoid: elderly, itchy, tense bullae, mouth usually spared, Nikolsky negative."
          ]
        },
        {
          heading: "Laboratory (2 marks)",
          points: [
            "Pemphigus: suprabasal split, acantholytic cells, fishnet IgG, anti-desmoglein.",
            "Pemphigoid: subepidermal split with eosinophils, linear IgG and C3, anti-BP180 and BP230."
          ]
        },
        {
          heading: "Treatment and outcome (1 mark)",
          points: [
            "Pemphigus: prednisolone with rituximab; relapsing.",
            "Pemphigoid: potent topical steroid or prednisolone 0.5 mg/kg/day; stop gliptin; often remits in a few years."
          ]
        }
      ],
      mustDraw: [
        "Two-column comparison table",
        "Line sketch of split levels"
      ],
      markSplit: [
        {
          part: "Clinical features",
          marks: 2
        },
        {
          part: "Laboratory features",
          marks: 2
        },
        {
          part: "Treatment and outcome",
          marks: 1
        }
      ],
      keywords: [
        "flaccid",
        "tense",
        "suprabasal",
        "subepidermal",
        "BP180",
        "desmoglein 3"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 (immunologically mediated skin diseases)",
    "Rook's Textbook of Dermatology, 10th edition, 2024",
    "IADVL Textbook of Dermatology, 5th edition, 2022",
    "De D et al., Consensus Based Indian Guidelines for the Management of Pemphigus Vulgaris and Pemphigus Foliaceous, Indian Dermatology Online Journal, January 2025",
    "Joly P et al., Updated S2k guidelines on the management of pemphigus vulgaris and foliaceus (EADV), JEADV, 2020",
    "Borradori L et al., Updated S2k guidelines for the management of bullous pemphigoid (EADV), JEADV, 2022",
    "US FDA prescribing information for dupilumab, bullous pemphigoid indication, June 2025"
  ]
});

topics.push({
  id: "dermatology-skin-cancers",
  title: "Skin Cancers and Suspicious Lesions",
  oneLiner: "Skin cancers are grouped into **keratinocyte cancers** - **basal cell carcinoma (BCC)**, locally invasive and rarely metastatic, and **squamous cell carcinoma (SCC)**, which can spread to nodes - and **melanoma**, a malignant tumour of melanocytes whose outcome depends on **Breslow thickness**; in Indian skin look for **pigmented BCC, SCC in scars and chronic ulcers, and acral melanoma**, and **biopsy any non-healing or changing lesion**.",
  frequency: "less-common",
  keywords: [
    "basal cell carcinoma",
    "rodent ulcer",
    "squamous cell carcinoma",
    "melanoma",
    "ABCDE",
    "ugly duckling sign",
    "7-point checklist",
    "Breslow thickness",
    "acral lentiginous melanoma",
    "Hutchinson sign",
    "Marjolin ulcer",
    "actinic keratosis",
    "Bowen disease",
    "keratoacanthoma",
    "arsenic",
    "xeroderma pigmentosum",
    "imiquimod",
    "fluorouracil",
    "Mohs surgery",
    "sentinel node biopsy",
    "cemiplimab"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**BCC** arises from basal cells of the epidermis and hair follicle; it destroys local tissue but metastasises in well under 1% of cases. [Standard teaching]",
        "**SCC** arises from keratinocytes of the spinous layer; the overall risk of nodal spread is about 2-5%, and is much higher in scar, lip, ear and immunosuppressed patients. [Standard teaching]",
        "**Melanoma** arises from melanocytes of skin, nail, mucosa or eye. It is the least common of the three but causes most skin cancer deaths worldwide. [Standard teaching]",
        "**India**: skin cancer forms about **1-2% or less of diagnosed cancers**, because melanin protects against ultraviolet light. [Indian J Dermatol 2021]",
        "**Hospital series differ**: a 2021 Indian study reported BCC 41%, SCC 30% and melanoma 9%, while older Indian literature often found SCC commoner than BCC. [Indian J Dermatol 2021]",
        "**Acral lentiginous melanoma** (palm, sole, nail) was the commonest melanoma subtype in the same Indian series. [Indian J Dermatol 2021]",
        "**Regional pattern**: higher rates in northern and north-eastern registries have been linked to **arsenic in groundwater** and to fairer skin at altitude. [Standard teaching]",
        "**Why it matters in family practice**: a one-minute look at a changing mole or a non-healing sore finds disease at a stage when simple excision cures most patients. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Ultraviolet light** is the main cause: intermittent intense exposure and sunburn favour BCC and melanoma, cumulative exposure (farmers, masons, fishermen) favours SCC. [Standard teaching]",
        "**Host**: fair or freckled skin, albinism, older age, previous skin cancer, family history of melanoma, and more than 50 moles or atypical moles. [Standard teaching]",
        "**Chronic arsenic** exposure (West Bengal, Bihar and other Ganga basin districts): rain-drop pigmentation, palmar keratoses, then Bowen disease, SCC and BCC, often multiple and on **covered skin**. [Standard teaching]",
        "**Chronic scars and ulcers**: burn scar, osteomyelitis sinus, venous ulcer, leprosy trophic ulcer or lupus vulgaris can develop SCC (**Marjolin ulcer**), often after decades. [Standard teaching]",
        "**Indian heat cancers**: **Kangri cancer** on the thighs and abdomen in Kashmir from the fire pot; 'dhoti cancer' at the waist from chronic friction. [Standard teaching]",
        "**Immunosuppression**: organ transplant raises SCC risk many-fold and reverses the usual BCC to SCC ratio; HIV, chronic lymphocytic leukaemia and azathioprine also raise it. [Standard teaching]",
        "**Genetic**: **xeroderma pigmentosum** (defective nucleotide excision repair, cancers in childhood), Gorlin syndrome (PTCH1), oculocutaneous albinism, familial melanoma (CDKN2A). [Standard teaching]",
        "**Other**: high-risk HPV (genital and nail-fold SCC), radiotherapy, PUVA, tar, hydrochlorothiazide (SCC), and smoking (lip SCC). [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "**UVB** makes cyclobutane pyrimidine dimers in DNA; unrepaired dimers leave typical C-to-T mutations, often in **TP53**. UVA adds oxidative damage and suppresses local immunity. [Standard teaching]",
        "**BCC** is driven by the **hedgehog pathway**: loss of **PTCH1** releases smoothened (SMO) and switches on GLI growth genes - the basis of **vismodegib and sonidegib**. [Standard teaching]",
        "**SCC is a stepwise disease**: sun-damaged clone, **actinic keratosis**, SCC in situ (**Bowen disease**), then invasive SCC with TP53, NOTCH and CDKN2A mutations. [Standard teaching]",
        "An individual actinic keratosis has a low yearly risk of invasion (well below 1%), but a patient with many lesions has a meaningful lifetime risk. [Standard teaching]",
        "**High mutation load** in SCC and sun-related melanoma creates many neoantigens, which explains the good response to **anti-PD-1 therapy**. [Standard teaching]",
        "**Melanoma** has a **radial growth phase** within the epidermis, when it is curable, then a **vertical growth phase** into the dermis with access to lymphatics - hence the value of thickness. [Standard teaching]",
        "**BRAF V600** mutation is found in about half of skin melanomas and is treatable with BRAF plus MEK inhibitors; **acral and mucosal melanoma** has fewer BRAF and more **KIT** mutations, with a lower mutation load. [Standard teaching]",
        "**Arsenic** impairs DNA repair and adds to ultraviolet damage, explaining many tumours decades after exposure stops. [Standard teaching]"
      ]
    },
    {
      heading: "Classification and staging",
      points: [
        "**BCC types**: nodular (commonest), pigmented (common in Indian skin), superficial (thin red plaque on trunk), **morphoeic or infiltrative** (scar-like, ill-defined, high recurrence) and ulcerated 'rodent ulcer'. [Standard teaching]",
        "**BCC 'easy-to-treat' versus 'difficult-to-treat'** is the European working classification, based on site, size, number, recurrence and patient factors. [EADO BCC 2023]",
        "**SCC precursors and variants**: actinic keratosis, Bowen disease, erythroplasia of Queyrat (glans), keratoacanthoma, verrucous carcinoma (sole, mouth, genitals). [Standard teaching]",
        "**High-risk SCC**: diameter over 2 cm, depth over 6 mm or beyond fat, poor differentiation, perineural invasion, ear or lip, scar or chronic ulcer, recurrence, immunosuppression. [Standard teaching]",
        "**Melanoma types**: superficial spreading (commonest worldwide), nodular (fast, vertical from the start), lentigo maligna (old, sun-damaged face), **acral lentiginous** (commonest in Indians), and amelanotic. [Standard teaching]",
        "**Breslow thickness** (mm, from the granular layer to the deepest tumour cell) is the strongest histological predictor and sets the T stage; **ulceration** is the second. [Standard teaching]",
        "**AJCC 8th edition T stage**: T1 up to 1.0 mm (**T1b is 0.8-1.0 mm or any ulcerated tumour under 0.8 mm**), T2 over 1-2 mm, T3 over 2-4 mm, T4 over 4 mm. [Standard teaching]",
        "**Overall stage**: I-II confined to skin, **III** regional nodes, satellites or in-transit deposits, **IV** distant spread (lung, liver, brain; raised LDH worsens stage). [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "Ask **how long and what has changed** in size, shape, colour or symptoms. Change is the most useful single clue to melanoma. [Standard teaching]",
        "**A sore that bleeds, crusts and never fully heals** for more than 4-6 weeks is skin cancer until biopsied. [Standard teaching]",
        "**BCC**: slow growth over years, painless pearly lump or ulcer on the upper face; patients often blame shaving or spectacles. [Standard teaching]",
        "**SCC**: growth over weeks to months, tender or painful, scaly or ulcerated lump on lower lip, ear, hand, leg or old scar. [Standard teaching]",
        "**Nodular and acral melanoma** may have no classic mole history. A 'bruise', 'wart', 'fungal nail' or 'corn' that does not respond to treatment is a common Indian presentation. [Standard teaching]",
        "Ask about **sun and work, burns, chronic ulcers, tube-well water, radiation, transplant, HIV and immunosuppressants**. [Standard teaching]",
        "Ask about previous skin cancer and family history of melanoma, pancreatic cancer or childhood skin cancer. [Standard teaching]",
        "**Systemic questions**: lump in groin or axilla, weight loss, cough, headache, seizures, bone pain. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "Examine the **whole skin in good light, including scalp, ears, eyelids, lips, genitals, palms, soles, toe webs and nails**. Compare with the patient's other moles. [Standard teaching]",
        "**BCC**: pearly papule with **rolled edge, telangiectasia** and central ulcer; stretching the skin makes the pearly border clearer. Brown-black specks in a shiny papule suggest pigmented BCC. [Standard teaching]",
        "**SCC**: indurated, scaly or ulcerated nodule with **raised everted edge**, bleeding easily, fixed when advanced. [Standard teaching]",
        "**ABCDE for melanoma**: **A**symmetry, **B**order irregular, **C**olour varied, **D**iameter over 6 mm, **E**volving. [Standard teaching]",
        "**EFG for nodular melanoma**: **E**levated, **F**irm, **G**rowing for more than a month - it often fails ABCD because it is symmetrical and uniform. [Standard teaching]",
        "**Ugly duckling sign**: one mole that looks different from all the others. [Standard teaching]",
        "**CUBED for foot and nail lesions**: **C**oloured, **U**ncertain diagnosis, **B**leeding, **E**nlarging, **D**elayed healing beyond 2 months. [Standard teaching]",
        "**Hutchinson sign**: pigment spreading onto the nail fold beside a dark nail streak suggests subungual melanoma; suspicion rises if the band is over 3 mm, irregular or a single digit in an adult. [Standard teaching]",
        "**Always feel the regional nodes**, look for satellite and in-transit nodules, and feel the liver. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Seborrhoeic keratosis**: stuck-on, waxy, warty plaque with horn cysts, usually multiple. Biopsy if single, inflamed or changing. [Standard teaching]",
        "**Benign naevus**: symmetrical, uniform and stable for years; new moles after 40-50 years deserve a closer look. [Standard teaching]",
        "**Pyogenic granuloma**: bleeding red nodule over days to weeks. It cannot be told from **amelanotic melanoma** by eye, so send every specimen for histology. [Standard teaching]",
        "**Subungual haematoma**: follows trauma, has a clear proximal edge and grows out with the nail; a melanoma streak does not. [Standard teaching]",
        "**Plantar wart or corn**: paring shows black dots or a clear core - see the Corns topic. Pigment or failure to heal needs biopsy. [Standard teaching]",
        "**Bowen disease** looks like a single fixed plaque of eczema, tinea or psoriasis that ignores treatment. [Standard teaching]",
        "**Lupus vulgaris, deep fungal infection and chronic ulcers** mimic SCC in India; send tissue for both histology and culture. [Standard teaching]",
        "**Dermatosis papulosa nigra** and **longitudinal melanonychia in several nails** are common benign findings in Indian skin. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Biopsy is the key test**. Do not treat with cryotherapy, cautery or creams without a diagnosis if cancer is possible. [Standard teaching]",
        "**Suspected melanoma**: **narrow full-thickness excision with about a 2 mm margin** and a cuff of fat, long axis along the limb. Avoid a superficial shave, which loses Breslow depth. [Standard teaching]",
        "**Large, facial or acral pigmented lesion**: full-thickness punch or incision from the thickest or darkest area is acceptable; a negative partial biopsy does not exclude melanoma. [Standard teaching]",
        "**Suspected BCC or SCC**: punch or incisional biopsy from the **indurated edge**, deep enough to show invasion; excise small lesions whole. [Standard teaching]",
        "**Dermoscopy**: BCC shows arborising vessels, blue-grey ovoid nests and leaf-like areas; acral melanoma shows a **parallel ridge pattern**, benign acral naevus a parallel furrow pattern. [Standard teaching]",
        "**Report must state**: type, Breslow thickness, ulceration, mitoses, margins, perineural and lymphovascular invasion, and differentiation for SCC. [Standard teaching]",
        "**Nodes**: ultrasound and fine-needle aspiration of any palpable node; **sentinel node biopsy** for staging clinically node-negative melanoma. [Standard teaching]",
        "**ESMO 2024** recommends sentinel node biopsy for clinically node-negative **T2a or higher (over 1.0 mm)**; European consensus also includes 0.8 mm or more with added risk factors. [ESMO 2024]",
        "**Imaging**: not needed for BCC or thin melanoma. CT or PET-CT, brain MRI and LDH for stage III-IV melanoma; CT or MRI for deep SCC or nerve symptoms. [Standard teaching]",
        "**Mutation tests**: BRAF V600 for stage III-IV melanoma, plus KIT in acral and mucosal disease. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD and primary care",
      points: [
        "**Decide in one visit**: clearly benign (reassure, photograph), uncertain (dermoscopy, review in 4-6 weeks or biopsy) or suspicious (biopsy or refer now). [Standard teaching]",
        "**Weighted 7-point checklist**: major features (**change in size, irregular shape, irregular colour**) 2 points each; minor (**7 mm or more, inflammation, oozing, change in sensation**) 1 point each. **Refer urgently at 3 or more**. [NICE NG12]",
        "**Do not wait** on a firm growing nodule or an amelanotic lump, whatever the score. [Standard teaching]",
        "**Actinic keratosis, few lesions**: cryotherapy with liquid nitrogen, single freeze of about 5-10 seconds. Biopsy if thick, tender or indurated. [Standard teaching]",
        "**Actinic keratosis, field change**: **5-fluorouracil 5% cream twice daily for 2-4 weeks**. Warn that brisk redness and crusting are expected. [Standard teaching]",
        "**Superficial BCC (biopsy proven, low-risk site)**: **imiquimod 5% cream once daily, 5 days a week for 6 weeks**. Cure rates are lower than with surgery. [Standard teaching]",
        "**Bowen disease**: 5-fluorouracil 5% twice daily for 3-6 weeks, cryotherapy, curettage or excision; avoid freezing on a poorly perfused shin. [Standard teaching]",
        "**Do not use** topical therapy for nodular or morphoeic BCC, invasive SCC or any pigmented lesion of doubt. [Standard teaching]",
        "**While awaiting surgery**: treat infection, control bleeding with pressure, record size and photograph, and stop hydrochlorothiazide if another drug suits. [Standard teaching]"
      ]
    },
    {
      heading: "Definitive treatment",
      points: [
        "**BCC: complete surgical excision is first line**, usually with a 3-5 mm margin for small well-defined low-risk tumours. [EADO BCC 2023 for surgery as first line]",
        "**Micrographically controlled (Mohs) surgery** is recommended for high-risk and recurrent BCC and for critical facial sites. [EADO BCC 2023]",
        "**Advanced BCC**: hedgehog inhibitor (**vismodegib 150 mg orally daily** or sonidegib); **cemiplimab** second line after progression or intolerance. [EADO BCC 2023 for sequence]",
        "**SCC**: excision with about 4-6 mm margin for low-risk and wider (6-10 mm) or micrographic control for high-risk tumours; therapeutic node dissection for proven nodes. [Standard teaching]",
        "**SCC radiotherapy**: for patients unfit for surgery, and after surgery for perineural invasion, positive margins or node disease. Avoid in xeroderma pigmentosum. [Standard teaching]",
        "**Unresectable SCC**: anti-PD-1 therapy, cemiplimab **350 mg IV every 3 weeks**, is preferred to chemotherapy where affordable. [Standard teaching]",
        "**Melanoma wide excision margins**: **0.5 cm in situ, 1 cm for 2 mm or less, 2 cm for over 2 mm**. [ESMO 2024] Some guidelines allow 1-2 cm for tumours of 1-2 mm. [Standard teaching]",
        "**Positive sentinel node**: completion node dissection is no longer routine for most patients; use ultrasound surveillance and consider systemic therapy. [Alberta melanoma guideline 2026]",
        "**Resectable stage III melanoma**: **neoadjuvant immunotherapy** then surgery gives better event-free survival than surgery first. [NADINA and SWOG S1801 trials]",
        "**Stage IV melanoma**: nivolumab with ipilimumab or relatlimab, or anti-PD-1 alone; BRAF plus MEK inhibitors (dabrafenib 150 mg twice daily with trametinib 2 mg daily) if BRAF V600 mutated. [Standard teaching]"
      ]
    },
    {
      heading: "Inpatient and emergency care",
      points: [
        "**Admit** for major bleeding from a fungating tumour, deep infection or sepsis, maggot infestation, airway or orbital threat, or planned wide excision with graft. [Standard teaching]",
        "**Bleeding tumour**: direct pressure with adrenaline-soaked (1:1000) gauze, tranexamic acid-soaked gauze, then haemostatic radiotherapy or surgery. [Standard teaching]",
        "**Fungating malodorous ulcer**: metronidazole 0.75-0.8% gel, charcoal or non-adherent dressing, oral morphine by the pain ladder. [Standard teaching]",
        "**Brain metastasis with headache or seizure**: dexamethasone 8-16 mg/day, antiseizure drug if seizure has occurred, urgent MRI and oncology review. [Standard teaching]",
        "**Spinal cord compression** (back pain, weak legs): dexamethasone 16 mg/day and same-day MRI. [Standard teaching]",
        "**Immune checkpoint inhibitor toxicity** can present to you: diarrhoea (colitis), breathlessness (pneumonitis), jaundice, thyroid or adrenal failure, new type 1 diabetes. Stop the drug, call oncology, and start **prednisolone 1-2 mg/kg/day** for severe reactions. [Standard teaching]",
        "**After flap or graft**: check colour and seroma, elevate the limb, and restart walking as the surgeon advises. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**Elderly and frail**: balance benefit and life expectancy; a small asymptomatic BCC may be observed or irradiated, but SCC and melanoma still need treatment. [Standard teaching]",
        "**Pregnancy**: biopsy and excise under lidocaine without delay. Avoid 5-fluorouracil, imiquimod for non-urgent use, hedgehog inhibitors and immunotherapy; pregnancy does not by itself worsen melanoma prognosis. [Standard teaching]",
        "**Hedgehog inhibitors** are highly teratogenic: strict contraception for women, and condoms for men on treatment. [Standard teaching]",
        "**Children**: melanoma is rare; skin cancer in a child means **xeroderma pigmentosum** until excluded. Start total ultraviolet protection, vitamin D and eye care. [Standard teaching]",
        "**Albinism**: SCC in young adults; sun protection from infancy and 6-monthly skin checks. [Standard teaching]",
        "**Transplant recipients**: yearly to 6-monthly full skin examination, low threshold for biopsy, and discuss a change to an mTOR inhibitor with the transplant team. [Standard teaching]",
        "**Arsenic-endemic area**: test and change the water source, examine the whole family, and biopsy fissured or enlarging keratoses. [Standard teaching]",
        "**District hospital without a dermatologist**: send a full-thickness excision or punch in formalin with a clear clinical note and photograph by teleconsultation. [Standard teaching]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**BCC**: excellent prognosis; five-year cure of about 95% or more after complete excision. Neglected tumours destroy nose, eyelid, orbit and skull. [Standard teaching]",
        "**After one BCC**, a second develops within 5 years in roughly 40% of fair-skinned patients. [Standard teaching]",
        "**SCC**: about 95% cure for low-risk tumours. Nodal disease falls to roughly 50% or less five-year survival, and Marjolin ulcer behaves aggressively. [Standard teaching]",
        "**Melanoma by thickness**: ten-year survival is above 95% for tumours of 1 mm or less but nearer 75% for those over 4 mm without nodal disease in Western registries. [Standard teaching]",
        "**Indian melanoma patients do worse** mainly because of late presentation, acral site and thick or node-positive tumours. [Standard teaching]",
        "**Metastatic melanoma** is no longer uniformly fatal: around half of patients given combined checkpoint inhibitors in trials survive 5 years or longer. [Standard teaching]",
        "**Treatment harms**: scarring, nerve injury, lymphoedema, radiation dermatitis, immune-related endocrine failure and high treatment cost. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up and prevention",
      points: [
        "**Urgent referral (within 2 weeks)**: checklist score 3 or more, suspected nodular or amelanotic melanoma, dark nail streak with Hutchinson sign, suspected SCC. [NICE NG12]",
        "**Suspected BCC**: routine referral is acceptable, but urgent if delay could matter, such as near the eye, nose or ear. [NICE NG12]",
        "**After BCC**: teach self-examination; review yearly if multiple or high risk. [Standard teaching]",
        "**After SCC**: skin and node check every 3-6 months for 2 years, then 6-12 monthly to 5 years, because most recurrences are early. [Standard teaching]",
        "**After melanoma**: skin and node examination every 3-6 months for the first 2-3 years for stage IB and above, with imaging for stage III; yearly skin check for life. [Standard teaching]",
        "**Sun protection**: shade between 10 am and 4 pm, hat, full sleeves, sunglasses, and broad-spectrum **SPF 30 or more** every 2 hours for high-risk people. Routine sunscreen has less value in darker skin than early recognition. [Standard teaching]",
        "**Self-examination monthly**, including soles, nails and scalp, with help from family. [Standard teaching]",
        "**Nicotinamide 500 mg twice daily**: in 33,822 US veterans with previous skin cancer it was linked to a **14% lower** risk of new cancers, and 54% lower when started after the first cancer. This is observational evidence. [JAMA Dermatol 2025]",
        "**Programme link**: NP-NCD screens oral, breast and cervical cancer, not skin, so skin checks are opportunistic. PM-JAY covers many cancer surgery packages; safe water schemes address arsenic. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**October 2025**: FDA approved **adjuvant cemiplimab** for cutaneous SCC at high risk of recurrence after surgery and radiation. In C-POST (415 patients) recurrence or death fell by **68%**. [FDA 2025]",
        "**C-POST schedule**: 350 mg IV every 3 weeks for 12 weeks, then 700 mg every 6 weeks. [C-POST trial]",
        "**ESMO 2024 melanoma guideline**: margins 0.5, 1 and 2 cm; sentinel node biopsy for tumours over 1 mm. [ESMO 2024]",
        "**Neoadjuvant immunotherapy** has become a standard approach for resectable stage III melanoma after NADINA and S1801. [ASCO Post, ESMO 2024 report]",
        "**EADO BCC update 2023**: easy- versus difficult-to-treat classes, surgery first, hedgehog inhibitor, then anti-PD-1. [EADO BCC 2023]",
        "**Nicotinamide 2025 cohort** supports early use after a first keratinocyte cancer, but showed no clear overall benefit in transplant recipients. [JAMA Dermatol 2025]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic long question**: 'Approach to a pigmented lesion on the sole' - ABCDE and CUBED, dermoscopy, full-thickness biopsy, Breslow, margins, nodes, referral. [Standard teaching]",
        "**Classic short notes**: rodent ulcer, Marjolin ulcer, ABCDE of melanoma, premalignant skin lesions, arsenic and skin. [Standard teaching]",
        "**Edge spotter**: rolled = BCC, everted = SCC, undermined = tuberculosis, punched-out = trophic or arterial, sloping = healing or venous. [Standard teaching]",
        "**Common mistake**: treating a non-healing toe-web or nail lesion as fungus for months without KOH or biopsy. [Standard teaching]",
        "**Common mistake**: shave or partial biopsy of a small suspected melanoma, which loses the depth. [Standard teaching]",
        "**Viva**: single most important prognostic factor in localised melanoma? Breslow thickness, followed by ulceration. [Standard teaching]",
        "**Viva**: name premalignant conditions - actinic keratosis, Bowen disease, arsenic keratosis, chronic scar or ulcer, xeroderma pigmentosum, dysplastic naevus. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "BCC, SCC and melanoma compared",
      columns: [
        "Feature",
        "BCC",
        "SCC",
        "Melanoma"
      ],
      rows: [
        [
          "Cell of origin",
          "Basal keratinocyte",
          "Spinous keratinocyte",
          "Melanocyte"
        ],
        [
          "Typical site",
          "Upper face, nose, inner canthus",
          "Lower lip, ear, hand, scar, leg",
          "Sole, palm, nail in Indians; back and leg in fair skin"
        ],
        [
          "Look",
          "Pearly papule, rolled edge, telangiectasia",
          "Indurated scaly or ulcerated nodule, everted edge",
          "Asymmetrical, irregular, multicoloured, changing"
        ],
        [
          "Speed",
          "Years",
          "Weeks to months",
          "Months; nodular type weeks"
        ],
        [
          "Spread",
          "Local; metastasis very rare",
          "Nodes in about 2-5%",
          "Nodes, lung, liver, brain"
        ],
        [
          "Key pathway",
          "PTCH1, hedgehog",
          "TP53, NOTCH",
          "BRAF, NRAS, KIT"
        ],
        [
          "First treatment",
          "Excision or Mohs",
          "Excision; node check",
          "Wide excision by Breslow thickness"
        ]
      ]
    },
    {
      heading: "Weighted 7-point checklist and ABCDE",
      columns: [
        "Tool",
        "Item",
        "Score or meaning"
      ],
      rows: [
        [
          "7-point major",
          "Change in size",
          "2"
        ],
        [
          "7-point major",
          "Irregular shape",
          "2"
        ],
        [
          "7-point major",
          "Irregular colour",
          "2"
        ],
        [
          "7-point minor",
          "Diameter 7 mm or more",
          "1"
        ],
        [
          "7-point minor",
          "Inflammation, oozing or altered sensation",
          "1 each"
        ],
        [
          "Action",
          "Total 3 or more",
          "Urgent referral"
        ],
        [
          "ABCDE",
          "Asymmetry, Border, Colour, Diameter over 6 mm, Evolving",
          "Any strong feature, above all evolving: biopsy or refer"
        ]
      ]
    },
    {
      heading: "Melanoma: T stage, margin and sentinel node",
      columns: [
        "Breslow thickness",
        "AJCC 8 T stage",
        "Excision margin (ESMO 2024)",
        "Sentinel node biopsy"
      ],
      rows: [
        [
          "In situ",
          "Tis",
          "0.5 cm",
          "No"
        ],
        [
          "Under 0.8 mm, no ulcer",
          "T1a",
          "1 cm",
          "Usually no"
        ],
        [
          "0.8-1.0 mm, or thinner with ulcer",
          "T1b",
          "1 cm",
          "Discuss"
        ],
        [
          "Over 1.0-2.0 mm",
          "T2",
          "1 cm",
          "Yes"
        ],
        [
          "Over 2.0-4.0 mm",
          "T3",
          "2 cm",
          "Yes"
        ],
        [
          "Over 4.0 mm",
          "T4",
          "2 cm",
          "Yes"
        ]
      ]
    },
    {
      heading: "Look-alikes and the clue that separates them",
      columns: [
        "Lesion",
        "Clue",
        "Do"
      ],
      rows: [
        [
          "Seborrhoeic keratosis",
          "Stuck-on, waxy, horn cysts",
          "Reassure; biopsy if atypical"
        ],
        [
          "Pyogenic granuloma",
          "Rapid, bleeding, after minor injury",
          "Remove and send for histology"
        ],
        [
          "Subungual haematoma",
          "Trauma, grows out with nail",
          "Mark and recheck in 4-6 weeks"
        ],
        [
          "Bowen disease",
          "Single fixed scaly plaque",
          "Biopsy"
        ],
        [
          "Keratoacanthoma",
          "Dome with keratin plug, weeks",
          "Excise as SCC"
        ],
        [
          "Lupus vulgaris",
          "Apple-jelly nodules, years",
          "Histology and TB tests"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "5-fluorouracil 5% cream",
          "Topical twice daily",
          "Actinic keratosis 2-4 weeks; Bowen disease 3-6 weeks",
          "Erosion, redness; avoid in pregnancy"
        ],
        [
          "Imiquimod 5% cream",
          "Topical at night, 5 days a week",
          "6 weeks for superficial BCC",
          "Local reaction, flu-like illness"
        ],
        [
          "Nicotinamide",
          "500 mg oral twice daily",
          "Long term in high-risk patients",
          "Nausea; do not confuse with nicotinic acid"
        ],
        [
          "Vismodegib",
          "150 mg oral daily",
          "Until progression or intolerance",
          "Cramps, hair and taste loss; teratogenic"
        ],
        [
          "Cemiplimab",
          "350 mg IV every 3 weeks",
          "Advanced disease: until progression",
          "Immune colitis, pneumonitis, endocrine failure"
        ],
        [
          "Dabrafenib plus trametinib",
          "150 mg twice daily plus 2 mg daily oral",
          "BRAF V600 mutated melanoma",
          "Fever, rash, cardiomyopathy, uveitis"
        ],
        [
          "Metronidazole gel 0.75-0.8%",
          "Topical once or twice daily",
          "While malodour persists",
          "Local irritation"
        ]
      ]
    }
  ],
  redFlags: [
    "Changing, bleeding or multicoloured pigmented lesion",
    "Firm nodule growing for more than a month, pigmented or not",
    "Dark nail streak with pigment on the nail fold",
    "New growth, bleeding or everted edge in an old burn scar or chronic ulcer",
    "Any skin ulcer that has not healed in 4-6 weeks of correct care",
    "Enlarged hard regional node with a skin lesion",
    "Lesion close to the eye, nose, lip or ear, or with numbness or facial weakness (nerve invasion)",
    "Skin cancer in a child, or many tumours in a transplant recipient"
  ],
  pearls: [
    "In India, look at the soles: acral is the commonest melanoma subtype.",
    "Rolled edge BCC, everted edge SCC, undermined edge TB.",
    "E for Evolving is the most useful letter of ABCDE.",
    "EFG - Elevated, Firm, Growing - catches the nodular melanoma that ABCD misses.",
    "Breslow, not Clark, decides margin and stage.",
    "A Marjolin ulcer has an everted edge in an old scar; biopsy several points of the edge.",
    "Many keratoses on covered skin plus rain-drop pigmentation means arsenic: ask about the tube-well.",
    "No histology, no diagnosis: send every excised lesion to the laboratory.",
    "Skin cancer in a sun-sensitive child is xeroderma pigmentosum until excluded."
  ],
  mcqs: [
    {
      id: "dermatology-skin-cancers-q1",
      stem: "A 58-year-old farmer has an irregular black patch on the sole, slowly enlarging for a year. What is the best next step?",
      options: [
        "Salicylic acid plaster for 4 weeks",
        "Shave biopsy of the surface",
        "Cryotherapy in two sessions",
        "Full-thickness biopsy and urgent referral"
      ],
      answer: 3,
      explanation: "An enlarging pigmented lesion of the sole is acral melanoma until excluded, so full-depth tissue is needed to measure Breslow thickness. A shave may cut through the tumour, and salicylic acid or cryotherapy delays diagnosis and destroys evidence.",
      difficulty: "easy"
    },
    {
      id: "dermatology-skin-cancers-q2",
      stem: "Which feature is the strongest histological predictor of outcome in localised cutaneous melanoma?",
      options: [
        "Clark level",
        "Breslow thickness",
        "Tumour diameter",
        "Degree of pigmentation"
      ],
      answer: 1,
      explanation: "Breslow thickness in millimetres sets the T stage, the surgical margin and the need for sentinel node biopsy, with ulceration next in importance. Clark level is no longer used for staging, and diameter and pigmentation do not predict survival reliably.",
      difficulty: "easy"
    },
    {
      id: "dermatology-skin-cancers-q3",
      stem: "A pearly papule with a rolled edge and telangiectasia near the inner canthus is biopsied. Which pathway is typically activated?",
      options: [
        "Hedgehog signalling through loss of PTCH1",
        "BRAF V600 signalling",
        "HER2 amplification",
        "JAK-STAT signalling"
      ],
      answer: 0,
      explanation: "The lesion is a basal cell carcinoma, driven by PTCH1 loss and hedgehog activation, which vismodegib blocks. BRAF V600 mutation is typical of melanoma, HER2 of some breast cancers, and JAK-STAT signalling of inflammatory skin disease.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-skin-cancers-q4",
      stem: "A pigmented lesion has changed in size and measures 8 mm. It is regular in shape and colour, with no other features. On the weighted 7-point checklist, what follows?",
      options: [
        "Score 1, so reassure",
        "Score 2, so review in a year",
        "Score 3, so refer urgently",
        "Score 4, so give topical therapy"
      ],
      answer: 2,
      explanation: "Change in size is a major feature worth 2 points, and a diameter of 7 mm or more is a minor feature worth 1, giving 3, the threshold for urgent referral. Reassurance or yearly review would miss a possible melanoma, and topical therapy is never given to an undiagnosed pigmented lesion.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-skin-cancers-q5",
      stem: "Excision biopsy shows melanoma with Breslow thickness 2.6 mm and no palpable nodes. Under ESMO 2024 advice, which plan fits?",
      options: [
        "1 cm margin and no nodal staging",
        "2 cm margin with sentinel node biopsy",
        "2 cm margin with routine complete node dissection",
        "5 cm margin with radiotherapy"
      ],
      answer: 1,
      explanation: "Tumours over 2 mm need a 2 cm margin, and sentinel node biopsy is advised for clinically node-negative tumours over 1 mm. A 1 cm margin suits tumours of 2 mm or less, routine complete dissection adds morbidity without survival benefit, and 5 cm margins are obsolete.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "dermatology-skin-cancers-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 60-year-old farmer has a black lesion on the sole that has grown over 8 months. (a) How will you assess it? (b) What is the differential diagnosis? (c) How will you confirm and stage it? (d) Outline treatment and follow-up.",
      openingLines: [
        "An enlarging pigmented lesion on the sole of an Indian adult is acral lentiginous melanoma until histology proves otherwise.",
        "Early full-thickness biopsy matters because prognosis and surgery depend on Breslow thickness."
      ],
      answer: [
        {
          heading: "Assessment (3 marks)",
          points: [
            "History of change, bleeding, trauma, treatment used, family history.",
            "ABCDE, ugly duckling, CUBED for the foot, weighted 7-point checklist (3 or more: urgent).",
            "Examine whole skin, nails, satellites and inguinal nodes; dermoscopy for parallel ridge pattern."
          ]
        },
        {
          heading: "Differential (1 mark)",
          points: [
            "Naevus, plantar wart, corn, haematoma, tinea nigra, pigmented BCC, pyogenic granuloma."
          ]
        },
        {
          heading: "Confirmation and staging (3 marks)",
          points: [
            "Narrow full-thickness excision with 2 mm margin, or punch from the thickest area if large.",
            "Report Breslow thickness, ulceration, mitoses, margins.",
            "AJCC 8 stage; sentinel node biopsy if over 1 mm; CT or PET-CT, LDH and brain MRI in stage III-IV; BRAF and KIT."
          ]
        },
        {
          heading: "Treatment (2 marks)",
          points: [
            "Wide excision: 0.5 cm in situ, 1 cm up to 2 mm, 2 cm above 2 mm.",
            "Neoadjuvant immunotherapy for resectable stage III; checkpoint or BRAF plus MEK inhibitors in stage IV."
          ]
        },
        {
          heading: "Follow-up and prevention (1 mark)",
          points: [
            "Skin and nodes every 3-6 months at first, then yearly for life.",
            "Monthly self-check of soles and nails; examine relatives if familial."
          ]
        }
      ],
      mustDraw: [
        "Table: Breslow thickness, T stage and margin",
        "Flow: pigmented lesion to biopsy to staging"
      ],
      markSplit: [
        {
          part: "Assessment",
          marks: 3
        },
        {
          part: "Differential",
          marks: 1
        },
        {
          part: "Confirmation and staging",
          marks: 3
        },
        {
          part: "Treatment",
          marks: 2
        },
        {
          part: "Follow-up",
          marks: 1
        }
      ],
      keywords: [
        "ABCDE",
        "acral lentiginous melanoma",
        "Breslow thickness",
        "sentinel node",
        "excision margin",
        "Hutchinson sign"
      ]
    },
    {
      id: "dermatology-skin-cancers-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Write a short note on premalignant skin lesions and Marjolin ulcer.",
      openingLines: [
        "Premalignant skin lesions are conditions with an increased risk of invasive cancer, mostly squamous cell carcinoma.",
        "Marjolin ulcer is a carcinoma, usually squamous, arising in a chronic scar, sinus or ulcer."
      ],
      answer: [
        {
          heading: "Premalignant lesions (2 marks)",
          points: [
            "Actinic keratosis, Bowen disease, erythroplasia of Queyrat, arsenic keratosis.",
            "Xeroderma pigmentosum, albinism, chronic radiation skin, atypical naevus."
          ]
        },
        {
          heading: "Marjolin ulcer (2 marks)",
          points: [
            "Burn scar, osteomyelitis sinus, venous or trophic ulcer; latency often decades.",
            "Everted edge, bleeding, foul discharge; painless until deep; nodes may be involved late.",
            "Biopsy from several points; wide excision with graft or amputation."
          ]
        },
        {
          heading: "Prevention (1 mark)",
          points: [
            "Early grafting of burns, treat chronic ulcers, safe water, sun protection, early biopsy."
          ]
        }
      ],
      mustDraw: [
        "Table: ulcer edge types and causes"
      ],
      markSplit: [
        {
          part: "Premalignant lesions",
          marks: 2
        },
        {
          part: "Marjolin ulcer",
          marks: 2
        },
        {
          part: "Prevention",
          marks: 1
        }
      ],
      keywords: [
        "actinic keratosis",
        "Bowen disease",
        "arsenic",
        "burn scar",
        "everted edge",
        "biopsy"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 (cancer of the skin)",
    "Rook's Textbook of Dermatology, 10th edition, 2024",
    "IADVL Textbook of Dermatology, 5th edition, 2022",
    "ESMO Clinical Practice Guideline: cutaneous melanoma, 2024",
    "European consensus-based interdisciplinary guideline for basal cell carcinoma, update 2023 (EADO), European Journal of Cancer",
    "NICE NG12, Suspected cancer: recognition and referral",
    "AJCC Cancer Staging Manual, 8th edition",
    "Breglio K et al., Nicotinamide for Skin Cancer Chemoprevention, JAMA Dermatology, 2025"
  ]
});

topics.push({
  id: "dermatology-hyperhidrosis",
  title: "Hyperhidrosis and Bromhidrosis",
  oneLiner: "**Hyperhidrosis** is sweating beyond what is needed to control body temperature; the **primary** form is focal, symmetrical, starts before 25 years and **stops during sleep**, while **secondary** sweating is usually generalised, often **nocturnal** and points to a disease or drug. **Bromhidrosis** is offensive body odour from bacterial breakdown of sweat. Treatment starts with **topical aluminium chloride 20% at night**, then **iontophoresis** for palms and soles, botulinum toxin or oral anticholinergics.",
  frequency: "less-common",
  keywords: [
    "excessive sweating",
    "palmar hyperhidrosis",
    "axillary hyperhidrosis",
    "plantar hyperhidrosis",
    "night sweats",
    "aluminium chloride hexahydrate",
    "iontophoresis",
    "botulinum toxin",
    "glycopyrronium",
    "glycopyrrolate",
    "sofpironium",
    "oxybutynin",
    "propantheline",
    "sympathectomy",
    "compensatory sweating",
    "HDSS",
    "starch iodine test",
    "bromhidrosis",
    "body odour",
    "pitted keratolysis"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Hyperhidrosis**: sweating in excess of the need for heat loss. In practice it means sweating that **interferes with daily life**; no laboratory cut-off is needed. [Standard teaching]",
        "**Primary (idiopathic) focal hyperhidrosis** affects axillae, palms, soles or the face and scalp in an otherwise healthy person. [Standard teaching]",
        "**Secondary hyperhidrosis** is due to a disease, drug or nerve lesion and is usually generalised, although nerve lesions give focal or one-sided sweating. [Standard teaching]",
        "**Bromhidrosis** is chronic, offensive body odour; **chromhidrosis** is coloured sweat; **anhidrosis** is absence of sweat and carries a risk of heat stroke. [Standard teaching]",
        "**Indian clinic data**: 17.9% (149 of 832) of dermatology outpatients in one study had hyperhidrosis and about 74% of them had the primary type. This is a clinic figure, not a community prevalence. [Indian outpatient study]",
        "Primary disease affects both sexes equally; palmoplantar sweating starts in childhood and axillary sweating after puberty. [Standard teaching]",
        "**Under-reported**: only 10.2% of the same outpatients volunteered the complaint, so ask directly when you see wet hands or stained clothes. [Indian outpatient study]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Primary**: family history in up to half or more of patients, probably autosomal dominant with variable penetrance. Heat, emotion and spicy food are triggers, not causes. [Standard teaching]",
        "**Endocrine and metabolic**: hyperthyroidism, **hypoglycaemia**, phaeochromocytoma, acromegaly, menopause, obesity, pregnancy. [Standard teaching]",
        "**Infection**: **tuberculosis**, malaria, brucellosis, infective endocarditis, HIV and abscess. [Standard teaching]",
        "**Malignancy**: lymphoma (drenching night sweats), carcinoid, leukaemia. [Standard teaching]",
        "**Drugs**: SSRIs and SNRIs, tricyclics, opioids, insulin and sulfonylureas (through hypoglycaemia), cholinesterase inhibitors, antipyretics, steroids and tamoxifen; also **alcohol or opioid withdrawal**. [Standard teaching]",
        "**Neurological**: diabetic gustatory sweating, **Frey syndrome** after parotid surgery, stroke, Parkinson disease, spinal cord injury with autonomic dysreflexia. [Standard teaching]",
        "**Acute cold sweat** signals danger: myocardial infarction, shock, hypoglycaemia, **organophosphate poisoning**. [Standard teaching]",
        "**Bromhidrosis**: poor drying, obesity, tight synthetic clothes, closed shoes, diabetes, intertrigo, erythrasma and trichomycosis; foods such as garlic, onion and alcohol add to it. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "**Eccrine glands** (2-4 million, densest on palms, soles and forehead, also in axillae) make watery sweat for cooling; they are present from birth. [Standard teaching]",
        "Eccrine glands are supplied by **sympathetic fibres that release acetylcholine** acting on **M3 muscarinic receptors** - the reason anticholinergics and botulinum toxin work and beta agonists do not. [Standard teaching]",
        "**Apocrine glands** (axilla, groin, areola) open into hair follicles, start at puberty and make a small amount of oily, odourless secretion. [Standard teaching]",
        "**In primary disease the glands are normal in number and structure**. The fault is an over-reactive central (hypothalamic and cortical) sympathetic drive to emotion. [Standard teaching]",
        "Emotional sweating of palms and soles disappears in **sleep**, when cortical drive falls; disease-driven sweating does not. [Standard teaching]",
        "**Aluminium salts** precipitate with sweat protein and form a **plug in the sweat duct**; the gland behind it reduces output, but the effect is lost as skin renews. [Standard teaching]",
        "**Botulinum toxin A** cleaves SNAP-25 and blocks acetylcholine release until nerve endings recover, usually 4-9 months in the axilla. [Standard teaching]",
        "**Odour**: Corynebacterium and Staphylococcus species convert apocrine secretion to volatile acids and thioalcohols; on soles, bacteria degrade wet keratin and leucine to **isovaleric acid**, the cheesy smell. [Standard teaching]"
      ]
    },
    {
      heading: "Classification and severity",
      points: [
        "**By extent**: focal, regional or generalised. **By cause**: primary or secondary. State both. [Standard teaching]",
        "**Primary focal criteria**: visible excess focal sweating for **at least 6 months** without cause, plus **2 or more** of: bilateral and symmetrical, impairs daily activity, at least one episode a week, onset before 25 years, family history, stops in sleep. [Standard teaching]",
        "**Hyperhidrosis Disease Severity Scale (HDSS)**: 1 never noticeable; 2 tolerable, sometimes interferes; 3 barely tolerable, frequently interferes; 4 intolerable, always interferes. [Standard teaching]",
        "**HDSS 1-2 is mild to moderate; HDSS 3-4 is severe**. A fall of 1 point is about a 50% reduction in sweat, and 2 points about 80%. [Standard teaching]",
        "**Gravimetry** (weighing filter paper after 5 minutes) is a research tool; axillary sweat above 50 mg in 5 minutes is a common trial entry level. [Standard teaching]",
        "**Bromhidrosis** is divided into **apocrine** (axillary, after puberty) and **eccrine** (plantar or intertriginous, any age). [Standard teaching]",
        "**Quality of life**: use the Dermatology Life Quality Index if severity and appearance do not match. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "Ask **where, when, since when, how often and what sets it off**. Wet palms since school with dry nights is primary. [Standard teaching]",
        "**Ask about sleep**: waking with soaked clothes or sheets is a different problem and needs a search for TB, lymphoma, endocrine disease, menopause and drugs. [Standard teaching]",
        "**Function**: smudged exam papers, slipping tools, wet phone and biometric failure, avoided handshakes, several shirt changes a day. [Standard teaching]",
        "**Occupational risk**: electricians, drivers, metal and glass workers and data-entry staff may be unsafe or lose work. [Standard teaching]",
        "**Red-flag symptoms**: fever, weight loss, cough, palpitations, headache spells, heat intolerance, lumps, and sweating relieved by sugar. [Standard teaching]",
        "**Drug and substance history**, with dates in relation to the sweating; include herbal products and alcohol. [Standard teaching]",
        "**Odour**: ask who notices it. If only the patient smells it, consider **olfactory reference disorder**; a fishy smell since childhood suggests trimethylaminuria. [Standard teaching]",
        "**Mood**: ask about social anxiety and depression, which may follow the sweating or make it worse. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Look and touch**: beads of sweat on palms, soles and axillae, maceration, stained clothes. A dry patient in a cool room does not exclude the disease. [Standard teaching]",
        "**Symmetry**: one-sided or patchy sweating suggests a nerve, spinal or chest lesion - examine for **Horner syndrome** and a Pancoast tumour. [Standard teaching]",
        "**General**: temperature, pulse, blood pressure (including postural), weight, tremor, goitre, eye signs, lymph nodes, spleen, chest and heart murmur. [Standard teaching]",
        "**Skin complications**: tinea pedis, intertrigo, warts, contact dermatitis from antiperspirant or footwear. [Standard teaching]",
        "**Pitted keratolysis**: small punched-out pits on weight-bearing soles with strong odour, in people wearing closed shoes or boots. [Standard teaching]",
        "**Axilla with odour**: yellow or black nodules on hair shafts are **trichomycosis axillaris**; coral-red Wood's lamp fluorescence of a brown patch is **erythrasma**. [Standard teaching]",
        "**Minor starch-iodine test**: paint iodine, dry, dust starch; sweat turns it **blue-black** and maps the area for botulinum toxin. Avoid in iodine allergy. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Primary versus secondary** is the main decision: age at onset, symmetry, sleep and systemic symptoms separate them. [Standard teaching]",
        "**Anxiety or panic disorder**: episodes with palpitations, fear and breathlessness; the two often coexist. [Standard teaching]",
        "**Menopausal flushes**: sudden heat of face and chest for 1-5 minutes, then sweating, often at night, with menstrual change. [Standard teaching]",
        "**Phaeochromocytoma**: triad of episodic headache, palpitations and sweating, with hypertension. [Standard teaching]",
        "**Hypoglycaemia**: sweating, tremor and hunger in a person on insulin or sulfonylurea; check a glucose at once. [Standard teaching]",
        "**Hyperthyroidism**: constant warmth and moist skin with weight loss, tremor and tachycardia. [Standard teaching]",
        "**Gustatory sweating** over the cheek after parotid surgery is Frey syndrome; both sides of the face in long-standing diabetes means autonomic neuropathy. [Standard teaching]",
        "**Odour without excess sweat**: erythrasma, hidradenitis, vaginitis, incontinence, dental disease, nasal foreign body in a child, or metabolic disease. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Typical primary focal hyperhidrosis needs no laboratory test**. Record the criteria, HDSS and impact. [Standard teaching]",
        "**If generalised, nocturnal, late-onset or one-sided**: CBC, ESR or CRP, **glucose or HbA1c, TSH**, creatinine, liver tests, HIV test and **chest X-ray**. [Standard teaching]",
        "**Night sweats with cough or weight loss**: sputum NAAT (CBNAAT or Truenat) for TB under NTEP. [Standard teaching]",
        "**Fever**: malaria test, blood cultures if endocarditis or enteric fever is possible, and Brucella serology with animal contact. [Standard teaching]",
        "**Paroxysmal with hypertension**: plasma free or 24-hour urinary fractionated **metanephrines**. [Standard teaching]",
        "**Lymph nodes or splenomegaly**: node biopsy (excision or core), not repeated antibiotics. [Standard teaching]",
        "**Skin tests**: KOH mount for scaling feet or folds, Wood's lamp for erythrasma, starch-iodine for mapping. [Standard teaching]",
        "**Follow-up measure**: repeat HDSS after 4 weeks of each treatment; laboratory monitoring is not needed for topical drugs. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD and primary care",
      points: [
        "**Explain**: a real, common over-activity of sweat nerves; not dirt, not weakness and not an infection. [Standard teaching]",
        "**General measures**: loose cotton or moisture-wicking clothes, spare socks, leather or open footwear, absorbent insoles, less caffeine, alcohol and spicy food if they trigger it. [Standard teaching]",
        "**Antiperspirant is not deodorant**: antiperspirant blocks sweat, deodorant only masks smell or lowers bacteria. [Standard teaching]",
        "**First line - aluminium chloride hexahydrate 20%** (10-15% if sensitive skin; up to 30% on soles): apply at **night to completely dry, unbroken skin**, wash off in the morning. [Standard teaching]",
        "**Schedule**: nightly until control, usually 1-2 weeks, then once or twice weekly. Do not apply within 24-48 hours of shaving or just after a bath. [Standard teaching]",
        "**Irritation** comes from hydrochloric acid formed with moisture: dry with a cool hair dryer, reduce frequency, and use hydrocortisone 1% cream for a few mornings. [Standard teaching]",
        "**Review at 4 weeks**. Failure means correct use for a month without benefit, so check technique before moving up. [Standard teaching]",
        "**Bromhidrosis**: wash twice daily with antibacterial soap or **benzoyl peroxide 5% wash**, dry well, trim axillary hair, change clothes daily, and add aluminium chloride at night. [Standard teaching]",
        "**Pitted keratolysis or persistent odour**: **clindamycin 1% twice daily for 2-4 weeks**, with foot drying and sock changes; erythrasma responds to topical clindamycin or fusidic acid. [Standard teaching]",
        "**Topical anticholinergics** where available: glycopyrronium or sofpironium for the axilla. Wash hands after use; contact with the eye dilates the pupil. [Standard teaching]"
      ]
    },
    {
      heading: "Treatment - next steps and specialist care",
      points: [
        "**Tap-water iontophoresis** is the next step for **palms and soles**: hands or feet in shallow trays of tap water, about **15-20 mA for 20-30 minutes, 3 times a week**, until dry. [Standard teaching]",
        "Response is usually seen after 6-10 sessions, then a session every 1-4 weeks maintains it. A review reports benefit in about 81% of palmar patients. [Published review]",
        "**Iontophoresis contraindications**: pregnancy, **pacemaker or defibrillator**, metal implant in the current path, epilepsy, broken skin. Cover cuts with paraffin and remove rings. [Standard teaching]",
        "**Botulinum toxin A for the axilla**: **50 units per axilla** intradermally in 10-15 points 1-2 cm apart; reviews give a range of 50-100 units. [Cosmoderma review 2022]",
        "**Palmar botulinum toxin**: about **100 units per palm** with nerve block or ice; warn of temporary weakness of pinch. An Indian trial found 80% improvement versus 47% with iontophoresis plus aluminium chloride. [Indian palmar trial]",
        "**Oral oxybutynin**: start **2.5 mg once daily**, raise over 2-3 weeks to 5 mg twice daily if tolerated. Off-label, useful for multiple sites. [Standard teaching]",
        "**Oral glycopyrrolate**: start **1 mg twice daily**, raise to 2 mg twice daily if needed; it enters the brain less than oxybutynin. [Standard teaching]",
        "**Anticholinergic contraindications**: angle-closure glaucoma, urinary retention or large prostate, myasthenia gravis, severe ulcerative colitis, gut obstruction. **Warn about heat stroke** in summer. [Standard teaching]",
        "**Situational sweating**: propranolol 10-20 mg an hour before an event if anxiety leads; avoid in asthma. [Standard teaching]",
        "**Procedures**: microwave thermolysis or local gland removal for the axilla; **endoscopic thoracic sympathectomy** only for severe palmar disease after all else fails. [Standard teaching]"
      ]
    },
    {
      heading: "Inpatient and emergency care",
      points: [
        "**Acute drenching sweat is a sign, not a diagnosis**: check pulse, BP, temperature, saturation, **glucose and ECG** at once. [Standard teaching]",
        "**Hypoglycaemia** (below 70 mg/dL with symptoms): 15 g oral glucose if awake, or 25 g IV dextrose if drowsy, and recheck after 15 minutes. [Standard teaching]",
        "**Cold sweat with chest pain or epigastric pain**: treat as acute coronary syndrome until ECG and troponin exclude it. [Standard teaching]",
        "**Sweating, salivation, small pupils and wheeze**: organophosphate poisoning; decontaminate and give **atropine**, doubling every 5 minutes until the chest is clear. [Standard teaching]",
        "**Sweating, agitation, clonus and fever on an SSRI, tramadol or linezolid**: serotonin syndrome; stop the drug and give benzodiazepine. [Standard teaching]",
        "**Sweating above the lesion, severe hypertension and headache in a spinal-injury patient**: autonomic dysreflexia; sit upright and empty the bladder first. [Standard teaching]",
        "**Heat illness in a patient on anticholinergics**: hot, dry, confused. Stop the drug and cool rapidly. [Standard teaching]",
        "**Admit** for the underlying disease; primary hyperhidrosis itself never needs admission. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**Children and adolescents**: palmoplantar disease begins at school age; use aluminium chloride 10-20% and iontophoresis first, and tell the school. [Standard teaching]",
        "**Pregnancy and breastfeeding**: general measures and topical aluminium salts; avoid iontophoresis, botulinum toxin and oral anticholinergics. [Standard teaching]",
        "**Elderly**: oral anticholinergics cause confusion, falls, constipation and retention, and long use is linked to dementia. Prefer topical treatment. [Standard teaching]",
        "**Diabetes**: look for hypoglycaemia, gustatory sweating and dry neuropathic feet; wet macerated webs in a neuropathic foot need urgent care of tinea and fissures. [Standard teaching]",
        "**Chronic kidney disease**: avoid or reduce glycopyrrolate, which is cleared by the kidney. [Standard teaching]",
        "**Contact lens users and glaucoma patients**: extra care with topical anticholinergics. [Standard teaching]",
        "**Indian summer**: advise fluids, shade and stopping oral anticholinergics during heat waves, above all in outdoor workers. [Standard teaching]",
        "**Low-cost practice**: aluminium chloride lotion, cotton socks and clothing advice help most mild cases; a dermatology department machine can serve for iontophoresis. [Standard teaching]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Skin**: maceration, tinea, candidiasis, bacterial infection, pitted keratolysis, warts and eczema are all more common in wet skin. [Standard teaching]",
        "**Psychosocial**: embarrassment, social avoidance, anxiety, depression, and trouble with work and marriage. [Standard teaching]",
        "**Course**: primary disease persists for decades and may ease after middle age; treatment controls it but rarely cures it. [Standard teaching]",
        "**Aluminium salts**: irritation and stained clothes. Evidence does **not** show that antiperspirants cause breast cancer or Alzheimer disease. [Standard teaching]",
        "**Botulinum toxin**: pain, bruising, temporary hand weakness; repeat injections are needed, and cost is the main barrier in India. [Standard teaching]",
        "**Sympathectomy**: **compensatory sweating of trunk and thighs in about 50-80%**, which can be worse than the original problem and is often permanent. [Published review]",
        "**Other surgical risks**: Horner syndrome, pneumothorax, gustatory sweating and bradycardia. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up and prevention",
      points: [
        "**Refer to dermatology** if HDSS stays 3-4 after 4 weeks of correctly used aluminium chloride, or if the diagnosis is uncertain. [Standard teaching]",
        "**Refer to physician or endocrinologist** for generalised, nocturnal, late-onset or paroxysmal sweating, or systemic features. [Standard teaching]",
        "**Refer to thoracic surgery** only after topical, iontophoresis, botulinum toxin and oral drugs, with written consent on compensatory sweating. [Standard teaching]",
        "**Follow-up**: 4 weeks after each new treatment, then every 3-6 months. Ask HDSS, side effects, mood and work. [Standard teaching]",
        "**On oral anticholinergics**: ask at every visit about dry mouth, constipation, urine flow, vision and heat tolerance. [Standard teaching]",
        "**Foot care for prevention**: dry between toes, change socks twice daily, alternate two pairs of shoes, treat tinea early. [Standard teaching]",
        "**Occupational advice**: absorbent grip powder, cotton liners under rubber gloves, and a letter to the employer where safety is affected. [Standard teaching]",
        "**Programme link**: night sweats with cough for 2 weeks or weight loss should lead to TB testing under NTEP at an Ayushman Arogya Mandir. [Standard teaching]"
      ]
    },
    {
      heading: "Latest guideline updates",
      points: [
        "**NICE TA1175 (July 2026)**: **glycopyrronium bromide cream** is an option for severe primary axillary hyperhidrosis in adults when lifestyle measures, aluminium antiperspirants and oral antimuscarinics have failed or are unsuitable. [NICE TA1175 2026]",
        "**Order of care in the same NICE document**: lifestyle and aluminium salts first, then usually an oral antimuscarinic. [NICE TA1175 2026]",
        "**Sofpironium 12.45% gel** was approved by the US FDA in **2024** for primary axillary hyperhidrosis from the age of 9 years. [JDD review 2026]",
        "**Glycopyrronium tosylate cloth** has had the same US indication, from 9 years, since 2018. [JDD review 2026]",
        "**International Hyperhidrosis Society 2024 axillary algorithm** includes topical anticholinergics among home treatments and microwave thermolysis later. [IHhS 2024]",
        "**In India**, aluminium chloride, iontophoresis, botulinum toxin and off-label oral anticholinergics remain the practical ladder; check local availability of the newer topicals. [Standard teaching]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic short note**: 'Management of palmar hyperhidrosis' - criteria, HDSS, exclude secondary causes, aluminium chloride, iontophoresis, toxin, oral drug, surgery. [Standard teaching]",
        "**Classic question**: 'Approach to night sweats' - TB, lymphoma, endocarditis, HIV, hyperthyroidism, menopause, drugs, hypoglycaemia. [Standard teaching]",
        "**Common mistake**: ordering thyroid tests and scans for a teenager with classic palmar sweating and dry nights. [Standard teaching]",
        "**Common mistake**: advising aluminium chloride in the morning on moist skin, which gives burning and no benefit. [Standard teaching]",
        "**Viva**: why does an anticholinergic work on a sympathetic gland? Because eccrine sympathetic fibres release acetylcholine. [Standard teaching]",
        "**Viva**: most common unwanted effect of sympathectomy? Compensatory sweating. [Standard teaching]",
        "**Viva**: organism of pitted keratolysis? Kytococcus sedentarius and Corynebacterium species. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Primary versus secondary hyperhidrosis",
      columns: [
        "Feature",
        "Primary focal",
        "Secondary"
      ],
      rows: [
        [
          "Onset",
          "Before 25 years",
          "Any age, often later"
        ],
        [
          "Site",
          "Axilla, palm, sole, face; symmetrical",
          "Usually generalised; one-sided if nerve lesion"
        ],
        [
          "Sleep",
          "Stops",
          "May continue or be worst at night"
        ],
        [
          "Family history",
          "Common",
          "Usually absent"
        ],
        [
          "Systemic symptoms",
          "None",
          "Fever, weight loss, palpitations, flushing"
        ],
        [
          "Tests",
          "None if typical",
          "CBC, ESR, glucose, TSH, HIV, chest X-ray"
        ],
        [
          "Treatment",
          "Local ladder",
          "Treat cause or change drug"
        ]
      ]
    },
    {
      heading: "Hyperhidrosis Disease Severity Scale",
      columns: [
        "Score",
        "Patient says",
        "Meaning",
        "Plan"
      ],
      rows: [
        [
          "1",
          "Never noticeable, never interferes",
          "Mild",
          "Advice"
        ],
        [
          "2",
          "Tolerable, sometimes interferes",
          "Moderate",
          "Aluminium chloride"
        ],
        [
          "3",
          "Barely tolerable, frequently interferes",
          "Severe",
          "Aluminium chloride, then early step-up"
        ],
        [
          "4",
          "Intolerable, always interferes",
          "Severe",
          "As for 3, with early referral"
        ]
      ]
    },
    {
      heading: "Best treatment by site",
      columns: [
        "Site",
        "First",
        "Next",
        "Later"
      ],
      rows: [
        [
          "Axilla",
          "Aluminium chloride 20%",
          "Topical anticholinergic or botulinum toxin 50 units each side",
          "Oral drug, microwave thermolysis, local surgery"
        ],
        [
          "Palms",
          "Aluminium chloride 20%",
          "Iontophoresis",
          "Botulinum toxin 100 units each, oral drug, sympathectomy"
        ],
        [
          "Soles",
          "Aluminium chloride 20-30%, foot care",
          "Iontophoresis",
          "Oral drug or botulinum toxin"
        ],
        [
          "Face and scalp",
          "Careful low-strength aluminium chloride",
          "Oral anticholinergic",
          "Botulinum toxin by specialist"
        ],
        [
          "Many sites",
          "General measures",
          "Oral oxybutynin or glycopyrrolate",
          "Combined treatment"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Aluminium chloride hexahydrate 20%",
          "Topical at night on dry skin",
          "Nightly until dry, then 1-2 times a week",
          "Stinging, dermatitis; not on broken or just-shaved skin"
        ],
        [
          "Glycopyrronium bromide 1% cream",
          "Topical to axilla, as per label",
          "Regular, then less often",
          "Dry mouth, blurred vision; keep off eyes"
        ],
        [
          "Sofpironium 12.45% gel",
          "Topical to axilla at bedtime",
          "Daily",
          "Dry mouth, local irritation, blurred vision"
        ],
        [
          "Oxybutynin",
          "2.5 mg oral daily, up to 5 mg twice daily",
          "Raise over 2-3 weeks",
          "Dry mouth, constipation, confusion; avoid in glaucoma, retention"
        ],
        [
          "Glycopyrrolate",
          "1-2 mg oral twice daily",
          "Start 1 mg twice daily",
          "Dry mouth, retention; caution in kidney disease"
        ],
        [
          "Botulinum toxin A",
          "50 units per axilla; about 100 units per palm, intradermal",
          "Repeat after 4-9 months",
          "Pain, hand weakness; avoid in myasthenia, pregnancy"
        ],
        [
          "Propranolol",
          "10-20 mg oral before event",
          "Occasional",
          "Avoid in asthma, bradycardia"
        ],
        [
          "Clindamycin 1%",
          "Topical twice daily",
          "2-4 weeks for pitted keratolysis or odour",
          "Irritation; resistance with long use"
        ]
      ]
    },
    {
      heading: "Bromhidrosis: cause and treatment",
      columns: [
        "Clue",
        "Likely cause",
        "Treatment"
      ],
      rows: [
        [
          "Axillary odour after puberty",
          "Apocrine bromhidrosis",
          "Antibacterial wash, hair trimming, aluminium chloride"
        ],
        [
          "Pits on wet soles",
          "Pitted keratolysis",
          "Clindamycin 1%, dry feet, change socks"
        ],
        [
          "Brown patch, coral-red fluorescence",
          "Erythrasma",
          "Topical clindamycin or fusidic acid"
        ],
        [
          "Nodules on axillary hair",
          "Trichomycosis axillaris",
          "Shave hair, benzoyl peroxide wash"
        ],
        [
          "Fishy smell from childhood",
          "Trimethylaminuria",
          "Refer; reduce fish, eggs and offal"
        ],
        [
          "Only the patient smells it",
          "Olfactory reference disorder",
          "Mental health assessment"
        ]
      ]
    }
  ],
  redFlags: [
    "Drenching night sweats with fever, weight loss or lymph nodes",
    "Sudden cold sweat with chest pain, breathlessness or collapse",
    "Sweating with tremor or confusion in a diabetic: check glucose now",
    "Sweating with salivation, small pupils and wheeze: organophosphate poisoning",
    "Spells of headache, palpitations and sweating with high blood pressure",
    "New one-sided sweating, or sweating with Horner syndrome",
    "Sweating, fever, rigidity or clonus in a patient on serotonergic or antipsychotic drugs",
    "Hot, dry, confused patient on an anticholinergic: heat stroke"
  ],
  pearls: [
    "Primary sweating sleeps when the patient sleeps.",
    "Six months, symmetrical, before 25 and dry at night: diagnose without tests.",
    "Aluminium chloride: at night, on dry skin, washed off in the morning.",
    "Hands and feet: water and current. Axilla: toxin.",
    "Eccrine glands are sympathetic but cholinergic.",
    "Fresh sweat is odourless; bacteria make the smell.",
    "Compensatory sweating is the price of sympathectomy; put it in the consent form.",
    "In India, night sweats mean TB until tested.",
    "A sweating diabetic needs a glucometer before a history."
  ],
  mcqs: [
    {
      id: "dermatology-hyperhidrosis-q1",
      stem: "A 19-year-old student has had wet palms and soles since childhood, dry nights and an affected mother. Examination is otherwise normal. What is the most appropriate next step?",
      options: [
        "Thyroid function, metanephrines and chest CT",
        "Aluminium chloride 20% at night with advice",
        "Endoscopic thoracic sympathectomy",
        "Long-term propranolol 80 mg daily"
      ],
      answer: 1,
      explanation: "Long-standing symmetrical focal sweating with early onset, family history and dry nights meets the criteria for primary hyperhidrosis, so topical aluminium chloride is first line without tests. Sympathectomy is a last resort, and regular propranolol has no established role here.",
      difficulty: "easy"
    },
    {
      id: "dermatology-hyperhidrosis-q2",
      stem: "Which instruction makes aluminium chloride most effective and least irritating?",
      options: [
        "Apply in the morning straight after a bath",
        "Apply hourly during sweating",
        "Apply at once after shaving",
        "Apply at night to fully dry skin and wash off in the morning"
      ],
      answer: 3,
      explanation: "Sweat output is lowest at night, which lets the duct plug form, and dry skin limits formation of hydrochloric acid. Damp or freshly shaved skin burns, and use during active sweating washes the salt away.",
      difficulty: "easy"
    },
    {
      id: "dermatology-hyperhidrosis-q3",
      stem: "Tap-water iontophoresis is contraindicated in a patient with",
      options: [
        "A cardiac pacemaker",
        "Controlled hypertension",
        "Tinea versicolor of the trunk",
        "Iron deficiency anaemia"
      ],
      answer: 0,
      explanation: "Electrical current may interfere with an implanted cardiac device, so a pacemaker is a contraindication, as are pregnancy and metal in the current path. Hypertension, a trunk yeast infection and anaemia do not prevent treatment of the hands.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-hyperhidrosis-q4",
      stem: "Why do antimuscarinic drugs reduce eccrine sweating although the glands have sympathetic innervation?",
      options: [
        "Eccrine glands are driven by the vagus nerve",
        "The drugs block alpha-1 receptors",
        "Postganglionic sympathetic fibres to eccrine glands release acetylcholine",
        "The drugs lower the hypothalamic set point"
      ],
      answer: 2,
      explanation: "Sympathetic fibres to eccrine glands are an exception because they release acetylcholine onto M3 receptors, which antimuscarinics block. The vagus does not supply skin glands, these drugs do not act through alpha-1 receptors, and they tend to raise body temperature by reducing sweat.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-hyperhidrosis-q5",
      stem: "A 30-year-old asks for sympathectomy for palmar hyperhidrosis. Which consequence is most common and must be stressed in consent?",
      options: [
        "Permanent hand weakness",
        "Compensatory sweating of the trunk",
        "Chronic pancreatitis",
        "Loss of touch in the palm"
      ],
      answer: 1,
      explanation: "Compensatory sweating affects roughly half to four-fifths of patients and may be permanent. Temporary weakness is a feature of palmar botulinum toxin, sensory fibres are not cut in sympathectomy, and pancreatitis is unrelated.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "dermatology-hyperhidrosis-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 24-year-old clerk complains of excessive sweating of palms and axillae that spoils his work. (a) Define and classify hyperhidrosis. (b) How will you separate primary from secondary sweating? (c) Describe stepwise management. (d) When will you refer?",
      openingLines: [
        "Hyperhidrosis is sweating beyond the need for body temperature control; it is primary or secondary, focal or generalised.",
        "Focal, symmetrical sweating that began before 25 years and stops in sleep is primary and is treated by a stepwise ladder."
      ],
      answer: [
        {
          heading: "Definition and classification (2 marks)",
          points: [
            "Primary focal: axilla, palm, sole, face. Secondary: disease, drug or nerve lesion.",
            "Severity by HDSS 1-4; 3 and 4 are severe."
          ]
        },
        {
          heading: "Primary or secondary (2 marks)",
          points: [
            "At least 6 months with 2 or more of: symmetry, impairment, weekly episodes, onset before 25, family history, dry sleep.",
            "Secondary: generalised, nocturnal, late onset, fever, weight loss; CBC, ESR, glucose, TSH, HIV, chest X-ray."
          ]
        },
        {
          heading: "General and first-line care (2 marks)",
          points: [
            "Explain; clothing, footwear, triggers.",
            "Aluminium chloride 20% at night on dry skin until control, then 1-2 times weekly."
          ]
        },
        {
          heading: "Step-up treatment (3 marks)",
          points: [
            "Palms: iontophoresis 15-20 mA, 20-30 minutes, 3 times a week.",
            "Axilla: topical anticholinergic or botulinum toxin 50 units each side.",
            "Oral oxybutynin or glycopyrrolate with cautions; sympathectomy last."
          ]
        },
        {
          heading: "Referral (1 mark)",
          points: [
            "HDSS 3-4 after 4 weeks of correct treatment, red flags, one-sided sweating."
          ]
        }
      ],
      mustDraw: [
        "Treatment ladder by site",
        "Table: primary versus secondary"
      ],
      markSplit: [
        {
          part: "Definition and classification",
          marks: 2
        },
        {
          part: "Primary or secondary",
          marks: 2
        },
        {
          part: "First-line care",
          marks: 2
        },
        {
          part: "Step-up treatment",
          marks: 3
        },
        {
          part: "Referral",
          marks: 1
        }
      ],
      keywords: [
        "HDSS",
        "aluminium chloride",
        "iontophoresis",
        "botulinum toxin",
        "oxybutynin",
        "compensatory sweating"
      ]
    },
    {
      id: "dermatology-hyperhidrosis-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Write a short note on bromhidrosis.",
      openingLines: [
        "Bromhidrosis is chronic offensive body odour caused by bacterial breakdown of sweat or wet keratin.",
        "It is apocrine in the axilla after puberty, or eccrine on the soles and in skin folds at any age."
      ],
      answer: [
        {
          heading: "Mechanism (1 mark)",
          points: [
            "Fresh sweat has no smell; Corynebacterium and Staphylococcus species form volatile fatty acids and thioalcohols."
          ]
        },
        {
          heading: "Assessment (2 marks)",
          points: [
            "Hygiene, clothing, footwear, obesity, diabetes, food.",
            "Look for pitted keratolysis, erythrasma, trichomycosis and tinea; Wood's lamp and KOH.",
            "Consider trimethylaminuria and olfactory reference disorder."
          ]
        },
        {
          heading: "Treatment (2 marks)",
          points: [
            "Wash twice daily, dry, trim hair, change clothes and socks.",
            "Aluminium chloride 20% at night; benzoyl peroxide wash; clindamycin 1% for 2-4 weeks.",
            "Refractory axillary disease: botulinum toxin or gland surgery."
          ]
        }
      ],
      mustDraw: [
        "Table: odour clue, cause and treatment"
      ],
      markSplit: [
        {
          part: "Mechanism",
          marks: 1
        },
        {
          part: "Assessment",
          marks: 2
        },
        {
          part: "Treatment",
          marks: 2
        }
      ],
      keywords: [
        "apocrine",
        "Corynebacterium",
        "pitted keratolysis",
        "aluminium chloride",
        "clindamycin"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Rook's Textbook of Dermatology, 10th edition, 2024",
    "IADVL Textbook of Dermatology, 5th edition, 2022",
    "NICE TA1175, Glycopyrronium bromide cream for treating severe primary axillary hyperhidrosis, July 2026",
    "International Hyperhidrosis Society, primary axillary hyperhidrosis clinical guideline, 2024"
  ]
});

topics.push({
  id: "dermatology-cutaneous-tb",
  title: "Cutaneous Tuberculosis and Atypical Mycobacteria",
  oneLiner: "**Cutaneous tuberculosis** is skin infection by the **Mycobacterium tuberculosis complex**, whose form depends on the **route of entry and host immunity** - **lupus vulgaris** (apple-jelly plaque, high immunity) and **scrofuloderma** (undermined ulcer over a node or bone) are the common Indian types; diagnosis rests on **biopsy with culture and NAAT**, and treatment is the **NTEP regimen 2HRZE/4HRE**. **Atypical (non-tuberculous) mycobacteria** cause fish-tank granuloma and post-surgical or injection abscesses and need **different drugs**.",
  frequency: "less-common",
  keywords: [
    "lupus vulgaris",
    "scrofuloderma",
    "tuberculosis verrucosa cutis",
    "tuberculous chancre",
    "tuberculids",
    "erythema induratum of Bazin",
    "papulonecrotic tuberculid",
    "lichen scrofulosorum",
    "apple jelly nodules",
    "diascopy",
    "CBNAAT",
    "Truenat",
    "2HRZE 4HRE",
    "NTEP",
    "non-tuberculous mycobacteria",
    "Mycobacterium marinum",
    "fish tank granuloma",
    "Mycobacterium abscessus",
    "Buruli ulcer",
    "port-site infection",
    "clarithromycin"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Cutaneous TB** is disease of skin caused by M. tuberculosis, rarely M. bovis or the BCG strain, either growing in the skin or provoking an immune reaction there (**tuberculids**). [Standard teaching]",
        "It forms about **0.5-2% of extrapulmonary TB** in published reviews. [Review of cutaneous TB]",
        "**India**: a record review in Punjab found cutaneous TB in 0.02% of dermatology patients, so it is uncommon even in a high-burden country. [Punjab hospital series]",
        "**Scrofuloderma and lupus vulgaris lead every Indian series**, in varying order: Muzaffarnagar 36.5% and 31%, Jaipur 37.8% and 42.2%. [Indian hospital series]",
        "Children and young adults are often affected; scrofuloderma is especially common in children, over cervical nodes. [Standard teaching]",
        "**National context**: India notified about **26.07 lakh TB cases in 2024**; every skin case must be notified on Ni-kshay like any other TB. [PIB]",
        "**Non-tuberculous mycobacteria (NTM)** live in water and soil. Infection follows trauma, injections, surgery or cosmetic procedures; person-to-person spread to skin is not a concern. [Standard teaching]"
      ]
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**M. tuberculosis** is a slow-growing, aerobic, acid-fast bacillus with a mycolic acid wall, so routine culture and routine antibiotics fail. [Standard teaching]",
        "**Three routes**: **exogenous inoculation** (cut, tattoo, post-mortem wart), **contiguous spread** from node, bone, joint or epididymis, and **blood or lymph spread** from an internal focus. [Standard teaching]",
        "**Host risks**: HIV, diabetes, malnutrition, alcohol, chronic kidney disease, steroids, TNF inhibitors, JAK inhibitors and recent contact with TB. [Standard teaching]",
        "**Occupational**: butchers, farm workers, pathologists, laboratory and mortuary staff are at risk of warty TB. [Standard teaching]",
        "**BCG** can rarely cause local ulcer, suppurative axillary lymphadenitis or lupus vulgaris at the vaccine site. [Standard teaching]",
        "**M. marinum**: aquarium owners, fish handlers and swimmers with an abrasion. **M. ulcerans**: wetlands of Africa and Australia, very rare in India. [Standard teaching]",
        "**Rapid growers** (M. abscessus, M. fortuitum, M. chelonae): contaminated water, instruments, glutaraldehyde trays, multi-dose vials, liposuction, mesotherapy, tattoo ink. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "**Bacilli are engulfed by dermal macrophages**. T helper 1 cells release interferon-gamma, which activates macrophages and builds the **epithelioid granuloma with Langhans giant cells**. [Standard teaching]",
        "**Immunity decides the form**: strong immunity gives few bacilli (**paucibacillary**: lupus vulgaris, warty TB, tuberculids); weak immunity gives many (**multibacillary**: scrofuloderma, orificial, miliary TB, chancre). [Standard teaching]",
        "**Caseation** from delayed hypersensitivity softens a lymph node or bone focus. The cold abscess tracks to skin, breaks and leaves a **sinus with undermined, bluish edges** - scrofuloderma. [Standard teaching]",
        "**Lupus vulgaris** needs earlier sensitisation: slow granuloma growth destroys dermis and cartilage, and heals with **atrophic scar in the centre while the edge advances**. [Standard teaching]",
        "**Apple-jelly colour** on diascopy appears because pressing out blood reveals the yellow-brown dermal granuloma. [Standard teaching]",
        "**Tuberculids** are hypersensitivity reactions to bacillary antigens reaching skin from a hidden focus; smear and culture from skin are negative but the tuberculin test is strongly positive. [Standard teaching]",
        "**M. marinum and M. ulcerans prefer 30-33 degrees C**, which explains disease on cool limbs. M. ulcerans makes **mycolactone**, a toxin that kills fat and nerves, so the ulcer is painless. [Standard teaching]"
      ]
    },
    {
      heading: "Classification",
      points: [
        "**By route - exogenous**: tuberculous chancre (no previous immunity), **tuberculosis verrucosa cutis** (previous immunity), some lupus vulgaris. [Standard teaching]",
        "**By route - endogenous**: **scrofuloderma** and orificial TB (contiguous or auto-inoculation); lupus vulgaris, acute miliary TB and tuberculous gumma (blood spread). [Standard teaching]",
        "**Tuberculids**: papulonecrotic tuberculid, **lichen scrofulosorum**, **erythema induratum of Bazin** (nodular vasculitis). [Standard teaching]",
        "**By bacillary load**: multibacillary (chancre, scrofuloderma, orificial, miliary, gumma) or paucibacillary (lupus vulgaris, verrucosa cutis, tuberculids). [Standard teaching]",
        "**NTM - slow growers**: M. marinum, M. ulcerans, M. avium complex, M. kansasii, M. haemophilum. [Standard teaching]",
        "**NTM - rapid growers** (colonies within 7 days): M. fortuitum, M. chelonae, M. abscessus - the group behind post-injection and laparoscopic port-site infection. [Standard teaching]",
        "**Lupus vulgaris forms**: plaque (commonest), ulcerative or mutilating, vegetating, tumour-like and papulonodular. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features - history",
      points: [
        "Suspect TB in any **chronic plaque, wart, ulcer or sinus lasting more than 6 weeks that ignores antibiotics and antifungals**. A persistent warty lesion beyond 6 months is a key pointer. [ICMR STW 2022]",
        "**Lupus vulgaris**: painless plaque growing over years, on the head and neck, and often on the **buttocks and limbs** in Indian children. [Standard teaching]",
        "**Scrofuloderma**: a painless neck, axillary or groin swelling that softened, burst or was cut open, and never closed. [Standard teaching]",
        "**Tuberculosis verrucosa cutis**: a single warty plaque on hand, knee, foot or buttock after a cut or walking barefoot. [Standard teaching]",
        "**Systemic**: cough for 2 weeks, fever, night sweats, weight loss, bone or joint pain, previous TB treatment and close contact with TB. [Standard teaching]",
        "**Exposure for NTM**: fish tank, swimming, recent surgery, injection, acupuncture, tattoo, filler. Port-site nodules typically appear weeks later; an Indian series found a **median of 42 days**. [Indian multicentre series]",
        "**Clue to NTM**: a surgical wound with repeated 'sterile' pus that fails amoxicillin-clavulanate. [Standard teaching]"
      ]
    },
    {
      heading: "Examination findings",
      points: [
        "**Lupus vulgaris**: reddish-brown, soft, gyrate plaque with **active edge at one side and thin scar at the other**; new nodules within the scar are characteristic. [Standard teaching]",
        "**Diascopy**: press a glass slide; **apple-jelly nodules** suggest a granuloma. The sign is hard to see in dark skin and also occurs in sarcoidosis. [Standard teaching]",
        "**Match-stick (probe) test**: a blunt probe sinks into the soft nodule of lupus vulgaris; it is not specific. [Standard teaching]",
        "**Scrofuloderma**: ulcer or sinus with **undermined bluish edge**, thin watery or cheesy discharge, puckered scars and skin bridges, over nodes, sternum, rib, joint or epididymis. [Standard teaching]",
        "**Tuberculosis verrucosa cutis**: firm warty plaque with purple halo; pus may ooze from clefts on pressure; nodes are usually normal. [Standard teaching]",
        "**Tuberculids**: grouped tiny follicular papules on a child's trunk (lichen scrofulosorum); symmetrical necrotic papules on extensor limbs; tender **calf nodules that ulcerate** (erythema induratum). [Standard teaching]",
        "**Sporotrichoid spread** - nodules in a line along lymphatics - occurs in M. marinum, sporotrichosis and sometimes lupus vulgaris. [Standard teaching]",
        "**Complete the examination**: all node groups, chest, abdomen, spine, joints, genitals, BCG scar, nutrition and HIV signs. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Lupus vulgaris**: sarcoidosis, **leprosy** (loss of sensation, thick nerves), leishmaniasis, discoid lupus, tinea, psoriasis, deep fungal infection, SCC. [Standard teaching]",
        "**Scrofuloderma**: actinomycosis (sulphur granules, woody jaw), hidradenitis, bacterial abscess, NTM lymphadenitis, metastatic node and gumma. [Standard teaching]",
        "**Warty TB**: viral wart, **chromoblastomycosis** (black dots, sclerotic bodies), hypertrophic lichen planus, verrucous carcinoma. [Standard teaching]",
        "**Erythema induratum**: erythema nodosum lies on the **shins and does not ulcerate**; Bazin lesions lie on the calves and do. [Standard teaching]",
        "**Sporotrichosis**: gardener, linear nodules, sub-Himalayan belt; culture grows Sporothrix. [Standard teaching]",
        "**Cutaneous leishmaniasis**: crusted painless ulcer, Rajasthan and travel; Leishman-Donovan bodies on smear. [Standard teaching]",
        "**Change in a long-standing plaque** - pain, thick growth, everted edge - means **SCC in lupus vulgaris** until biopsied. See the Skin Cancers topic. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations",
      points: [
        "**Skin biopsy** from the active edge is the key test: histopathology with or without culture, plus **chest X-ray**. Send biopsy tissue, **not a swab**. FNAC can be used if biopsy is not available. [ICMR STW 2022]",
        "**Split the sample**: one part in formalin for histology, one part in **normal saline (never formalin)** for AFB smear, culture and NAAT, one for fungal culture. [Standard teaching]",
        "**Histology**: epithelioid granulomas with Langhans giant cells; caseation is marked in scrofuloderma and scanty in lupus vulgaris. The pattern supports but does not prove TB. [Standard teaching]",
        "**Ziehl-Neelsen stain** is positive mainly in multibacillary forms, so a negative stain never excludes lupus vulgaris. [Standard teaching]",
        "**CBNAAT (Xpert)** gives a result in hours with rifampicin resistance. Against culture, one Indian study in 41 patients found sensitivity of only **37.5%** and specificity of 91%, while another detected 9 of 10 culture-positive cases. **A negative NAAT does not rule out skin TB.** [Indian CBNAAT studies 2021, 2025]",
        "**Culture (liquid MGIT, up to 6 weeks)** remains the reference test, gives drug susceptibility and separates NTM. [Standard teaching]",
        "**Tuberculin test or IGRA** shows infection, not active disease; strongly positive in lupus vulgaris and tuberculids, often negative in miliary or HIV-related disease. [Standard teaching]",
        "**Find the focus**: chest X-ray in all, sputum NAAT if cough or X-ray change, ultrasound of nodes or abdomen, X-ray or MRI of underlying bone. [Standard teaching]",
        "**Baseline**: HIV, glucose, CBC, liver tests, creatinine, pregnancy test, weight, visual acuity and colour vision. [Standard teaching]",
        "**For suspected NTM**: tell the laboratory. Ask for culture at **30 and 37 degrees C**, species identification and susceptibility, including inducible macrolide resistance. [Standard teaching]"
      ]
    },
    {
      heading: "Management in OPD and primary care",
      points: [
        "**Regimen**: treat as pulmonary TB under NTEP, and keep drug-resistant TB in mind. [ICMR STW 2022] For drug-sensitive disease this means **2HRZE + 4HRE daily, 6 months**. [NTEP workflow]",
        "**Tablets**: 4-drug FDC contains isoniazid 75, rifampicin 150, pyrazinamide 400 and ethambutol 275 mg, given **by weight band**; recheck the band as weight changes. [NTEP]",
        "**Daily dose per kg**: isoniazid 5 mg, rifampicin 10 mg, pyrazinamide 25 mg, ethambutol 15 mg. [Standard teaching]",
        "**Pyridoxine 10-25 mg daily** for people with diabetes, HIV, alcohol use, malnutrition, pregnancy or kidney disease. [Standard teaching]",
        "**Notify on Ni-kshay**, test for HIV and diabetes, screen household contacts and offer TB preventive treatment to eligible contacts. [Standard teaching]",
        "**Ni-kshay Poshan Yojana** gives **Rs 1,000 per month** for the full course (raised from Rs 500 on 1 November 2024). [PIB 2024]",
        "**Wound care**: saline cleaning and non-adherent dressing. **Do not incise a cold abscess**; aspirate through healthy skin from a non-dependent site if it is tense. [Standard teaching]",
        "**Expect response in 4-6 weeks**: less redness and discharge, flatter plaque. No response by about 8 weeks means wrong diagnosis, NTM, poor adherence or resistance - send new tissue. [Standard teaching]",
        "**Tuberculids** get the same full course, not steroid alone. Never use a two- or three-drug 'trial' or a quinolone alone. [Standard teaching]",
        "**Strong clinical suspicion** with supportive histology justifies treatment even if bacteriology is negative; record the reason. [ICMR STW 2022]"
      ]
    },
    {
      heading: "Treatment of non-tuberculous mycobacteria",
      points: [
        "**Species decides the drugs**: do not start 2HRZE for proven NTM, and do not use one drug alone except in mild localised disease under advice. [Standard teaching]",
        "**M. marinum**: **clarithromycin 500 mg twice daily plus ethambutol 15 mg/kg/day**; add rifampicin if tendon, joint or bone is involved. Continue **1-2 months after clearing, usually 3-4 months in total**. [Standard teaching]",
        "**M. fortuitum**: two active oral drugs by susceptibility, such as ciprofloxacin or levofloxacin, doxycycline, or co-trimoxazole, for about 4 months. [Standard teaching]",
        "**M. abscessus**: start with **amikacin 10-15 mg/kg/day IV plus imipenem or cefoxitin**, with a macrolide only if active; then oral therapy to a total of 4-6 months. Specialist care is needed. [Standard teaching]",
        "**erm(41) gene** makes macrolides fail in M. abscessus after a few days, so do not count a macrolide as active unless the gene is absent or non-functional. [NTM review]",
        "**Duration for skin NTM**: 2-4 months in mild disease and about 6 months in severe disease. [NTM skin review]",
        "**Surgery**: remove foreign material, drain abscesses and excise port-site sinuses with nodules; drugs alone often fail when mesh or sutures remain. [Standard teaching]",
        "**Buruli ulcer**: **rifampicin 10 mg/kg once daily plus clarithromycin 7.5 mg/kg twice daily for 8 weeks**; surgery is no longer the primary treatment. [WHO]",
        "**M. avium complex skin disease** usually means advanced HIV: look for dissemination and start antiretroviral therapy with macrolide plus ethambutol. [Standard teaching]"
      ]
    },
    {
      heading: "Inpatient and emergency care",
      points: [
        "**Admit** for miliary TB, meningitis signs, spinal weakness, sepsis, severe malnutrition, large abscess with airway or joint threat, or inability to take oral drugs. [Standard teaching]",
        "**Acute miliary cutaneous TB**: crops of papules, pustules and purpura in a very ill infant or HIV patient; start treatment without waiting for culture and look for meningitis. [Standard teaching]",
        "**Drug hepatitis**: stop H, R and Z if ALT is over **3 times the upper limit with symptoms, or over 5 times without**. Restart one by one when ALT falls below twice normal. [Standard teaching]",
        "**Severe cutaneous drug reaction** on anti-TB drugs: stop all drugs; never rechallenge after SJS/TEN or DRESS with the likely culprit. [Standard teaching]",
        "**Paradoxical worsening** (new node or abscess after initial improvement) is common in HIV-negative lymph node disease and in HIV immune reconstitution. Exclude resistance, continue drugs and add steroid only when severe. [Standard teaching]",
        "**HIV co-infection**: start TB drugs first and antiretroviral therapy **within 2 weeks**, except in TB meningitis, when it is delayed 4-8 weeks; double dolutegravir to 50 mg twice daily with rifampicin. [Standard teaching]",
        "**Post-surgical NTM cluster**: inform infection control, trace cases, culture water, trays and disinfectant, and stop liquid sterilisation of laparoscopes in favour of gas-plasma or ethylene oxide. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**Children**: scrofuloderma and lichen scrofulosorum predominate; use paediatric dispersible FDCs by weight, and always look for the adult source. [Standard teaching]",
        "**Pregnancy and breastfeeding**: HRZE is safe with pyridoxine; avoid streptomycin and other aminoglycosides. Breastfeeding continues. [Standard teaching]",
        "**HIV**: atypical, widespread and multibacillary forms; tuberculin test often negative; NAAT and culture matter more. [Standard teaching]",
        "**Chronic kidney disease**: give pyrazinamide and ethambutol **three times a week** when creatinine clearance is below 30 mL/min, after dialysis on dialysis days. [Standard teaching]",
        "**Liver disease**: avoid pyrazinamide in decompensated cirrhosis; use a specialist regimen with fewer liver-toxic drugs. [Standard teaching]",
        "**Drug interactions**: rifampicin lowers the effect of combined pills, warfarin, prednisolone, azoles, sulfonylureas and many HIV drugs; use an additional barrier or an IUCD. [Standard teaching]",
        "**Before a TNF or JAK inhibitor**: screen for latent TB by history, chest X-ray and IGRA or tuberculin test, and treat before starting where possible. [Standard teaching]",
        "**Rifampicin-resistant disease**: refer to the DR-TB centre; the NTEP offers the 6-month all-oral **BPaLM** regimen to eligible patients. [PIB]"
      ]
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Lupus vulgaris**: scarring, contracture, loss of nasal or ear cartilage, microstomia, lymphoedema, and **SCC in old scars**, reported in up to about 8% of long-standing cases. [Standard teaching]",
        "**Scrofuloderma**: puckered scars, chronic sinus, lymphoedema, and spread within bone or joint. [Standard teaching]",
        "**Coexisting internal TB** is common, most of all with scrofuloderma, orificial and miliary forms, and it decides overall risk. [Standard teaching]",
        "**Cure** exceeds 95% with a full course in drug-sensitive disease; scars remain. [Standard teaching]",
        "**Orificial and miliary TB** have the worst outlook because they signal advanced disease or poor immunity. [Standard teaching]",
        "**M. marinum** untreated may extend to tendon sheath and bone; **M. abscessus** relapses often, and patients face months of wounds and cost. [Standard teaching]",
        "**Buruli ulcer** heals with contracture if joints are not moved early. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, follow-up and prevention",
      points: [
        "**Refer to dermatology** for biopsy, tuberculids, doubtful histology or a non-responding lesion; **to the DR-TB centre** for rifampicin resistance; **to surgery** for deep NTM or a contracture. [Standard teaching]",
        "**Review** at 2 weeks, 4 weeks, then monthly: weight, adherence, symptoms, jaundice, vision, and a photograph with measurement. [Standard teaching]",
        "**End of intensive phase**: compare photographs. Good clinical response allows the 4-month continuation; slow response needs new tissue before extending. [Standard teaching]",
        "**After completion**: review at 6, 12, 18 and 24 months for relapse, and re-biopsy any new nodule in the scar. [Standard teaching]",
        "**Household**: symptom screen and chest X-ray for contacts; preventive treatment for under-5s, HIV-positive and other eligible contacts after excluding active TB. [Standard teaching]",
        "**BCG at birth** protects children from miliary and meningeal TB; it does not reliably prevent skin TB. [Standard teaching]",
        "**Prevent NTM**: sterile (not tap) water for wounds, injections and instruments, autoclaving or gas-plasma, single-use vials, and no cosmetic injections at unlicensed clinics. [Standard teaching]",
        "**Counselling**: skin TB is not a curse and not leprosy; it is not spread by touch, but undiagnosed lung TB in the patient or family is infectious. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates",
      points: [
        "**ICMR Standard Treatment Workflow for cutaneous TB (2022)**: biopsy for histology with or without culture plus chest X-ray, and pulmonary-type NTEP treatment. [ICMR STW 2022]",
        "**CBNAAT on skin biopsy (India, 2025)**: positive in 6 of 41, against 8 by culture and compatible histology in 26 - use the three tests together. [Clin Epidemiol Glob Health 2025]",
        "**Nutrition support doubled** to Rs 1,000 a month from November 2024. [PIB 2024]",
        "**BPaLM** is now in NTEP use for rifampicin-resistant TB, with more than 15,000 patients started. [PIB]",
        "**WHO Buruli advice**: oral rifampicin plus clarithromycin for 8 weeks has replaced the older streptomycin injections. [WHO fact sheet 2026]",
        "**Indian port-site outbreak study (2024)**: M. abscessus biofilm was found in a plastic disinfection tray; gas-plasma sterilisation and strict asepsis were the key controls. [IJMR 2024]"
      ]
    },
    {
      heading: "Exam and viva angle",
      points: [
        "**Classic long question**: 'Classify cutaneous TB and describe lupus vulgaris and scrofuloderma' - give the route and immunity table, then signs, biopsy and NTEP treatment. [Standard teaching]",
        "**Classic short notes**: scrofuloderma, tuberculids, apple-jelly nodules, fish-tank granuloma, port-site infection. [Standard teaching]",
        "**Common mistake**: excluding TB because AFB stain or CBNAAT is negative. Lupus vulgaris is paucibacillary. [Standard teaching]",
        "**Common mistake**: placing the whole biopsy in formalin, so that no culture is possible. [Standard teaching]",
        "**Common mistake**: incising a cold abscess, which leaves a chronic sinus. [Standard teaching]",
        "**Viva**: edge of a tuberculous ulcer? Undermined, because fat is destroyed faster than skin. [Standard teaching]",
        "**Viva**: skin TB with negative skin culture but strongly positive tuberculin test? A tuberculid. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Forms of cutaneous TB by route and immunity",
      columns: [
        "Form",
        "Route",
        "Immunity and bacilli",
        "Key look"
      ],
      rows: [
        [
          "Tuberculous chancre",
          "Inoculation",
          "None; many bacilli",
          "Painless ulcer with enlarged node"
        ],
        [
          "Tuberculosis verrucosa cutis",
          "Inoculation",
          "High; few",
          "Single warty plaque on hand or foot"
        ],
        [
          "Lupus vulgaris",
          "Blood, lymph or inoculation",
          "High; few",
          "Apple-jelly plaque, scar on one side"
        ],
        [
          "Scrofuloderma",
          "Direct spread from node or bone",
          "Low to moderate; many",
          "Undermined ulcer, sinus, puckered scar"
        ],
        [
          "Orificial TB",
          "Auto-inoculation",
          "Low; many",
          "Painful ulcer at mouth, anus or genitals"
        ],
        [
          "Acute miliary TB",
          "Blood",
          "Very low; many",
          "Papules, pustules, purpura in a sick patient"
        ],
        [
          "Tuberculids",
          "Immune reaction",
          "High; none grown",
          "Papules, necrotic papules, calf nodules"
        ]
      ]
    },
    {
      heading: "Lupus vulgaris versus scrofuloderma",
      columns: [
        "Feature",
        "Lupus vulgaris",
        "Scrofuloderma"
      ],
      rows: [
        [
          "Start",
          "Small soft papule",
          "Deep node, bone or joint swelling"
        ],
        [
          "Course",
          "Years",
          "Weeks to months"
        ],
        [
          "Lesion",
          "Plaque with central scar",
          "Sinus or ulcer, undermined blue edge"
        ],
        [
          "AFB stain",
          "Usually negative",
          "Often positive"
        ],
        [
          "Caseation",
          "Scanty",
          "Marked"
        ],
        [
          "Tuberculin test",
          "Strongly positive",
          "Usually positive"
        ],
        [
          "Late risk",
          "SCC, cartilage loss",
          "Puckered scar, lymphoedema"
        ]
      ]
    },
    {
      heading: "Tests and how to read them",
      columns: [
        "Test",
        "Sample",
        "Reading"
      ],
      rows: [
        [
          "Histology",
          "Edge biopsy in formalin",
          "Granuloma supports TB; not specific"
        ],
        [
          "AFB stain",
          "Tissue or pus",
          "Positive in multibacillary forms"
        ],
        [
          "CBNAAT or Truenat",
          "Fresh tissue in saline",
          "Positive confirms and tests rifampicin; negative does not exclude"
        ],
        [
          "Culture and DST",
          "Fresh tissue in saline",
          "Reference test; up to 6 weeks; separates NTM"
        ],
        [
          "Tuberculin test or IGRA",
          "Skin or blood",
          "Infection only, not disease"
        ],
        [
          "Chest X-ray",
          "All patients",
          "Search for internal focus"
        ]
      ]
    },
    {
      heading: "Differential of a chronic linear or warty lesion",
      columns: [
        "Disease",
        "Clue",
        "Test"
      ],
      rows: [
        [
          "Sporotrichosis",
          "Linear nodules, gardener",
          "Fungal culture"
        ],
        [
          "M. marinum",
          "Fish tank, hand nodules",
          "Culture at 30 degrees C"
        ],
        [
          "Chromoblastomycosis",
          "Warty foot plaque, black dots",
          "KOH: sclerotic bodies"
        ],
        [
          "Leishmaniasis",
          "Crusted ulcer, Rajasthan",
          "Smear for LD bodies"
        ],
        [
          "Leprosy",
          "Anaesthetic patch, thick nerve",
          "Slit-skin smear, biopsy"
        ],
        [
          "SCC",
          "Everted hard edge",
          "Biopsy"
        ]
      ]
    },
    {
      heading: "Drug table",
      columns: [
        "Drug",
        "Dose and route",
        "Duration/titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Isoniazid",
          "5 mg/kg oral daily in FDC",
          "6 months",
          "Neuropathy, hepatitis; add pyridoxine"
        ],
        [
          "Rifampicin",
          "10 mg/kg oral daily in FDC",
          "6 months",
          "Orange urine, hepatitis, drug interactions"
        ],
        [
          "Pyrazinamide",
          "25 mg/kg oral daily in FDC",
          "First 2 months",
          "Hepatitis, gout, rash"
        ],
        [
          "Ethambutol",
          "15 mg/kg oral daily in FDC",
          "6 months under NTEP",
          "Optic neuritis; adjust in CKD"
        ],
        [
          "Clarithromycin",
          "500 mg oral twice daily",
          "M. marinum about 3-4 months",
          "QT prolongation, statin interaction"
        ],
        [
          "Amikacin",
          "10-15 mg/kg IV daily",
          "Initial weeks in M. abscessus",
          "Deafness, kidney injury; avoid in pregnancy"
        ],
        [
          "Rifampicin plus clarithromycin",
          "10 mg/kg once daily plus 7.5 mg/kg twice daily oral",
          "Buruli ulcer, 8 weeks",
          "Hepatitis, interactions"
        ]
      ]
    }
  ],
  redFlags: [
    "Fever, breathlessness and crops of papules or pustules: miliary TB",
    "Headache, vomiting, drowsiness or neck stiffness: TB meningitis",
    "Back pain with leg weakness or bladder trouble: spinal TB",
    "Jaundice, vomiting or ALT over 3 times normal with symptoms on treatment",
    "Loss of vision or red-green colour on ethambutol",
    "Hard everted growth or pain in an old lupus vulgaris scar: SCC",
    "Rifampicin resistance on CBNAAT, or no response by 8 weeks",
    "Cluster of port-site or injection abscesses in one hospital"
  ],
  pearls: [
    "Lupus vulgaris: advances on one side, scars on the other.",
    "Undermined edge = tuberculosis; the fat dies before the skin.",
    "Paucibacillary means negative smear; biopsy, not stain, makes the case.",
    "One biopsy, three containers: formalin, saline for TB, saline for fungus.",
    "Never cut a cold abscess; aspirate through healthy skin.",
    "Calf nodules that ulcerate are Bazin; shin nodules that do not are erythema nodosum.",
    "Fish tank and a line of nodules on the arm: M. marinum.",
    "Late port-site nodules with sterile pus: rapid-growing mycobacteria.",
    "Every skin TB patient needs a chest X-ray, an HIV test and a Ni-kshay ID."
  ],
  mcqs: [
    {
      id: "dermatology-cutaneous-tb-q1",
      stem: "A 12-year-old has a slowly spreading reddish-brown plaque on the buttock for 3 years, with scarring at one side and yellow-brown nodules on diascopy. What is the most likely diagnosis?",
      options: [
        "Scrofuloderma",
        "Tuberculosis verrucosa cutis",
        "Lupus vulgaris",
        "Tuberculous chancre"
      ],
      answer: 2,
      explanation: "A plaque that advances at one edge and scars at the other, with apple-jelly nodules on diascopy, is lupus vulgaris. Scrofuloderma is an undermined ulcer over a node or bone, verrucosa cutis is warty, and a chancre is a recent ulcer with an enlarged node.",
      difficulty: "easy"
    },
    {
      id: "dermatology-cutaneous-tb-q2",
      stem: "A biopsy from suspected lupus vulgaris shows epithelioid granulomas, but AFB stain and CBNAAT are negative. Which conclusion is correct?",
      options: [
        "TB remains likely because this form has few bacilli",
        "TB is excluded by the negative CBNAAT",
        "The diagnosis is certainly sarcoidosis",
        "A three-week trial of a quinolone is needed"
      ],
      answer: 0,
      explanation: "Lupus vulgaris is paucibacillary, and NAAT on skin has limited sensitivity, so negative tests do not exclude it; combine histology, culture, tuberculin test and response. Sarcoidosis is a differential, not a certainty, and quinolone alone can mask TB and breed resistance.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-cutaneous-tb-q3",
      stem: "Which regimen does NTEP practice support for drug-sensitive scrofuloderma without bone or CNS disease?",
      options: [
        "2HRZE followed by 10HRE",
        "6 months of isoniazid alone",
        "Clarithromycin with ethambutol for 4 months",
        "2HRZE followed by 4HRE"
      ],
      answer: 3,
      explanation: "Skin and lymph node TB is treated like drug-sensitive pulmonary TB, with 2HRZE and 4HRE. The 12-month course is for CNS and osteoarticular disease, isoniazid alone is a preventive regimen, and clarithromycin with ethambutol is used for M. marinum.",
      difficulty: "easy"
    },
    {
      id: "dermatology-cutaneous-tb-q4",
      stem: "Five patients develop nodules and discharging sinuses at laparoscopic port sites about six weeks after surgery. Routine cultures are sterile. Which organism is most likely?",
      options: [
        "Staphylococcus aureus",
        "Mycobacterium abscessus",
        "Mycobacterium leprae",
        "Pseudomonas aeruginosa"
      ],
      answer: 1,
      explanation: "Late port-site nodules with sterile routine cultures suggest rapid-growing mycobacteria from contaminated water or instruments, and M. abscessus is often isolated in Indian outbreaks. Staphylococcus and Pseudomonas appear within days and grow on routine culture, and M. leprae does not cause wound outbreaks.",
      difficulty: "moderate"
    },
    {
      id: "dermatology-cutaneous-tb-q5",
      stem: "A woman has recurrent tender nodules on both calves that ulcerate. Skin culture is negative and the tuberculin test is strongly positive. What is the best treatment after confirming the diagnosis?",
      options: [
        "Potassium iodide for 4 weeks",
        "Prednisolone alone for 6 weeks",
        "Full course of anti-TB treatment",
        "Surgical excision of the nodules"
      ],
      answer: 2,
      explanation: "This is erythema induratum of Bazin, a tuberculid caused by hypersensitivity to a hidden focus, and it needs a full anti-TB course to stop relapse. Steroid alone may flare latent disease, potassium iodide is used for erythema nodosum or sporotrichosis, and excision does not treat the cause.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "dermatology-cutaneous-tb-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "less-common",
      question: "A 15-year-old girl has a discharging sinus over a neck swelling for 4 months. (a) What is the likely diagnosis and mechanism? (b) Classify cutaneous tuberculosis. (c) How will you investigate her? (d) How will you manage and follow her under the national programme?",
      openingLines: [
        "A chronic sinus with undermined bluish edges over a cervical node is scrofuloderma, the direct extension of tuberculosis from node to skin.",
        "Cutaneous TB is classified by route of infection and host immunity, and is treated under NTEP like other drug-sensitive TB."
      ],
      answer: [
        {
          heading: "Diagnosis and mechanism (2 marks)",
          points: [
            "Caseating node forms a cold abscess that breaks through skin; undermined edge, thin discharge, puckered scar.",
            "Differential: actinomycosis, NTM, bacterial abscess, malignancy."
          ]
        },
        {
          heading: "Classification (2 marks)",
          points: [
            "Exogenous: chancre, verrucosa cutis.",
            "Endogenous: scrofuloderma, orificial, lupus vulgaris, miliary, gumma.",
            "Tuberculids: lichen scrofulosorum, papulonecrotic, erythema induratum."
          ]
        },
        {
          heading: "Investigations (2 marks)",
          points: [
            "Edge biopsy or node aspirate: histology, AFB, CBNAAT, culture with DST; tissue in saline.",
            "Chest X-ray, sputum NAAT if cough, HIV, glucose, liver tests."
          ]
        },
        {
          heading: "Treatment (3 marks)",
          points: [
            "2HRZE + 4HRE daily by weight band, pyridoxine if at risk.",
            "Dress the sinus; aspirate, do not incise, a cold abscess.",
            "Notify on Ni-kshay, Ni-kshay Poshan Rs 1,000 a month, contact screening and preventive treatment."
          ]
        },
        {
          heading: "Follow-up (1 mark)",
          points: [
            "Monthly weight, adherence, jaundice, vision; response by 4-6 weeks; no response by 8 weeks: repeat tissue for resistance or NTM."
          ]
        }
      ],
      mustDraw: [
        "Table: classification by route and immunity",
        "Sketch: undermined edge of a tuberculous ulcer"
      ],
      markSplit: [
        {
          part: "Diagnosis and mechanism",
          marks: 2
        },
        {
          part: "Classification",
          marks: 2
        },
        {
          part: "Investigations",
          marks: 2
        },
        {
          part: "Treatment",
          marks: 3
        },
        {
          part: "Follow-up",
          marks: 1
        }
      ],
      keywords: [
        "scrofuloderma",
        "undermined edge",
        "CBNAAT",
        "2HRZE/4HRE",
        "Ni-kshay",
        "cold abscess"
      ]
    },
    {
      id: "dermatology-cutaneous-tb-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Write a short note on skin infection due to atypical (non-tuberculous) mycobacteria.",
      openingLines: [
        "Non-tuberculous mycobacteria are environmental organisms of water and soil that enter skin through injury, injection or surgery.",
        "They do not spread like TB and do not respond reliably to the standard anti-TB regimen."
      ],
      answer: [
        {
          heading: "Organisms and presentation (2 marks)",
          points: [
            "M. marinum: fish-tank granuloma, nodules in a line on the arm.",
            "M. abscessus, fortuitum, chelonae: injection and port-site abscesses weeks later.",
            "M. ulcerans: painless undermined Buruli ulcer."
          ]
        },
        {
          heading: "Diagnosis (1 mark)",
          points: [
            "Tissue culture at 30 and 37 degrees C, species and susceptibility; routine culture is sterile."
          ]
        },
        {
          heading: "Treatment and prevention (2 marks)",
          points: [
            "M. marinum: clarithromycin plus ethambutol, about 3-4 months.",
            "M. abscessus: IV amikacin-based combination and surgical removal of nodules.",
            "Buruli: rifampicin plus clarithromycin for 8 weeks.",
            "Sterile water, autoclave or gas-plasma, single-use vials."
          ]
        }
      ],
      mustDraw: [
        "Table: organism, exposure, look and treatment"
      ],
      markSplit: [
        {
          part: "Organisms and presentation",
          marks: 2
        },
        {
          part: "Diagnosis",
          marks: 1
        },
        {
          part: "Treatment and prevention",
          marks: 2
        }
      ],
      keywords: [
        "M. marinum",
        "M. abscessus",
        "port site",
        "clarithromycin",
        "sterilisation"
      ]
    }
  ],
  references: [
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 (tuberculosis; non-tuberculous mycobacterial infections)",
    "Rook's Textbook of Dermatology, 10th edition, 2024",
    "IADVL Textbook of Dermatology, 5th edition, 2022",
    "ICMR Standard Treatment Workflow: Skin (cutaneous) tuberculosis, 2022",
    "NTEP drug-sensitive TB treatment guidance, Central TB Division, MoHFW",
    "WHO fact sheet: Buruli ulcer (Mycobacterium ulcerans infection)",
    "Verma et al., Utility of CB-NAAT in cutaneous tuberculosis, Clinical Epidemiology and Global Health, 2025"
  ]
});

export default topics;
