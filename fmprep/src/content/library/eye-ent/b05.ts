import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "eye-ent-ophthalmic-lasers",
  title: "Lasers and Procedures in Ophthalmology",
  frequency: "uncommon",
  oneLiner:
    "A **LASER (Light Amplification by Stimulated Emission of Radiation)** delivers monochromatic, coherent, collimated light whose effect on ocular tissue depends on **wavelength, power and pulse duration** - **photocoagulation** (argon 514 nm, frequency-doubled Nd:YAG 532 nm, diode 810 nm: PRP, focal laser, retinopexy), **photodisruption** (Q-switched **Nd:YAG 1064 nm**: posterior capsulotomy, peripheral iridotomy; femtosecond 1053 nm), **photoablation** (**excimer ArF 193 nm**: PRK, LASIK), **photochemical** (verteporfin PDT 689 nm) and **selective photothermolysis** (**SLT** for glaucoma) - with diagnostic lasers in **OCT, SLO and optical biometry**.",
  keywords: [
    "laser",
    "Nd:YAG capsulotomy",
    "posterior capsular opacification",
    "laser peripheral iridotomy",
    "LPI",
    "selective laser trabeculoplasty",
    "SLT",
    "argon laser trabeculoplasty",
    "panretinal photocoagulation",
    "PRP",
    "excimer laser",
    "LASIK",
    "PRK",
    "SMILE",
    "femtosecond laser",
    "photodynamic therapy verteporfin",
    "diode cyclophotocoagulation",
    "retinopexy barrage laser",
    "ROP laser",
    "PASCAL pattern laser",
  ],
  sections: [
    {
      heading: "Definition, history and burden of laser-treatable eye disease",
      points: [
        "**LASER** stands for **Light Amplification by Stimulated Emission of Radiation**; laser light is **monochromatic** (one wavelength), **coherent** (in phase) and **collimated** (parallel), so it can be focused to a tiny spot with high energy density. [Khurana 8e]",
        "Stimulated emission was predicted by **Einstein (1917)**; **Maiman built the first (ruby) laser in 1960**; **Meyer-Schwickerath** introduced xenon-arc photocoagulation of the retina in 1949, the forerunner of retinal laser. [Kanski 10e]",
        "The eye is uniquely suited to lasers because its **optical media are transparent**, so light reaches the angle, lens, vitreous and retina without an incision. [Khurana 8e]",
        "**India's laser workload** is driven by **diabetic retinopathy** (the **National Diabetic Retinopathy Survey 2015-19** found DR in about **16.9%** of known diabetics aged 50 years or more), **glaucoma** (an estimated 11-12 million Indians, over 90% undiagnosed) and **posterior capsule opacification** after more than 8 million cataract operations a year. [NPCBVI / AIIMS NDR Survey 2019]",
        "**Posterior capsule opacification (PCO)** is the commonest late complication of cataract surgery; rates were 20-40% at 5 years with older IOLs and fall below about **10% with square-edged acrylic IOLs**, and it is treated by **Nd:YAG capsulotomy**. [Kanski 10e]",
        "**Retinopathy of prematurity (ROP)** is a rising cause of childhood blindness in India as more preterm infants survive, and **laser ablation of avascular retina** remains a standard treatment. [MoHFW ROP Guidelines 2017]",
        "A family physician does not fire lasers but must **recognise who needs one, counsel before and after it, and spot the complications** (IOP spike, retinal detachment, CME, dry eye after LASIK). [AAO PPP 2020]",
      ],
    },
    {
      heading: "Physics: what decides the effect of a laser",
      points: [
        "Effect depends on **wavelength** (which chromophore absorbs it), **power or energy**, **spot size** and **pulse duration** - long pulses heat (thermal), ultra-short pulses ionise (disruptive). [Khurana 8e]",
        "Ocular **chromophores**: **melanin** (RPE, trabecular meshwork, iris) absorbs green to near-infrared; **haemoglobin** absorbs green and yellow (532-577 nm); **xanthophyll** in the macula absorbs blue, which is why **blue argon (488 nm) is no longer used near the fovea**. [Kanski 10e]",
        "**Photocoagulation**: light absorbed by pigment is converted to heat (tissue raised to about 60-70 degrees C), denaturing protein and producing a **white burn and later a chorioretinal scar**. [Khurana 8e]",
        "**Photodisruption**: a nanosecond (Nd:YAG) or femtosecond pulse focused to a point creates **optical breakdown and plasma**, whose shock wave **cuts tissue mechanically** regardless of pigment - so it opens clear capsule and pale iris. [Kanski 10e]",
        "**Photoablation**: ultraviolet photons of the **excimer laser (193 nm)** break molecular bonds in the corneal stroma, removing about **0.25 micrometre per pulse** with almost no thermal damage to neighbouring tissue. [Khurana 8e]",
        "**Photochemical (photodynamic) effect**: intravenous **verteporfin** concentrates in abnormal choroidal vessels and is activated by a **689 nm diode** light to produce oxygen free radicals that thrombose the vessels. [Kanski 10e]",
        "**Selective photothermolysis**: a **3-nanosecond pulse** is shorter than the thermal relaxation time of melanin granules, so only **pigmented trabecular cells** are heated, sparing the meshwork structure - the basis of **SLT**. [Kanski 10e]",
        "**Subthreshold micropulse laser** (577 or 810 nm) delivers energy in trains of microsecond pulses with off-time to cool, stimulating RPE without visible burns - used in central serous chorioretinopathy and mild DME. [AAO PPP 2024]",
      ],
    },
    {
      heading: "Classification of ophthalmic lasers (the examiner's table)",
      points: [
        "By **active medium**: gas (argon, krypton, CO2, excimer ArF), solid state (**Nd:YAG**, frequency-doubled Nd:YAG, Er:YAG, ruby), semiconductor (**diode**), dye (tunable). [Khurana 8e]",
        "By **tissue effect**: **photocoagulation, photodisruption, photoablation, photochemical (PDT), photovaporisation (CO2 10 600 nm)** and selective photothermolysis. [Khurana 8e]",
        "**Argon 488/514 nm** and **frequency-doubled Nd:YAG 532 nm (green)**: PRP, focal and grid laser, retinopexy, trabeculoplasty, iridoplasty. [Kanski 10e]",
        "**Q-switched Nd:YAG 1064 nm (infrared)**: **posterior capsulotomy, peripheral iridotomy**, membranectomy, hyaloidotomy for premacular haemorrhage, vitreolysis. [Khurana 8e]",
        "**Diode 810 nm**: transscleral **cyclophotocoagulation**, ROP laser through the indirect ophthalmoscope, transpupillary thermotherapy; **diode 689 nm** for PDT. [Kanski 10e]",
        "**Excimer (ArF) 193 nm**: PRK, LASEK, LASIK, phototherapeutic keratectomy (PTK); **femtosecond 1053 nm**: LASIK flap, **SMILE**, femtosecond-assisted cataract surgery (FLACS), keratoplasty cuts. [AAO Refractive PPP 2022]",
        "**Laser safety classes (IEC 60825-1)**: 1, 1M, 2, 2M, 3R, 3B and 4; therapeutic ophthalmic lasers are **class 4** (eye and skin hazard, fire risk) and handheld pointers above class 2 can burn the macula. [IEC 60825-1:2014]",
      ],
    },
    {
      heading: "Indications - anterior segment and glaucoma",
      points: [
        "**Nd:YAG posterior capsulotomy**: visually significant PCO (glare, reduced acuity, poor fundus view) months to years after cataract surgery; a **3-4 mm central opening** is made with **about 1-2 mJ per pulse** in a cruciate pattern. [Kanski 10e]",
        "**Nd:YAG laser peripheral iridotomy (LPI)**: primary angle-closure (PAC), angle-closure glaucoma, **acute angle closure after IOP control** and the **fellow eye** (40-80% risk of attack without it), plus pupillary-block from other causes. [AAO PACD PPP 2020]",
        "In **PAC suspects** the **ZAP trial (Lancet 2019)** showed LPI halved progression, but absolute risk was low (about 1 per 100 eye-years), so **routine prophylactic LPI for all PACS is not recommended**. [ZAP Trial 2019]",
        "**EAGLE trial (2016)**: in PAC with IOP 30 mmHg or more and in PACG, **clear lens extraction** gave better IOP control and quality of life than LPI - lens extraction now competes with iridotomy. [EAGLE Lancet 2016]",
        "**Selective laser trabeculoplasty (SLT)**: 532 nm, 400 micrometre spot, about 100 non-overlapping spots over 360 degrees, lowering IOP by about **20-30%** in open-angle glaucoma and ocular hypertension; repeatable. [LiGHT Trial 2019]",
        "**Argon laser trabeculoplasty (ALT)** (Wise and Witter, 1979) coagulates the meshwork, scars it and cannot be repeated - largely replaced by SLT. [Kanski 10e]",
        "**Laser iridoplasty** (argon, long low-power burns) pulls the peripheral iris back in **plateau iris**; **diode cyclophotocoagulation** (transscleral, continuous or micropulse) destroys ciliary epithelium in **refractory or painful blind-eye glaucoma**. [EGS 5e 2020]",
      ],
    },
    {
      heading: "Indications - retina, cornea, oculoplasty and diagnosis",
      points: [
        "**Panretinal photocoagulation (PRP)**: **proliferative diabetic retinopathy**, especially high-risk PDR, and **neovascularisation after vein occlusion**; the Diabetic Retinopathy Study (1976) showed it **halves severe visual loss**. [DRS 1976]",
        "PRP technique: **1200-1600 burns of 500 micrometre** (retinal size) placed one burn-width apart outside the arcades, over 2-3 sessions; pattern-scan lasers (PASCAL) use 20 ms pulses and hurt less. [Kanski 10e]",
        "**Why PRP works**: destroying ischaemic peripheral retina cuts its **VEGF production** and improves oxygen delivery to the remaining retina, so new vessels regress. [Harrison 22e]",
        "**Focal/grid laser**: non-centre-involving DME and leaking microaneurysms (ETDRS 1985); for **centre-involving DME with vision loss, intravitreal anti-VEGF is now first-line** and laser is adjunctive. [AAO DR PPP 2024]",
        "**Retinopexy (barrage laser)**: 2-3 rows of confluent burns around a **symptomatic horseshoe retinal tear** seal it within about 10-14 days and prevent retinal detachment. [Kanski 10e]",
        "**ROP**: confluent laser to the avascular peripheral retina for **Type 1 ROP within 48-72 hours** (ETROP 2003); anti-VEGF (bevacizumab, ranibizumab) is preferred for zone I and aggressive ROP. [ETROP 2003 / ICROP3 2021]",
        "**Photodynamic therapy (verteporfin)**: **polypoidal choroidal vasculopathy** (with anti-VEGF), chronic central serous chorioretinopathy (half-dose PDT) and some ocular tumours; for neovascular AMD it is largely replaced by anti-VEGF. [EVEREST II 2017 / PLACE 2018]",
        "**Refractive and corneal**: PRK, LASIK, SMILE, PTK for anterior corneal scars and band keratopathy; **oculoplasty**: CO2 and Er:YAG laser for lid lesions and blepharoplasty, **endonasal diode DCR**; **argon laser ablation** for a few trichiatic lashes. [Khurana 8e]",
        "**Diagnostic lasers**: **OCT** (low-coherence interferometry with a superluminescent diode), **confocal scanning laser ophthalmoscopy** (HRT, ultra-widefield Optos), scanning laser polarimetry and **optical biometry (partial-coherence interferometry, IOLMaster)** for IOL power. [Khurana 8e]",
      ],
    },
    {
      heading: "History and examination - who needs a laser",
      points: [
        "**PCO**: gradual blur, glare and haloes **months to years after a good cataract operation**; the red reflex shows dark **Elschnig pearls** or a hazy membrane behind the IOL. [Khurana 8e]",
        "**Angle closure**: intermittent haloes, evening brow ache, hypermetropia, older women, shallow chamber on the **oblique torch (eclipse) test** - refer for gonioscopy and LPI. [AAO PACD PPP 2020]",
        "**Open-angle glaucoma or ocular hypertension**: usually asymptomatic; found by raised IOP, cup-disc ratio 0.6 or more, or asymmetry over 0.2 at screening - referred for treatment, which may now be **SLT first**. [NICE NG81 2022]",
        "**PDR**: often asymptomatic until vitreous haemorrhage - sudden floaters or a red-haze loss of vision in a diabetic; dilated fundus shows **new vessels at the disc or elsewhere**. [AAO DR PPP 2024]",
        "**Retinal tear**: sudden **flashes (photopsia) and a shower of floaters**, especially in myopes and after cataract surgery - urgent dilated examination and retinopexy within 24 hours. [Kanski 10e]",
        "**Refractive surgery candidate**: age 18 or above, refraction **stable for at least 12 months**, no keratoconus on topography, adequate corneal thickness, no severe dry eye or uncontrolled systemic disease. [AAO Refractive PPP 2022]",
        "**Preterm infant**: no symptoms - ROP is found only by **scheduled screening** of babies under 34 weeks or under 2000 g. [MoHFW ROP Guidelines 2017]",
      ],
    },
    {
      heading: "Differential diagnosis - choosing the right procedure",
      points: [
        "**Blurred vision after cataract surgery**: PCO (months-years, clear cornea, membrane on retroillumination - YAG) versus **cystoid macular oedema** (6-8 weeks, normal capsule, OCT shows cysts - NSAID drops) versus endophthalmitis (pain, red eye, hypopyon - emergency). [Kanski 10e]",
        "**Floaters**: benign posterior vitreous detachment (Weiss ring, no tear) versus **retinal tear** (needs laser) versus vitreous haemorrhage from PDR (needs PRP or vitrectomy). [Kanski 10e]",
        "**Narrow angle**: pupillary block (LPI works) versus **plateau iris** (angle stays closed after patent LPI - iridoplasty or lens extraction) versus phacomorphic lens (cataract extraction). [AAO PACD PPP 2020]",
        "**Neovascular AMD** (anti-VEGF) versus **polypoidal choroidal vasculopathy** (common in Asians, ICG angiography - anti-VEGF plus PDT) versus central serous chorioretinopathy (observe, PDT if chronic). [EVEREST II 2017]",
        "**Myopia correction**: LASIK (flap, quick recovery) versus PRK (no flap, better for thin corneas and contact sports) versus SMILE (no flap, small incision, less dry eye) versus **phakic IOL** for high myopia beyond about -8 to -10 D or thin corneas. [AAO Refractive PPP 2022]",
        "Laser **does not treat cataract itself** - FLACS uses the femtosecond laser for capsulotomy and lens fragmentation, but phacoemulsification removes the lens; **FACT and FEMCAT trials** showed no visual advantage over manual phaco. [FACT Lancet 2020]",
      ],
    },
    {
      heading: "Pre-laser work-up and investigations",
      points: [
        "Before any laser: **best-corrected visual acuity, IOP, slit lamp and gonioscopy (angle procedures), dilated fundus examination** (to exclude a retinal tear before YAG capsulotomy). [Kanski 10e]",
        "**OCT macula** before capsulotomy or PRP in diabetics to detect pre-existing **macular oedema**, which PRP can worsen. [AAO DR PPP 2024]",
        "**Fundus fluorescein angiography** maps leakage and non-perfusion before focal/grid laser and in vein occlusion; **ICG angiography** confirms polyps before PDT. [Kanski 10e]",
        "**Refractive work-up**: corneal **topography/tomography** (exclude keratoconus, forme fruste), **pachymetry** (LASIK generally needs **residual stromal bed of at least 250-300 micrometre** and percent tissue altered under about 40%), cycloplegic refraction, tear film and pupil size. [AAO Refractive PPP 2022]",
        "**Systemic**: blood sugar and BP in diabetics before PRP (control them, but **do not delay laser for PDR**); pregnancy test is relevant before refractive surgery (defer in pregnancy). [AAO DR PPP 2024]",
        "**Anaesthesia and contact lenses**: topical **proparacaine 0.5%**; Abraham lens (iridotomy, capsulotomy), Latina lens or Goldmann 3-mirror (SLT, gonioscopy), wide-field fundus lenses for PRP; peribulbar block only for very painful PRP or cyclophotocoagulation. [Kanski 10e]",
      ],
    },
    {
      heading: "Procedure protocols and peri-laser drugs",
      points: [
        "**IOP-spike prophylaxis**: **apraclonidine 1% or brimonidine 0.15-0.2%** one drop 30-60 minutes before and immediately after YAG capsulotomy, LPI and SLT; check IOP at **1 hour** after the procedure. [AAO PACD PPP 2020]",
        "**LPI**: instil **pilocarpine 2%** 30-60 minutes before to stretch and thin the iris; site the iridotomy **superiorly or temporally** in a crypt, aiming for a patent opening of about **150-200 micrometre** (a red reflex through it confirms patency). [Kanski 10e]",
        "After LPI: **prednisolone acetate 1% four times daily for 5-7 days**, IOP check at 1 hour and 1-2 weeks, then **repeat gonioscopy** to confirm the angle has opened. [AAO PACD PPP 2020]",
        "After YAG capsulotomy: brimonidine/apraclonidine, a **short course of steroid or NSAID drops** if inflamed, and warning about floaters; the IOP spike peaks at 3-4 hours. [Kanski 10e]",
        "After SLT: anti-inflammatory drops are optional (NSAID or none); IOP effect is judged at **6-8 weeks**; about **74% of LiGHT patients were drop-free at 3 years** and about **70% at 6 years**. [LiGHT 6-year 2023]",
        "After PRP: mild ache treated with **paracetamol 500-1000 mg up to four times daily**; split sessions reduce pain and macular oedema; review at **3-4 months** for regression of new vessels. [AAO DR PPP 2024]",
        "After LASIK/PRK: **topical antibiotic (moxifloxacin 0.5% four times daily for 1 week)**, tapering steroid drops, preservative-free lubricants for months; bandage contact lens for 4-5 days after PRK. [AAO Refractive PPP 2022]",
      ],
    },
    {
      heading: "Emergency and urgent laser situations",
      points: [
        "**Acute angle closure**: lower IOP medically first (**acetazolamide 500 mg IV/oral**, timolol 0.5%, brimonidine, then pilocarpine 2% once IOP falls, mannitol 1-2 g/kg IV if needed), then **LPI in both eyes** once the cornea clears - usually within 24-72 hours. [AAO PACD PPP 2020]",
        "**Retinal tear with symptoms**: retinopexy the **same or next day**; once the retina has detached, laser alone is not enough - pneumatic retinopexy, buckle or vitrectomy is needed. [Kanski 10e]",
        "**High-risk PDR or new vessels on the iris (rubeosis)**: PRP (or anti-VEGF bridging) **within days** to prevent neovascular glaucoma. [AAO DR PPP 2024]",
        "**Type 1 ROP**: treat within **48-72 hours** of detection by laser or anti-VEGF; the NICU arranges transport, anaesthesia or sedation and cardiorespiratory monitoring. [ETROP 2003]",
        "**Valsalva premacular haemorrhage**: Nd:YAG posterior hyaloidotomy drains a large sub-hyaloid bleed into the vitreous for rapid recovery. [Kanski 10e]",
        "**Post-capsulotomy IOP over 30 mmHg**: add timolol 0.5% and oral acetazolamide 250 mg, recheck in 24 hours - especially in pre-existing glaucoma. [Kanski 10e]",
      ],
    },
    {
      heading: "Special situations",
      points: [
        "**Pregnancy**: diabetic retinopathy can **progress rapidly** - examine each trimester; **PRP is safe in pregnancy**, whereas anti-VEGF is avoided; **refractive surgery is deferred** until refraction stabilises after delivery and lactation. [AAO DR PPP 2024]",
        "**Rapid tightening of glycaemia** (insulin start, GLP-1 agonists such as semaglutide, bariatric surgery) can cause **early worsening of retinopathy** - screen before and complete PRP for PDR first. [ADA Standards 2025]",
        "**Diabetics after cataract surgery**: higher risk of macular oedema and PCO; YAG capsulotomy is still safe but check OCT. [Kanski 10e]",
        "**Children**: YAG capsulotomy is impractical (thick, rapidly reopacifying capsule) - primary posterior capsulotomy with anterior vitrectomy is done at cataract surgery; ROP laser is done under sedation. [Khurana 8e]",
        "**Elderly and poor fixation**: tremor, kyphosis and cognitive impairment make slit-lamp lasers hard - consider indirect ophthalmoscope laser delivery or lens extraction instead of LPI. [Kanski 10e]",
        "**Driving**: extensive bilateral PRP can **constrict the visual field** below driving standards - advise a field test before driving. [Kanski 10e]",
        "**Resource-limited settings**: when anti-VEGF is unaffordable or follow-up is uncertain, **PRP remains the durable, one-time treatment** for PDR (anti-VEGF needs monthly visits; missed injections risk vitreous haemorrhage). [DRCR Protocol S 2018]",
      ],
    },
    {
      heading: "Complications and prognosis",
      points: [
        "**YAG capsulotomy**: transient **IOP rise**, **IOL pitting**, **cystoid macular oedema**, IOL dislocation, and **retinal detachment (about 0.5-1%, higher in high myopes)** - warn about new floaters and a curtain. [Kanski 10e]",
        "**LPI**: IOP spike, iris bleeding (more with YAG; pre-treat with argon in anticoagulated patients), **dysphotopsia (lines or glare)** - less with temporal placement - and closure of a small iridotomy. [AAO PACD PPP 2020]",
        "**SLT**: transient IOP spike, mild iritis, rarely corneal oedema; effect wanes in some by 2-5 years but can be **repeated**. [LiGHT Trial 2019]",
        "**PRP**: pain, **reduced night vision and peripheral field**, worsening **macular oedema**, choroidal effusion with angle closure, accidental **foveal burn** (catastrophic), Bruch membrane rupture. [Kanski 10e]",
        "**LASIK**: **dry eye** (the commonest), flap complications, diffuse lamellar keratitis, infectious keratitis, haloes, regression and **post-LASIK ectasia** in undiagnosed keratoconus; PRK adds **haze** and more pain. [AAO Refractive PPP 2022]",
        "**Cyclophotocoagulation**: hypotony, **phthisis bulbi**, uveitis and loss of vision - hence reserved for refractory or blind eyes. [EGS 5e 2020]",
        "**Laser pointer maculopathy**: children playing with high-power pointers get **foveal burns** with permanent central scotoma - an increasing public-health concern. [AAO 2023]",
      ],
    },
    {
      heading: "Referral, follow-up and monitoring",
      points: [
        "**Refer routinely** for blurred vision months after cataract surgery (PCO) and for refractive surgery queries; **urgently (within 24 hours)** for flashes and floaters or rubeosis; **immediately** for acute angle closure. [NPCBVI Operational Guidelines]",
        "**Diabetics**: dilated fundus screening at diagnosis in type 2 and **annually** thereafter (more often with retinopathy); after PRP, review at **3-4 months**, then every 4-6 months. [AAO DR PPP 2024]",
        "**After LPI**: confirm patency and an open angle; continue **lifelong IOP and disc surveillance** since some progress to glaucoma. [AAO PACD PPP 2020]",
        "**After SLT**: IOP at 6-8 weeks, then every 3-6 months with visual fields; start drops or repeat SLT if target IOP is not met. [NICE NG81 2022]",
        "**After YAG capsulotomy**: any **new shower of floaters, flashes or a curtain** in the following months needs urgent dilated examination for retinal detachment. [Kanski 10e]",
        "**After refractive surgery**: watch for pain, redness and reduced vision in the first week (**infective keratitis**); tell later doctors about the surgery because **corneal thickness alters IOP readings** and IOL power calculation. [AAO Refractive PPP 2022]",
      ],
    },
    {
      heading: "Prevention, counselling and programme links",
      points: [
        "**NPCBVI** funds free cataract surgery, **diabetic retinopathy and glaucoma screening** and the strengthening of district eye units with laser and OCT; DR screening is now part of the **NP-NCD** chronic disease package at Ayushman Arogya Mandirs. [MoHFW NPCBVI 2023]",
        "**Teleophthalmology and AI-assisted fundus grading** (non-mydriatic cameras at primary care) allow early referral for laser before vision is lost. [MoHFW 2023]",
        "**ROP screening** is part of **RBSK and SNCU care**: first examination by **day 30 of life** (earlier, by day 20, for babies under 28 weeks or 1200 g), with oxygen titration to prevent ROP. [MoHFW ROP Guidelines 2017]",
        "**Counselling for laser**: it **prevents further loss but rarely restores vision** lost to PDR or glaucoma; capsulotomy is the exception - vision usually returns within a day. [Khurana 8e]",
        "**Laser safety**: no toy or high-power **laser pointers for children**; occupational eye protection for laser operators with goggles of correct optical density. [IEC 60825-1:2014]",
        "**Refractive surgery counselling**: it does **not prevent presbyopia, myopic retinal degeneration or glaucoma**, and high myopes still need dilated retinal checks. [AAO Refractive PPP 2022]",
      ],
    },
    {
      heading: "Latest guideline updates (2019-2025)",
      points: [
        "**LiGHT trial 6-year results (Ophthalmology 2023)**: SLT first-line gave about **70% drop-free eyes at 6 years**, fewer glaucoma operations and less progression than drops first. [LiGHT 2023]",
        "**NICE NG81 (updated 2022)**: offer **360-degree SLT as first treatment** for adults with ocular hypertension (IOP 24 mmHg or more) or open-angle glaucoma; the EGS Terminology and Guidelines (5th edition, 2020) also list SLT as a first-line option. [NICE NG81 2022]",
        "**Direct SLT** (transscleral, without a gonioscopy lens, automated) received **FDA clearance in 2023**, which could take SLT closer to primary-level screening sites. [FDA 2023]",
        "**AAO Diabetic Retinopathy PPP (2024 update)**: anti-VEGF first-line for centre-involving DME with vision loss; **PRP or anti-VEGF both acceptable for PDR**, PRP preferred where adherence is uncertain (DRCR Protocol S 5-year data). [AAO DR PPP 2024]",
        "**ZAP (2019) and ANA-LIG (2019)**: prophylactic LPI for **PAC suspects** is not routinely needed; the AAO PACD PPP (2020) reserves it for higher-risk suspects (poor access, need for repeated dilation, family history). [AAO PACD PPP 2020]",
        "**ICROP3 (2021)** added **A-ROP (aggressive ROP)** and 'posterior zone II'; treatment with anti-VEGF or laser follows these definitions. [ICROP3 2021]",
      ],
    },
    {
      heading: "Exam and viva angle",
      points: [
        "Classic question: **'Lasers in ophthalmology'** - expected answer is a **table of laser, wavelength, tissue effect and indications** plus complications of YAG and PRP. [Khurana 8e]",
        "Viva: **Nd:YAG works on clear tissue because photodisruption needs no pigment**; argon needs pigment - so argon cannot open a clear posterior capsule. [Khurana 8e]",
        "Viva: **excimer = 193 nm (ArF), cold UV ablation**; femtosecond is **infrared (1053 nm), cuts by photodisruption**; **SMILE uses only femtosecond**. [AAO Refractive PPP 2022]",
        "Viva: **PRP spares the macula** and works by reducing VEGF; for centre-involving DME the first answer today is **anti-VEGF, not grid laser**. [AAO DR PPP 2024]",
        "Common mistake: saying laser treats cataract - **only PCO ('after-cataract')** is treated by laser; FLACS assists but does not replace phaco. [FACT Lancet 2020]",
        "Common mistake: forgetting **IOP-spike prophylaxis (apraclonidine/brimonidine) and post-YAG RD warning**. [Kanski 10e]",
        "**Corneal collagen cross-linking** (riboflavin + UV-A 370 nm) is a light-based procedure but **not a laser** - a favourite trap. [Kanski 10e]",
      ],
    },
  ],
  tables: [
    {
      heading: "Ophthalmic lasers: wavelength, effect and uses",
      columns: ["Laser", "Wavelength", "Tissue effect", "Main indications"],
      rows: [
        ["Argon (blue-green)", "488 / 514 nm", "Photocoagulation (melanin, haemoglobin)", "PRP, focal laser, retinopexy, ALT, iridoplasty"],
        ["Frequency-doubled Nd:YAG (green)", "532 nm", "Photocoagulation; SLT (selective photothermolysis, 3 ns)", "PRP, focal laser, pattern laser, SLT"],
        ["Q-switched Nd:YAG", "1064 nm", "Photodisruption (plasma, shock wave)", "Posterior capsulotomy, peripheral iridotomy, hyaloidotomy"],
        ["Diode", "810 nm (689 nm for PDT)", "Photocoagulation; deep penetration", "Cyclophotocoagulation, ROP laser, TTT; PDT activation"],
        ["Krypton red", "647 nm", "Photocoagulation (passes haemoglobin, xanthophyll)", "Laser near macula, through mild vitreous haemorrhage"],
        ["Excimer (ArF)", "193 nm", "Photoablation (bond breaking, no heat)", "PRK, LASEK, LASIK, PTK"],
        ["Femtosecond", "1053 nm", "Photodisruption (very short pulse)", "LASIK flap, SMILE, FLACS, keratoplasty"],
        ["CO2 / Er:YAG", "10 600 nm / 2940 nm", "Photovaporisation / ablation of water-rich tissue", "Lid lesions, laser blepharoplasty"],
      ],
    },
    {
      heading: "Peri-laser drugs",
      columns: ["Drug", "Dose and route", "Duration/titration", "Key adverse effects / contraindications"],
      rows: [
        ["Apraclonidine 1% / brimonidine 0.15-0.2%", "1 drop topically", "30-60 min before and right after YAG, LPI, SLT", "Dry mouth, follicular allergy; brimonidine avoided in infants under 2 years (CNS depression)"],
        ["Pilocarpine 2%", "1 drop topically", "30-60 min before LPI", "Brow ache, induced myopia; avoid in uveitis"],
        ["Proparacaine 0.5%", "1-2 drops topically", "Just before contact-lens laser", "Epithelial toxicity with repeated use; never dispense for home use"],
        ["Prednisolone acetate 1%", "1 drop topically", "Four times daily for 5-7 days after LPI or capsulotomy", "IOP rise, delayed healing; avoid in herpetic keratitis"],
        ["Acetazolamide", "500 mg oral/IV stat, then 250 mg 6-8 hourly", "Until IOP controlled (24-48 h)", "Paraesthesia, hypokalaemia, renal stones; avoid in sulfa allergy, severe CKD"],
        ["Timolol 0.5%", "1 drop topically twice daily", "For IOP spikes or ongoing glaucoma", "Bronchospasm, bradycardia; avoid in asthma, heart block"],
        ["Moxifloxacin 0.5%", "1 drop four times daily", "1 week after LASIK/PRK", "Local irritation; rare hypersensitivity"],
      ],
    },
    {
      heading: "Laser for glaucoma: which and when",
      columns: ["Procedure", "Mechanism", "Indication", "Key evidence / caution"],
      rows: [
        ["Laser peripheral iridotomy", "Bypasses pupillary block", "PAC, PACG, acute angle closure, fellow eye", "ZAP 2019: not routine for all PACS; EAGLE 2016: lens extraction may be better"],
        ["Selective laser trabeculoplasty", "Selective photothermolysis of pigmented TM cells", "OAG and OHT, first-line or add-on", "LiGHT: about 70% drop-free at 6 years; repeatable"],
        ["Argon laser trabeculoplasty", "Thermal burn, meshwork stretching", "OAG (historical)", "Scars meshwork; not repeatable"],
        ["Laser iridoplasty", "Contraction burns flatten peripheral iris", "Plateau iris, angle closure after patent LPI", "Temporary in some; lens extraction alternative"],
        ["Diode cyclophotocoagulation", "Destroys ciliary epithelium, less aqueous", "Refractory, neovascular or painful blind-eye glaucoma", "Hypotony and phthisis risk"],
      ],
    },
    {
      heading: "Blurred vision after cataract surgery - differential",
      columns: ["Condition", "Timing", "Key finding", "Treatment"],
      rows: [
        ["Posterior capsule opacification", "Months to years", "Hazy capsule or Elschnig pearls on retroillumination, quiet eye", "Nd:YAG capsulotomy"],
        ["Cystoid macular oedema (Irvine-Gass)", "4-12 weeks", "Quiet eye, petaloid leak on FFA, cysts on OCT", "Topical NSAID plus steroid"],
        ["Acute endophthalmitis", "1-7 days (up to 6 weeks)", "Pain, red eye, hypopyon, reduced red reflex", "Emergency intravitreal antibiotics"],
        ["Retinal detachment", "Any time, more after YAG", "Flashes, floaters, curtain; detached retina", "Urgent surgery"],
        ["Residual refractive error", "From day 1", "Improves with pinhole", "Glasses"],
      ],
    },
    {
      heading: "LASIK versus PRK versus SMILE",
      columns: ["Feature", "LASIK", "PRK", "SMILE"],
      rows: [
        ["Laser", "Femtosecond flap + excimer", "Excimer on surface after epithelium removal", "Femtosecond only"],
        ["Flap", "Yes (flap complications possible)", "No", "No - 2-4 mm incision"],
        ["Pain and recovery", "Minimal pain, 1-2 days", "Painful 3-4 days, recovery 1-2 weeks", "Minimal pain, 2-3 days"],
        ["Best for", "Moderate myopia, adequate cornea", "Thin cornea, contact sports, forces/police", "Myopia and astigmatism, dry-eye-prone"],
        ["Typical problems", "Dry eye, flap striae, DLK, ectasia", "Haze, regression, slow recovery", "Harder enhancement; hyperopia treatment limited"],
      ],
    },
  ],
  redFlags: [
    "Flashes and a shower of floaters or a curtain after YAG capsulotomy - retinal detachment",
    "Painful red eye with haloes, vomiting and a hard eye - acute angle closure needing IOP control and LPI",
    "Diabetic with new vessels on the iris or sudden vitreous haemorrhage - urgent PRP or anti-VEGF",
    "Pain, redness and falling vision in the first week after LASIK or PRK - infective keratitis",
    "IOP over 30 mmHg after any laser procedure, especially in glaucoma",
    "Preterm infant with Type 1 ROP - treat within 48-72 hours",
    "Central scotoma after laser pointer exposure in a child - foveal burn",
  ],
  pearls: [
    "**YAG cuts, argon cooks, excimer evaporates (cold), PDT poisons** - the four tissue effects.",
    "Nd:YAG **1064 nm** opens clear tissue (capsule, iris) because photodisruption needs no pigment.",
    "**Excimer 193 nm** = ArF, ultraviolet; femtosecond = infrared 1053 nm; SMILE uses femtosecond alone.",
    "PRP: **1200-1600 burns of 500 micrometre**, spares the macula, halves severe visual loss (DRS).",
    "**SLT first-line** for OAG/OHT (LiGHT, NICE 2022): about 70% drop-free at 6 years.",
    "Always **brimonidine/apraclonidine before and after** anterior segment laser; check IOP at 1 hour.",
    "LPI site: **superior or temporal**, pre-treat with **pilocarpine 2%**; a red reflex through it means patent.",
    "Only **'after-cataract' (PCO)** is lasered; cataract itself needs surgery.",
    "**Cross-linking is UV-A, not a laser.**",
  ],
  mcqs: [
    {
      id: "eye-ent-ophthalmic-lasers-q1",
      stem: "A 62-year-old man had uneventful phacoemulsification with IOL 3 years ago. He now has gradually blurring vision and glare in that eye, and retroillumination shows Elschnig pearls behind the IOL. Which laser is used to treat him?",
      options: [
        "Argon green laser",
        "Excimer 193 nm laser",
        "Q-switched Nd:YAG 1064 nm laser",
        "Diode 810 nm laser",
      ],
      answer: 2,
      explanation:
        "This is posterior capsule opacification, treated by Nd:YAG posterior capsulotomy: the Q-switched 1064 nm pulse causes photodisruption that cuts clear, unpigmented capsule. Argon needs pigment to absorb its energy and coagulates rather than cuts; excimer ablates corneal stroma for refractive surgery; diode 810 nm is used for cyclophotocoagulation and ROP.",
      difficulty: "easy",
    },
    {
      id: "eye-ent-ophthalmic-lasers-q2",
      stem: "Selective laser trabeculoplasty spares the structure of the trabecular meshwork because:",
      options: [
        "Its 3-nanosecond pulse is shorter than the thermal relaxation time of melanin, so only pigmented cells are heated",
        "It uses ultraviolet light that breaks molecular bonds without heat",
        "It creates a plasma and shock wave that opens drainage channels",
        "It uses a photosensitising dye activated in the angle",
      ],
      answer: 0,
      explanation:
        "SLT uses a 532 nm, 3 ns pulse - selective photothermolysis: energy is confined to melanin-containing trabecular cells before heat can spread, so there is no coagulative scarring and the treatment can be repeated. Bond-breaking UV describes the excimer laser, plasma and shock wave describe Nd:YAG photodisruption, and a photosensitising dye describes verteporfin photodynamic therapy.",
      difficulty: "moderate",
    },
    {
      id: "eye-ent-ophthalmic-lasers-q3",
      stem: "A 55-year-old diabetic has new vessels at the disc with preretinal haemorrhage, no macular oedema, and lives far from the eye centre with uncertain follow-up. The most appropriate treatment is:",
      options: [
        "Focal/grid macular laser",
        "Observation with repeat fundus in 3 months",
        "Monthly intravitreal anti-VEGF alone",
        "Panretinal photocoagulation",
      ],
      answer: 3,
      explanation:
        "High-risk proliferative diabetic retinopathy needs panretinal photocoagulation, which halves severe visual loss (DRS) and gives a durable effect. Anti-VEGF is non-inferior (Protocol S) but needs regular injections; patients who miss visits risk vitreous haemorrhage and traction, so PRP is preferred when follow-up is uncertain. Focal laser treats macular oedema, which he does not have, and observation is unsafe in high-risk PDR.",
      difficulty: "moderate",
    },
    {
      id: "eye-ent-ophthalmic-lasers-q4",
      stem: "Which refractive procedure is performed using the femtosecond laser alone, without an excimer laser and without a corneal flap?",
      options: [
        "LASIK",
        "SMILE (small incision lenticule extraction)",
        "Photorefractive keratectomy",
        "Phototherapeutic keratectomy",
      ],
      answer: 1,
      explanation:
        "SMILE uses a femtosecond laser to cut an intrastromal lenticule that is removed through a 2-4 mm incision, so no flap and no excimer are needed. LASIK combines a femtosecond (or microkeratome) flap with excimer ablation; PRK and PTK are excimer surface ablations after removing the epithelium.",
      difficulty: "easy",
    },
    {
      id: "eye-ent-ophthalmic-lasers-q5",
      stem: "Two weeks after a YAG capsulotomy, a 48-year-old high myope reports sudden flashes, many new floaters and a shadow coming down over his vision. What is the most likely diagnosis?",
      options: [
        "Cystoid macular oedema",
        "IOL pitting",
        "Rhegmatogenous retinal detachment",
        "Raised intraocular pressure spike",
      ],
      answer: 2,
      explanation:
        "Flashes, a shower of floaters and an advancing curtain are the classic symptoms of rhegmatogenous retinal detachment, a recognised complication of YAG capsulotomy (about 0.5-1%, higher in high myopes) needing urgent referral. CME causes gradual central blur without flashes, IOL pitting causes minor glare, and the post-laser IOP spike occurs within hours and does not cause a field curtain.",
      difficulty: "hard",
    },
  ],
  theory: [
    {
      id: "eye-ent-ophthalmic-lasers-t1",
      paper: "II",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "uncommon",
      question:
        "Enumerate the types of lasers used in ophthalmology. Describe their mechanisms of action and indications, and add a note on the complications of Nd:YAG capsulotomy and panretinal photocoagulation.",
      openingLines: [
        "LASER (Light Amplification by Stimulated Emission of Radiation) produces monochromatic, coherent, collimated light whose effect on ocular tissue depends on wavelength, power, spot size and pulse duration.",
        "Ophthalmic lasers act by photocoagulation, photodisruption, photoablation, photochemical (photodynamic) action and selective photothermolysis, and are used both for treatment and for diagnosis (OCT, SLO, biometry).",
      ],
      answer: [
        {
          heading: "Principles and classification",
          points: [
            "Properties: monochromatic, coherent, collimated, high energy density.",
            "By medium: gas (argon, krypton, excimer, CO2), solid (Nd:YAG, Er:YAG), diode, dye.",
            "By effect: photocoagulation, photodisruption, photoablation, photochemical, photovaporisation, selective photothermolysis.",
          ],
        },
        {
          heading: "Mechanisms",
          points: [
            "Photocoagulation: pigment absorbs light, heats to 60-70 degrees C, coagulates (argon 514, green 532, diode 810).",
            "Photodisruption: ns/fs pulse forms plasma, shock wave cuts clear tissue (Nd:YAG 1064, femtosecond 1053).",
            "Photoablation: 193 nm UV breaks molecular bonds, removes stroma without heat (excimer).",
            "Photochemical: verteporfin activated by 689 nm diode thromboses abnormal vessels (PDT).",
            "Selective photothermolysis: 3 ns 532 nm pulse heats only pigmented trabecular cells (SLT).",
          ],
        },
        {
          heading: "Indications - anterior segment and glaucoma",
          points: [
            "Nd:YAG capsulotomy for posterior capsule opacification.",
            "Nd:YAG peripheral iridotomy for angle closure and fellow eye.",
            "SLT first-line or add-on in OAG/OHT (LiGHT, NICE 2022); iridoplasty for plateau iris.",
            "Diode cyclophotocoagulation for refractory or painful blind-eye glaucoma.",
          ],
        },
        {
          heading: "Indications - retina, cornea, others",
          points: [
            "PRP for PDR and neovascularisation after vein occlusion; focal laser for non-centre DME.",
            "Barrage retinopexy for retinal tears; ROP laser for Type 1 ROP.",
            "PDT for polypoidal choroidal vasculopathy and chronic CSCR.",
            "Excimer PRK/LASIK, femtosecond SMILE/FLACS, PTK; CO2 laser for lid lesions; diagnostic OCT, SLO, biometry.",
          ],
        },
        {
          heading: "Complications of Nd:YAG capsulotomy",
          points: [
            "IOP spike (prevent with apraclonidine/brimonidine), IOL pitting, CME.",
            "Retinal detachment about 0.5-1%, higher in myopes; IOL dislocation.",
          ],
        },
        {
          heading: "Complications of PRP",
          points: [
            "Pain, reduced night vision, peripheral field constriction (driving).",
            "Worsening macular oedema, choroidal effusion, angle closure, accidental foveal burn.",
          ],
        },
        {
          heading: "Role of the family physician",
          points: [
            "Identify PCO, angle closure, PDR and retinal tears; refer at the right speed.",
            "Annual dilated fundus screening of diabetics; counsel that laser preserves rather than restores vision.",
          ],
        },
      ],
      mustDraw: [
        "Table: laser - wavelength - tissue effect - indications",
        "Diagram of PRP burns sparing the macula, and a cruciate YAG capsulotomy opening",
      ],
      markSplit: [
        { part: "Definition, properties and classification", marks: 2 },
        { part: "Mechanisms of tissue interaction", marks: 2 },
        { part: "Indications by segment", marks: 4 },
        { part: "Complications of YAG capsulotomy and PRP", marks: 2 },
      ],
      keywords: ["photocoagulation", "photodisruption", "photoablation", "Nd:YAG", "PRP", "SLT", "excimer"],
    },
    {
      id: "eye-ent-ophthalmic-lasers-t2",
      paper: "II",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "uncommon",
      question: "Write a short note on Nd:YAG laser in ophthalmology.",
      openingLines: [
        "The neodymium-doped yttrium aluminium garnet (Nd:YAG) laser is a solid-state infrared laser (1064 nm) which, when Q-switched, delivers nanosecond pulses that act by photodisruption.",
        "Because photodisruption needs no pigment, it cuts clear tissues such as the posterior capsule and pale iris without an incision.",
      ],
      answer: [
        {
          heading: "Mechanism",
          points: [
            "Focused nanosecond pulse produces optical breakdown, plasma and a shock wave that cuts tissue mechanically.",
            "Frequency-doubled Nd:YAG (532 nm) is a green photocoagulating laser and is used for SLT and PRP.",
          ],
        },
        {
          heading: "Indications",
          points: [
            "Posterior capsulotomy for PCO (1-2 mJ per pulse, 3-4 mm opening).",
            "Peripheral iridotomy for angle closure (pilocarpine 2% before, superior/temporal site).",
            "Posterior hyaloidotomy for premacular haemorrhage, membranectomy, vitreolysis.",
          ],
        },
        {
          heading: "Precautions and complications",
          points: [
            "Apraclonidine/brimonidine before and after; IOP at 1 hour.",
            "IOP spike, IOL pitting, CME, retinal detachment, iris bleed, dysphotopsia after LPI.",
          ],
        },
      ],
      mustDraw: ["Cruciate capsulotomy pattern on the posterior capsule"],
      markSplit: [
        { part: "Definition and mechanism", marks: 1 },
        { part: "Indications", marks: 2 },
        { part: "Precautions and complications", marks: 2 },
      ],
      keywords: ["Nd:YAG", "1064 nm", "photodisruption", "capsulotomy", "iridotomy"],
    },
  ],
  references: [
    "Kanski's Clinical Ophthalmology: A Systematic Approach, 10th edition, 2024",
    "Khurana AK. Comprehensive Ophthalmology, 8th edition, 2023",
    "American Academy of Ophthalmology Preferred Practice Pattern: Primary Angle Closure Disease, 2020; Primary Open-Angle Glaucoma, 2020; Diabetic Retinopathy, 2024; Refractive Errors and Refractive Surgery, 2022",
    "NICE Guideline NG81: Glaucoma - diagnosis and management, updated 2022",
    "Gazzard G et al. Laser in Glaucoma and Ocular Hypertension (LiGHT) trial, Lancet 2019; 6-year results, Ophthalmology 2023",
    "European Glaucoma Society Terminology and Guidelines for Glaucoma, 5th edition, 2020",
    "MoHFW / NPCBVI Operational Guidelines and Guidelines for Universal Eye Screening in Newborns including Retinopathy of Prematurity, 2017",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
  ],
});

export default topics;
