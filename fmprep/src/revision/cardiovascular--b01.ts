import type { RevisionSet } from "./index";

const revision: RevisionSet = {};

revision["cardiovascular-cv-examination"] = {
  checked: "2026-10",
  updated: [
    "ESC 2024 hypertension: validated upper-arm device, BP in both arms at the first visit, and an orthostatic check at diagnosis.",
    "AHA/ACC 2025 hypertension: correct office technique and out-of-office confirmation before labelling or escalating.",
    "ACC/AHA 2024 PAD: ABI bands - 0.90 or less abnormal, 0.91-0.99 borderline, over 1.40 non-compressible.",
    "WHF 2023 RHD echo criteria: simplified criteria for task-shifted handheld echo screening.",
    "ESC/EACTS 2025 valvular heart disease: echo first for any suspected lesion; earlier intervention in asymptomatic severe AS.",
  ],
  master: {
    heading: "Master revision table - Cardiovascular examination",
    columns: ["Heading", "What to write"],
    rows: [
      ["Purpose", "Find the **lesion**, its **severity**, decompensation and cause; decide who needs echo."],
      ["Order", "General survey, hands, pulse, BP (both arms, postural), face, **JVP**, carotids, precordium, lung bases, liver, oedema, peripheral pulses."],
      ["General survey", "Posture, cyanosis, **clubbing**, endocarditis stigmata, xanthomas, syndromic features, malar flush, pallor, fever."],
      ["Pulse", "Rate, rhythm, volume, **character** (slow-rising AS, collapsing AR, jerky HCM, alternans LV failure, paradoxus tamponade), radio-femoral delay."],
      ["Blood pressure", "Correct cuff, palpate first, phase I and V; **both arms** (over 20 mmHg difference abnormal); standing at 1 and 3 min (20/10 fall); ABI 0.90 or less = PAD."],
      ["JVP", "45 degrees, height above **sternal angle** (normal 3-4 cm); absent a in AF, cannon a in CHB, cv wave in TR, absent y in tamponade, Kussmaul in constriction."],
      ["Precordium", "Scars, apex position and **character** (tapping, heaving, hyperdynamic, double), parasternal heave, palpable P2, thrills."],
      ["Heart sounds", "S1 loud or soft; S2 splitting (**fixed - ASD**, reversed - LBBB or AS, single - severe AS); S3, S4, opening snap, clicks, knock, rub."],
      ["Murmurs", "Timing, site, radiation, **Levine grade 1-6** (diastolic 1-4), pitch, character, configuration; severity from signs, not loudness."],
      ["Manoeuvres", "Inspiration - right-sided louder; **Valsalva** - all softer except HCM and MVP; handgrip - MR, AR, VSD louder, AS and HCM softer."],
      ["Eponymous signs", "AR: Corrigan, de Musset, Quincke, Traube, **Duroziez**, Hill; MS: Graham Steell, Ortner; TR: Carvallo, Lancisi; tamponade: Beck triad."],
      ["When to echo", "Any diastolic or continuous murmur, pansystolic, **grade 3 or more**, click, symptoms, abnormal ECG; not for a soft innocent ESM."],
      ["Latest updates", "ESC 2024 BP technique and orthostatic check; ACC/AHA 2024 ABI bands; WHF 2023 RHD echo criteria; ESC/EACTS 2025 VHD."],
      ["Viva pitfalls", "JVP from the clavicle, no carotid timing, missed radio-femoral delay, one-arm BP, assuming loud means severe."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Bedside sequence of the CVS examination",
      steps: [
        { label: "General survey and vitals", detail: "Posture, cyanosis, clubbing, SpO2, temperature, respiratory rate" },
        { label: "Hands and arterial pulse", detail: "Rate, rhythm, character at carotid, radio-femoral delay" },
        { label: "Blood pressure", detail: "Both arms; standing at 1 and 3 min; ABI if PAD suspected" },
        { label: "JVP and carotids", detail: "Height above sternal angle at 45 degrees; waveform; Kussmaul; abdominojugular test" },
        { label: "Precordium: inspect and palpate", detail: "Scars, apex position and character, heaves, thrills, palpable P2" },
        { label: "Auscultate all areas, diaphragm and bell", detail: "S1, S2 splitting, added sounds, murmurs timed with the carotid", tone: "decision" },
        { label: "Positions and manoeuvres", detail: "Left lateral (MS), sitting forward (AR), respiration, Valsalva, handgrip" },
        { label: "Lung bases, liver, oedema, peripheral pulses", detail: "Crackles, pulsatile liver, sacral oedema" },
        { label: "Summarise: lesion, severity, complications, cause", tone: "good" },
      ],
    },
    {
      kind: "flow",
      heading: "Murmur found in the OPD: what next",
      steps: [
        { label: "Murmur heard", detail: "Time it against the carotid; describe fully" },
        { label: "Red flags present?", detail: "Fever, syncope, angina, hypotension, new murmur after MI", tone: "decision" },
        { label: "Yes - same-day referral or admission", detail: "Blood cultures if febrile; ECG; urgent echo", tone: "warn" },
        { label: "Diastolic, continuous, pansystolic or grade 3+?", detail: "Or click, radiation to neck or back, abnormal ECG", tone: "decision" },
        { label: "Yes - ECG, chest X-ray and echo", detail: "Refer to cardiology with the echo report" },
        { label: "Soft ESM, normal S2, no symptoms", detail: "Innocent - reassure; review if symptoms appear", tone: "good" },
      ],
    },
    {
      kind: "branch",
      heading: "Murmurs by timing",
      root: "Murmur",
      arms: [
        { label: "Ejection systolic", steps: ["Aortic stenosis", "Pulmonary stenosis", "Obstructive HCM", "ASD (pulmonary flow)", "Innocent or flow murmur"] },
        { label: "Pansystolic", steps: ["Mitral regurgitation", "Tricuspid regurgitation", "Ventricular septal defect"] },
        { label: "Late systolic", steps: ["Mitral valve prolapse", "Papillary muscle dysfunction"] },
        { label: "Early diastolic", tone: "warn", steps: ["Aortic regurgitation", "Pulmonary regurgitation (Graham Steell)"] },
        { label: "Mid-diastolic", tone: "warn", steps: ["Mitral stenosis", "Austin Flint", "Carey Coombs", "Flow rumble (MR, VSD, PDA)"] },
        { label: "Continuous", steps: ["PDA", "AV fistula", "Ruptured sinus of Valsalva", "Venous hum (benign)"] },
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "The CVS examination finds the **lesion**, grades its **severity** and looks for decompensation.",
          "**Cardiovascular disease** causes about 28% of all deaths in India.",
          "**Rheumatic heart disease** remains the commonest valve long case in India.",
          "Auscultation misses most early RHD; echo finds it in about **20 per 1000** schoolchildren.",
          "Order: general survey, hands, pulse, BP, neck, precordium, lung bases, liver, legs.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**Inspiration** fills the right heart more, so P2 is delayed and right-sided murmurs get louder.",
          "Murmur loudness reflects **velocity**, not severity; a tiny VSD is loud.",
          "**Pressure overload** gives a heaving apex; **volume overload** gives a displaced hyperdynamic apex.",
          "**S3** is rapid early filling of a failing ventricle; **S4** is the atrial kick into a stiff one.",
          "**Pulsus paradoxus** comes from ventricular competition inside a tight pericardium.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Rate and rhythm at the radial; **character** at the carotid; always check radio-femoral delay.",
          "**Slow-rising** pulse means severe AS; **collapsing** pulse means AR or a high-output state.",
          "**Pulsus alternans** means severe LV dysfunction; a **jerky** pulse suggests obstructive HCM.",
          "Measure BP in **both arms**; a difference over 20 mmHg suggests subclavian disease or dissection.",
          "**Orthostatic hypotension**: fall of 20 systolic or 10 diastolic within 3 minutes of standing.",
          "**ABI** of 0.90 or less means peripheral arterial disease; over 1.40 means stiff vessels.",
        ],
      },
      {
        title: "Examination",
        points: [
          "JVP is the height above the **sternal angle** at 45 degrees; normal is up to 3-4 cm.",
          "**Absent a** wave in AF; **cannon a** waves in heart block; **large cv** wave in TR.",
          "**Absent y** descent means tamponade; **steep y** with Kussmaul sign means constriction.",
          "Apex: **tapping** in MS, **heaving** in AS, **hyperdynamic** in MR and AR.",
          "**Left parasternal heave** with a palpable P2 means pulmonary hypertension.",
          "**Fixed split** S2 means ASD; **reversed split** means LBBB or severe AS.",
          "A short **A2-OS interval** means severe mitral stenosis.",
        ],
      },
      {
        title: "Classification that matters",
        points: [
          "**Levine grade**: 1 faint, 3 loud without thrill, 4 with thrill, 6 heard off the chest.",
          "Diastolic murmurs are graded 1-4 and are **always pathological**.",
          "Ejection systolic: AS, PS, HCM, flow. **Pansystolic**: MR, TR, VSD.",
          "Early diastolic: AR, PR. **Mid-diastolic**: MS, Austin Flint, flow rumbles.",
          "Continuous: **PDA**, AV fistula, venous hum.",
          "Innocent murmur, **7 S**: soft, systolic, short, single, small, sweet, sensitive.",
        ],
      },
      {
        title: "Differential diagnosis",
        points: [
          "**Inspiration** makes right-sided murmurs louder (Carvallo sign in TR).",
          "**Valsalva** softens all murmurs except **HCM** and mitral valve prolapse.",
          "**Handgrip** makes MR, VSD and AR louder, and AS and HCM softer.",
          "Apical rumble: **MS** has an opening snap and loud S1; **Austin Flint** has AR signs.",
          "Basal ejection murmur: **aortic sclerosis** has a normal pulse and A2, unlike AS.",
          "A venous hum disappears **lying flat**; a PDA murmur does not.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**ECG** for LVH, RVH, P mitrale, AF and bundle branch block.",
          "**Echo** for any diastolic, continuous, pansystolic or grade 3+ systolic murmur.",
          "No echo needed for a soft ejection murmur in a well young person.",
          "Handheld ultrasound **extends** the examination but does not grade valve lesions.",
          "Fever with a new murmur: **three blood cultures** before antibiotics, then echo.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: S3, soft flow murmur and mammary souffle are normal; diastolic murmurs are not.",
          "**Elderly**: aortic sclerosis in about a quarter over 65; stiff arteries hide a slow-rising pulse.",
          "**Children**: Still's murmur and venous hum are innocent; always feel the femoral pulses.",
          "**Newborn** pulse oximetry: pass if SpO2 is 95% or more with a difference of 3% or less.",
          "**Athletes**: a murmur louder on Valsalva needs echo to exclude HCM.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "Fever with a new murmur: suspect **infective endocarditis**.",
          "Hypotension, raised JVP, paradoxus and soft heart sounds: **tamponade**.",
          "Pulse deficit or inter-arm difference with chest pain: suspect **aortic dissection**.",
          "Ejection murmur with exertional syncope or angina: **severe AS**.",
          "New pansystolic murmur after MI: **papillary muscle or septal rupture**.",
          "Irregular cannon waves with a slow pulse: **complete heart block**.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**ESC 2024**: BP in both arms and an orthostatic check at diagnosis.",
          "**ACC/AHA 2024 PAD**: ABI 0.91-0.99 is borderline; 0.90 or less is abnormal.",
          "**WHF 2023**: simplified echo criteria allow handheld screening for RHD.",
          "**ESC/EACTS 2025**: earlier intervention for asymptomatic severe aortic stenosis.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs that change bedside findings",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Amyl nitrite (manoeuvre)", "0.3 mL ampoule, inhaled 2-3 breaths", "Effect 30 s, lasts 2-3 min", "Hypotension, flushing; AS and HCM louder, MR and AR softer"],
          ["Metoprolol succinate", "25-200 mg oral once daily", "Long term", "Bradycardia hides compensatory tachycardia; do not stop abruptly"],
          ["Digoxin", "0.0625-0.25 mg oral once daily", "Long term", "Regular slow pulse in AF suggests toxicity"],
          ["Amlodipine", "2.5-10 mg oral once daily", "Long term", "Ankle oedema with normal JVP - not heart failure"],
          ["Glyceryl trinitrate", "0.4-0.5 mg sublingual, up to 3 doses", "Acute", "Postural drop, headache; avoid with PDE5 inhibitors and severe AS"],
          ["Prazosin", "0.5-1 mg oral at night first dose", "Titrate slowly", "First-dose orthostatic hypotension and syncope"],
          ["Furosemide", "20-80 mg oral or IV once or twice daily", "Adjust to weight and JVP", "Low JVP, postural hypotension, hypokalaemia when overdiuresed"],
        ],
      },
      {
        heading: "Pulse character and cause",
        columns: ["Pulse", "Cause"],
        rows: [
          ["Slow-rising", "Severe aortic stenosis"],
          ["Collapsing", "AR, PDA, high-output states"],
          ["Bisferiens", "Severe AR, mixed AS and AR, HCM"],
          ["Jerky", "Obstructive HCM"],
          ["Dicrotic", "DCM, septic shock, typhoid"],
          ["Alternans", "Severe LV systolic dysfunction"],
          ["Paradoxus", "Tamponade, acute severe asthma, massive PE"],
          ["Radio-femoral delay", "Coarctation of the aorta"],
        ],
      },
      {
        heading: "Manoeuvres: louder or softer",
        columns: ["Manoeuvre", "Louder", "Softer"],
        rows: [
          ["Inspiration", "Right-sided murmurs (TR, PS, PR)", "Pulmonary ejection click"],
          ["Valsalva or standing", "HCM, MVP (longer)", "Almost all others"],
          ["Squatting or leg raise", "AS, MR, VSD, AR", "HCM"],
          ["Handgrip", "MR, VSD, AR", "AS, HCM"],
          ["Amyl nitrite", "AS, HCM, MS", "MR, VSD, AR, Austin Flint"],
        ],
      },
    ],
    remember: [
      "Carvallo: right-sided murmurs louder on inspiration.",
      "Valsalva softens everything except HCM and MVP.",
      "S4 is never heard in AF.",
      "Innocent murmur - 7 S: soft, systolic, short, single, small, sweet, sensitive.",
      "Absent y = tamponade; steep y plus Kussmaul = constriction.",
      "Short A2-OS interval = tight mitral stenosis.",
      "Severity lives in the signs, not the loudness.",
    ],
  },
};

