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

export default topics;
