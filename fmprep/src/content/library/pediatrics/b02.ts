import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "pediatrics-vitamin-a-deficiency",
  title: "Vitamin A Deficiency and Xerophthalmia",
  oneLiner:
    "**Vitamin A deficiency (VAD)** is a state of low body retinol stores (serum retinol **below 0.70 micromol/L, 20 microgram/dL**) that causes **xerophthalmia** - the ocular spectrum graded by the **WHO classification from night blindness (XN) through Bitot's spots (X1B) to keratomalacia (X3)** - together with increased infection and mortality; it is treated with **age-based oral vitamin A on day 1, day 2 and day 14** and prevented in India by **9 doses from 9 months to 5 years**.",
  frequency: "common",
  keywords: [
    "VAD",
    "xerophthalmia",
    "night blindness",
    "nyctalopia",
    "Bitot's spots",
    "keratomalacia",
    "conjunctival xerosis",
    "corneal xerosis",
    "xerophthalmic fundus",
    "retinol",
    "retinol-binding protein",
    "rhodopsin",
    "phrynoderma",
    "nutritional blindness",
    "vitamin A prophylaxis programme",
    "measles blindness",
    "hypervitaminosis A",
    "relative dose response",
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Vitamin A deficiency** is defined biochemically as **serum retinol below 0.70 micromol/L (20 microgram/dL)** and as **severe** below **0.35 micromol/L (10 microgram/dL)**; **xerophthalmia** is the term for all its ocular manifestations. [WHO 2011]",
        "VAD is the **leading cause of preventable childhood blindness** worldwide; WHO estimated about **190 million preschool children** (one third of under-fives in at-risk countries) had low serum retinol and about **5.2 million** were night blind (1995-2005 data). [WHO 2009]",
        "Historically **250 000 to 500 000 children** went blind from VAD every year, and about **half of them died within 12 months** of losing sight, because the same deficiency raises mortality from measles and diarrhoea. [WHO 2009]",
        "In India the **Comprehensive National Nutrition Survey (CNNS 2016-18)** found biochemical VAD (serum retinol below 0.70 micromol/L) in about **18% of children aged 1-4 years, 22% of 5-9 years and 16% of adolescents**, with wide state variation. [CNNS 2019]",
        "Clinical xerophthalmia in India has fallen sharply since the 1970s; keratomalacia is now rare and seen mainly with **severe acute malnutrition, measles and chronic diarrhoea** in poor, food-insecure pockets. [Park 27e]",
        "**NFHS-5 (2019-21)** reported that about **71% of children aged 9-59 months** had received a vitamin A dose in the previous 6 months, up from about 60% in NFHS-4 - coverage of the later doses remains the weak link. [NFHS-5 2021]",
        "Peak age for xerophthalmia is **6 months to 6 years**, when needs are high for growth, weaning diets are poor in vitamin A and infections are frequent; **pregnant and lactating women** are the second at-risk group (maternal night blindness). [Nelson 22e]",
        "VAD is a **public health problem** in a community when serum retinol is below 0.70 micromol/L in **20% or more** of preschool children (severe), **10-19.9%** (moderate) or **2-9.9%** (mild) - by this yardstick India still has a moderate problem by CNNS. [WHO 2011]",
      ],
    },
    {
      heading: "Aetiology and risk factors",
      points: [
        "**Dietary lack** is the main cause: preformed retinol comes only from **animal foods** (liver, egg yolk, milk, butter, ghee, fish liver oil) while plant foods supply **beta-carotene** (green leafy vegetables, yellow-orange fruits and vegetables, red palm oil). [ICMR-NIN 2024]",
        "**Beta-carotene conversion is inefficient** - about **12 microgram of dietary beta-carotene yields 1 microgram of retinol** in a mixed diet, so a vegetarian child needs large amounts of greens with some fat to meet needs. [IOM 2001]",
        "**Early weaning or no breastfeeding**: breast milk, especially **colostrum**, is the infant's main vitamin A source; stopping breastfeeding early or prelacteal feeds remove it, and **maternal VAD lowers milk retinol**. [WHO 2011]",
        "**Protein-energy malnutrition**: the liver cannot make enough **retinol-binding protein (RBP)**, so even existing stores cannot be mobilised - hence xerophthalmia is common in kwashiorkor and marasmus. [Harrison 22e]",
        "**Zinc deficiency** reduces RBP synthesis and retinal function, and often coexists with VAD in malnourished children. [Harrison 22e]",
        "**Infections** - especially **measles**, diarrhoea, respiratory infection, tuberculosis and HIV - reduce intake, increase utilisation and **urinary loss of retinol**, and precipitate eye signs in a child with marginal stores. [Nelson 22e]",
        "**Fat malabsorption** prevents absorption of this fat-soluble vitamin: **cholestasis (biliary atresia), cystic fibrosis, coeliac disease, chronic pancreatitis, short bowel and bariatric surgery** in adults. [Harrison 22e]",
        "**Liver disease** (cirrhosis, alcohol) reduces storage in stellate cells and RBP output; worm infestation (ascaris, giardia) impairs absorption - one reason deworming is paired with supplementation. [Harrison 22e]",
        "Social determinants: **poverty, illiteracy, large family size, low maternal education, food insecurity and seasonal scarcity** of vegetables - clusters of cases occur in siblings and in the lean season. [Park 27e]",
      ],
    },
    {
      heading: "Pathophysiology",
      points: [
        "Dietary retinyl esters and carotenoids are absorbed with fat into **chylomicrons**, delivered to the liver and stored as **retinyl esters in hepatic stellate (Ito) cells**, which hold about **90%** of body stores - enough for several months in a well-fed child. [Harrison 22e]",
        "The liver releases retinol bound to **RBP**, which circulates as a complex with **transthyretin** (prealbumin); this prevents loss in urine, so serum retinol stays normal until liver stores are nearly exhausted. [Harrison 22e]",
        "**Vision**: in rods, **11-cis-retinal** binds opsin to form **rhodopsin**; light isomerises it to all-trans-retinal and triggers the signal; regeneration of rhodopsin needs a fresh supply of retinol, so **rods fail first - night blindness** is the earliest symptom. [Harrison 22e]",
        "**Epithelial differentiation**: **retinoic acid** acts on nuclear **RAR and RXR receptors** to keep mucus-secreting columnar epithelium; without it there is **keratinising squamous metaplasia** with loss of **goblet cells** in the conjunctiva, cornea, respiratory, gut and urinary tracts. [Harrison 22e]",
        "**Conjunctival xerosis** is the dry, wrinkled, non-wettable conjunctiva that results from goblet cell loss; **Bitot's spots** are heaped keratinised epithelium with **foamy appearance from gas-forming Corynebacterium xerosis**. [Khurana 7e]",
        "**Corneal xerosis and keratomalacia**: the corneal epithelium keratinises, stromal collagen is digested by **collagenases** released by inflammatory cells, so the cornea melts painlessly over days - **liquefactive necrosis** that perforates and causes blindness. [Khurana 7e]",
        "**Immunity**: VAD impairs mucosal barriers, **neutrophil and NK cell function, antibody responses and Th2 help**, which is why VAD children die more from measles, diarrhoea and pneumonia - the basis of the mortality benefit of supplementation. [Nelson 22e]",
        "**Measles-VAD vicious cycle**: measles infects epithelium, raises demand and urinary loss, and drops serum retinol; low retinol in turn worsens measles pneumonia, diarrhoea and corneal ulceration - hence **measles blindness**. [WHO 2017]",
        "**Anaemia**: vitamin A is needed to **mobilise iron from stores** and for erythropoiesis, so VAD causes a mild anaemia that responds partly to vitamin A alone. [Harrison 22e]",
        "**Serum retinol falls during infection** because RBP is a **negative acute-phase protein** - a low value in a febrile child may overstate deficiency, so surveys correct with **CRP and AGP**. [WHO 2011]",
      ],
    },
    {
      heading: "Classification - WHO xerophthalmia (the one examiners ask)",
      points: [
        "**XN - night blindness**: difficulty seeing in dim light; the earliest and commonest symptom, fully reversible within **24-48 hours** of vitamin A. [WHO 1997]",
        "**X1A - conjunctival xerosis**: dry, lustreless, wrinkled bulbar conjunctiva that does not wet; **X1B - Bitot's spots**: triangular, silvery-grey, foamy plaques on the temporal bulbar conjunctiva. [WHO 1997]",
        "**X2 - corneal xerosis**: dull, hazy, granular, non-wettable cornea, usually first in the lower part; still **reversible** with prompt treatment. [WHO 1997]",
        "**X3A - corneal ulceration or keratomalacia** involving **less than one third** of the corneal surface; **X3B** involving **one third or more** - an ocular emergency. [WHO 1997]",
        "**XS - corneal scar** (healed xerophthalmia: nebula, leucoma, adherent leucoma, phthisis bulbi); **XF - xerophthalmic fundus** (small white dots in the peripheral retina). [WHO 1997]",
        "X1A is no longer used in surveys because it is **unreliable to grade**; the **public health prevalence criteria** use XN, X1B, X2/X3 and XS in children 6-71 months. [WHO 1997]",
        "**WHO prevalence cut-offs** for a public health problem: **XN over 1%** (24-71 months), **X1B over 0.5%**, **X2 + X3A + X3B over 0.01%**, **XS over 0.05%**, and **serum retinol below 0.35 micromol/L in over 5%**. [WHO 1997]",
        "Stages **XN, X1 and X2 are reversible** without permanent damage; **X3 leaves scarring** of varying degree and X3B usually ends in blindness of that eye. [Park 27e]",
      ],
    },
    {
      heading: "Clinical features - history",
      points: [
        "**Night blindness** in a child: the mother notices the child **stumbles or cannot find things at dusk**, sits still in the evening or will not play after dark; local words exist in most Indian languages. [Park 27e]",
        "Ask about **recent measles** (within 1-3 months), prolonged or persistent **diarrhoea**, pneumonia, tuberculosis or worm infestation - these precipitate xerophthalmia. [WHO 1997]",
        "Ask about **diet**: breastfeeding duration, age at weaning, intake of green leafy vegetables, yellow fruits, milk and eggs, and whether the family uses any fat in cooking. [Nelson 22e]",
        "Ask about **vitamin A doses received** - check the **Mother and Child Protection card** for the 9-month and subsequent doses; a child who missed doses is at risk. [MoHFW 2016]",
        "**Photophobia, eye rubbing and keeping eyes closed** suggest corneal involvement; a mother may notice a **white spot or haziness on the black of the eye**. [Khurana 7e]",
        "Systemic complaints: **dry rough skin**, poor growth, recurrent infections, loss of appetite and lethargy; in older children and adults, **follicular rash** on elbows and knees. [Harrison 22e]",
        "In women, **night blindness in late pregnancy** is a marker of maternal VAD and of higher maternal and infant mortality; ask in antenatal visits in high-risk areas. [WHO 2011]",
        "Adults with VAD present with night blindness after **bariatric surgery, cholestatic liver disease, Crohn's disease or chronic pancreatitis** - think of it in malabsorption. [Harrison 22e]",
      ],
    },
    {
      heading: "Examination findings",
      points: [
        "**Assess nutrition first**: weight-for-height, MUAC and oedema - xerophthalmia with SAM is a medical emergency (see the Severe Acute Malnutrition topic). [WHO 2013]",
        "Examine the eyes **gently with a torch** in good light; in a child with suspected keratomalacia **never press on the globe** - use a lid retractor or let the child open the eyes, since the cornea may perforate. [WHO 1997]",
        "**Conjunctival xerosis**: the bulbar conjunctiva looks dry, rough and wrinkled (like **sand banks at low tide**), with pigmentation, and loses its wet sheen when the child stops blinking. [Khurana 7e]",
        "**Bitot's spots**: bilateral, triangular, silvery-white, foamy plaques, base towards the limbus, usually **temporal** (later nasal), that cannot be wiped off completely; in older children they may persist after treatment as a sign of past deficiency. [Khurana 7e]",
        "**Corneal xerosis**: hazy, dull, granular cornea, with loss of the bright corneal reflex; the child often has photophobia. [WHO 1997]",
        "**Keratomalacia**: a soft, grey-white, melting area of cornea, often with **little pain or redness**, which may perforate with iris prolapse; the classic picture is a **listless, malnourished child with both eyes involved**. [Khurana 7e]",
        "Skin: **xerosis and follicular hyperkeratosis (phrynoderma, toad skin)** on the extensor surfaces of arms, thighs and buttocks - not specific, as essential fatty acid and B-complex deficiency cause similar change. [Harrison 22e]",
        "Look for associated signs: **pallor (anaemia), angular stomatitis, measles rash or desquamation, oral thrush, dehydration and signs of pneumonia**. [Nelson 22e]",
        "**Fundus** (older children): small yellow-white dots in the peripheral retina - **xerophthalmic fundus (XF)** - that regress with vitamin A. [Khurana 7e]",
      ],
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Retinitis pigmentosa** also causes night blindness but is **progressive, familial**, with **bone-spicule pigmentation**, attenuated arterioles and waxy disc pallor, and does not respond to vitamin A. [Khurana 7e]",
        "**Congenital stationary night blindness** and high myopia cause night blindness from early life with a normal anterior segment and no response to supplementation. [Khurana 7e]",
        "**Pinguecula** is a yellowish nasal or temporal nodule in adults exposed to sun, and **pterygium** is a fleshy vascular wing growing onto the cornea - neither is foamy or associated with night blindness. [Khurana 7e]",
        "**Dry eye of Sjogren syndrome or Stevens-Johnson syndrome** gives conjunctival dryness but in adults with autoimmune features or a drug history, with Schirmer test abnormality. [Khurana 7e]",
        "**Bacterial or fungal keratitis** is usually **unilateral, painful, red**, with hypopyon and a history of trauma, while keratomalacia is **bilateral, relatively painless** and occurs in a malnourished child. [Khurana 7e]",
        "**Measles keratitis** (punctate epithelial keratitis) occurs during measles itself and heals, whereas **measles-associated keratomalacia** follows weeks later in a vitamin A depleted child - both children still get vitamin A. [WHO 2017]",
        "**Exposure keratopathy** (facial palsy, unconscious child, proptosis) affects the lower exposed cornea with incomplete lid closure, and **herpes simplex keratitis** shows a dendritic ulcer staining with fluorescein. [Khurana 7e]",
      ],
    },
    {
      heading: "Investigations",
      points: [
        "Xerophthalmia is a **clinical diagnosis** - **treat on clinical suspicion**; never delay vitamin A for a blood test. [WHO 1997]",
        "**Serum retinol** (HPLC): **below 0.70 micromol/L (20 microgram/dL) deficient**, **below 0.35 micromol/L (10 microgram/dL) severe**; interpret with CRP and AGP because infection lowers it. [WHO 2011]",
        "**Serum retinol-binding protein** is a cheaper surrogate used in surveys (dried blood spots), with roughly the same cut-off in molar terms as retinol. [WHO 2011]",
        "**Relative dose response (RDR) test**: retinol measured before and 5 hours after a small oral dose of retinyl ester; a rise of **20% or more** indicates **low liver stores** even when the fasting level is normal. [Harrison 22e]",
        "**Breast-milk retinol** below **1.05 micromol/L** (or below 8 microgram/g milk fat) indicates VAD in a lactating population. [WHO 2011]",
        "**Conjunctival impression cytology** (loss of goblet cells, keratinised epithelium) and **dark adaptometry** are research and survey tools, not OPD tests. [Park 27e]",
        "Supporting tests in a sick child: **haemoglobin** (anaemia), **serum albumin and zinc**, stool for parasites, **chest X-ray and Mantoux** if TB is suspected, HIV test and investigations for malabsorption where indicated. [Nelson 22e]",
        "**Slit-lamp examination with fluorescein** by the ophthalmologist grades corneal involvement and detects perforation; avoid it in a child whose cornea is visibly melting until vitamin A is given. [Khurana 7e]",
      ],
    },
    {
      heading: "Management in OPD / primary care",
      points: [
        "**Treatment schedule (all stages, including XN and X1B)**: oral vitamin A in the age-based dose on **day 1 (at diagnosis), day 2 and day 14** (2 weeks later). [WHO 1997]",
        "**Age-based dose**: **under 6 months 50 000 IU**, **6-11 months 100 000 IU**, **12 months and older 200 000 IU** - by mouth, using the **oil-based** preparation. [WHO 1997]",
        "The Indian supply is **vitamin A solution 1 lakh IU per mL**; give **1 mL (1 lakh IU)** at 6-11 months and **2 mL (2 lakh IU)** from 12 months, using **only the spoon supplied** with the bottle - never a teaspoon or a dropper estimate. [MoHFW 2016]",
        "If a child has received a **prophylactic dose within the last 1 month**, still treat xerophthalmia with the full schedule - but in a child **without eye signs** do not repeat a prophylactic dose within 1 month to avoid toxicity. [WHO 1997]",
        "**Women of reproductive age** (pregnant or may become pregnant) with **XN or X1B**: **10 000 IU daily or 25 000 IU weekly for at least 4 weeks** - never the 200 000 IU dose because of **teratogenicity**. [WHO 1997]",
        "**Women with active corneal lesions (X2, X3)** are given the full **200 000 IU schedule (days 1, 2, 14)** even if pregnant, because the risk of blindness outweighs teratogenic risk. [WHO 1997]",
        "**Diet counselling**: daily **dark green leafy vegetables** (drumstick leaves, amaranth, spinach, fenugreek), **yellow-orange fruits** (mango, papaya), carrots and pumpkin, cooked with **a little oil**; eggs, milk and liver for non-vegetarians. [ICMR-NIN 2024]",
        "Treat the **precipitating illness**: ORS and zinc for diarrhoea, antibiotics for pneumonia, ATT for tuberculosis, **albendazole** for worms, and continue breastfeeding. [Nelson 22e]",
        "**Topical eye care** for X2 and above: **antibiotic eye ointment** (chloramphenicol or ciprofloxacin) and **eye shield**, then refer the same day (see IPD section). [WHO 1997]",
      ],
    },
    {
      heading: "Management in IPD / emergency",
      points: [
        "**Admit**: corneal xerosis, any **keratomalacia or ulcer**, xerophthalmia with **SAM, measles, severe dehydration or pneumonia**, and any child who cannot take oral medicine. [WHO 1997]",
        "**Corneal involvement is an emergency**: give the first dose of vitamin A **immediately**, not after admission paperwork, because the cornea can melt within hours. [WHO 1997]",
        "**Persistent vomiting or severe malabsorption**: give **water-miscible vitamin A intramuscularly at half the oral dose** (50 000 IU at 6-11 months, 100 000 IU from 12 months); **oil-based vitamin A must never be injected**. [WHO 1997]",
        "**Eye care in keratomalacia**: topical **broad-spectrum antibiotic** (for example ciprofloxacin or chloramphenicol) 4-6 times a day, **atropine 1% eye ointment** if there is iridocyclitis, a protective shield, and **no patching under pressure**; ophthalmology review. [Khurana 7e]",
        "**Severe acute malnutrition**: WHO 2013 advises that a child on **F-75, F-100 or RUTF** (which contain vitamin A) does **not** need a high-dose capsule unless there are **eye signs or recent measles**; Indian facility SAM guidelines still give a **single dose on day 1** unless given in the past month. [WHO 2013]",
        "**SAM with eye signs**: give the full three-dose treatment schedule (days 1, 2 and 14) regardless of feeding regimen, and nurse the eyes as above. [WHO 2013]",
        "**Measles in hospital**: every child gets vitamin A on **day 1 and day 2** (age dose), and a **third dose at 2-4 weeks** if any eye sign of VAD is present (see the Exanthematous Fevers topic). [WHO 2017]",
        "**Monitor**: night blindness improves in **24-48 hours**, Bitot's spots fade in 2-5 days, corneal xerosis clears in 2-5 days and ulcers heal over 1-4 weeks; check daily for perforation. [WHO 1997]",
        "Surgical care later: **penetrating keratoplasty** for a visually significant scar, **tarsorrhaphy** or conjunctival flap for threatened perforation, and evisceration for a phthisical eye. [Khurana 7e]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Newborns**: WHO does **not recommend neonatal vitamin A supplementation** as a public health measure (no consistent mortality benefit); protect the baby through **early and exclusive breastfeeding**. [WHO 2011]",
        "**Postpartum mothers**: high-dose supplementation of mothers after delivery is **no longer recommended** (no benefit to infant survival); the earlier Indian practice of 2 lakh IU postpartum was withdrawn. [WHO 2011]",
        "**Pregnancy**: routine vitamin A is **not recommended**; it is used only where VAD is a severe public health problem, at **up to 10 000 IU daily or 25 000 IU weekly** from 12 weeks to delivery to prevent night blindness. [WHO 2011]",
        "**Isotretinoin and high-dose retinoids** are **teratogenic** (craniofacial, cardiac and CNS defects); avoid doses above **10 000 IU/day** in early pregnancy. [Harrison 22e]",
        "**HIV, TB and chronic diarrhoea**: children follow the same supplementation schedule; there is no extra benefit from additional routine doses beyond the programme. [WHO 2011]",
        "**Cholestasis and cystic fibrosis**: need **daily oral water-miscible fat-soluble vitamin (ADEK) supplements** with monitoring of serum levels, not 6-monthly mega-doses. [Nelson 22e]",
        "**Post-bariatric adults**: routine daily multivitamins containing vitamin A, with levels checked yearly; night blindness after malabsorptive surgery needs higher oral doses. [Harrison 22e]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**Blindness** from corneal scarring or perforation (XS, phthisis bulbi) - VAD was historically the commonest cause of blindness in Indian children under 5. [Park 27e]",
        "**Mortality**: clinically and subclinically deficient children have higher death rates from **measles, diarrhoea and pneumonia**; up to half of children blinded by keratomalacia die within a year. [WHO 2009]",
        "A **Cochrane review (Imdad, 2022)** found that vitamin A supplementation at 6-59 months reduces **all-cause mortality by about 12%** and diarrhoea mortality by about 12%, and reduces measles and diarrhoea incidence. [Cochrane 2022]",
        "**Stunting and growth faltering**, **anaemia** and impaired cell-mediated immunity are recognised systemic consequences. [Nelson 22e]",
        "**Acute hypervitaminosis A** from a mega-dose: **raised intracranial pressure** (headache, vomiting, **bulging fontanelle in infants**), irritability and drowsiness lasting 24-48 hours, then skin peeling. [Nelson 22e]",
        "**Chronic toxicity** (repeated high doses): **pseudotumour cerebri**, hepatotoxicity and fibrosis, bone pain and hyperostosis, hypercalcaemia, alopecia and dry skin. [Harrison 22e]",
        "The **Assam 2001 incident**, where children were dosed with wrong measuring cups during a mass campaign, is the Indian reminder that **correct spoon and correct dose** matter. [Park 27e]",
        "Prognosis of eye lesions: **XN, X1 and X2 recover fully**; X3A heals with a scar that may spare vision; **X3B usually leaves a blind eye**. [WHO 1997]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer the same day** to an eye unit or district hospital: corneal xerosis, any corneal ulcer or melting, perforation, or xerophthalmia in a child with SAM or measles. [WHO 1997]",
        "Give the **first vitamin A dose before referral** - the dose at the PHC or Ayushman Arogya Mandir is the most important one. [WHO 1997]",
        "**Follow-up on day 14** for the third dose, then monthly until the eye signs have cleared and nutrition has improved. [WHO 1997]",
        "Record each dose on the **MCP card** and in the immunisation register so that the next prophylactic dose is not repeated within 1 month. [MoHFW 2016]",
        "Monitor **growth** (weight, height, MUAC) and **haemoglobin** - VAD rarely occurs alone; treat coexisting iron deficiency and zinc deficiency. [Nelson 22e]",
        "Screen **siblings** and other under-fives in the household, and notify clusters of cases to the block health team as a programme failure. [Park 27e]",
        "Long-term ophthalmology follow-up for children with corneal scars for **amblyopia management, optical correction and keratoplasty** planning. [Khurana 7e]",
      ],
    },
    {
      heading: "Prevention and the national programme",
      points: [
        "India started the **National Prophylaxis Programme against Nutritional Blindness in 1970**; it is now part of the **RMNCH+A child health package** under the National Health Mission. [Park 27e]",
        "**Current schedule - 9 doses**: **1 lakh IU at 9 months with MR-1**, **2 lakh IU at 16-18 months with MR-2/DPT booster**, then **2 lakh IU every 6 months until 5 years** - a total of **17 lakh IU**. [MoHFW 2016]",
        "Many states deliver the 6-monthly doses through **biannual vitamin A rounds** (often with deworming), using ASHAs and anganwadi workers to reach children who miss routine sessions. [MoHFW 2016]",
        "WHO recommends high-dose supplementation for **6-59 months** where VAD is a public health problem: **100 000 IU once at 6-11 months, 200 000 IU every 4-6 months at 12-59 months**. [WHO 2011]",
        "**Food-based approaches**: promotion of **exclusive breastfeeding to 6 months**, kitchen gardens, green leafy vegetables and yellow fruits through ICDS and **POSHAN Abhiyaan / Mission Poshan 2.0**. [ICMR-NIN 2024]",
        "**Food fortification**: the FSSAI **+F** standards permit fortification of **edible oil and milk with vitamin A and D**; fortified oil is used in many state food schemes. [FSSAI 2018]",
        "**Control of infections**: **measles-rubella immunisation** (2 doses), ORS-zinc for diarrhoea, deworming and WASH all reduce vitamin A loss. [Park 27e]",
        "**Biofortification** (orange-fleshed sweet potato, high-provitamin-A maize) and red palm oil are supplementary strategies used in some programmes. [WHO 2011]",
      ],
    },
    {
      heading: "Latest guideline updates (2023-2026)",
      points: [
        "**WHO wasting guideline 2023** (management of wasting and nutritional oedema) keeps the 2013 position: children with SAM on WHO-standard therapeutic foods do **not need routine high-dose vitamin A** unless eye signs or measles. [WHO 2023]",
        "**ICMR-NIN Dietary Guidelines for Indians 2024** stress diet diversity with green leafy vegetables and yellow-orange produce as the sustainable source of vitamin A. [ICMR-NIN 2024]",
        "**Cochrane 2022 update (Imdad)** confirmed a roughly **12% reduction in all-cause mortality** with supplementation at 6-59 months, supporting continued programmes where deficiency persists. [Cochrane 2022]",
        "After **CNNS 2016-18** showed lower deficiency than expected, Indian experts have debated **targeting rather than universal** supplementation; national policy in 2026 remains the **universal 9-dose schedule**. [CNNS 2019]",
        "The **2024-2025 measles outbreaks** (including in the USA) led AAP and CDC to reiterate **vitamin A for every child with measles** as supportive treatment, while stressing it is **not a substitute for MR/MMR vaccination**. [AAP Red Book 2024]",
        "WHO 2011 guidelines on neonatal, postpartum and pregnancy supplementation (no routine use) remain current and were not reversed in later reviews. [WHO 2011]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Most asked: **WHO classification of xerophthalmia** with prevalence criteria, the **treatment schedule (day 1, 2, 14)**, and the **Indian prophylaxis schedule (9 doses, 17 lakh IU)**. [Park 27e]",
        "**Earliest symptom**: night blindness; **earliest sign**: conjunctival xerosis; **pathognomonic-type sign**: Bitot's spots; **most specific community indicator**: XN in 24-71 months and X1B. [Park 27e]",
        "Common mistake: **giving the 2 lakh IU dose to a pregnant woman with night blindness** - she needs 10 000 IU daily or 25 000 IU weekly; the high dose is only for corneal lesions. [WHO 1997]",
        "Common mistake: **injecting oil-based vitamin A** - only water-miscible preparations are given IM, at half the oral dose. [WHO 1997]",
        "Viva: why does measles precipitate keratomalacia - **increased utilisation, urinary loss, reduced intake and epithelial damage** in a child with marginal stores. [WHO 2017]",
        "Viva: why is serum retinol a poor marker of stores - it is **homeostatically held** until liver stores are near exhausted and **falls in infection** (negative acute-phase RBP). [Harrison 22e]",
        "Remember the units: **1 IU = 0.3 microgram retinol**, so 2 lakh IU = 60 mg retinol (as about 110 mg retinyl palmitate). [WHO 1997]",
      ],
    },
  ],
  tables: [
    {
      heading: "WHO classification of xerophthalmia with public health criteria",
      columns: ["Code", "Sign", "Description", "Reversible?", "Public health cut-off (6-71 months)"],
      rows: [
        ["XN", "Night blindness", "Cannot see in dim light; earliest symptom", "Yes, in 24-48 h", "Over 1% (24-71 months)"],
        ["X1A", "Conjunctival xerosis", "Dry, wrinkled, non-wettable bulbar conjunctiva", "Yes", "Not used (unreliable)"],
        ["X1B", "Bitot's spots", "Triangular foamy silvery plaques, temporal conjunctiva", "Yes (may persist in older children)", "Over 0.5%"],
        ["X2", "Corneal xerosis", "Dull, hazy, granular cornea", "Yes, in 2-5 days", "X2+X3A+X3B over 0.01%"],
        ["X3A", "Corneal ulcer/keratomalacia under 1/3 of cornea", "Melting, ulceration of part of the cornea", "Heals with scar", "Included above"],
        ["X3B", "Keratomalacia 1/3 or more of cornea", "Extensive melting, perforation", "Usually blind eye", "Included above"],
        ["XS", "Corneal scar", "Nebula, leucoma, phthisis bulbi", "No", "Over 0.05%"],
        ["XF", "Xerophthalmic fundus", "White dots in peripheral retina", "Yes", "Not used"],
      ],
    },
    {
      heading: "Drug table - vitamin A treatment and prophylaxis",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Vitamin A oil (treatment), under 6 months", "50 000 IU orally", "Day 1, day 2, day 14", "Bulging fontanelle, vomiting (transient)"],
        ["Vitamin A oil (treatment), 6-11 months", "100 000 IU (1 mL of 1 lakh IU/mL) orally", "Day 1, day 2, day 14", "Transient raised ICP; use supplied spoon only"],
        ["Vitamin A oil (treatment), 12 months and older", "200 000 IU (2 mL) orally", "Day 1, day 2, day 14", "Headache, vomiting, drowsiness, desquamation"],
        ["Water-miscible vitamin A IM", "Half the oral dose (50 000 IU at 6-11 months; 100 000 IU from 12 months)", "Only if vomiting or severe malabsorption; then oral", "Never inject oil-based vitamin A"],
        ["Vitamin A, women of reproductive age with XN/X1B", "10 000 IU daily or 25 000 IU weekly orally", "At least 4 weeks", "Avoid high dose: teratogenic"],
        ["Vitamin A prophylaxis (India)", "1 lakh IU at 9 months; 2 lakh IU at 16-18 months and 6-monthly", "Up to 5 years (9 doses)", "Do not repeat within 1 month; record on MCP card"],
        ["Antibiotic eye ointment (chloramphenicol 1% or ciprofloxacin 0.3%)", "Topical, 4-6 times a day", "Until epithelium heals", "Local irritation; no steroid drops"],
        ["Atropine 1% eye ointment", "Topical, once or twice daily", "While iridocyclitis is present", "Flushing, fever in infants; avoid overdose"],
      ],
    },
    {
      heading: "Differential diagnosis",
      columns: ["Condition", "Look-alike feature", "Discriminating feature"],
      rows: [
        ["Retinitis pigmentosa", "Night blindness", "Familial, progressive, bone-spicule fundus, no response to vitamin A"],
        ["Congenital stationary night blindness", "Night blindness", "From infancy, non-progressive, normal diet and nutrition"],
        ["Pinguecula", "Conjunctival plaque", "Yellow nodule in sun-exposed adult, not foamy, no night blindness"],
        ["Pterygium", "Triangular conjunctival lesion", "Fleshy, vascular, grows onto the cornea"],
        ["Bacterial or fungal keratitis", "Corneal ulcer", "Unilateral, painful, red, hypopyon, trauma history"],
        ["Herpes simplex keratitis", "Corneal ulcer", "Dendritic ulcer staining with fluorescein, recurrent"],
        ["Exposure keratopathy", "Lower corneal drying", "Incomplete lid closure: facial palsy, coma, proptosis"],
        ["Sjogren or Stevens-Johnson dry eye", "Conjunctival dryness", "Adult, autoimmune or drug history, low Schirmer"],
      ],
    },
    {
      heading: "Investigations and cut-offs",
      columns: ["Test", "Cut-off", "Interpretation"],
      rows: [
        ["Serum retinol", "Below 0.70 micromol/L (20 microgram/dL)", "Deficiency; below 0.35 micromol/L (10 microgram/dL) severe"],
        ["Serum retinol, population", "Low in 20% or more of children", "Severe public health problem (10-19.9% moderate, 2-9.9% mild)"],
        ["Retinol-binding protein", "Roughly equivalent molar cut-off", "Survey surrogate; also falls in PEM and infection"],
        ["Relative dose response", "Rise of 20% or more at 5 h", "Low liver stores despite normal fasting retinol"],
        ["Breast-milk retinol", "Below 1.05 micromol/L", "Maternal and infant VAD in the population"],
        ["CRP / AGP", "Raised", "Correct serum retinol for inflammation"],
        ["Impression cytology", "Loss of goblet cells", "Subclinical conjunctival VAD (research)"],
      ],
    },
    {
      heading: "Special groups - who gets what",
      columns: ["Group", "Recommendation", "Note"],
      rows: [
        ["Child with any xerophthalmia", "Age dose on day 1, 2 and 14", "Treat even if prophylaxis given recently"],
        ["Child with measles", "Age dose on day 1 and 2; third at 2-4 weeks if eye signs", "All children with measles, regardless of country"],
        ["SAM on F-75/F-100/RUTF, no eye signs", "No routine high dose (WHO); single dose day 1 (Indian facility protocol)", "Full schedule if eye signs or measles"],
        ["Newborn", "Not recommended", "Promote early exclusive breastfeeding"],
        ["Postpartum mother", "Not recommended", "Earlier practice withdrawn"],
        ["Pregnant woman with XN/X1B", "10 000 IU daily or 25 000 IU weekly, 4 weeks or more", "Never 200 000 IU unless corneal lesions"],
      ],
    },
  ],
  redFlags: [
    "Any **corneal haziness, ulcer or melting (X2, X3)** - give vitamin A now and refer the same day",
    "**Xerophthalmia with severe acute malnutrition** or bilateral pitting oedema",
    "**Measles** (current or in the last 1-3 months) with photophobia or any eye sign",
    "**Corneal perforation** or iris prolapse - shield the eye without pressure and refer",
    "**Persistent vomiting or severe diarrhoea** preventing oral vitamin A",
    "**Bulging fontanelle, persistent vomiting or drowsiness** after a dose - suspect toxicity or another cause",
    "Child with xerophthalmia and **pneumonia, severe dehydration or danger signs**",
  ],
  pearls: [
    "Treatment is **day 1, day 2, day 14** - same schedule for every stage from XN to X3B.",
    "Doses: **50 000 under 6 months, 1 lakh at 6-11 months, 2 lakh from 1 year** - 'half, one, two'.",
    "India: **9 doses, 17 lakh IU**, first with **MR-1 at 9 months**, then 6-monthly to 5 years.",
    "**Earliest symptom night blindness, earliest sign conjunctival xerosis**, community marker Bitot's spots (over 0.5%).",
    "Pregnant woman with night blindness: **10 000 IU daily or 25 000 IU weekly** - never the mega-dose unless the cornea is involved.",
    "**Never inject oil**: IM vitamin A is water-miscible, at half the oral dose.",
    "Every child with **measles gets vitamin A** - it cuts measles mortality and prevents measles blindness.",
    "Keratomalacia is **painless, bilateral, in a malnourished child**; bacterial keratitis is painful and unilateral.",
    "Do not press on the globe when examining a child with keratomalacia - the cornea may perforate.",
  ],
  mcqs: [
    {
      id: "pediatrics-vitamin-a-deficiency-q1",
      stem:
        "In the WHO classification of xerophthalmia, keratomalacia involving one third or more of the corneal surface is coded as:",
      options: ["X2", "X3A", "X3B", "XS"],
      answer: 2,
      explanation:
        "X3B is corneal ulceration or keratomalacia involving one third or more of the cornea. X3A is the same process involving less than one third, X2 is corneal xerosis without ulceration, and XS is a healed corneal scar - these are the codes commonly confused with it.",
      difficulty: "easy",
    },
    {
      id: "pediatrics-vitamin-a-deficiency-q2",
      stem:
        "A 3-year-old boy with Bitot's spots and night blindness is brought to a PHC. He received his routine vitamin A dose 3 weeks ago. What is the correct management?",
      options: [
        "Wait for the next 6-monthly dose, since a dose was given less than a month ago",
        "Give 2 lakh IU orally today, tomorrow and after 2 weeks",
        "Give 1 lakh IU orally once and repeat after 6 months",
        "Give 25 000 IU orally weekly for 4 weeks",
      ],
      answer: 1,
      explanation:
        "Any stage of xerophthalmia, including XN and X1B, is treated with the full age dose (2 lakh IU from 12 months) on day 1, day 2 and day 14, even if a prophylactic dose was given recently. The one-month interval rule applies to prophylaxis without eye signs, a single 1 lakh IU dose is the 9-month prophylactic dose, and the weekly 25 000 IU regimen is for women of reproductive age.",
      difficulty: "moderate",
    },
    {
      id: "pediatrics-vitamin-a-deficiency-q3",
      stem:
        "Under the Indian vitamin A prophylaxis programme, the total vitamin A given to a child from 9 months to 5 years is:",
      options: ["5 lakh IU", "9 lakh IU", "12 lakh IU", "17 lakh IU"],
      answer: 3,
      explanation:
        "The programme gives 1 lakh IU at 9 months and then eight doses of 2 lakh IU (16-18 months and every 6 months to 5 years) - 1 + 16 = 17 lakh IU in 9 doses. Nine lakh IU confuses the number of doses with the total, while 5 lakh and 12 lakh IU match no version of the schedule.",
      difficulty: "easy",
    },
    {
      id: "pediatrics-vitamin-a-deficiency-q4",
      stem:
        "A woman at 20 weeks of pregnancy complains of night blindness; examination shows Bitot's spots but a clear cornea. The recommended treatment is:",
      options: [
        "200 000 IU orally on day 1, day 2 and day 14",
        "Vitamin A 10 000 IU orally daily for at least 4 weeks",
        "No treatment until after delivery because vitamin A is teratogenic",
        "Water-miscible vitamin A 100 000 IU intramuscularly once",
      ],
      answer: 1,
      explanation:
        "Women who are or may become pregnant with XN or X1B receive low-dose vitamin A, 10 000 IU daily (or 25 000 IU weekly) for at least 4 weeks. The 200 000 IU schedule is reserved for active corneal lesions because of teratogenic risk, withholding treatment leaves maternal VAD untreated, and IM injection is only for vomiting or malabsorption.",
      difficulty: "moderate",
    },
    {
      id: "pediatrics-vitamin-a-deficiency-q5",
      stem:
        "A 2-year-old with severe acute malnutrition is admitted to a nutrition rehabilitation centre and started on F-75. He has no eye signs and no history of measles. According to WHO 2013 (retained in the 2023 wasting guideline), regarding high-dose vitamin A:",
      options: [
        "Give 2 lakh IU on day 1, day 2 and day 14",
        "Give 2 lakh IU intramuscularly on admission",
        "Routine high-dose vitamin A is not needed because therapeutic feeds contain vitamin A",
        "Give 1 lakh IU daily until discharge",
      ],
      answer: 2,
      explanation:
        "WHO advises that children with SAM receiving F-75, F-100 or RUTF meeting WHO specifications do not need a high-dose capsule unless they have eye signs or recent measles; Indian facility protocols still give a single day-1 dose, a known difference. The three-dose schedule is for eye signs, IM injection is not routine, and daily lakh doses would cause toxicity.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "pediatrics-vitamin-a-deficiency-t1",
      paper: "III",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question:
        "Classify xerophthalmia. Describe the pathophysiology, clinical features, treatment and prevention of vitamin A deficiency in children, and its relationship with measles and malnutrition.",
      openingLines: [
        "Vitamin A deficiency is a state of depleted body retinol (serum retinol below 0.70 micromol/L) that causes xerophthalmia, impaired immunity and higher child mortality, and remains the leading cause of preventable childhood blindness.",
        "Xerophthalmia is graded by the WHO classification from night blindness (XN) through Bitot's spots (X1B) and corneal xerosis (X2) to keratomalacia (X3), corneal scar (XS) and xerophthalmic fundus (XF).",
      ],
      answer: [
        {
          heading: "Burden and causes",
          points: [
            "CNNS 2016-18: VAD in about 18% of 1-4 year olds; peak age 6 months to 6 years.",
            "Causes: poor diet, early weaning, **PEM (low RBP)**, zinc deficiency, **measles**, diarrhoea, worms, malabsorption.",
          ],
        },
        {
          heading: "Pathophysiology",
          points: [
            "Rhodopsin needs 11-cis-retinal - rods fail first: **night blindness**.",
            "Retinoic acid maintains mucus epithelium - deficiency causes **keratinising metaplasia**, goblet cell loss, xerosis, Bitot's spots, keratomalacia.",
            "Impaired mucosal and cellular immunity - more severe measles, diarrhoea, pneumonia.",
          ],
        },
        {
          heading: "WHO classification",
          points: [
            "XN, X1A, X1B, X2, X3A (under 1/3 cornea), X3B (1/3 or more), XS, XF.",
            "Prevalence criteria: XN over 1%, X1B over 0.5%, X2-X3 over 0.01%, XS over 0.05%, serum retinol below 0.35 micromol/L over 5%.",
          ],
        },
        {
          heading: "Clinical features",
          points: [
            "Night blindness, dry wrinkled conjunctiva, foamy temporal **Bitot's spots**, hazy cornea, painless corneal melting.",
            "Systemic: phrynoderma, growth faltering, anaemia, recurrent infection.",
          ],
        },
        {
          heading: "Treatment",
          points: [
            "Oral vitamin A **day 1, 2 and 14**: under 6 months 50 000 IU, 6-11 months 1 lakh IU, 12 months and over 2 lakh IU.",
            "Vomiting or malabsorption: water-miscible IM at half dose; women with XN/X1B 10 000 IU daily or 25 000 IU weekly for 4 weeks.",
            "Corneal lesions: antibiotic ointment, atropine if iritis, shield, treat SAM and infection, refer.",
          ],
        },
        {
          heading: "Measles and malnutrition link",
          points: [
            "Measles increases utilisation and urinary loss and damages epithelium - vitamin A to every child with measles on day 1 and 2.",
            "PEM lowers RBP; SAM with eye signs gets full schedule; on WHO therapeutic feeds without eye signs no routine high dose (WHO 2013/2023).",
          ],
        },
        {
          heading: "Prevention",
          points: [
            "India: 9 doses (1 lakh IU at 9 months, then 2 lakh IU 6-monthly to 5 years; 17 lakh IU total).",
            "Breastfeeding, green leafy and yellow vegetables, fortified oil and milk, MR vaccination, deworming.",
          ],
        },
      ],
      mustDraw: [
        "Table of the WHO xerophthalmia classification with public health cut-offs",
        "Flow chart of the treatment schedule (day 1, 2, 14) by age",
        "Diagram of the measles-VAD vicious cycle",
      ],
      markSplit: [
        { part: "Definition, burden and causes", marks: 1 },
        { part: "Pathophysiology", marks: 1.5 },
        { part: "WHO classification with criteria", marks: 2 },
        { part: "Clinical features", marks: 1.5 },
        { part: "Treatment", marks: 2 },
        { part: "Measles/malnutrition link and prevention", marks: 2 },
      ],
      keywords: ["xerophthalmia", "WHO classification", "Bitot's spots", "keratomalacia", "day 1 2 14", "measles", "SAM", "prophylaxis"],
    },
    {
      id: "pediatrics-vitamin-a-deficiency-t2",
      paper: "III",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the vitamin A prophylaxis programme in India.",
      openingLines: [
        "The National Prophylaxis Programme against Nutritional Blindness was started in India in 1970 to prevent xerophthalmia and reduce child mortality, and is now part of the RMNCH+A child health package under NHM.",
        "It gives 9 oral doses of vitamin A - 1 lakh IU at 9 months and 2 lakh IU every 6 months from 16-18 months to 5 years - a total of 17 lakh IU.",
      ],
      answer: [
        {
          heading: "Schedule and delivery",
          points: [
            "1 lakh IU (1 mL) at 9 months with MR-1; 2 lakh IU (2 mL) at 16-18 months with MR-2/DPT booster; then 2 lakh IU 6-monthly to 5 years.",
            "Solution of **1 lakh IU per mL**, given with the spoon supplied; recorded on the MCP card.",
            "Routine immunisation sessions plus **biannual vitamin A rounds** through ASHA and AWW.",
          ],
        },
        {
          heading: "Rationale and evidence",
          points: [
            "A mega-dose fills liver stores for about 4-6 months.",
            "Cochrane 2022: about 12% lower all-cause mortality at 6-59 months.",
          ],
        },
        {
          heading: "Precautions and issues",
          points: [
            "No repeat within 1 month for prophylaxis; transient bulging fontanelle or vomiting may occur.",
            "Assam 2001 overdosing - stresses correct measure; coverage about 71% (NFHS-5); debate on targeting after CNNS.",
          ],
        },
        {
          heading: "Complementary measures",
          points: [
            "Breastfeeding, dietary diversity, fortified oil and milk (FSSAI +F), MR vaccination, ORS-zinc, deworming.",
            "Newborn and postpartum supplementation no longer recommended (WHO 2011).",
          ],
        },
      ],
      mustDraw: ["Timeline of the 9-dose schedule from 9 months to 5 years"],
      markSplit: [
        { part: "Background and objective", marks: 1 },
        { part: "Schedule and dose", marks: 2 },
        { part: "Precautions, coverage and issues", marks: 1 },
        { part: "Complementary measures", marks: 1 },
      ],
      keywords: ["prophylaxis programme", "9 doses", "17 lakh IU", "MR-1", "biannual rounds", "NFHS-5"],
    },
  ],
  references: [
    "Nelson Textbook of Pediatrics, 22nd edition, 2024 - Vitamin A deficiency and excess",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025 - Vitamin and trace mineral deficiency and excess",
    "WHO/UNICEF/IVACG. Vitamin A supplements: a guide to their use in the treatment and prevention of vitamin A deficiency and xerophthalmia, 2nd edition, 1997",
    "WHO. Guideline: Vitamin A supplementation in infants and children 6-59 months of age, 2011 (and companion guidelines on neonatal, postpartum and pregnancy supplementation, 2011)",
    "WHO. Guideline on the prevention and management of wasting and nutritional oedema (acute malnutrition) in infants and children under 5 years, 2023",
    "Imdad A et al. Vitamin A supplementation for preventing morbidity and mortality in children from six months to five years of age. Cochrane Database Syst Rev, 2022",
    "Ministry of Health and Family Welfare / UNICEF. Comprehensive National Nutrition Survey (CNNS) 2016-18 report, 2019; NFHS-5 (2019-21) national report",
    "Park's Textbook of Preventive and Social Medicine, 27th edition, 2023; ICMR-NIN Dietary Guidelines for Indians, 2024",
  ],
});

export default topics;