revision["cardiovascular-cardiac-investigations"] = {
  checked: "2026-10",
  updated: [
    "ESC 2024 CCS: RF-CL likelihood model; CCTA for over 5-50%, functional imaging for over 15-85%, invasive angiography over 85%; ANOCA/INOCA testing.",
    "ESC 2023 ACS: hs-troponin 0/1-hour or 0/2-hour algorithm; radial access default; CCTA option in low-intermediate NSTE-ACS.",
    "ESC 2023 endocarditis: cardiac CT and FDG-PET/CT as major imaging criteria.",
    "ESC 2022 PH: mean PA pressure over 20 mmHg and PVR over 2 Wood units; echo TR-velocity probability bands.",
    "ESC 2024 AF: wearable alerts need ECG confirmation (12-lead or 30-second single-lead).",
    "ASE 2025 diastolic function update: LA strain added to filling-pressure assessment.",
  ],
  master: {
    heading: "Master revision table - Cardiac investigations",
    columns: ["Heading", "What to write"],
    rows: [
      ["Principle", "Test only if the result **changes management**; Bayes - most useful at **intermediate pre-test likelihood**."],
      ["Likelihood model", "ESC 2024 RF-CL: very low 5% or less defer; **over 5-50% CCTA**; **over 15-85% functional imaging**; over 85% invasive angiography."],
      ["Chest X-ray", "**CTR over 0.5** on PA; LA enlargement (double right border, wide carina); upper lobe diversion, Kerley B, bat-wing; boot, egg-on-string, snowman, figure-3."],
      ["Troponin", "Injury above **99th percentile**; MI needs rise/fall plus ischaemia; hs-cTnT 0/1 h rule out under 5, rule in 52 or delta 5; non-ACS causes."],
      ["NT-proBNP", "Rule out **under 125** (chronic), **under 300** (acute); age rule-in 450/900/1800; low in obesity; valid on sacubitril."],
      ["Echo", "EF 40% or less HFrEF; **E/e' over 14**, LAVI over 34; **PASP = 4V squared + RAP**; TAPSE under 17; severe AS 4 m/s, 40 mmHg, under 1.0 cm2."],
      ["Treadmill", "Bruce; 1 mm horizontal/downsloping ST; **Duke score** -11 or less high risk; uninterpretable in LBBB, pacing, WPW, digoxin; contraindicated in ACS, severe symptomatic AS."],
      ["Stress imaging", "Stress echo, SPECT (reversible = ischaemia), PET, stress CMR; high risk = **10% or more of LV** ischaemic; vasodilator for LBBB."],
      ["CT", "Calcium score 0 = power of zero, 100+ statin; CCTA NPV near 99%, needs HR under 60-65; CAD-RADS 2.0; CT-FFR."],
      ["CMR", "Reference for EF; LGE subendocardial = infarct, subepicardial = myocarditis, mid-wall = DCM; **T2-star under 20 ms** = iron."],
      ["Ambulatory ECG", "Holter daily; patch or loop weekly to monthly; **ILR rare** syncope; wearable AF needs 30-second ECG."],
      ["Invasive", "Radial access; **FFR 0.80 or less** significant; IVUS/OCT for complex PCI; RHC: mPAP over 20 defines PH; contrast AKI prevention with saline."],
      ["Special groups", "Pregnancy - echo, CMR without gadolinium; women - imaging over TMT; CKD - dynamic troponin; LBBB - vasodilator perfusion."],
      ["Viva pitfalls", "TMT in LBBB or acute pain, any troponin = MI, CCTA in fast AF, forgetting RAP in PASP."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Suspected chronic coronary syndrome: choosing the test",
      steps: [
        { label: "History, ECG, echo, basic bloods", detail: "Exclude ACS, valve disease, LV dysfunction" },
        { label: "Estimate clinical likelihood (RF-CL)", detail: "Age, sex, symptoms, risk factors; calcium score may reclassify", tone: "decision" },
        { label: "Very low (5% or less)", detail: "Defer testing; treat risk factors", tone: "good" },
        { label: "Over 5-50%: CT coronary angiography", detail: "Heart rate under 60-65, eGFR checked" },
        { label: "Over 15-85%: functional imaging", detail: "Stress echo, SPECT, PET or stress CMR" },
        { label: "High-risk result or over 85% likelihood", detail: "Invasive angiography with FFR/iFR", tone: "warn" },
      ],
    },
    {
      kind: "flow",
      heading: "Breathlessness: is it heart failure?",
      steps: [
        { label: "Clinical suspicion of HF", detail: "Orthopnoea, raised JVP, S3, oedema" },
        { label: "ECG and NT-proBNP", detail: "Rule out under 125 (chronic) or under 300 pg/mL (acute)", tone: "decision" },
        { label: "Normal ECG and low NT-proBNP", detail: "HF unlikely - look for lung, anaemia, thyroid causes", tone: "good" },
        { label: "Abnormal - echocardiography", detail: "EF, valves, diastolic markers, PASP" },
        { label: "Classify by EF", detail: "ESC 2026: under 50% HFrEF, 50% or more HFpEF; older: 40% or less, 41-49% HFmrEF" },
        { label: "Find the cause", detail: "CCTA or angiography for ischaemia; CMR for cardiomyopathy", tone: "warn" },
      ],
    },
    {
      kind: "compare",
      heading: "Ambulatory monitor by symptom frequency",
      columns: ["Symptom frequency", "Device", "Duration"],
      rows: [
        ["Daily", "Holter", "24-48 hours"],
        ["Weekly", "Patch monitor", "7-14 days"],
        ["Weekly to monthly", "External loop or event recorder", "2-4 weeks"],
        ["Rare, recurrent syncope", "Implantable loop recorder", "Up to about 3 years"],
        ["Patient-captured episodes", "Smartwatch or phone ECG", "On demand, 30 s tracing"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Order a test only if its result will **change management**.",
          "Tests help most at **intermediate pre-test likelihood**; extremes give misleading results.",
          "ICMR-INDIAB 2023: **diabetes 11.4%** and hypertension 35.5% of Indian adults.",
          "Indians develop coronary disease about **ten years earlier** than Western populations.",
          "ECG first; this topic covers what follows the ECG.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "**Ischaemic cascade**: perfusion defect, diastolic dysfunction, wall-motion change, ECG change, then pain.",
          "So **stress imaging** is more sensitive than the treadmill ECG.",
          "**Troponin** comes from injured myocytes; **NT-proBNP** from stretched ventricular walls.",
          "Doppler gradient = **4V squared** (simplified Bernoulli).",
          "**FFR** shows whether a stenosis actually limits flow.",
        ],
      },
      {
        title: "Classification that matters",
        points: [
          "ESC 2024 likelihood: very low **5% or less**, low over 5-15%, moderate over 15-50%.",
          "High over 50-85%; **very high over 85%** goes to invasive angiography.",
          "**CCTA** for over 5-50%; **functional imaging** for over 15-85%.",
          "LVEF: **under 50%** HFrEF, 50% or more HFpEF (ESC 2026); older scheme 40% or less, 41-49% HFmrEF, 50% or more.",
          "Duke treadmill score: **+5 or more** low risk, **-11 or less** high risk.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "**Chest X-ray**: CTR over 0.5 on PA film means cardiomegaly.",
          "Kerley B lines mean interstitial oedema; bat-wing shadowing means alveolar oedema.",
          "**hs-troponin** rule-in needs a rise or fall above the 99th percentile.",
          "**NT-proBNP** under 125 (chronic) or under 300 pg/mL (acute) makes HF unlikely.",
          "Echo: **E/e' over 14** and LA volume over 34 mL/m2 mean raised filling pressure.",
          "**PASP = 4V squared + RAP**; TR velocity over 3.4 m/s means high PH probability.",
          "Severe AS: velocity **4 m/s**, mean gradient 40 mmHg, area under 1.0 cm2.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "TMT positive: **1 mm horizontal or downsloping** ST depression.",
          "No TMT in **LBBB**, paced rhythm, WPW, digoxin or resting ST depression.",
          "Stop TMT for ST elevation, **BP fall**, sustained VT or severe angina.",
          "Stress imaging high risk: ischaemia in **10% or more** of the LV.",
          "Vasodilator perfusion imaging suits **LBBB** and those unable to exercise.",
        ],
      },
      {
        title: "Treatment - next steps",
        points: [
          "**Calcium score 0** allows deferring a statin in many intermediate-risk adults.",
          "CCTA needs heart rate **under 60-65** and adequate eGFR.",
          "CMR LGE: **subendocardial** infarct, **subepicardial** myocarditis, mid-wall DCM.",
          "**T2-star under 20 ms** means myocardial iron in thalassaemia.",
          "Holter for daily symptoms; **loop recorder** monthly; **ILR** for rare syncope.",
          "Invasive angiography by **radial access**; FFR 0.80 or less means significant.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: echo first; CMR without gadolinium preferred over CT.",
          "**Women**: treadmill gives false positives; prefer imaging.",
          "**CKD**: troponin often chronically raised; look for a dynamic change.",
          "**Obesity**: lowers NT-proBNP and degrades echo windows.",
          "**Trastuzumab**: echo with strain every 3 months during treatment.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "Contrast AKI: give isotonic saline **1 mL/kg/h** around the procedure in CKD.",
          "Hold **metformin** if eGFR under 30 or AKI; restart after 48 hours.",
          "Holter pauses **over 3 seconds** awake or complete heart block need same-day referral.",
          "Large effusion with **RV diastolic collapse** means tamponade.",
          "Widened mediastinum with chest pain: suspect **aortic dissection**.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**ESC 2024 CCS**: likelihood bands decide CCTA, functional imaging or angiography.",
          "**ESC 2023 ACS**: 0/1-hour hs-troponin and radial access by default.",
          "**ESC 2023 IE**: FDG-PET/CT and cardiac CT are major imaging criteria.",
          "**ESC 2022 PH**: mean PA pressure over 20 mmHg defines PH.",
          "**ESC 2024 AF**: wearable alerts need a 30-second ECG to confirm AF.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs used during cardiac testing",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Adenosine", "140 mcg/kg/min IV", "4-6 minutes", "Bronchospasm, AV block; avoid in asthma"],
          ["Regadenoson", "0.4 mg IV bolus", "Single dose", "Dyspnoea, headache; reverse with aminophylline"],
          ["Dobutamine", "5 rising to 40 mcg/kg/min IV", "3-minute stages", "Arrhythmia; avoid in LVOT obstruction"],
          ["Atropine", "0.25-0.5 mg IV, up to 2 mg", "If target rate not reached", "Glaucoma, urinary retention"],
          ["Metoprolol before CCTA", "50-100 mg oral 1 h before", "Single dose", "Bradycardia, bronchospasm"],
          ["Glyceryl trinitrate", "0.4-0.8 mg sublingual", "Just before CCTA", "Hypotension; avoid with PDE5 inhibitors"],
          ["Isotonic saline", "1 mL/kg/h IV (0.5 if EF 35% or less)", "12 h before, 24 h after", "Fluid overload"],
        ],
      },
      {
        heading: "Key cut-offs",
        columns: ["Test", "Cut-off", "Meaning"],
        rows: [
          ["NT-proBNP", "Under 125 / under 300 pg/mL", "HF unlikely (chronic / acute)"],
          ["LVEF", "Under 50% (older: 40% or less)", "HFrEF"],
          ["E/e'", "Over 14", "Raised filling pressure"],
          ["TR velocity", "Over 3.4 m/s", "High PH probability"],
          ["TAPSE", "Under 17 mm", "RV dysfunction"],
          ["Duke score", "-11 or less", "High risk"],
          ["FFR", "0.80 or less", "Significant stenosis"],
          ["CTR", "Over 0.5", "Cardiomegaly"],
        ],
      },
      {
        heading: "CMR LGE patterns",
        columns: ["Pattern", "Diagnosis"],
        rows: [
          ["Subendocardial, coronary territory", "Infarction"],
          ["Subepicardial, inferolateral", "Myocarditis"],
          ["Mid-wall septal", "Dilated cardiomyopathy"],
          ["Patchy in thick segments", "HCM"],
          ["Diffuse subendocardial", "Amyloidosis"],
        ],
      },
    ],
    remember: [
      "Ischaemic cascade: perfusion, diastole, wall motion, ECG, pain.",
      "Troponin means injury; infarction needs rise or fall plus ischaemia.",
      "NT-proBNP: 125 chronic, 300 acute.",
      "PASP = 4V squared + RAP.",
      "FFR 0.80 or less: treat; above: defer.",
      "Holter daily, loop monthly, ILR rare.",
      "No treadmill diagnosis in LBBB.",
    ],
  },
};

revision["cardiovascular-palpitations"] = {
  checked: "2026-10",
  updated: [
    "ESC 2022 ventricular arrhythmias: ablation first-line for symptomatic RVOT and fascicular PVCs; PVC burden over 10% prompts echo.",
    "ESC 2024 AF: CHA2DS2-VA score and ECG confirmation (30-second single-lead) of wearable-detected AF.",
    "ACC/AHA/ACCP/HRS 2023 AF: staged AF with risk-factor modification.",
    "ESC 2019 SVT (current): modified Valsalva, adenosine, ablation first-line for recurrent SVT.",
  ],
  master: {
    heading: "Master revision table - Palpitations",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "Unpleasant **awareness of the heartbeat**; diagnosis by **symptom-rhythm correlation**."],
      ["Causes", "Cardiac about 43%, psychiatric 31%, systemic/drugs 10%, unexplained 16%; ectopics, SVT, AF, VT; thyroid, anaemia, caffeine, panic."],
      ["EHRA types", "Extrasystolic, tachycardic, anxiety-related, pulsating."],
      ["History", "**Tap the rhythm**; abrupt vs gradual; vagal termination; triggers; syncope; drugs; family history of sudden death under 40."],
      ["Examination", "ECG now if symptomatic; pulse deficit, cannon waves, murmurs, pallor, goitre; postural rise 30/min = POTS."],
      ["Resting ECG", "**Pre-excitation**, long QTc (470 men/480 women), Brugada type 1, ARVC, LVH, Q waves, AV block."],
      ["Tests", "Hb, TSH, K, Mg, Ca, glucose; echo if structural; Holter daily, loop weekly-monthly, ILR rare; 30-s phone ECG."],
      ["Ectopics", "Reassure, cut caffeine/alcohol; **beta-blocker** or verapamil; burden over 10% echo; ablation for RVOT PVCs or falling EF."],
      ["Acute SVT", "Unstable: **DC cardioversion**; stable: **modified Valsalva**, adenosine 6-12-18 mg, then verapamil 5 mg IV; ablation over 95% cure."],
      ["Danger rhythms", "Broad = **VT** until proved otherwise; pre-excited AF - no AV-node blockers; procainamide or cardioversion."],
      ["Special groups", "Pregnancy - adenosine, metoprolol; elderly - AF, thyroid, drugs; young - WPW, channelopathy; athletes - exclude HCM, ARVC."],
      ["Red flags", "Syncope, exertion, chest pain, structural disease, abnormal ECG, family SCD, HR over 150 or under 40."],
      ["Latest", "ESC 2022 VA, ESC 2024 AF (CHA2DS2-VA), ACC/AHA 2023 AF stages, ESC 2019 SVT."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Palpitations in the OPD",
      steps: [
        { label: "Symptomatic now?", detail: "Pulse, BP, SpO2, immediate 12-lead ECG", tone: "decision" },
        { label: "Unstable or broad-complex", detail: "Shock, syncope, chest pain: cardiovert; treat broad as VT", tone: "warn" },
        { label: "History and examination", detail: "Tap rhythm, onset/offset, triggers, drugs, family history" },
        { label: "Resting ECG and bloods", detail: "Pre-excitation, QTc, Brugada; Hb, TSH, K, Mg, glucose" },
        { label: "Red flags?", detail: "Syncope, exertion, structural disease, abnormal ECG, family SCD", tone: "decision" },
        { label: "Monitor by frequency", detail: "Holter daily, loop weekly-monthly, ILR rare" },
        { label: "Benign rhythm correlated", detail: "Reassure, lifestyle, beta-blocker if needed", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Stable regular narrow-complex tachycardia",
      steps: [
        { label: "Modified Valsalva", detail: "Strain 15 s at 40 mmHg, then lie flat, legs up 45 degrees" },
        { label: "Adenosine IV", detail: "6 mg rapid bolus, then 12 mg, then 18 mg; avoid in severe asthma" },
        { label: "Verapamil or beta-blocker IV", detail: "Verapamil 5 mg over 2 min; never if broad or pre-excited", tone: "warn" },
        { label: "Synchronised DC cardioversion", detail: "If drugs fail or patient becomes unstable", tone: "warn" },
        { label: "Refer for catheter ablation", detail: "Cure over 95% for AVNRT and AVRT", tone: "good" },
      ],
    },
    {
      kind: "compare",
      heading: "SVT versus panic attack",
      columns: ["Feature", "SVT", "Panic attack"],
      rows: [
        ["Onset and offset", "Abrupt", "Gradual over minutes"],
        ["Rate", "150-250/min, fixed", "Usually under 140/min"],
        ["Clues", "Neck pounding, stops with Valsalva, polyuria after", "Fear, tingling, air hunger, trembling"],
        ["ECG", "Narrow regular, hidden P waves", "Sinus tachycardia"],
        ["Treatment", "Vagal, adenosine, ablation", "CBT, SSRI"],
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Palpitations are an unpleasant **awareness of the heartbeat**.",
          "Diagnosis needs **symptom-rhythm correlation**: an ECG during symptoms.",
          "Most are benign: **ectopics**, sinus tachycardia or anxiety.",
          "SVT is often wrongly labelled **panic disorder**.",
          "NFHS-5: about **57% of Indian women** are anaemic, a common cause.",
        ],
      },
      {
        title: "Causes and risk factors",
        points: [
          "Arrhythmias: **ectopics**, AVNRT, AVRT, AF, flutter, VT.",
          "Systemic: **thyrotoxicosis**, anaemia, fever, pregnancy, hypoglycaemia, phaeochromocytoma.",
          "Substances: **caffeine**, energy drinks, alcohol, nicotine, salbutamol, thyroxine, stimulants.",
          "QT drugs: azithromycin, ondansetron, domperidone, haloperidol.",
          "POTS and inappropriate sinus tachycardia in young women.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Ask the patient to **tap the rhythm** on the table.",
          "**Abrupt** onset and offset suggests SVT; **gradual** suggests sinus tachycardia.",
          "Stopping with Valsalva points to an **AV-node-dependent** SVT.",
          "Regular neck pounding (**frog sign**) suggests AVNRT.",
          "A skip then a **thump** is an ectopic with its compensatory pause.",
          "Ask about **family sudden death** under 40 and syncope.",
        ],
      },
      {
        title: "Examination",
        points: [
          "If symptomatic now, take a **12-lead ECG** immediately.",
          "Irregular pulse with **pulse deficit** suggests AF.",
          "Look for murmurs, heart failure, **pallor**, goitre and tremor.",
          "Standing heart-rate rise of **30/min** or more suggests POTS.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Resting ECG: **pre-excitation**, long QT, Brugada, ARVC, LVH, Q waves.",
          "Bloods: **Hb, TSH**, potassium, magnesium, calcium, glucose.",
          "Echo if murmur, abnormal ECG, frequent PVCs or family history.",
          "Holter for **daily**, loop recorder for **monthly**, ILR for rare symptoms.",
          "PVC burden **over 10%** needs echo and follow-up.",
          "Smartwatch AF must be confirmed by a **30-second ECG**.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Explain and **reassure** when benign ectopics are documented.",
          "Cut **caffeine**, alcohol and tobacco; treat anaemia and thyroid disease.",
          "Persistent symptoms: **metoprolol 25-100 mg** twice daily or bisoprolol 2.5-10 mg.",
          "Alternative: **verapamil** 40-120 mg three times daily.",
          "Thyrotoxicosis: **propranolol** 10-40 mg three to four times daily.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Unstable tachycardia: **synchronised DC cardioversion**.",
          "Stable narrow regular: **modified Valsalva**, then adenosine 6, 12, 18 mg.",
          "Broad-complex tachycardia: treat as **VT**.",
          "Pre-excited AF: **no AV-node blockers**; cardiovert or give procainamide.",
          "Recurrent SVT: refer for **ablation**, over 95% cure.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: adenosine is safe; metoprolol preferred; avoid atenolol.",
          "**Elderly**: AF, thyroid disease, drug interactions and sick sinus syndrome.",
          "**Young**: think of WPW, long QT and Brugada.",
          "**Athletes** with exertional symptoms need HCM and ARVC excluded.",
        ],
      },
      {
        title: "Complications and red flags",
        points: [
          "Red flag: palpitations with **syncope**, especially on exertion.",
          "Red flag: chest pain, breathlessness, hypotension or **structural heart disease**.",
          "High PVC burden can cause **PVC-induced cardiomyopathy**.",
          "Pre-excited AF can degenerate into **VF**.",
          "Incessant fast rhythms cause **tachycardia cardiomyopathy**.",
        ],
      },
      {
        title: "Latest updates",
        points: [
          "**ESC 2022 VA**: ablation first-line for symptomatic outflow-tract PVCs.",
          "**ESC 2024 AF**: CHA2DS2-VA and ECG confirmation of wearable alerts.",
          "**ACC/AHA 2023 AF**: AF stages and risk-factor modification.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs for palpitations",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Metoprolol", "25-100 mg oral twice daily", "As needed or long term", "Bradycardia, bronchospasm; avoid in pre-excited AF"],
          ["Bisoprolol", "2.5-10 mg oral once daily", "Long term", "Bradycardia, fatigue"],
          ["Propranolol", "10-40 mg oral three to four times daily", "Until euthyroid", "Bronchospasm; masks hypoglycaemia"],
          ["Verapamil", "40-120 mg oral three times daily; 5 mg IV", "Titrate", "Never in broad-complex, pre-excited AF or HFrEF"],
          ["Adenosine", "6 mg, then 12 mg, then 18 mg rapid IV", "Seconds", "Flushing, chest tightness; avoid in severe asthma"],
          ["Flecainide", "50-150 mg oral twice daily", "Specialist", "Contraindicated in structural heart disease"],
          ["Ivabradine", "2.5-7.5 mg oral twice daily", "IST or POTS", "Phosphenes; avoid in pregnancy"],
        ],
      },
      {
        heading: "Rhythm clues",
        columns: ["Rhythm", "History clue", "ECG clue"],
        rows: [
          ["Ectopics", "Skips and thumps at rest", "Isolated premature beats"],
          ["AVNRT", "Abrupt, neck pounding, Valsalva stops it", "Narrow regular, hidden P"],
          ["WPW", "Young, abrupt regular", "Short PR, delta wave"],
          ["AF", "Irregular, elderly, alcohol", "Irregular, no P waves"],
          ["VT", "Prior MI, syncope", "Broad regular, AV dissociation"],
        ],
      },
      {
        heading: "ECG red flags at rest",
        columns: ["Finding", "Criterion"],
        rows: [
          ["Pre-excitation", "PR under 120 ms with delta wave"],
          ["Long QT", "QTc 470 ms or more (men), 480 ms or more (women)"],
          ["Brugada type 1", "Coved ST elevation in V1-V2"],
          ["ARVC", "T inversion V1-V3, epsilon wave"],
          ["High-grade AV block", "Mobitz II or complete block"],
        ],
      },
    ],
    remember: [
      "ECG during symptoms beats any history.",
      "Tap it out: skips, fast regular, fast irregular.",
      "Abrupt on and off plus Valsalva response = SVT.",
      "Frog sign = AVNRT.",
      "Broad and fast = VT until proved otherwise.",
      "Pre-excited AF: no AV-node blockers.",
      "Check Hb and TSH in everyone.",
    ],
  },
};

revision["cardiovascular-syncope"] = {
  checked: "2026-10",
  updated: [
    "ESC 2018 syncope (current): initial evaluation, risk stratification, early ILR, syncope units.",
    "ESC 2021 pacing: closed-loop stimulation pacing for reflex syncope over 40 with documented asystole.",
    "ESC 2022 ventricular arrhythmias: unexplained syncope with structural disease or channelopathy treated as arrhythmic.",
    "ESC 2024 hypertension: check orthostatic BP; relax targets in frail elderly with symptomatic OH.",
    "ESC/EACTS 2025 VHD: syncope remains an intervention trigger in severe AS.",
  ],
  master: {
    heading: "Master revision table - Syncope and orthostatic hypotension",
    columns: ["Heading", "What to write"],
    rows: [
      ["Definition", "**TLOC due to cerebral hypoperfusion**, rapid onset, short, spontaneous complete recovery (ESC 2018)."],
      ["Classification", "**Reflex** (vasovagal, situational, carotid sinus), **orthostatic** (drugs, volume, autonomic failure), **cardiac** (arrhythmic, structural, cardiopulmonary)."],
      ["Mechanism", "BP = CO x resistance; 6-8 s of no cerebral flow causes LOC; vasodepressor and cardioinhibitory reflex; neurogenic OH lacks heart-rate rise."],
      ["History", "**Before, during, after** with witness; prodrome, trigger, posture, exertion, palpitations, drugs, family SCD."],
      ["Examination", "**Lying and standing BP** (20/10 within 3 min; 30 if supine HT); murmurs (AS, HCM); neuro signs; carotid sinus massage if over 40."],
      ["Differential", "Seizure (lateral tongue bite, prolonged confusion), pseudosyncope (eyes closed), hypoglycaemia, falls, TIA rarely."],
      ["Risk", "ESC high-risk features; **CHESS** San Francisco rule; Canadian score -3 to -2 very low, 6 or more very high."],
      ["Tests", "**ECG for all**; Hb, glucose as indicated; echo if structural; Holter, loop, **ILR**; tilt; exercise test; no routine CT/EEG."],
      ["Reflex syncope", "Education, fluids and salt, **counter-pressure manoeuvres**, stop hypotensives; fludrocortisone or midodrine; no beta-blockers; pacing over 40 with asystole."],
      ["OH", "Stop culprit drugs; 2-3 L water, 10 g salt, head-up bed, binders; **midodrine** 2.5-10 mg tds by day; fludrocortisone 0.1-0.3 mg."],
      ["Admission", "Exertional or supine syncope, structural disease, abnormal ECG, SBP under 90, bleeding, injury."],
      ["Special groups", "Pregnancy - aortocaval compression; elderly - OH, carotid sinus, drugs; young - LQT, HCM, WPW; diabetes and Parkinson - autonomic failure."],
      ["Driving", "Single reflex - no restriction; recurrent severe or arrhythmic - only after effective treatment; India Form 1 and 1A."],
    ],
  },
  flows: [
    {
      kind: "flow",
      heading: "Transient loss of consciousness: initial evaluation",
      steps: [
        { label: "Was it TLOC, and was it syncope?", detail: "Exclude seizure, pseudosyncope, hypoglycaemia, falls", tone: "decision" },
        { label: "History before, during, after", detail: "Witness account, drugs, family history" },
        { label: "Examination with lying and standing BP", detail: "Fall of 20/10 within 3 min = OH" },
        { label: "12-lead ECG", detail: "Block, pauses, VT, pre-excitation, long QT, Brugada" },
        { label: "High-risk features?", detail: "Exertional or supine, structural disease, abnormal ECG, SBP under 90", tone: "decision" },
        { label: "High risk - admit and monitor", detail: "Echo, telemetry, cause-specific treatment", tone: "warn" },
        { label: "Low risk - discharge with education", detail: "ILR if recurrent and unexplained", tone: "good" },
      ],
    },
    {
      kind: "ladder",
      heading: "Orthostatic hypotension: management ladder",
      steps: [
        { label: "Stop or reduce culprit drugs", detail: "Alpha-blockers, diuretics, nitrates, antidepressants" },
        { label: "Fluids and salt", detail: "2-3 L water and about 10 g salt daily; 500 mL bolus" },
        { label: "Physical measures", detail: "Head-up bed over 10 degrees, binders, stockings, counter-manoeuvres" },
        { label: "Midodrine", detail: "2.5-10 mg three times daily; last dose 4 h before bed", tone: "warn" },
        { label: "Fludrocortisone", detail: "0.1-0.3 mg daily; check potassium and supine BP", tone: "warn" },
        { label: "Pyridostigmine, specialist review", detail: "Neurogenic OH, supine hypertension" },
      ],
    },
    {
      kind: "branch",
      heading: "ESC classification of syncope",
      root: "Syncope",
      arms: [
        { label: "Reflex", tone: "good", steps: ["Vasovagal", "Situational", "Carotid sinus syndrome", "Atypical"] },
        { label: "Orthostatic", steps: ["Drug-induced", "Volume depletion", "Primary autonomic failure", "Secondary autonomic failure"] },
        { label: "Cardiac", tone: "warn", steps: ["Bradyarrhythmia", "Tachyarrhythmia", "Structural: AS, HCM, MI", "PE, dissection, PH"] },
      ],
    },
  ],
  notes: {
    sections: [
      {
        title: "Definition and key facts",
        points: [
          "Syncope is **TLOC from cerebral hypoperfusion** with spontaneous complete recovery.",
          "Up to **4 in 10 people** faint at least once in life.",
          "**Reflex syncope** is the commonest cause at all ages.",
          "**Cardiac syncope** is less common but carries the worst prognosis.",
          "OH affects about **1 in 5** adults over 65.",
        ],
      },
      {
        title: "Classification that matters",
        points: [
          "**Reflex**: vasovagal, situational, carotid sinus syndrome.",
          "**Orthostatic**: drugs, volume depletion, autonomic failure.",
          "**Cardiac**: brady or tachyarrhythmia, AS, HCM, MI, PE, dissection.",
          "**Initial OH** within 15 s; classical within 3 min; delayed after 3 min.",
        ],
      },
      {
        title: "Pathophysiology",
        points: [
          "Six to eight seconds without cerebral flow causes **loss of consciousness**.",
          "Vasovagal reflex causes **vasodilatation** and/or **bradycardia**.",
          "Neurogenic OH: BP falls **without** a compensatory heart-rate rise.",
          "Brief **myoclonic jerks** are common in syncope.",
        ],
      },
      {
        title: "Clinical features",
        points: [
          "Take history **before, during and after**, with a witness.",
          "Reflex: trigger plus **prodrome** of nausea, sweating and pallor.",
          "Cardiac: **exertional or supine**, no prodrome, palpitations, chest pain.",
          "Elderly often have **amnesia** and report only a fall.",
          "Always take a full **drug history**.",
        ],
      },
      {
        title: "Examination",
        points: [
          "**Lying and standing BP**: OH is a fall of 20/10 within 3 minutes.",
          "Use a 30 mmHg systolic fall when **supine hypertension** is present.",
          "Listen for **AS and HCM** murmurs.",
          "Carotid sinus massage over 40: asystole **over 3 s** or SBP fall over 50.",
        ],
      },
      {
        title: "Differential diagnosis",
        points: [
          "**Seizure**: lateral tongue bite, cyanosis, prolonged confusion.",
          "**Pseudosyncope**: eyes closed, long duration, frequent attacks.",
          "**Hypoglycaemia** does not recover without glucose.",
          "TIA rarely causes loss of consciousness.",
        ],
      },
      {
        title: "Investigations",
        points: [
          "Everyone: history, examination, lying and standing BP and **12-lead ECG**.",
          "**Echo** if structural heart disease is suspected.",
          "Holter for frequent symptoms; **ILR** for recurrent unexplained syncope.",
          "**Tilt test** for suspected reflex syncope, delayed OH or pseudosyncope.",
          "CT head and EEG are **not routine**.",
          "Scores: **CHESS** and the Canadian Syncope Risk Score support judgement.",
        ],
      },
      {
        title: "Treatment - first line",
        points: [
          "Reflex: **education**, fluids, salt and counter-pressure manoeuvres.",
          "Stop or reduce **hypotensive drugs**.",
          "OH: 2-3 L water, about **10 g salt**, head-up bed and binders.",
          "**Midodrine** 2.5-10 mg three times daily; last dose 4 h before bed.",
          "**Fludrocortisone** 0.1-0.3 mg daily; watch potassium and oedema.",
          "**Beta-blockers** do not help vasovagal syncope.",
        ],
      },
      {
        title: "Inpatient / emergency care",
        points: [
          "Admit **high-risk** patients: exertional, supine, structural disease, abnormal ECG.",
          "Discharge **low-risk** reflex syncope with education.",
          "Bradycardia: **atropine 1 mg IV**, up to 3 mg, then pacing.",
          "Pacing for patients over 40 with documented **asystole of 3 s** or more.",
          "Torsades: **magnesium sulphate 2 g IV**.",
        ],
      },
      {
        title: "Special groups",
        points: [
          "**Pregnancy**: aortocaval compression; lie in left lateral position.",
          "**Elderly**: OH, carotid sinus hypersensitivity and polypharmacy coexist.",
          "**Young** with exertional syncope: exclude long QT, HCM and WPW.",
          "**Driving**: no restriction after a single reflex faint; arrhythmia needs treatment first.",
        ],
      },
    ],
    tables: [
      {
        heading: "Drugs in syncope and orthostatic hypotension",
        columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
        rows: [
          ["Midodrine", "2.5-10 mg oral three times daily", "Daytime; last dose 4 h before bed", "Supine hypertension, urinary retention, scalp tingling"],
          ["Fludrocortisone", "0.1-0.3 mg oral once daily", "Review in 2-4 weeks", "Hypokalaemia, oedema, heart failure"],
          ["Pyridostigmine", "30-60 mg oral two to three times daily", "Long term", "Cramps, diarrhoea, bradycardia"],
          ["Salt and water", "About 10 g salt and 2-3 L water daily", "Daily", "Avoid in heart failure and hypertension"],
          ["Atropine", "1 mg IV every 3-5 min, maximum 3 mg", "Acute bradycardia", "Ineffective in infranodal block"],
          ["Magnesium sulphate", "2 g IV over 10 minutes", "Torsades", "Caution in renal failure"],
        ],
      },
      {
        heading: "Syncope versus seizure",
        columns: ["Feature", "Syncope", "Seizure"],
        rows: [
          ["Trigger", "Standing, pain, heat", "Often none, sleep"],
          ["Colour", "Pale", "Cyanosed"],
          ["Movements", "Brief jerks under 15 s", "Tonic-clonic over 1 min"],
          ["Tongue bite", "Rare, tip", "Lateral"],
          ["Recovery", "Rapid, oriented", "Prolonged confusion"],
        ],
      },
      {
        heading: "Risk scores",
        columns: ["Score", "Components", "Meaning"],
        rows: [
          ["San Francisco (CHESS)", "CHF, Hct under 30%, ECG abnormal, SOB, SBP under 90", "Any positive = higher 7-day risk"],
          ["Canadian Syncope Risk Score", "Vasovagal history, heart disease, SBP, troponin, QRS, QTc, ED diagnosis", "-3 to -2 very low; 6 or more very high"],
          ["ESC high-risk features", "Exertional or supine, palpitations, structural disease, abnormal ECG", "Admit or urgent evaluation"],
        ],
      },
    ],
    remember: [
      "Syncope = TLOC + hypoperfusion + spontaneous full recovery.",
      "History, lying-standing BP and ECG diagnose most cases.",
      "Exertional or supine syncope is cardiac until proved otherwise.",
      "OH = 20/10 fall within 3 minutes of standing.",
      "CHESS = San Francisco Syncope Rule.",
      "Beta-blockers do not help vasovagal syncope.",
      "Midodrine by day, never at bedtime.",
    ],
  },
};

export default revision;
