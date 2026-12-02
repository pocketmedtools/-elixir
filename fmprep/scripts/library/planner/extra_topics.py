# Non-PYQ topics, each subject list ordered by OPD/IPD importance in Indian family practice.
# weight: higher = subject gets more of the early slots (few existing topics).
W = {"neurology":3,"renal-urology":3,"psychiatry":3,"musculoskeletal":3,"eye-ent":3,"dermatology":3,
     "gynaecology":2.5,"obstetrics":2.5,"pediatrics":2.5,"emergency":2.5,"surgery-office":2,
     "symptom-approach":2,"geriatrics-ethics":2,"fm-principles":1.5,"preventive":1.5,
     "cardiovascular":1,"respiratory":1,"endocrine":1,"gastro-hepatology":1,"infectious-fever":1}

X = {
"neurology": """
migraine|Migraine: Diagnosis, Acute Treatment and Prophylaxis|core|Phenotypes, triggers, red flags, acute therapy, medication-overuse, prophylaxis choice, migraine in women and pregnancy
tension-type-headache|Tension-Type and Medication-Overuse Headache|core|Diagnosis, analgesic overuse, withdrawal strategy, amitriptyline, non-drug measures
status-epilepticus|Status Epilepticus|core|Definitions, time-based protocol, benzodiazepines, second-line AEDs, causes, prehospital and CHC management
first-seizure|First Unprovoked Seizure in Adults|core|Seizure vs syncope/PNES, acute symptomatic causes, investigations, driving and work advice, when to start AEDs
antiepileptic-drugs|Antiepileptic Drugs in Practice|core|Choice by seizure type, dosing, side effects, interactions, women of childbearing age, withdrawal
dementia-alzheimer|Alzheimer's Disease and Other Dementias: Diagnosis and Drug Therapy|core|Subtypes, cognitive screening (MMSE/MoCA/HMSE), cholinesterase inhibitors, memantine, BPSD
cerebral-venous-thrombosis|Cerebral Venous Sinus Thrombosis|common|Postpartum and young-adult headache with seizures, imaging, anticoagulation
stroke-secondary-prevention|Secondary Prevention After Stroke and TIA|core|Antiplatelets, anticoagulation in AF, statins, BP targets, carotid evaluation, lifestyle
intracerebral-haemorrhage|Intracerebral and Subarachnoid Haemorrhage|common|Thunderclap headache, BP management, CT, reversal of anticoagulants, referral
myasthenia-gravis|Myasthenia Gravis|common|Fatigable weakness, ptosis, ice-pack test, AChR antibodies, pyridostigmine, crisis
acute-flaccid-weakness|Approach to Acute Weakness and Paraplegia|core|UMN vs LMN, cord compression, transverse myelitis, Pott's spine, hypokalaemic paralysis, red flags
compressive-myelopathy|Compressive Myelopathy and Cervical Spondylotic Myelopathy|common|Presentation, MRI, urgent referral, Pott's spine and metastases
tremor|Approach to Tremor and Essential Tremor|common|Rest vs action tremor, essential tremor, drug-induced, thyroid, propranolol/primidone
movement-disorders-drug-induced|Drug-Induced Movement Disorders|common|Acute dystonia, akathisia, parkinsonism, tardive dyskinesia, NMS; common offending drugs in OPD
trigeminal-neuralgia|Trigeminal Neuralgia and Facial Pain|common|Diagnosis, carbamazepine, red flags, post-herpetic neuralgia
neuropathic-pain|Neuropathic Pain Management|core|Diabetic, post-herpetic, radicular pain; gabapentinoids, TCAs, duloxetine, topical agents
multiple-sclerosis-nmo|Multiple Sclerosis and Neuromyelitis Optica|less-common|Clinical clues, optic neuritis, MRI, referral, relapse management
motor-neuron-disease|Motor Neuron Disease|less-common|Mixed UMN/LMN signs, diagnosis, supportive and palliative care
myopathy|Myopathies and Muscular Dystrophies|less-common|Proximal weakness, CK, hypothyroid/statin/steroid myopathy, DMD
restless-legs|Restless Legs Syndrome|common|Diagnosis, iron deficiency, CKD, dopamine agonists
neurological-examination|Neurological Examination in Primary Care|core|Screening neurological exam, localisation, documenting findings
lumbar-puncture-csf|Lumbar Puncture and CSF Interpretation|common|Indications, contraindications, technique, CSF patterns in meningitis
tuberculous-meningitis|Tuberculous Meningitis|common|Subacute presentation, CSF, staging, ATT plus steroids, hydrocephalus
brain-tumours|Brain Tumours and Raised Intracranial Pressure|less-common|Symptoms, papilloedema, imaging, referral, palliative care
idiopathic-intracranial-hypertension|Idiopathic Intracranial Hypertension|less-common|Obese women, papilloedema, acetazolamide, vision protection
hypokalaemic-periodic-paralysis|Hypokalaemic Paralysis|common|Causes, ECG, potassium replacement, thyrotoxic periodic paralysis
wernicke-korsakoff|Wernicke's Encephalopathy and Alcohol-Related Neurology|common|Thiamine, alcohol neuropathy, cerebellar degeneration
cerebral-palsy-adult|Cerebral Palsy and Neurodevelopmental Disability Across Life|less-common|Types, spasticity, comorbidities, rehabilitation
neurology-driving-fitness|Fitness to Drive and Work in Neurological Disease|less-common|Epilepsy, stroke, syncope; Indian MV rules and certification
autonomic-dysfunction|Autonomic Dysfunction and Orthostatic Hypotension|common|Diabetic and Parkinsonian dysautonomia, orthostatic BP, non-drug and drug measures
transient-global-amnesia|Transient Loss of Memory and Altered Behaviour Episodes|less-common|TGA, complex partial seizures, dissociative episodes
""",
"renal-urology": """
renal-colic-acute|Acute Renal Colic: Emergency Management|core|Analgesia, imaging, medical expulsive therapy, infected obstructed kidney, referral
pyelonephritis|Acute Pyelonephritis and Complicated UTI|core|Diagnosis, outpatient vs inpatient, antibiotics, emphysematous pyelonephritis in diabetics
recurrent-uti-women|Recurrent Urinary Tract Infection in Women|core|Risk factors, postmenopausal UTI, prophylaxis, vaginal oestrogen, investigation
catheter-associated-uti|Catheter-Associated UTI and Long-Term Catheter Care|common|Indications, care, CAUTI diagnosis and treatment
ckd-anaemia-mbd|Anaemia and Mineral Bone Disease in CKD|common|ESA, iron, phosphate binders, vitamin D
dialysis-primary-care|Dialysis Patients in Primary Care|common|HD and PD basics, access care, drug dosing, PMNDP
renal-transplant-followup|Care of the Kidney Transplant Recipient|less-common|Immunosuppressants, infections, interactions, vaccination
metabolic-acidosis|Acid-Base Disorders: Approach|common|ABG, anion gap, metabolic acidosis/alkalosis causes
hypokalaemia-other-electrolytes|Hypokalaemia, Hypernatraemia and Calcium/Magnesium Disorders|core|Causes and replacement, ECG changes
diuretics-in-practice|Diuretics in Practice|common|Classes, indications, electrolyte complications, monitoring
contrast-nephropathy-nephrotoxins|Nephrotoxic Drugs and Contrast-Associated AKI|common|NSAIDs, aminoglycosides, herbal; prevention
iga-nephropathy-glomerulonephritis|Glomerulonephritis in Adults|common|IgA nephropathy, RPGN, lupus nephritis, referral
renal-cystic-disease|Polycystic Kidney Disease and Renal Cysts|less-common|ADPKD presentation, screening, BP control
ckd-unknown-aetiology|CKD of Unknown Aetiology (Agricultural Nephropathy) in India|less-common|Epidemiology, risk factors, screening
renal-cell-bladder-cancer|Renal and Bladder Cancers|less-common|Painless haematuria, risk factors, referral
prostatitis|Prostatitis and Chronic Pelvic Pain Syndrome|common|Acute bacterial prostatitis, chronic prostatitis, management
epididymo-orchitis|Epididymo-Orchitis|common|STI vs enteric causes, mumps, antibiotics, differentiation from torsion
undescended-testis-adult|Male Infertility|common|Semen analysis, varicocele, causes, referral
nocturia-overactive-bladder|Overactive Bladder and Nocturia|common|Bladder diary, antimuscarinics, mirabegron, nocturnal polyuria
neurogenic-bladder|Neurogenic Bladder and Clean Intermittent Catheterisation|less-common|Spinal injury, diabetes, CIC teaching
urethral-discharge-male|Urethritis in Men|common|Gonococcal vs non-gonococcal, syndromic management, partner treatment
haematospermia-testicular-lumps|Testicular Lumps and Testicular Cancer|less-common|Examination, USG, tumour markers, referral
urinalysis-interpretation|Urinalysis and Renal Function Tests Interpretation|core|Dipstick, microscopy, eGFR, ACR, cystatin
pregnancy-kidney|Kidney Disease in Pregnancy|less-common|AKI in pregnancy, pre-existing CKD, pyelonephritis
renal-tb|Genitourinary Tuberculosis|less-common|Sterile pyuria, imaging, ATT, infertility
snakebite-aki-tropical|Tropical Acute Kidney Injury|common|Snakebite, leptospirosis, malaria, dengue, sepsis-related AKI
ckd-conservative-care|Conservative Kidney Management and Renal Palliative Care|less-common|Symptom control, decision making in elderly
childhood-uti-vur|UTI and Vesicoureteric Reflux in Children|common|Diagnosis, imaging, prophylaxis
hyperuricaemia-kidney|Uric Acid, Gout and the Kidney|less-common|Urate nephropathy, stones, asymptomatic hyperuricaemia
urological-emergencies|Urological Emergencies|common|Torsion, priapism, Fournier's, retention, paraphimosis
""",
"psychiatry": """
generalised-anxiety-panic|Panic Disorder|core|Panic attacks vs cardiac, CBT, SSRIs, benzodiazepine caution
ocd|Obsessive-Compulsive Disorder|common|Recognition, Y-BOCS, SSRIs, CBT/ERP
ptsd-adjustment|Adjustment Disorder, Acute Stress and PTSD|common|Grief, trauma, disasters, brief interventions
grief-bereavement|Grief and Bereavement Care|common|Normal vs prolonged grief, support, family practice role
antidepressants-practice|Antidepressants in Primary Care|core|Choice, dosing, side effects, switching, discontinuation, serotonin syndrome
antipsychotics-practice|Antipsychotics: Use and Monitoring|core|Typical vs atypical, metabolic monitoring, EPS, depot injections
substance-use-opioids|Opioid Use Disorder|common|Recognition, withdrawal, buprenorphine/methadone OST, naloxone
cannabis-other-substances|Cannabis, Inhalants and Other Substance Use|common|Adolescent substance use, psychosis, brief intervention
brief-intervention-motivational|Brief Interventions and Motivational Interviewing|core|FRAMES, OARS, stages of change
postpartum-psychiatric|Postpartum Psychosis|less-common|Emergency recognition, safety, referral
psychiatric-emergencies|Psychiatric Emergencies: Agitation and Violence|core|De-escalation, rapid tranquillisation, legal issues
eating-disorders|Eating Disorders|less-common|Anorexia, bulimia, medical risk
personality-disorders|Personality Disorders in Primary Care|less-common|Borderline PD, managing difficult relationships
conversion-dissociative|Dissociative and Functional Neurological Disorders|common|Pseudoseizures, presentation in India, management
child-adolescent-mental-health|Child and Adolescent Mental Health|common|Depression, anxiety, exam stress, school refusal
intellectual-disability|Intellectual Disability|less-common|Assessment, certification, comorbidities
autism-spectrum|Autism Spectrum Disorder|common|Red flags, M-CHAT, early intervention
sexual-dysfunction-psych|Sexual Problems and Dhat Syndrome|common|Culture-bound syndromes, premature ejaculation, counselling
late-life-depression|Depression and Anxiety in Older Adults|common|Presentation, pseudo-dementia, safe prescribing
psychiatric-examination|Mental State Examination and Psychiatric History|core|MSE components, risk assessment
mental-healthcare-act-capacity|Mental Healthcare Act 2017: Admission and Capacity|common|Advance directives, supported admission, rights
lithium-valproate-monitoring|Mood Stabiliser Monitoring|common|Lithium levels, toxicity, valproate in women
benzodiazepine-dependence|Benzodiazepine and Sedative Dependence|common|Prescribing, tapering, misuse
gambling-internet-addiction|Behavioural Addictions: Internet, Gaming and Gambling|less-common|Recognition, counselling
psychological-therapies|Psychological Therapies in Primary Care|common|CBT basics, problem-solving, counselling skills
chronic-illness-mental-health|Mental Health in Chronic Physical Illness|common|Depression in diabetes, CAD, cancer
stress-burnout-doctors|Stress and Burnout in Health Professionals|less-common|Recognition, self-care, workplace measures
catatonia|Catatonia|less-common|Recognition, lorazepam challenge, causes
domestic-violence-mental-health|Mental Health Consequences of Domestic Violence|less-common|Screening, support, referral
somatisation-culture|Culture-Bound and Somatic Presentations in Indian Practice|less-common|Somatic idioms of distress, approach
""",
"musculoskeletal": """
ankle-sprain|Ankle Sprain and Ankle Injuries|core|Ottawa rules, grading, RICE, rehab, chronic instability
de-quervain-trigger-finger|De Quervain's Tenosynovitis and Trigger Finger|common|Diagnosis, splint, injection
rotator-cuff|Rotator Cuff Disorders and Impingement|common|Painful arc, tears, injection, physiotherapy
shoulder-dislocation|Shoulder Dislocation|common|Reduction techniques, nerve injury, recurrence
ankylosing-spondylitis|Ankylosing Spondylitis and Inflammatory Back Pain|common|Inflammatory back pain features, HLA-B27, NSAIDs, biologics
reactive-psoriatic-arthritis|Reactive and Psoriatic Arthritis|common|Post-infective arthritis, dactylitis, enthesitis
post-viral-arthritis|Post-Chikungunya and Viral Arthritis|common|Chronic arthritis after chikungunya, management
osteoarthritis-hand-hip|Osteoarthritis of Hip and Hand|common|Diagnosis, analgesia, joint replacement referral
joint-injection|Joint and Soft-Tissue Injection Techniques|common|Indications, technique, steroid safety
dmards-monitoring|DMARDs and Immunosuppressant Monitoring|core|Methotrexate, HCQ, SSZ, leflunomide monitoring, steroid sparing
polymyalgia-gca|Polymyalgia Rheumatica and Giant Cell Arteritis|less-common|Elderly girdle pain, ESR, steroids, vision risk
systemic-sclerosis-myositis|Systemic Sclerosis, Myositis and Overlap|less-common|Raynaud's, skin thickening, proximal weakness
vasculitis-approach|Approach to Vasculitis|less-common|Classification, ANCA, referral
juvenile-idiopathic-arthritis|Juvenile Idiopathic Arthritis|less-common|Subtypes, uveitis screening
childhood-orthopaedics|Common Paediatric Orthopaedic Problems|common|Limp, flat foot, bow legs, DDH, CTEV, Perthes
limping-child|The Limping Child|common|Transient synovitis vs septic arthritis, SCFE
musculoskeletal-examination|Musculoskeletal Examination: GALS and Regional|core|GALS screen, joint examination
autoimmune-serology|Autoimmune Serology Interpretation|common|ANA, RF, anti-CCP, HLA-B27 use and pitfalls
fibromyalgia|Fibromyalgia|common|Diagnosis, education, exercise, duloxetine
hypermobility|Joint Hypermobility|less-common|Beighton score, management
spinal-tb-pott|Tuberculosis of the Spine (Pott's Disease)|common|Back pain with constitutional features, MRI, ATT, surgery
bone-tumours|Bone Tumours and Metastatic Bone Disease|less-common|Red flags, imaging, referral
sacroiliitis-coccydynia|Coccydynia and Sacroiliac Pain|less-common|Assessment, management
hip-pain-adults|Hip Pain in Adults including AVN|common|Avascular necrosis, steroid and alcohol, trochanteric bursitis
hand-injuries|Hand Injuries and Tendon Injuries|common|Mallet finger, tendon lacerations, fingertip injuries
dupuytren-hand-deformities|Dupuytren's Contracture and Hand Deformities|less-common|Diagnosis, referral
exercise-prescription|Exercise Prescription and Musculoskeletal Rehabilitation|common|Physiotherapy principles, home exercise
work-related-msk|Work-Related Musculoskeletal Disorders and Ergonomics|common|Repetitive strain, posture, prevention
paget-osteomalacia|Osteomalacia and Paget's Disease|less-common|Bone pain, biochemistry, treatment
knee-anterior-pain|Anterior Knee Pain and Patellofemoral Syndrome|common|Young adults, quadriceps strengthening
""",
"eye-ent": """
conjunctivitis|Conjunctivitis: Infective and Allergic|core|Bacterial, viral, allergic, vernal; treatment, epidemic conjunctivitis
dry-eye|Dry Eye Disease and Computer Vision Syndrome|core|Screen use, Schirmer's, lubricants
pterygium-pinguecula|Pterygium, Pinguecula and Ocular Surface Disorders|common|Outdoor workers, surgery indications
childhood-vision-squint|Squint, Amblyopia and Childhood Vision Screening|core|Cover test, amblyopia window, referral
ocular-emergencies|Ocular Chemical Injury and Eye Emergencies|core|Irrigation, chemical burns, globe injury
open-angle-glaucoma|Primary Open-Angle Glaucoma: Screening and Follow-up|common|Risk factors, IOP, drugs, adherence
hypertensive-retinopathy|Hypertensive and Other Systemic Retinopathies|common|Grading, ocular effects of hypertension
eye-drugs-steroids|Ocular Drugs and Steroid Eye Drop Hazards|common|Topical steroids misuse, antibiotics, mydriatics
sinusitis-acute-chronic|Acute and Chronic Rhinosinusitis|core|Diagnosis, antibiotics, complications, CRS management
tinnitus|Tinnitus|common|Causes, evaluation, management
sudden-snhl|Sudden Sensorineural Hearing Loss|common|Emergency recognition, steroids, referral
presbycusis-hearing-aids|Age-Related Hearing Loss and Hearing Aids|common|Screening elderly, hearing aids, NPPCD
otitis-media-effusion|Otitis Media with Effusion (Glue Ear)|common|Children, hearing assessment, grommets
hoarseness|Hoarseness of Voice|core|Laryngitis, vocal nodules, laryngeal cancer red flags
neck-mass-ent|Head and Neck Cancer: Early Detection|common|Oral, laryngeal cancers, tobacco, referral
adenoid-hypertrophy|Adenoid Hypertrophy and Snoring in Children|common|Mouth breathing, OSA, surgery
deviated-septum-nasal-obstruction|Deviated Nasal Septum and Chronic Nasal Obstruction|common|Assessment, decongestant misuse
facial-nerve-palsy-ent|Facial Nerve Palsy: ENT Causes|less-common|Ramsay Hunt, cholesteatoma, trauma
menieres|Meniere's Disease|common|Episodic vertigo with hearing loss, management
foreign-body-throat|Foreign Body in Throat and Oesophagus|common|Fish bone, coin, management
deep-neck-infections|Deep Neck Space Infections and Ludwig's Angina|less-common|Airway threat, antibiotics, drainage
dental-problems|Common Dental Problems in Primary Care|core|Toothache, dental abscess, oral hygiene, dental referral
temporomandibular-disorders|Temporomandibular Joint Disorders|less-common|Jaw pain, management
salivary-gland|Salivary Gland Swellings and Parotitis|common|Mumps, sialadenitis, stones, tumours
ent-examination|ENT Examination in Primary Care|core|Otoscopy, tuning fork tests, anterior rhinoscopy
eye-examination|Eye Examination in Primary Care|core|Visual acuity, fundoscopy, pupils
low-vision-blindness|Blindness, Low Vision and NPCBVI|common|Causes of blindness in India, programme
ocular-trauma-hyphaema|Blunt Ocular Trauma and Hyphaema|common|Assessment, referral
retinal-detachment|Retinal Detachment and Floaters|common|Flashes and floaters, urgent referral
optic-neuritis-papilloedema|Optic Disc Swelling: Optic Neuritis and Papilloedema|less-common|Differentiation, causes
herpes-zoster-ophthalmicus|Herpes Zoster Ophthalmicus|common|Hutchinson's sign, antivirals, referral
ear-trauma-perforation|Traumatic Tympanic Membrane Perforation and Ear Trauma|common|Slap injury, medicolegal, healing
allergic-conjunctivitis-vkc|Vernal Keratoconjunctivitis|less-common|Children, steroid hazards
ent-emergencies|ENT Emergencies|common|Airway obstruction, epistaxis, foreign body, quinsy
pediatric-hearing-screening|Newborn and Childhood Hearing Screening|common|OAE, high-risk registry, early intervention
""",
"dermatology": """
tinea-capitis-cruris|Dermatophytosis: Chronic and Recalcitrant Tinea|core|Steroid-modified tinea epidemic in India, systemic antifungals, adherence
seborrhoeic-dermatitis|Seborrhoeic Dermatitis and Dandruff|core|Scalp, face, infants, antifungals
contact-dermatitis|Contact Dermatitis|core|Irritant vs allergic, occupational, patch testing
vitiligo|Vitiligo|core|Differential of hypopigmentation, topical therapy, phototherapy, counselling
pigmentation-melasma|Melasma and Hyperpigmentation|core|Causes, sunscreen, hydroquinone, steroid misuse
hair-loss|Hair Loss: Alopecia Areata, Telogen Effluvium and Androgenetic Alopecia|core|Approach, investigations, treatment
viral-warts-molluscum|Warts and Molluscum Contagiosum|common|Cryotherapy, salicylic acid, children
herpes-zoster-simplex-skin|Herpes Zoster and Herpes Simplex of the Skin|core|Antivirals, PHN, recurrent HSV
impetigo-pyoderma|Impetigo, Folliculitis and Furunculosis|core|Topical vs systemic antibiotics, recurrent boils
cutaneous-candidiasis|Cutaneous Candidiasis and Intertrigo|common|Diabetics, obesity, nappy area
pityriasis-versicolor|Pityriasis Versicolor and Malassezia Infections|common|Diagnosis, topical and oral antifungals
lichen-planus|Lichen Planus|common|Oral and cutaneous, drug-induced
pityriasis-rosea|Pityriasis Rosea and Papulosquamous Disorders|common|Differential diagnosis
topical-steroids|Topical Corticosteroids: Rational Use and Abuse|core|Potency, FTU, fixed-dose combination misuse
cutaneous-adverse-drug-reactions|Fixed Drug Eruption and Common Drug Rashes|common|Morbilliform, FDE, DRESS recognition
bullous-disorders|Vesiculobullous Disorders: Pemphigus and Pemphigoid|less-common|Recognition, referral
nail-disorders|Nail Disorders|common|Onychomycosis, paronychia, nail signs
skin-cancers|Skin Cancers and Suspicious Lesions|less-common|BCC, SCC, melanoma, ABCDE
photodermatoses|Photodermatoses and Sun Protection|common|PMLE, sunscreens
hyperhidrosis|Hyperhidrosis and Bromhidrosis|less-common|Aluminium chloride, iontophoresis
rosacea|Rosacea and Perioral Dermatitis|common|Steroid-induced rosacea
xerosis-ichthyosis|Xerosis and Ichthyosis|common|Emollient use, elderly skin
cutaneous-tb|Cutaneous Tuberculosis and Atypical Mycobacteria|less-common|Lupus vulgaris, scrofuloderma
skin-in-systemic-disease|Skin Signs of Systemic Disease|common|Diabetes, thyroid, liver, kidney, SLE
neonatal-infant-skin|Neonatal and Infant Skin Conditions|common|Milia, erythema toxicum, birthmarks, haemangioma
leg-ulcers-skin|Cutaneous Vasculitis and Purpura|less-common|Palpable purpura, HSP
keloid-scars|Keloids and Hypertrophic Scars|common|Prevention, intralesional steroid
chronic-urticaria|Chronic Urticaria|common|Antihistamine up-dosing, triggers, work-up
erythroderma|Erythroderma|less-common|Causes, admission
dermatology-procedures|Office Dermatology Procedures|common|KOH mount, biopsy, cryotherapy, electrocautery
cosmetology-basics|Cosmetic Concerns in Primary Care|less-common|Chemical peels, safe cosmetics
cutaneous-leishmaniasis-larva|Cutaneous Larva Migrans and Tropical Skin Infections|less-common|Diagnosis, ivermectin/albendazole
pressure-and-friction-dermatoses|Corns, Calluses and Foot Dermatoses|common|Paring, footwear, diabetics
genital-warts-dermatology|Genital Warts and Molluscum in Adults|common|Treatment, HPV vaccine
""",
"gynaecology": """
heavy-menstrual-bleeding|Heavy Menstrual Bleeding: Medical Management|core|Tranexamic acid, NSAIDs, LNG-IUS, iron
oral-contraceptive-pills|Combined Oral Contraceptives and Progestin-Only Methods|core|MEC criteria, missed pills, side effects, DMPA, Chhaya
sterilisation|Female and Male Sterilisation|common|Tubectomy, vasectomy, counselling, failure, compensation scheme
premenstrual-syndrome|Premenstrual Syndrome and PMDD|common|Diagnosis, lifestyle, SSRIs
fibroids|Uterine Fibroids|common|Symptoms, USG, medical and surgical management
endometriosis|Endometriosis and Chronic Pelvic Pain|common|Diagnosis, hormonal therapy, referral
ovarian-cancer-red-flags|Ovarian Cancer: Early Recognition|less-common|Bloating, CA-125, referral
vulval-disorders|Vulval Itching and Vulval Dermatoses|common|Candidiasis, lichen sclerosus, VIN
genital-prolapse-pessary|Pessaries and Pelvic Floor Exercises|less-common|Indications, fitting, care
breast-pain|Mastalgia and Benign Breast Disorders|common|Cyclical mastalgia, fibroadenosis
premature-ovarian-insufficiency|Premature Ovarian Insufficiency|less-common|Diagnosis, HRT, bone health
hyperprolactinaemia-galactorrhoea|Galactorrhoea and Hyperprolactinaemia in Women|less-common|Drug causes, evaluation
gynae-examination|Gynaecological History and Examination|core|Speculum, bimanual, chaperone
cervical-lesions-colposcopy|Abnormal Pap/VIA Results and Colposcopy|common|Management pathways, thermal ablation
hpv-vaccination|HPV Vaccination|common|Schedule, India programme
genital-tb|Female Genital Tuberculosis|less-common|Infertility, diagnosis, ATT
gynae-emergencies|Gynaecological Emergencies|common|Torsion, ruptured cyst, severe bleeding
precocious-delayed-puberty-girls|Puberty Problems in Girls|less-common|Precocious and delayed puberty
sexual-health-counselling|Sexual Health History and Counselling|common|Taking a sexual history, safer sex
gynae-cancer-endometrium|Endometrial Hyperplasia and Cancer|less-common|Risk factors, PMB, referral
transgender-health|Gender-Diverse and Transgender Health|less-common|Respectful care, hormone therapy basics
menstrual-hygiene|Menstrual Hygiene and Menstrual Health|common|Products, MHS, school programmes
urogenital-fistula|Obstetric Fistula|less-common|Causes, referral
post-hysterectomy-care|Care After Hysterectomy and Gynaecological Surgery|less-common|Recovery, complications
recurrent-vaginitis|Recurrent Vulvovaginal Candidiasis and Bacterial Vaginosis|common|Recurrence management
""",
"obstetrics": """
normal-labour-management|Normal Labour and Active Management of Third Stage|core|Stages, monitoring, AMTSL, LaQshya
induction-of-labour|Induction of Labour and Post-Term Pregnancy|core|Indications, Bishop score, misoprostol, oxytocin
eclampsia-management|Eclampsia: Emergency Management|core|Magnesium sulphate regimens, toxicity, referral
antepartum-haemorrhage|Antepartum Haemorrhage: Placenta Praevia and Abruption|core|Initial management, no PV exam, referral
nausea-common-complaints-pregnancy|Common Minor Complaints of Pregnancy|core|Nausea, heartburn, constipation, backache, cramps
fetal-wellbeing|Fetal Movements and Fetal Well-Being Assessment|common|DFMC, NST, BPP, Doppler basics
obstetric-ultrasound|Ultrasound in Pregnancy for the Family Physician|common|Dating, anomaly scan, growth, PCPNDT compliance
previous-caesarean|Pregnancy After Previous Caesarean (VBAC/TOLAC)|common|Counselling, risks, place of delivery
twin-pregnancy|Multiple Pregnancy|less-common|Antenatal care, complications
thyroid-other-endocrine-pregnancy|Obesity and Nutrition in Pregnancy|common|Weight gain, supplements, diet
cholestasis-pregnancy|Intrahepatic Cholestasis and Itching in Pregnancy|less-common|Diagnosis, UDCA, timing of delivery
obstetric-emergencies-referral|Obstetric Emergencies at Primary Level|core|Shock, cord prolapse, shoulder dystocia, referral
puerperal-sepsis|Puerperal Sepsis|common|Recognition, antibiotics, referral
lactation-suppression-drugs|Breastfeeding and Medications|common|Drug safety in lactation
stillbirth-iufd|Intrauterine Fetal Death and Stillbirth|less-common|Diagnosis, counselling, investigations
vaccination-pregnancy|Vaccination in Pregnancy|common|Td, influenza, COVID, avoid live vaccines
fever-in-pregnancy-obst|Malaria, Dengue and Fever in Pregnancy|common|Safe drugs, complications
epilepsy-pregnancy|Epilepsy in Pregnancy|less-common|AED choice, folate, valproate avoidance
thromboembolism-pregnancy|Venous Thromboembolism in Pregnancy and Puerperium|less-common|Risk assessment, LMWH
teenage-pregnancy|Teenage Pregnancy|common|Risks, social issues, POCSO
episiotomy-perineal-care|Episiotomy and Perineal Tears|common|Repair, care, complications
birth-preparedness|Birth Preparedness and Complication Readiness|common|Counselling, institutional delivery
respectful-maternity-care|Respectful Maternity Care and Birth Companion|less-common|Principles
maternal-death-review|Maternal Death Review and Surveillance|less-common|MDSR, process
rh-isoimmunisation-anti-d|Anti-D Prophylaxis Practice|less-common|Indications after abortion, delivery
""",
"pediatrics": """
childhood-pneumonia|Pneumonia in Children|core|WHO classification, amoxicillin, danger signs, referral
acute-otitis-media-child|Fever and Common Infections in Under-Fives|core|URTI, AOM, UTI, antibiotics stewardship
childhood-uti|Urinary Tract Infection in Children|common|Diagnosis, imaging, prophylaxis
iron-deficiency-child|Iron Deficiency Anaemia in Children|core|Diet, supplementation, treatment
short-stature-child|Short Stature in Children|common|Growth charts, constitutional delay, referral
neonatal-resuscitation|Neonatal Resuscitation|core|NSSK protocol, bag and mask, golden minute
neonatal-danger-signs|Sick Newborn Recognition and Referral|core|Danger signs, SNCU, transport
infant-feeding-formula|Infant Formula and Feeding Difficulties|common|Indications, preparation, cow's milk
childhood-poisoning|Poisoning and Accidents in Children|common|Kerosene, iron, button batteries, prevention
dehydration-electrolytes-child|Intravenous Fluids in Children|common|Maintenance fluids, shock bolus
childhood-vomiting-gerd|Vomiting and Reflux in Infants|common|GER vs GERD, pyloric stenosis
intussusception-surgical-abdomen|Acute Abdomen in Children|common|Intussusception, appendicitis, red flags
childhood-headache-epilepsy|Headache in Children|less-common|Migraine, red flags
cerebral-palsy-child|Cerebral Palsy|common|Early recognition, rehabilitation, RBSK
hearing-speech-delay|Speech and Language Delay|common|Hearing, autism, assessment
thalassaemia-child|Thalassaemia Major Care|common|Transfusion, chelation, prevention
sickle-cell-child|Sickle Cell Disease in Children|less-common|Crises, hydroxyurea, prophylaxis
kawasaki-disease|Kawasaki Disease|less-common|Diagnosis, IVIG, coronary aneurysm
childhood-hypertension|Hypertension in Children|less-common|Measurement, causes
type1-diabetes-child|Type 1 Diabetes in Children and DKA|common|Presentation, insulin, school
hypothyroidism-congenital|Congenital Hypothyroidism and Newborn Screening|common|Screening, treatment
childhood-meningitis-encephalitis|Meningitis and Encephalitis in Children|common|Signs, LP, antibiotics, AES
measles-varicella-child|Measles and Chickenpox in Children|common|Complications, vitamin A, isolation
mumps-pertussis-diphtheria|Pertussis and Diphtheria|less-common|Clinical features, treatment, contacts
teething-oral-health-child|Oral Health and Teething in Children|common|Caries, fluoride
rbsk-screening|RBSK and Child Health Screening|common|4Ds, DEIC
immunisation-catch-up|Catch-Up Immunisation and Special Situations|common|Missed doses, preterm, immunocompromised
growth-faltering-infant|Faltering Growth in Infancy|common|Assessment, feeding history
neonatal-hypoglycaemia|Neonatal Hypoglycaemia and Infant of Diabetic Mother|less-common|Screening, management
umbilical-cord-care|Umbilical Cord Care and Common Newborn Concerns|common|Cord, sticky eyes, vomiting
lead-poisoning-pica|Pica and Lead Exposure|less-common|Iron, lead screening
paediatric-drug-dosing|Paediatric Prescribing and Drug Dosing|core|Weight-based dosing, formulations
recurrent-abdominal-pain-child|Recurrent Abdominal Pain in Children|common|Functional pain, red flags
learning-disability|Specific Learning Disability|common|Dyslexia, assessment, certification
juvenile-adolescent-substance|Adolescent Risk Behaviours|common|HEADSSS, substance, sexuality
""",
"emergency": """
acute-coronary-emergency|Emergency Management of Chest Pain in the ED|core|Triage, ECG within 10 min, thrombolysis at CHC
acute-asthma-copd-ed|Acute Breathlessness in the Emergency Department|core|Asthma, COPD, LVF, PE triage
stroke-code-ed|Acute Stroke in the Emergency Department|core|FAST, thrombolysis window, BP
dka-hhs-ed|Hyperglycaemic Emergencies in the ED|common|DKA protocol, HHS
paracetamol-overdose|Paracetamol Overdose|common|Nomogram, NAC, liver failure
paraquat-aluminium-phosphide|Aluminium Phosphide and Paraquat Poisoning|common|Recognition, supportive care
kerosene-corrosive|Corrosive and Hydrocarbon Ingestion|common|Management, no emesis
scorpion-sting|Scorpion Sting Envenomation|common|Autonomic storm, prazosin, antivenom
dog-bite-wound|Animal Bites and Wound Management|common|Dog, cat, monkey, human bites; antibiotics
drowning-hanging|Drowning and Near-Hanging|less-common|Resuscitation, cervical spine
electrical-lightning|Electrical and Lightning Injuries|common|Cardiac monitoring, burns
hypothermia-cold|Cold Injuries and Hypothermia|less-common|Frostbite, rewarming
acute-hyperkalaemia-ed|Electrolyte Emergencies|common|Hyperkalaemia, hypoglycaemia, hypocalcaemia
seizure-ed|Seizures in the Emergency Department|common|Ongoing seizure management
abdominal-trauma|Abdominal and Pelvic Trauma|common|FAST, signs, referral
fracture-first-aid|Fracture First Aid and Limb Trauma|common|Splinting, open fractures, neurovascular check
wound-emergency|Lacerations and Wound Emergencies|common|Assessment, tetanus, closure
emergency-airway|Emergency Airway Management|core|Positioning, adjuncts, bag-mask, intubation basics
emergency-drugs|Emergency Drugs and Infusions|core|Adrenaline, atropine, amiodarone, dopamine doses
mass-casualty-triage|Mass Casualty and Triage|common|START triage, CHC preparedness
medicolegal-emergency|Medicolegal Cases in the Emergency Department|core|MLC registration, police intimation, documentation
pediatric-emergency|Paediatric Emergencies and Resuscitation|core|PALS, fluid bolus, ETAT
emergency-transport|Patient Transfer and Ambulance Services|common|108, safe transfer, documentation
dyselectrolyte-alcohol|Acute Alcohol and Drug Overdose|common|Sedatives, opioids, antidotes
hypoglycaemia-ed|Hypoglycaemia in the Emergency Department|common|Causes, dextrose, sulphonylurea
eye-ent-emergencies-ed|Bites and Stings: Bees, Wasps and Centipedes|less-common|Anaphylaxis, local care
acute-pain-ed|Acute Pain Management in the Emergency Department|common|Analgesic ladder, ketamine, nerve blocks
sexual-assault-ed|Sexual Assault: Emergency Care and Evidence|common|Examination, PEP, EC, legal requirements
hypertensive-emergency-ed|Methanol and Toxic Alcohol Poisoning|less-common|Visual symptoms, fomepizole/ethanol
dengue-shock-ed|Dengue Shock and Fluid Management|common|Warning signs, fluid protocol
""",
"surgery-office": """
ingrown-toenail|Ingrown Toenail|core|Wedge resection, phenol
sebaceous-cyst-excision|Excision of Skin Lesions|common|Technique, biopsy, histopathology
lymphadenitis-abscess|Cervical Lymphadenitis and Cold Abscess|common|TB lymphadenitis, aspiration
haemorrhoids|Haemorrhoids: Office Management|core|Grading, banding, sclerotherapy
fistula-in-ano|Fistula-in-Ano|common|Presentation, referral
acute-cholecystitis-surgical|Gallstone Disease: Surgical Decisions|common|Indications for cholecystectomy
dysphagia-surgical|Oesophageal and Gastric Cancer Recognition|less-common|Alarm features
peripheral-arterial-gangrene|Gangrene and Amputation Care|common|Wet vs dry, stump care
burns-dressing|Burn Wound Care and Dressings in the Office|common|Small burns, silver sulfadiazine
bites-stings-surgical|Snakebite Local Wound and Fasciotomy|less-common|Local necrosis care
sports-wound|Tetanus Prophylaxis in Wounds|core|Tetanus-prone wounds, Td/TIG
hydrocele-varicocele|Hydrocele and Varicocele|common|Diagnosis, surgery
stoma-care|Stoma Care|less-common|Colostomy, ileostomy care
post-op-complications|Postoperative Complications at Home|common|Wound infection, fever, DVT
day-care-surgery|Day-Care Surgery Selection and Discharge|less-common|Criteria
thyroid-surgery-followup|Follow-up After Thyroid and Neck Surgery|less-common|Hypocalcaemia, voice
abdominal-mass|Approach to an Abdominal Mass|common|Examination, imaging
surgical-jaundice|Surgical Obstructive Jaundice|common|Stones, tumours, ERCP referral
cancer-surgery-followup|Cancer Survivorship After Surgery|less-common|Follow-up schedules
diabetic-perioperative|Perioperative Management of Diabetes and Anticoagulation|core|Insulin adjustment, bridging
""",
"symptom-approach": """
palpable-purpura-bruising|Easy Bruising and Purpura|common|Approach, platelet count, coagulation
polyuria-polydipsia|Polyuria and Polydipsia|common|Diabetes mellitus, DI, hypercalcaemia
generalised-itching-approach|Approach to Hair, Nail and Skin Complaints|less-common|Symptom approach
nausea-vomiting|Nausea and Vomiting|core|Causes, red flags, antiemetics
abdominal-pain-chronic|Chronic Abdominal Pain|core|Functional vs organic, alarm features
constipation-adult|Constipation in Adults|core|Causes, laxatives, red flags
joint-pain-approach|Approach to Joint Pain|core|Mono vs poly, inflammatory vs mechanical
leg-swelling|Unilateral Leg Swelling|core|DVT, cellulitis, Baker's cyst, lymphoedema
fever-prolonged|Prolonged Fever in Primary Care|common|Stepwise evaluation before PUO
numbness-tingling|Numbness and Tingling|core|Neuropathy, B12, CTS, radiculopathy
weakness-generalised|Generalised Weakness|common|Hypokalaemia, myopathy, anaemia
tiredness-sleepiness|Excessive Daytime Sleepiness|common|OSA, narcolepsy, shift work
palpitations-anxiety|Medically Unexplained Symptoms|core|Approach, communication, avoiding over-investigation
splenomegaly-hepatomegaly|Hepatosplenomegaly|common|Malaria, kala-azar, haematological
pallor-jaundice|Pancytopenia and Abnormal Blood Counts|common|Interpretation, causes
raised-esr-crp|Raised ESR/CRP and Abnormal Lab Results|common|Incidental findings
hiccups|Hiccups|less-common|Causes, management
dry-mouth-taste|Dry Mouth and Taste Disturbance|less-common|Causes
hoarse-voice-approach|Swallowing Difficulty in the Elderly|less-common|Oropharyngeal dysphagia
falls-collapse|Transient Loss of Consciousness|common|Syncope vs seizure vs other
""",
"geriatrics-ethics": """
urinary-incontinence-elderly|Urinary Incontinence in Older Adults|common|Functional incontinence, management
constipation-elderly|Constipation and Faecal Incontinence in the Elderly|common|Causes, management
sleep-elderly|Sleep Problems in Older Adults|common|Insomnia, sedative risks
vision-hearing-elderly|Sensory Impairment in the Elderly|common|Screening, aids
home-care-geriatric|Home-Based Geriatric Care|common|Home visits, caregiver support
deprescribing|Deprescribing and Beers Criteria|core|STOPP/START, process
geriatric-pharmacology|Prescribing in Older Adults|core|Pharmacokinetic changes
cancer-pain-opioids|Opioids in Palliative Care|core|Morphine titration, NDPS rules
palliative-emergencies|Palliative Care Emergencies|common|Hypercalcaemia, SVC obstruction, cord compression
advance-directives|Advance Directives and Withdrawal of Life Support in India|common|Supreme Court 2018/2023 guidelines
confidentiality-ethics|Confidentiality, Disclosure and Ethics in Practice|core|Duty to warn, HIV disclosure
nmc-regulations|NMC Professional Conduct Regulations|common|Prescriptions, advertising, conduct
consumer-protection-act|Consumer Protection Act and Medical Practice|common|Liability, insurance, documentation
geriatric-depression-loneliness|Social Isolation and Loneliness in the Elderly|less-common|Assessment, community support
senior-citizen-schemes|Government Schemes for Senior Citizens|less-common|NPHCE, pensions, PM-JAY
""",
"fm-principles": """
home-visits|Home Visits in Family Practice|common|Indications, bag, documentation
family-assessment-tools|Family Assessment Tools: Genogram, Family Life Cycle, APGAR|core|Use in practice
chronic-care-model|Chronic Disease Management and the Chronic Care Model|core|Self-management, recall systems
health-promotion-consultation|Opportunistic Health Promotion in the Consultation|common|Brief advice, screening
clinic-setup-practice-management|Setting Up and Managing a Family Practice|common|Licences, clinical establishment act, staff
quality-patient-safety|Quality Improvement and Patient Safety|common|PDSA, errors, incident reporting
uncertainty-diagnosis|Managing Uncertainty and Diagnostic Reasoning|common|Time as a tool, heuristics
communication-cultural|Cultural Competence and Communication in Diverse Settings|less-common|Language, migrants
teaching-learning-fm|Teaching and Learning in Family Medicine|less-common|Clinical teaching, portfolios
complementary-medicine|AYUSH and Complementary Medicine: Integrative Practice|less-common|Interactions, cross-referral
health-insurance|Health Financing and Insurance for Patients|less-common|PM-JAY, private insurance
compliance-adherence|Medication Adherence|common|Barriers, strategies
""",
"preventive": """
ncd-risk-screening|Population-Based NCD Screening|common|CBAC, HWC screening
food-safety-adulteration|Food Safety and Adulteration|less-common|FSSA, common adulterants
vector-control|Vector Control Methods|common|IRS, LLIN, larval control
leprosy-programme|NLEP and Leprosy Elimination|less-common|Case detection, PEP
noise-radiation|Noise and Radiation Hazards|less-common|Effects, prevention
tobacco-control-cotpa|Tobacco Control Laws and NTCP|common|COTPA, quitline
nutrition-assessment|Nutritional Assessment in the Community|common|Anthropometry, diet surveys
elderly-programme|National Programme for Health Care of the Elderly|less-common|Services
rmncha-plus|RMNCH+A Strategy|common|Continuum of care
hwc-comprehensive-phc|Health and Wellness Centres and Comprehensive Primary Health Care|common|Services, CHO role
mission-indradhanush|Mission Indradhanush and Immunisation Coverage|less-common|Strategy
tb-mukt-bharat-community|TB Elimination: Community Engagement and Ni-kshay|less-common|Ni-kshay Poshan, Mitra
hepatitis-programme|National Viral Hepatitis Control Programme|less-common|Testing, treatment
rabies-programme|National Rabies Control Programme|less-common|PEP access
hand-hygiene-infection-control|Infection Prevention and Control in Clinics|common|Hand hygiene, PPE, needle-stick
""",
"cardiovascular": """
hypertension-special-groups|Hypertension in Special Groups|common|Elderly, CKD, diabetes, young
lipid-lowering-drugs|Statins and Lipid-Lowering Therapy Safety|common|Myalgia, monitoring
heart-murmur-approach|Approach to a Heart Murmur|common|Innocent vs pathological
chest-pain-noncardiac|Non-Cardiac Chest Pain|common|Musculoskeletal, GERD, anxiety
sports-cardiology|Cardiovascular Screening Before Sports and Exercise|less-common|Pre-participation evaluation
cardio-oncology|Cardiac Effects of Cancer Therapy|uncommon|Anthracycline, monitoring
""",
"respiratory": """
smoking-lung-screening|Lung Cancer Screening and Smoker's Lung Health|less-common|LDCT, eligibility
cough-children-adults|Acute Bronchitis and Post-Infectious Cough|common|Antibiotics avoidance
biomass-copd|Biomass Smoke and COPD in Women|common|Household air pollution
allergy-testing|Allergy Testing and Immunotherapy|less-common|Skin prick, IgE
hiccup-respiratory|Silicosis and Pneumoconiosis Compensation|less-common|Diagnosis, legal
tb-nutrition|Nutrition in Tuberculosis|common|Ni-kshay Poshan, RATIONS
""",
"endocrine": """
diabetes-ramadan-fasting|Diabetes During Fasting and Festivals|common|Ramadan, Navratri, adjustment
diabetes-elderly|Diabetes in Older Adults|common|Targets, hypoglycaemia avoidance
diabetes-education|Diabetes Self-Management Education|core|Insulin technique, SMBG
thyroid-nodule-approach|Thyroid Nodules: Approach|common|TIRADS, FNAC
vitamin-deficiencies-adult|Vitamin and Mineral Deficiencies in Adults|common|Thiamine, niacin, zinc
osteoporosis-men|Osteoporosis in Men and Secondary Osteoporosis|less-common|Causes, treatment
""",
"gastro-hepatology": """
h-pylori|Helicobacter pylori Infection|common|Testing, eradication regimens
hepatitis-a-e|Hepatitis A and E|common|Outbreaks, pregnancy, prevention
fatty-liver-screening|Abnormal LFTs in Asymptomatic Patients|common|Approach
celiac-india|Lactose Intolerance|less-common|Diagnosis, diet
anal-fissure-medical|Bloating and Flatulence|common|Functional bloating
dyspepsia-nsaid|NSAID Gastropathy and Gastroprotection|common|Risk, PPIs
""",
"infectious-fever": """
covid-19|COVID-19: Clinical Management|common|Home care, warning signs, long COVID
kala-azar-pkdl|Post-Kala-Azar Dermal Leishmaniasis|uncommon|Diagnosis, treatment
needle-stick-pep|Occupational Exposure and HIV PEP|common|Risk assessment, regimens
hiv-prep-testing|HIV Testing, Counselling and PrEP|common|Testing strategies, PrEP
fever-returning-traveller|Fever in the Returning Traveller|less-common|Malaria, dengue, typhoid
monkeypox-nipah|Nipah, Mpox and Outbreak-Prone Infections in India|less-common|Recognition, isolation
fungal-skin-deep|Cryptococcal and Histoplasma Infections|uncommon|HIV, diagnosis
amoebiasis|Amoebiasis and Giardiasis|common|Diagnosis, treatment
""",
}

MORE = {
"neurology": """
headache-red-flags-imaging|Secondary Headache: Red Flags and When to Image|core|SNOOP red flags, CT vs MRI, thunderclap, temporal arteritis
cluster-headache|Cluster Headache and Trigeminal Autonomic Cephalalgias|less-common|Diagnosis, oxygen, triptans, verapamil
radiculopathy|Cervical and Lumbar Radiculopathy|core|Dermatomes, myotomes, conservative care, surgical referral
facial-palsy-differentials|Facial Weakness Beyond Bell's Palsy|less-common|UMN vs LMN, Ramsay Hunt, stroke, Lyme, leprosy
snakebite-neurotoxic|Neurotoxic Envenomation and Neuroparalysis|common|Ptosis, ventilation, neostigmine, ASV
leprosy-neuropathy|Leprous Neuropathy|common|Nerve thickening, neuritis, steroids, disability prevention
""",
"renal-urology": """
renal-function-elderly|Renal Function in the Elderly and Drug Safety|common|eGFR limits, nephrotoxic drug avoidance
hypertension-renal|Renovascular and Renal Parenchymal Hypertension|less-common|Clues, imaging, ACEi caution
urethral-catheter-problems|Problems with Long-Term Urinary Catheters|common|Blockage, bypassing, encrustation
stone-prevention|Kidney Stone Prevention and Metabolic Work-up|common|Fluids, diet, citrate, recurrence
""",
"psychiatry": """
somatic-symptoms-anxiety-depression-mixed|Mixed Anxiety and Depression in Primary Care|common|Recognition, PHQ-9, GAD-7, stepped care
psychosis-first-episode|First-Episode Psychosis|common|Early recognition, duration of untreated psychosis, referral
dementia-bpsd|Behavioural and Psychological Symptoms of Dementia|common|Non-drug measures, antipsychotic risks
khat-tobacco-smokeless|Smokeless Tobacco and Areca Nut Use|common|Gutkha, cessation, oral cancer
""",
"musculoskeletal": """
gout-chronic-ult|Urate-Lowering Therapy and Recurrent Gout|common|Allopurinol titration, febuxostat, prophylaxis
sports-overuse|Overuse Injuries in Runners and Athletes|less-common|Shin splints, stress fractures, ITB syndrome
backache-pregnancy|Musculoskeletal Pain in Pregnancy|less-common|Pelvic girdle pain, CTS, safe analgesia
osteoporosis-treatment|Osteoporosis Drug Therapy and Monitoring|common|Bisphosphonates, holidays, denosumab, teriparatide
""",
"eye-ent": """
diabetic-eye-screening-programme|Diabetic Retinopathy Screening Programmes|common|Fundus photography, AI screening, referral
spectacles-children|Refractive Error in Children and Myopia Control|common|School eye screening, spectacle compliance
chalazion-stye|Stye and Chalazion|common|Hot compresses, I&C
sore-throat-children|Pharyngitis in Children and Rheumatic Fever Prevention|common|Centor/McIsaac, penicillin
""",
"dermatology": """
hand-eczema|Hand Eczema|common|Housewives, occupational, protection
pompholyx-dyshidrosis|Pompholyx and Dyshidrotic Eczema|less-common|Treatment
striae-acanthosis|Acanthosis Nigricans and Skin Markers of Insulin Resistance|common|Obesity, PCOS, diabetes link
""",
"gynaecology": """
pcos-adolescent|PCOS in Adolescents|common|Diagnostic caution, lifestyle, OCP
vaginismus|Vaginismus and Non-Consummation|less-common|Counselling, referral
menopause-non-hormonal|Non-Hormonal Management of Menopausal Symptoms|common|SSRIs, gabapentin, lifestyle
""",
"obstetrics": """
anaemia-severe-iv-iron|Intravenous Iron Therapy in Pregnancy|common|FCM, iron sucrose, dosing, reactions
gdm-postpartum|Postpartum Follow-up After GDM and HDP|common|OGTT, long-term CV risk
hypothyroid-pregnancy-screening|Antenatal Lab Tests and Interpretation|common|Hb, blood group, VDRL, HIV, HBsAg, TSH, OGTT
""",
"pediatrics": """
wheezing-preschool|Recurrent Wheeze in Preschool Children|common|Viral wheeze vs asthma, inhaler spacer
childhood-hiv|HIV in Children|less-common|EID, ART, cotrimoxazole
picky-eating|Feeding Problems and Picky Eating in Toddlers|common|Reassurance, growth monitoring
sleep-problems-children|Sleep Problems in Children|less-common|Night terrors, OSA, sleep hygiene
screen-time|Screen Time and Digital Health in Children|common|Guidelines, effects
""",
"emergency": """
anaphylaxis-food-allergy|Severe Allergic Reactions in Children|less-common|Food allergy, adrenaline auto-injector
heat-stroke-community|Heat Action Plans and Community Heat Illness Prevention|less-common|Heat waves, cooling centres
syncope-ed|Syncope Risk Stratification in the Emergency Department|common|San Francisco rule, admission criteria
""",
"surgery-office": """
foreign-body-soft-tissue|Soft-Tissue Foreign Bodies and Fish-Hook Removal|common|Localisation, removal techniques
nail-bed-injuries|Nail Bed Injuries and Subungual Haematoma|common|Trephination, repair
cyst-abscess-neck|Thyroglossal Cyst and Branchial Cyst|less-common|Clinical features, referral
""",
"symptom-approach": """
hair-loss-approach|Excessive Sweating and Night Sweats|less-common|TB, lymphoma, menopause, hyperthyroidism
red-flags-cancer|Recognising Cancer Early in Primary Care|core|Warning signs, two-week referral pathways
""",
"geriatrics-ethics": """
dementia-capacity-legal|Guardianship and Legal Issues in Dementia|less-common|Capacity, power of attorney
elderly-driving|Older Drivers and Functional Fitness|uncommon|Assessment, advice
""",
"fm-principles": """
time-management-opd|Managing High-Volume OPDs|common|Time management, triage in clinic
""",
"preventive": """
health-economics|Health Economics and Cost-Effectiveness|less-common|DALY, QALY, cost analysis
""",
"gastro-hepatology": """
hepatitis-b-screening-community|Viral Hepatitis Screening in the Community|less-common|Who to screen, vaccination
""",
"endocrine": """
thyroid-subclinical|Subclinical Thyroid Disease|common|When to treat, elderly, pregnancy
""",
"cardiovascular": """
cardiac-rehab-community|Heart Failure Self-Care and Community Follow-up|common|Daily weights, fluid, red flags
""",
"infectious-fever": """
scabies-mass-treatment|Antibiotic Prescribing for Common Infections in OPD|core|AWaRe classification, durations
""",
}
for k, v in MORE.items():
    X[k] = X[k].rstrip() + "\n" + v.strip() + "\n"
