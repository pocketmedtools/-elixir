import type { Topic } from "../../../lib/types";

const topics: Topic[] = [];

topics.push({
  id: "cardiovascular-calcium-channel-blockers-nitrates",
  title: "Calcium-Channel Blockers and Nitrates in Practice",
  oneLiner: "**Calcium-channel blockers** block L-type calcium channels: **dihydropyridines** (amlodipine) dilate arterioles, while **verapamil and diltiazem** also slow the heart; **nitrates** release nitric oxide and mainly dilate **veins**, need a **daily nitrate-free interval**, and must never be combined with **sildenafil-type drugs**.",
  frequency: "core",
  keywords: [
    "calcium channel blocker",
    "CCB",
    "amlodipine",
    "cilnidipine",
    "lercanidipine",
    "nifedipine",
    "diltiazem",
    "verapamil",
    "pedal oedema",
    "glyceryl trinitrate",
    "GTN",
    "isosorbide mononitrate",
    "isosorbide dinitrate",
    "sorbitrate",
    "nicorandil",
    "nitrate tolerance",
    "nitrate-free interval",
    "sildenafil",
    "tadalafil",
    "PDE5 inhibitor"
  ],
  sections: [
    {
      heading: "Definition and place in practice",
      points: [
        "**Calcium-channel blockers (CCBs)** reduce calcium entry through voltage-gated **L-type channels** in vascular smooth muscle and, for some agents, in the myocardium and the SA and AV nodes. [Standard teaching]",
        "**Organic nitrates** are prodrugs of **nitric oxide (NO)**. They relieve angina and pulmonary congestion but do **not** prolong life in chronic coronary disease. [Standard teaching]",
        "CCBs treat **hypertension, angina, vasospasm and supraventricular tachycardia**. Nitrates treat **angina, acute pulmonary oedema and hypertensive emergency with ischaemia**. [Standard teaching]",
        "ICMR's 2026 workflow says a **two-drug combination from different classes** can be the default start for most hypertensive adults; a CCB is one of the usual partners. [ICMR STW 2026]",
        "Low-cost **amlodipine 5 mg** makes this the commonest BP drug class in Indian primary care, so its side effects are a daily OPD problem. [Standard teaching]",
        "Hypertension affected about **22.6% of Indian adults** in an NFHS-5 analysis (men 24.1%, women 21.2%). [NFHS-5 2019-21]",
        "For angina work-up and BP targets see the Stable Angina and Hypertension topics. This topic covers **using these two drug groups safely**. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism: calcium-channel blockers",
      points: [
        "Calcium entering through L-type channels binds **calmodulin** and activates myosin light-chain kinase. Blocking it relaxes **arteriolar** smooth muscle and lowers systemic resistance. [Standard teaching]",
        "**Dihydropyridines** bind best to channels in the inactivated state. Vascular muscle is relatively depolarised, so these drugs are **vessel-selective**. [Standard teaching]",
        "**Verapamil and diltiazem** bind open channels more, giving **use-dependent** block at the SA and AV nodes. Hence they slow the pulse and stop AV-nodal re-entry. [Standard teaching]",
        "A **rapid fall in BP** with short-acting nifedipine triggers **reflex tachycardia** and more oxygen demand. Slow-onset amlodipine (half-life about **30-50 hours**) largely avoids this. [Standard teaching]",
        "CCBs dilate the **precapillary arteriole but not the venule**. Capillary pressure rises and fluid leaks out, so the oedema is **not salt and water overload**. [Standard teaching]",
        "An ACE inhibitor or ARB also dilates the **postcapillary venule**, which lowers capillary pressure. This is why adding one reduces CCB oedema. [Standard teaching]",
        "**Cilnidipine** blocks **N-type channels** on sympathetic nerve endings as well as L-type channels. This limits reflex tachycardia and may dilate venules and efferent arterioles. [Standard teaching]",
        "In coronary **vasospasm** the CCB acts directly on the epicardial artery, so CCBs are first choice in Prinzmetal angina. [Standard teaching]"
      ]
    },
    {
      heading: "Mechanism: nitrates and tolerance",
      points: [
        "Nitrates release NO, which activates **guanylate cyclase**. Rising **cyclic GMP** dephosphorylates myosin light chains and relaxes smooth muscle. [Standard teaching]",
        "At low doses they dilate **veins**: preload, left ventricular volume and wall tension fall, so oxygen demand falls. Higher doses also dilate arteries. [Standard teaching]",
        "They also dilate **epicardial coronaries and collaterals**, which relieves spasm and improves subendocardial flow. [Standard teaching]",
        "GTN is bioactivated by **mitochondrial aldehyde dehydrogenase (ALDH2)**. Oral GTN is lost to first-pass metabolism, so it is given under the tongue, through the skin or IV. [Standard teaching]",
        "**Isosorbide mononitrate** has almost complete oral bioavailability; the **dinitrate** undergoes first-pass conversion to mononitrates. [Standard teaching]",
        "**Tolerance** appears within about **24-48 hours** of continuous exposure, through reduced bioactivation, oxidative stress and neurohormonal activation. A nitrate-free gap restores the response. [Standard teaching]",
        "**Phosphodiesterase-5** breaks down cyclic GMP. Sildenafil blocks this enzyme, so with a nitrate cyclic GMP piles up and BP can **collapse**. [Standard teaching]"
      ]
    },
    {
      heading: "Classification that examiners ask",
      points: [
        "**Dihydropyridines (DHP)**: amlodipine, S-amlodipine, nifedipine, felodipine, lercanidipine, cilnidipine, benidipine, azelnidipine, nimodipine, nicardipine and clevidipine. [Standard teaching]",
        "**Non-dihydropyridines (non-DHP)**: **verapamil** (phenylalkylamine), the most cardiac-selective, and **diltiazem** (benzothiazepine), intermediate. [Standard teaching]",
        "By channel: **L type** (all), **L and N type** (cilnidipine), **L, N and T type** (benidipine). [Standard teaching]",
        "**Rapid nitrates**: sublingual GTN tablet or spray, sublingual isosorbide dinitrate (ISDN). **Long-acting**: isosorbide mononitrate (ISMN), oral ISDN, GTN patch. [Standard teaching]",
        "**Nicorandil** is a hybrid: a nitrate-like NO donor plus a **potassium-channel (K-ATP) opener**. Treat it as a nitrate when checking for sildenafil. [Standard teaching]",
        "**Nimodipine** crosses the blood-brain barrier and is used after **subarachnoid haemorrhage** (60 mg orally every 4 hours for 21 days), not for hypertension. [Standard teaching]"
      ]
    },
    {
      heading: "Choosing the drug: clinical question first",
      points: [
        "**Hypertension without tachyarrhythmia**: a long-acting DHP. It suits older people, isolated systolic hypertension and those who cannot take RAS blockers. [Standard teaching]",
        "**Angina with a fast pulse and no heart failure**: beta-blocker, or diltiazem or verapamil if beta-blockers are unsuitable, for example in asthma. [Standard teaching]",
        "**Angina with a slow pulse or AV block**: amlodipine or a nitrate. Avoid verapamil and diltiazem. [Standard teaching]",
        "ESC 2024 no longer insists that a fixed first-line drug fails before others are tried. Choose and **combine by pulse, BP and comorbidity**. [ESC CCS 2024]",
        "**Vasospastic angina**: a CCB at bedtime or in divided doses with a nitrate added. Avoid non-selective beta-blockers. [Standard teaching]",
        "**AF rate control with preserved LVEF**, or PSVT: diltiazem or verapamil. **HFrEF**: neither. [Standard teaching]",
        "**Raynaud phenomenon**: nifedipine ER 30 mg or amlodipine 5 mg. **Chilblains and achalasia** are minor uses with weaker evidence. [Standard teaching]",
        "**Pregnancy**: nifedipine extended-release is a first-line oral drug. Do not use ACE inhibitors or ARBs. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features of side effects: history",
      points: [
        "**Ankle swelling** that worsens by evening, starts weeks after amlodipine and comes **without breathlessness, orthopnoea or weight gain** suggests CCB oedema. [Standard teaching]",
        "In a meta-analysis of placebo-controlled trials, oedema occurred in **16.6% on amlodipine against 6.2% on placebo**. The risk ratio was about **2 at 2.5-5 mg and 3 at 10 mg**. [Vukadinovic 2019]",
        "In that analysis **37% of the oedema was not due to amlodipine**, so always look for another cause. [Vukadinovic 2019]",
        "**Flushing, headache and palpitations** come early with DHPs and settle in 1-2 weeks. **Constipation** is typical of verapamil. [Standard teaching]",
        "**Gum swelling or bleeding** after months on a CCB is **gingival hyperplasia**. Dental hygiene matters, and it reverses slowly after stopping. [Standard teaching]",
        "**Reflux** can worsen because CCBs and nitrates both relax the lower oesophageal sphincter. [Standard teaching]",
        "Nitrates cause **throbbing headache**, which often fades within 1-2 weeks, and **giddiness or fainting** on standing. Ask about alcohol and hot baths. [Standard teaching]",
        "Ask every man, and women with pulmonary hypertension, privately: **\"Any tablet for sexual performance in the last two days?\"** Shop-bought and herbal products count. [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "**CCB oedema** is bilateral, pitting and ankle-predominant, with a **normal JVP, clear chest and no ascites**. [Standard teaching]",
        "**Unilateral** swelling, calf tenderness or warmth is not a drug effect until **DVT or cellulitis** is excluded. [Standard teaching]",
        "Count the pulse for a full minute before starting or raising **diltiazem or verapamil**. Do not start if it is under **50**. [Standard teaching]",
        "Measure **lying and standing BP** in anyone giddy on a nitrate. A fall of **20/10 mmHg** within 3 minutes is significant. [Standard teaching]",
        "Listen for an **ejection systolic murmur** before giving a nitrate. In **severe aortic stenosis** or **obstructive HCM**, falling preload can cause syncope. [Standard teaching]",
        "Look inside the mouth for **gum overgrowth**, and at the patch site for contact dermatitis. [Standard teaching]",
        "**Raised JVP, clear lungs and low BP** with an inferior infarct indicate **right ventricular infarction**: a nitrate can cause collapse. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Heart failure**: orthopnoea, raised JVP, basal crackles and raised natriuretic peptide separate it from CCB oedema. [Standard teaching]",
        "**Nephrotic syndrome or CKD**: facial puffiness in the morning, frothy urine and **albuminuria**. [Standard teaching]",
        "**Venous insufficiency**: varicosities, eczema and pigmentation above the medial malleolus. CCBs make it worse. [Standard teaching]",
        "**Other drugs**: pioglitazone, NSAIDs, steroids, gabapentin and pregabalin, minoxidil and oestrogens also cause swelling. [Standard teaching]",
        "**Bradycardia on diltiazem**: consider sick sinus syndrome, hypothyroidism, hyperkalaemia, digoxin toxicity and an added **beta-blocker**. [Standard teaching]",
        "**Collapse after a nitrate**: vasovagal response, PDE5-inhibitor interaction, RV infarct, aortic stenosis, HCM, volume depletion or cardiac tamponade. [Standard teaching]",
        "**Relief by GTN does not prove angina.** Oesophageal spasm also responds, and lack of relief does not exclude infarction. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and cut-offs",
      points: [
        "**Before a DHP**: BP and a check for pre-existing oedema are enough. No routine blood test is required. [Standard teaching]",
        "**Before diltiazem or verapamil**: 12-lead **ECG** for PR interval, heart block and pre-excitation, and an **echo if heart failure is possible**. [Standard teaching]",
        "**For new ankle oedema**: urine albumin, creatinine, albumin, TSH if indicated, and **NT-proBNP or echo** if there is any cardiac symptom. [Standard teaching]",
        "**Leg venous Doppler** if swelling is unequal or the Wells score suggests DVT. [Standard teaching]",
        "**Digoxin level** and dose review if verapamil or diltiazem is added, because both raise digoxin levels. [Standard teaching]",
        "In suspected **CCB poisoning**: ECG, **capillary glucose**, lactate, potassium, ionised calcium and bedside echo. **Hyperglycaemia** supports CCB rather than beta-blocker poisoning. [Standard teaching]",
        "If a patient turns **blue with a normal PaO2** on heavy nitrate dosing, send a **methaemoglobin** level by co-oximetry. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: amlodipine and its oedema",
      points: [
        "Start **amlodipine 5 mg once daily** (2.5 mg if frail, small or with liver disease). Review in 2-4 weeks; maximum **10 mg**. [Standard teaching]",
        "Do not keep raising the dose alone. Going from 5 to 10 mg gives modest extra BP reduction but clearly **more oedema**. [Standard teaching]",
        "**Step 1**: confirm the cause and reassure the patient. Advise leg elevation, walking and evening review of salt intake. [Standard teaching]",
        "**Step 2**: reduce to 5 or 2.5 mg and **add an ACE inhibitor or ARB**. The combination had **38% less oedema** than a CCB alone (relative risk 0.62). [Makani 2011]",
        "Withdrawal because of oedema was **62% lower** with the combination. ACE inhibitors looked better than ARBs, but only by indirect comparison. [Makani 2011]",
        "**Step 3**: switch to **lercanidipine 10-20 mg** or **cilnidipine 10-20 mg** once daily, or to a thiazide-like diuretic. [Standard teaching]",
        "**Do not add furosemide.** In older adults newly given a CCB, **1.4% had a loop diuretic within 90 days and 3.5% within a year**, a recognised **prescribing cascade**. [Savage 2020]",
        "Loop diuretics here risk volume depletion, falls, low potassium and kidney injury without treating the cause. [Standard teaching]"
      ]
    },
    {
      heading: "Cilnidipine: what the evidence really shows",
      points: [
        "Dose: **5-10 mg once daily after breakfast**, up to **20 mg**. It is widely sold in India but costs more than amlodipine. [Standard teaching]",
        "In a small Karnataka study of 60 patients, pedal oedema occurred in **63.3% on amlodipine and 6.7% on cilnidipine**, with similar BP reduction. [JAPTR 2015]",
        "In a series of **27 patients** with amlodipine oedema, swelling cleared in all after switching to cilnidipine. The study was small and uncontrolled. [Standard teaching]",
        "A larger Indian electronic-record study disagreed: oedema in **23.9% on amlodipine and 27.6% on cilnidipine**, not significantly different. [Indian EMR study 2022]",
        "So cilnidipine is a **reasonable switch**, not a guaranteed cure, and not a reason to abandon amlodipine in people without oedema. [Standard teaching]",
        "It may lower **albuminuria** when added to a RAS blocker, but it does **not replace** an ACE inhibitor, ARB or SGLT2 inhibitor. [Standard teaching]",
        "There is no large cardiovascular **outcome trial** of cilnidipine comparable with those of amlodipine (ALLHAT, ASCOT). Say this in a viva. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: diltiazem and verapamil hazards",
      points: [
        "**Never combine with a beta-blocker** in primary care. The pair can cause severe bradycardia, AV block, hypotension and heart failure; IV verapamil after a beta-blocker can cause asystole. [Standard teaching]",
        "**Avoid in HFrEF**: the negative inotropic effect worsens failure. **Amlodipine** is neutral and may be used if BP or angina still needs a drug. [Standard teaching]",
        "**Do not give in sick sinus syndrome or second- or third-degree AV block** without a pacemaker. [Standard teaching]",
        "**Do not give for AF with pre-excitation (WPW)**. Blocking the AV node may speed conduction down the accessory pathway and cause **ventricular fibrillation**. [Standard teaching]",
        "Both inhibit **CYP3A4**. The FDA limit is **simvastatin 10 mg daily** with either drug, and **20 mg daily with amlodipine**. The UK sets 20 mg with amlodipine or diltiazem. [FDA 2011; MHRA]",
        "Prefer **rosuvastatin** when verapamil or diltiazem is needed. [Standard teaching]",
        "Verapamil inhibits **P-glycoprotein** and raises **digoxin** and **dabigatran** levels. Also check colchicine, ciclosporin, tacrolimus and carbamazepine. [Standard teaching]",
        "**Ivabradine must not be combined** with either drug, because both slow the sinus node and raise ivabradine levels. [Standard teaching]",
        "For verapamil, prevent **constipation** with fluids, fibre and ispaghula. This matters in older people. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: nitrates, dosing and sublingual use",
      points: [
        "**Acute angina**: sit down and put **GTN 0.3-0.6 mg** (India: usually 0.5 mg) or **ISDN 5 mg** under the tongue, or use GTN spray 0.4 mg. Do not swallow or stand up. [Standard teaching]",
        "If pain persists **5 minutes after the first dose, call 108** or go to hospital. Repeat every 5 minutes to a **maximum of 3 doses** only while help is coming. [Standard teaching]",
        "Use a dose **5-10 minutes before** predictable exertion such as climbing stairs or sexual activity (but never with a PDE5 inhibitor). [Standard teaching]",
        "Keep GTN tablets in the **original dark glass bottle**, away from heat, not in a shirt pocket or pill strip. Note the opening date; replace after about **8 weeks** or as the label states. [Standard teaching]",
        "**ISMN extended-release**: start **30-60 mg once every morning**; usual maximum 120 mg, and 240 mg is rarely needed. It does **not** stop an acute attack. [ISMN label]",
        "**Nitrate-free interval**: leave about **10-12 hours** each day (sources quote 8-14). For plain ISDN or ISMN, give doses in the **morning and midday or afternoon**, not every 8 or 12 hours. [ISMN label]",
        "**GTN patch 5-10 mg/24 hours**: apply in the morning and **remove at bedtime** for 10-12 hours. [Standard teaching]",
        "For **night-time angina**, reverse the timing so the gap falls in the day. Cover the gap with a beta-blocker or CCB. [Standard teaching]",
        "Treat headache with **paracetamol** and a lower starting dose. Do not stop a long-used nitrate suddenly, because **rebound angina** can occur. [Standard teaching]"
      ]
    },
    {
      heading: "The sildenafil interaction",
      points: [
        "A nitrate and a **PDE5 inhibitor** together are **absolutely contraindicated**, whatever the dose, route or interval between regular tablets. [Standard teaching]",
        "After **sildenafil or vardenafil**, give no nitrate for at least **24 hours**. After **tadalafil**, wait at least **48 hours**. [UK guidance, GPnotebook]",
        "In a tadalafil study the BP interaction with sublingual GTN was still present at **24 hours** but not at **48 hours**. [JACC 2003]",
        "The ban covers **all nitrates and nicorandil**, and recreational **amyl nitrite (\"poppers\")**. **Riociguat** is also contraindicated with nitrates and with PDE5 inhibitors. [Standard teaching]",
        "Someone with **chest pain who took sildenafil** should get aspirin, oxygen only if hypoxic, morphine if needed and ECG-led ACS care, **but no nitrate**. [Standard teaching]",
        "If BP collapses: lay the patient flat, raise the legs, give **normal saline 250-500 mL boluses** and escalate to a vasopressor such as noradrenaline. [Standard teaching]",
        "A man who takes a daily nitrate and wants treatment for erectile dysfunction needs an **angina review**. If a nitrate is no longer essential, change to another class before a PDE5 inhibitor. [Standard teaching]",
        "CCBs can be used with PDE5 inhibitors with a small extra BP fall. Start sildenafil at **25 mg**, and separate it from alpha-blockers. [Standard teaching]"
      ]
    },
    {
      heading: "IPD, emergency and special groups",
      points: [
        "**Pulmonary oedema with high BP, or ongoing ischaemia**: **GTN IV 5-10 micrograms/min**, raised every 3-5 minutes to effect, up to 200 micrograms/min. Keep systolic BP **above 90-100 mmHg**. [Standard teaching]",
        "**Withhold nitrates** if systolic BP is under **90 mmHg**, in RV infarct, after a recent PDE5 inhibitor, and in severe aortic stenosis or obstructive HCM. [Standard teaching]",
        "**Never give sublingual nifedipine** for high BP. The uncontrolled fall can cause stroke or infarction. [Standard teaching]",
        "**PSVT, stable and narrow-complex**: after vagal manoeuvres and adenosine, **verapamil 5 mg IV over 2 minutes** (3 minutes if older) or **diltiazem 0.25 mg/kg IV over 2 minutes**. Not in WPW with AF, HFrEF or on a beta-blocker. [Standard teaching]",
        "**CCB poisoning**: airway, fluids, **calcium gluconate 10% 30-60 mL IV**, vasopressor, and early **high-dose insulin 1 unit/kg bolus then 1 unit/kg/hour with glucose** and potassium checks. Consider lipid emulsion or ECMO. [Standard teaching]",
        "A few modified-release CCB tablets can kill a toddler, and collapse may be **delayed**. Admit all, monitor for 24 hours, and consider whole-bowel irrigation. [Standard teaching]",
        "**Pregnancy**: nifedipine ER 30-60 mg daily; for acute severe BP, **nifedipine 10 mg oral, swallowed and repeated after 20 minutes** by protocol. **Elderly or cirrhosis**: start low. [Standard teaching]",
        "**Albuminuric CKD or diabetes**: never use a DHP alone. Combine it with an **ACE inhibitor or ARB**. [Standard teaching]"
      ]
    },
    {
      heading: "Referral, latest updates and exam angle",
      points: [
        "**Refer** for syncope, pulse under 40, heart block, heart failure, angina on two drugs, or angina at rest. [Standard teaching]",
        "**Follow-up**: BP, pulse, ankles and gums at 2-4 weeks, then every 3-6 months. Ask how many sublingual tablets were used per week; **rising use means unstable disease**. [Standard teaching]",
        "**ESC 2024** allows antianginal **combinations from the start** and matches them to the patient rather than using rigid first and second lines. [ESC CCS 2024]",
        "**ICMR May 2026** targets: under **140/90** for adults, under **130/80** with diabetes, CKD or cardiovascular disease if tolerated, and under **150/90** from age 80. [ICMR STW 2026]",
        "**ESC 2026** now calls LVEF **under 50%** HFrEF. Check the LVEF before choosing verapamil or diltiazem. [ESC HF 2026]",
        "Classic viva: \"Why does furosemide not cure amlodipine oedema?\" Answer: raised **capillary pressure from arteriolar dilatation**, not fluid overload. [Standard teaching]",
        "Common mistakes: ISMN written **twice daily at 9 and 9**, verapamil added to metoprolol, and no sildenafil question before GTN. [Standard teaching]",
        "**Counselling and programme link**: NP-NCD clinics give free monthly BP drugs. Teach patients not to stop amlodipine for mild swelling without review. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Drug table: calcium-channel blockers and nitrates",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Amlodipine",
          "2.5-10 mg oral once daily",
          "Long term; review at 2-4 weeks",
          "Ankle oedema, flushing, gum overgrowth; simvastatin limit 20 mg"
        ],
        [
          "Cilnidipine",
          "5-20 mg oral once daily",
          "Long term; start 5-10 mg",
          "Headache, some oedema; no large outcome trial"
        ],
        [
          "Lercanidipine",
          "10-20 mg oral once daily, before food",
          "Long term",
          "Less oedema; avoid in severe liver or kidney disease"
        ],
        [
          "Nifedipine extended-release",
          "30-60 mg oral once daily (up to 90 mg)",
          "Long term; useful in pregnancy",
          "Headache, oedema; never sublingual"
        ],
        [
          "Diltiazem SR",
          "120-360 mg oral daily",
          "Start 90-120 mg daily; raise 1-2 weekly",
          "Bradycardia, AV block; not in HFrEF or with beta-blocker"
        ],
        [
          "Verapamil SR",
          "120-240 mg oral daily, up to 480 mg",
          "Titrate weekly",
          "Constipation, heart block; raises digoxin and dabigatran"
        ],
        [
          "GTN tablet or spray",
          "0.3-0.6 mg sublingual or 0.4 mg spray",
          "Every 5 minutes, maximum 3 doses",
          "Headache, syncope; no PDE5 inhibitor"
        ],
        [
          "Isosorbide dinitrate",
          "5 mg sublingual; 10-20 mg oral morning and afternoon",
          "Keep a nitrate-free gap",
          "Headache, postural fall"
        ],
        [
          "Isosorbide mononitrate ER",
          "30-120 mg oral every morning",
          "Raise after several days",
          "Tolerance if dosed round the clock; not for acute attack"
        ],
        [
          "Nicorandil",
          "5-20 mg oral twice daily",
          "Start 5 mg twice daily",
          "Headache, mouth and anal ulcers; no PDE5 inhibitor"
        ]
      ]
    },
    {
      heading: "Dihydropyridine versus non-dihydropyridine",
      columns: [
        "Feature",
        "Dihydropyridine (amlodipine)",
        "Verapamil / diltiazem"
      ],
      rows: [
        [
          "Main site",
          "Arterioles",
          "SA node, AV node, myocardium and arterioles"
        ],
        [
          "Heart rate",
          "Unchanged or reflex rise",
          "Falls"
        ],
        [
          "Contractility",
          "Little effect",
          "Reduced"
        ],
        [
          "Typical side effect",
          "Ankle oedema, flushing",
          "Constipation (verapamil), bradycardia"
        ],
        [
          "With beta-blocker",
          "Safe and useful",
          "Avoid"
        ],
        [
          "In HFrEF",
          "Amlodipine neutral",
          "Contraindicated"
        ],
        [
          "In AF or PSVT",
          "No role",
          "Rate control if LVEF preserved and no WPW"
        ],
        [
          "Drug interactions",
          "Few; simvastatin 20 mg limit",
          "Many: CYP3A4 and P-glycoprotein"
        ]
      ]
    },
    {
      heading: "Swollen ankles on amlodipine: differential",
      columns: [
        "Cause",
        "Discriminating feature",
        "Test"
      ],
      rows: [
        [
          "CCB oedema",
          "Evening ankle swelling, normal JVP, dose-related",
          "Improves on dose reduction"
        ],
        [
          "Heart failure",
          "Orthopnoea, raised JVP, crackles",
          "NT-proBNP, echo"
        ],
        [
          "Nephrotic syndrome or CKD",
          "Morning facial puffiness, frothy urine",
          "Urine albumin, creatinine"
        ],
        [
          "Chronic venous disease",
          "Varicosities, pigmentation",
          "Venous duplex"
        ],
        [
          "DVT",
          "One leg, sudden, tender",
          "Wells score, Doppler"
        ],
        [
          "Other drugs",
          "Pioglitazone, NSAID, pregabalin",
          "Drug history"
        ]
      ]
    },
    {
      heading: "Correct nitrate timing",
      columns: [
        "Preparation",
        "Right timing",
        "Common error"
      ],
      rows: [
        [
          "ISMN extended-release",
          "Once at 8 am",
          "Twice daily"
        ],
        [
          "ISMN immediate-release 20 mg",
          "8 am and about 3 pm",
          "9 am and 9 pm"
        ],
        [
          "ISDN oral",
          "8 am and 1-2 pm",
          "Every 8 hours"
        ],
        [
          "GTN patch",
          "On at 8 am, off at 8-10 pm",
          "Left on for 24 hours"
        ],
        [
          "Sublingual GTN or ISDN",
          "At onset or 5-10 minutes before effort",
          "Swallowed, or taken standing"
        ]
      ]
    },
    {
      heading: "Nitrates and PDE5 inhibitors",
      columns: [
        "Drug taken",
        "Minimum gap before any nitrate",
        "Note"
      ],
      rows: [
        [
          "Sildenafil",
          "24 hours",
          "Longer if severe liver or kidney disease or a CYP3A4 inhibitor"
        ],
        [
          "Vardenafil",
          "24 hours",
          "Same rule"
        ],
        [
          "Tadalafil",
          "48 hours",
          "Interaction shown at 24 hours, gone by 48"
        ],
        [
          "Regular nitrate or nicorandil user",
          "PDE5 inhibitor contraindicated",
          "Review the angina plan first"
        ],
        [
          "Riociguat user",
          "Nitrate contraindicated",
          "Pulmonary hypertension drug"
        ]
      ]
    }
  ],
  redFlags: [
    "Chest pain lasting more than 5 minutes after one sublingual nitrate dose, or pain at rest.",
    "Syncope or systolic BP under 90 mmHg after a nitrate, especially with recent sildenafil or tadalafil.",
    "Pulse under 40 per minute, new AV block or fainting on diltiazem or verapamil.",
    "Any overdose of a calcium-channel blocker, or a single tablet swallowed by a toddler.",
    "Ankle swelling with breathlessness, orthopnoea or raised JVP - this is not simple amlodipine oedema.",
    "One-sided leg swelling with calf pain - exclude deep vein thrombosis.",
    "Inferior infarct with low BP and clear lungs - suspect right ventricular infarct and give no nitrate."
  ],
  pearls: [
    "Amlodipine oedema is a **pressure** problem, not a volume problem: add an ACE inhibitor or ARB, not furosemide.",
    "**\"V for very slow\"**: Verapamil slows the node, the ventricle and the bowel.",
    "Non-DHP plus beta-blocker equals **heart block**.",
    "Nitrates need a night off: **eccentric dosing** beats tolerance.",
    "**24 hours after sildenafil, 48 after tadalafil** - no nitrate.",
    "Never put a **nifedipine capsule under the tongue**.",
    "GTN relief is not a diagnostic test for angina.",
    "**Hyperglycaemia with bradycardia and shock** points to CCB poisoning; the key therapy is high-dose insulin."
  ],
  mcqs: [
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-q1",
      stem: "A 58-year-old woman on amlodipine 10 mg has bilateral evening ankle swelling. JVP, chest, urine and creatinine are normal. BP is 146/88 mmHg. What is the best next step?",
      options: [
        "Add furosemide 40 mg daily",
        "Continue the same drug and add a thiazide only",
        "Reduce amlodipine and add an ACE inhibitor or ARB",
        "Stop all antihypertensives and restrict fluids"
      ],
      answer: 2,
      explanation: "CCB oedema comes from arteriolar dilatation that raises capillary pressure. A RAS blocker dilates the venule, lowers that pressure and also improves her BP. Furosemide treats volume overload, which she does not have, and starts a prescribing cascade. Stopping treatment leaves her BP uncontrolled.",
      difficulty: "easy"
    },
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-q2",
      stem: "A 62-year-old man takes tadalafil and develops angina-like chest pain 30 hours later. His BP is 130/80 mmHg. Which drug must be withheld?",
      options: [
        "Sublingual glyceryl trinitrate",
        "Aspirin 300 mg",
        "Atorvastatin 80 mg",
        "Morphine if pain is severe"
      ],
      answer: 0,
      explanation: "The tadalafil and nitrate interaction may last beyond 24 hours, so no nitrate is given for at least 48 hours. Aspirin, a high-intensity statin and cautious opioid analgesia do not act on the cyclic GMP pathway and remain usable in suspected ACS.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-q3",
      stem: "Isosorbide mononitrate extended-release 60 mg works well at first, but angina returns after it is prescribed at 9 am and 9 pm. What explains the failure?",
      options: [
        "Poor oral absorption of mononitrate",
        "Induction of liver enzymes",
        "Coronary steal",
        "Loss of the nitrate-free interval"
      ],
      answer: 3,
      explanation: "Dosing 12-hourly keeps nitrate levels up all day and night, and tolerance follows within 1-2 days. One morning dose leaves a 10-14 hour gap and restores the effect. Mononitrate has nearly complete bioavailability, and neither enzyme induction nor steal explains the pattern.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-q4",
      stem: "A patient with AF at 210/min has an irregular wide-complex tachycardia and known WPW. BP is 118/70 mmHg. Which statement is correct?",
      options: [
        "Verapamil IV is the safest first drug",
        "AV-nodal blockers may precipitate ventricular fibrillation",
        "Diltiazem is preferred because it is less potent",
        "Digoxin is the drug of choice"
      ],
      answer: 1,
      explanation: "In pre-excited AF, blocking the AV node can favour rapid conduction over the accessory pathway and lead to VF. Verapamil, diltiazem and digoxin are therefore all avoided. Procainamide or cardioversion is used, with immediate shock if unstable.",
      difficulty: "hard"
    },
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-q5",
      stem: "A 30-year-old is brought after an unknown overdose with pulse 38, BP 70/40, clear sensorium and glucose 290 mg/dL. After fluids and calcium, which treatment is most specific for the likely poison?",
      options: [
        "Glucagon only",
        "Haemodialysis",
        "High-dose insulin with glucose",
        "N-acetylcysteine"
      ],
      answer: 2,
      explanation: "Bradycardia, shock, preserved consciousness and hyperglycaemia suggest CCB poisoning, because pancreatic insulin release is also calcium-dependent. High-dose insulin supports the myocardium. Glucagon is mainly for beta-blockers, dialysis does not clear highly protein-bound CCBs, and N-acetylcysteine is for paracetamol.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "Classify calcium-channel blockers. Discuss their uses, adverse effects and drug interactions, and describe how you will manage pedal oedema in a patient taking amlodipine.",
      openingLines: [
        "Calcium-channel blockers inhibit calcium entry through L-type channels, relaxing arterioles and, with non-dihydropyridines, slowing the heart.",
        "They are divided into dihydropyridines, which act mainly on vessels, and non-dihydropyridines, which also act on the heart."
      ],
      answer: [
        {
          heading: "Classification",
          points: [
            "Dihydropyridines: amlodipine, nifedipine, lercanidipine, cilnidipine (L and N type).",
            "Non-dihydropyridines: verapamil and diltiazem."
          ]
        },
        {
          heading: "Uses",
          points: [
            "Hypertension, stable and vasospastic angina, Raynaud phenomenon.",
            "Verapamil and diltiazem: PSVT and AF rate control with preserved LVEF.",
            "Nifedipine ER in pregnancy; nimodipine after subarachnoid haemorrhage."
          ]
        },
        {
          heading: "Adverse effects and contraindications",
          points: [
            "Dihydropyridine: ankle oedema, flushing, headache, gum overgrowth.",
            "Non-dihydropyridine: bradycardia, AV block, constipation, worse HFrEF.",
            "Avoid verapamil and diltiazem in HFrEF, heart block, WPW with AF, or with a beta-blocker."
          ]
        },
        {
          heading: "Interactions",
          points: [
            "Simvastatin limit 20 mg with amlodipine and 10 mg with verapamil or diltiazem (FDA).",
            "Verapamil raises digoxin and dabigatran levels; ivabradine must not be added."
          ]
        },
        {
          heading: "Pedal oedema on amlodipine",
          points: [
            "Exclude heart, kidney, liver, venous and other drug causes.",
            "Mechanism: arteriolar dilatation raises capillary pressure.",
            "Reduce the dose, add an ACE inhibitor or ARB (38% less oedema), then consider cilnidipine or lercanidipine.",
            "Do not add furosemide."
          ]
        }
      ],
      mustDraw: [
        "Table: dihydropyridine versus non-dihydropyridine",
        "Flow chart: swollen ankles on amlodipine"
      ],
      markSplit: [
        {
          part: "Classification",
          marks: 2
        },
        {
          part: "Uses",
          marks: 2
        },
        {
          part: "Adverse effects and interactions",
          marks: 3
        },
        {
          part: "Oedema management",
          marks: 3
        }
      ],
      keywords: [
        "L-type channel",
        "dihydropyridine",
        "capillary pressure",
        "ACE inhibitor",
        "prescribing cascade"
      ]
    },
    {
      id: "cardiovascular-calcium-channel-blockers-nitrates-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on nitrate tolerance, sublingual nitrate use and the interaction with sildenafil.",
      openingLines: [
        "Nitrates release nitric oxide, raise cyclic GMP and mainly dilate veins, reducing preload and myocardial oxygen demand.",
        "Safe use depends on three rules: a nitrate-free gap, correct sublingual technique, and no PDE5 inhibitor."
      ],
      answer: [
        {
          heading: "Tolerance",
          points: [
            "Develops within 24-48 hours of continuous exposure.",
            "Prevent it with a 10-12 hour nitrate-free interval: ISMN ER once every morning, or remove the patch at night."
          ]
        },
        {
          heading: "Sublingual use",
          points: [
            "Sit, place GTN 0.5 mg or ISDN 5 mg under the tongue.",
            "Call 108 if pain lasts 5 minutes after the first dose; maximum 3 doses.",
            "Keep GTN in its dark glass bottle."
          ]
        },
        {
          heading: "Sildenafil interaction",
          points: [
            "Both raise cyclic GMP, causing severe hypotension.",
            "No nitrate for 24 hours after sildenafil or 48 hours after tadalafil.",
            "Treat collapse with legs up, saline and a vasopressor."
          ]
        },
        {
          heading: "Other contraindications",
          points: [
            "Systolic BP under 90, RV infarct, severe aortic stenosis, obstructive HCM."
          ]
        }
      ],
      mustDraw: [
        "Nitric oxide and cyclic GMP pathway showing the PDE5 block"
      ],
      markSplit: [
        {
          part: "Tolerance",
          marks: 1.5
        },
        {
          part: "Sublingual use",
          marks: 1.5
        },
        {
          part: "Interaction and contraindications",
          marks: 2
        }
      ],
      keywords: [
        "cyclic GMP",
        "nitrate-free interval",
        "PDE5 inhibitor",
        "hypotension"
      ]
    }
  ],
  references: [
    "2024 ESC Guidelines for the management of chronic coronary syndromes. European Heart Journal, 2024",
    "2024 ESC Guidelines for the management of elevated blood pressure and hypertension. European Heart Journal, 2024",
    "ICMR Standard Treatment Workflow: Hypertension in Adults, May 2026",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Goodman and Gilman's The Pharmacological Basis of Therapeutics, 14th edition",
    "FDA Drug Safety Communication on simvastatin dose limits, 2011",
    "Makani H et al. Effect of renin-angiotensin system blockade on calcium channel blocker-associated peripheral edema. American Journal of Medicine, 2011"
  ]
});

topics.push({
  id: "cardiovascular-statin-intolerance",
  title: "Statin Side Effects and Intolerance",
  oneLiner: "**Statin intolerance** is an adverse effect that settles or improves when the dose is lowered or the drug is stopped, after trying **at least two statins, one at its lowest approved daily dose**; most muscle pain on a statin is **not caused by the statin**, so check **CK**, look for other causes and **rechallenge** before giving up.",
  frequency: "core",
  keywords: [
    "statin intolerance",
    "statin-associated muscle symptoms",
    "SAMS",
    "myalgia",
    "myopathy",
    "rhabdomyolysis",
    "creatine kinase",
    "CK",
    "nocebo",
    "SAMSON",
    "rechallenge",
    "alternate-day rosuvastatin",
    "ezetimibe",
    "bempedoic acid",
    "PCSK9 inhibitor",
    "inclisiran",
    "anti-HMGCR",
    "new-onset diabetes",
    "ALT",
    "SLCO1B1"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Statin intolerance (NLA 2022)**: one or more adverse effects that resolve or improve with a lower dose or stopping. At least **two statins** must have been tried, one at the **lowest approved daily dose**. [NLA 2022]",
        "**Complete intolerance** means no dose of any statin is tolerated. **Partial intolerance** means some statin is tolerated, but not enough to reach the LDL goal. [NLA 2022]",
        "A meta-analysis of 176 studies found an overall prevalence of **9.1%**. Using strict definitions it was only **5.9-7.0%**. [EHJ meta-analysis 2022]",
        "In 19 blinded placebo-controlled trials, muscle pain or weakness was reported by **27.1% on a statin and 26.6% on placebo**. [CTT 2022]",
        "So when a patient on a statin has muscle symptoms, the chance that the statin caused them is **under 10%**. [CTT 2022]",
        "**One failed statin is not statin intolerance.** The label matters, because it often ends effective prevention for life. [Standard teaching]",
        "For who needs a statin, risk scores and LDL goals, see the Dyslipidaemia topic. This topic starts **after the patient complains**. [Standard teaching]"
      ]
    },
    {
      heading: "Risk factors for true statin muscle injury",
      points: [
        "**Patient**: age over 75, female sex, small body size, frailty, **untreated hypothyroidism**, vitamin D deficiency, CKD, liver disease, alcohol excess, past muscle disease. [Standard teaching]",
        "**South Asian ancestry**: blood levels of **rosuvastatin are about twice as high**, so start with **5 mg** and be cautious above 20 mg. [Standard teaching]",
        "**Dose**: risk rises with intensity. **Simvastatin 80 mg** has the highest myopathy risk and should not be started. [Standard teaching]",
        "**Azoles, clarithromycin, erythromycin and HIV protease inhibitors** block CYP3A4 and raise simvastatin and atorvastatin levels. The FDA lists these as **contraindicated with simvastatin**. [FDA 2011]",
        "**Gemfibrozil** raises statin levels and is contraindicated with simvastatin. **Fenofibrate** is the safer fibrate if one is needed. [FDA 2011]",
        "**Amlodipine** limits simvastatin to **20 mg**; **diltiazem and verapamil** limit it to **10 mg** (FDA). Ciclosporin, danazol, colchicine and systemic fusidic acid also raise risk. [FDA 2011]",
        "**Genes**: the SLCO1B1 variant reduces liver uptake of simvastatin. Routine testing is not needed. [Standard teaching]",
        "**Triggers**: unusual exercise, fever, dehydration, major surgery and **large amounts of grapefruit juice**. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology",
      points: [
        "Statins block **HMG-CoA reductase**, the rate-limiting step of cholesterol synthesis. The liver then makes more LDL receptors, which clear LDL. [Standard teaching]",
        "Blocking the same pathway in muscle lowers **isoprenoids and coenzyme Q10** and may disturb mitochondrial function. This is the leading explanation for toxic myopathy, but it is not fully proven. [Standard teaching]",
        "**Lipophilic** statins (simvastatin, atorvastatin) enter muscle more easily than **hydrophilic** ones (rosuvastatin, pravastatin). Clinical benefit from switching on this basis is inconsistent. [Standard teaching]",
        "**Nocebo effect**: expecting harm produces real pain. In **SAMSON**, symptoms on placebo were **90% as intense** as symptoms on the statin (nocebo ratio 0.90). [SAMSON 2021]",
        "**Immune-mediated necrotising myopathy** is different: antibodies to **HMG-CoA reductase** continue to damage muscle **after the statin is stopped**. [Standard teaching]",
        "**ALT rise** is usually a dose-related, harmless leak of enzyme. True statin liver failure is extremely rare. [Standard teaching]",
        "**Diabetes**: statins cause a small rise in glucose, probably by reducing insulin sensitivity and secretion. This shifts people who are **already near the threshold** over it. [Standard teaching]"
      ]
    },
    {
      heading: "Classification of muscle effects by CK",
      points: [
        "**Myalgia**: ache, heaviness, stiffness or cramp with **normal CK**. This is the commonest pattern. [Standard teaching]",
        "**Myopathy**: unexplained pain or **weakness with raised CK**. Definitions differ; many use over **10 times the upper limit of normal (ULN)**, while the SRM scale starts at **4 times**. [Standard teaching]",
        "**SRM 3** is CK **over 4 and under 10 times ULN**. **SRM 4** is CK **over 10 and under 50 times ULN**. Both settle on stopping. [NHS England pathway]",
        "**Rhabdomyolysis**: CK over 10 times ULN **with kidney injury or dark urine**, or CK over **50 times ULN**. [Standard teaching]",
        "**Autoimmune myopathy**: proximal weakness and high CK that **persist after stopping**, with anti-HMGCR antibodies. [Standard teaching]",
        "Always use the **laboratory's own ULN**. CK is normally higher in men, muscular people, people of African ancestry and after exercise or an IM injection. [Standard teaching]"
      ]
    },
    {
      heading: "Clinical features: history",
      points: [
        "**Suggests statin**: symmetrical ache in **thighs, buttocks, calves or shoulders**, starting within **4 weeks** of starting or raising the dose, and settling within 2 weeks of stopping. [Standard teaching]",
        "**Against statin**: one-sided pain, joint pain, tingling, shooting pain, morning stiffness over an hour, or symptoms that began long before the drug. [Standard teaching]",
        "In trials, the small excess of muscle symptoms occurred **mainly in the first year**. After that there was **no significant excess** (rate ratio 0.99). [CTT 2022]",
        "Ask about **weakness**: rising from squatting, climbing stairs, combing hair. Weakness is more serious than ache. [Standard teaching]",
        "Ask about **dark or reduced urine**, fever, recent gym or yatra walking, alcohol, and all medicines including antibiotics. [Standard teaching]",
        "Ask about **herbal cholesterol remedies**. **Red yeast rice** contains monacolin K, which is chemically lovastatin. [Standard teaching]",
        "Ask what they have heard. Family stories and phone messages often come before symptoms. [Standard teaching]",
        "Memory loss, depression, poor sleep and nerve pain are commonly blamed on statins. **Blinded trials do not support** a causal link. [CTT 2026]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "Test **proximal power**: rise from a chair with arms folded, squat and stand, hold arms at shoulder level. [Standard teaching]",
        "**Normal power with vague tenderness** favours benign myalgia. **Objective weakness** needs CK the same day. [Standard teaching]",
        "Look for **hypothyroid signs**: slow-relaxing reflexes, dry skin, bradycardia and puffiness. [Standard teaching]",
        "Look for **dermatomyositis**: heliotrope rash, Gottron papules, shawl rash. [Standard teaching]",
        "Move the hips, shoulders and spine. Osteoarthritis, rotator cuff disease and lumbar canal stenosis often masquerade as statin pain. [Standard teaching]",
        "Feel **foot pulses**: calf pain on walking may be claudication, which makes the statin more important. [Standard teaching]",
        "Look for jaundice and stigmata of chronic liver disease before blaming the drug for abnormal enzymes. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis",
      points: [
        "**Hypothyroidism**: raises LDL and CK and causes myalgia. **Check TSH** before calling anyone intolerant. [Standard teaching]",
        "**Vitamin D deficiency or osteomalacia**: bone pain and proximal weakness with **raised ALP**. It is common in India. [Standard teaching]",
        "**Polymyalgia rheumatica**: age over 50, shoulder and hip stiffness, **raised ESR or CRP and normal CK**. [Standard teaching]",
        "**Inflammatory myopathy**: progressive weakness, high CK, rash or lung signs, no recovery on stopping. [Standard teaching]",
        "**Peripheral arterial disease or spinal stenosis**: leg pain on walking. [Standard teaching]",
        "**Electrolyte cramps**: low potassium or magnesium from diuretics. [Standard teaching]",
        "**Viral myositis**, heavy exercise, alcohol myopathy, steroid myopathy (normal CK) and fibromyalgia complete the list. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations and cut-offs",
      points: [
        "**Baseline before a statin**: lipid profile, **ALT**, HbA1c and creatinine. Measure CK only if the patient has muscle symptoms or high risk. TSH if suspected. [Standard teaching]",
        "**Do not start a statin if CK is over 4 times ULN.** Repeat after rest and find the cause first. [NHS England pathway]",
        "**Symptoms on treatment**: CK, creatinine, potassium, TSH and vitamin D, plus ESR if over 50. Add **urine dipstick** if weak or dark urine. [Standard teaching]",
        "**Dipstick positive for blood with no red cells** on microscopy means **myoglobinuria**. [Standard teaching]",
        "**Do not measure CK routinely** in people without symptoms. It finds exercise effects and causes needless stopping. [Standard teaching]",
        "**ALT**: act only if over **3 times ULN and confirmed on repeat**, or if bilirubin is raised or the patient has symptoms. [Standard teaching]",
        "**Anti-HMGCR antibody**, EMG, MRI and biopsy: for weakness or high CK that persists about **8 weeks or more** after stopping. [Standard teaching]",
        "Recheck **lipids 4-12 weeks** after any change of drug or dose. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: first response by CK level",
      points: [
        "**First remove reversible causes**: replace thyroxine or vitamin D, stop the interacting drug, rest from exercise, and recheck. [Standard teaching]",
        "**CK normal or under 4 times ULN, mild symptoms**: continue, or lower the dose. A pause is optional. [Standard teaching]",
        "**CK normal or under 4 times ULN, troublesome symptoms**: stop for **2-4 weeks**, record the score out of 10, and rechallenge when clear. [Standard teaching]",
        "**CK 4-10 times ULN with symptoms**: stop, repeat CK until it settles, then rechallenge with a **low dose of another statin** and CK monitoring. [Standard teaching]",
        "**CK 4-10 times ULN without symptoms**: repeat within a week or so after rest. Continue only with close checks and clear benefit. [Standard teaching]",
        "**CK over 10 times ULN**: stop at once. Check creatinine, potassium and urine the **same day**. If the kidneys are normal, wait **4-6 weeks** and normal CK before a cautious retry. [NHS England pathway]",
        "**CK over 50 times ULN**, or any raised CK with kidney injury: treat as **rhabdomyolysis** and admit. [NHS England pathway]",
        "Tell patients with a **recent MI, stent or stroke** not to stop on their own. Start another lipid-lowering drug during any pause. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: rechallenge and alternate-day dosing",
      points: [
        "**Explain first**: \"The pain is real. We will find out whether the tablet causes it.\" This wording reduces the nocebo effect. [Standard teaching]",
        "**Step 1**: a **different statin at a low dose**: rosuvastatin 5 mg, atorvastatin 10 mg, pravastatin 20-40 mg or pitavastatin 1-2 mg. [Standard teaching]",
        "**Step 2**: if that fails, use a **long-acting statin less than daily**: rosuvastatin **5-10 mg on alternate days**, or two or three times a week. [ACC/AHA 2026]",
        "**Atorvastatin 10 mg** on alternate days also works, because of its long half-life. **Simvastatin does not suit** this method. [Standard teaching]",
        "Raise the dose or frequency every **4-8 weeks** if tolerated. Check lipids each time. [Standard teaching]",
        "Alternate-day dosing usually lowers LDL **less than the same daily dose**, and it has **no outcome trial**. It is better than no statin. [Standard teaching]",
        "**Keep the highest tolerated dose** and add a non-statin to reach the goal. Partial treatment still protects. [Standard teaching]",
        "An **n-of-1 trial**, with a symptom diary on and off tablets, is persuasive. SAMSON used this design and helped many participants restart. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: substitutes when the statin is not enough",
      points: [
        "**Ezetimibe 10 mg daily** is the usual first non-statin because of safety, tolerability and access. [ACC/AHA 2026] It lowers LDL by about **18-20%**. [Standard teaching]",
        "**Bempedoic acid 180 mg daily** is activated in the **liver, not in muscle**. It lowers LDL by about 20% alone, and more with ezetimibe. [Standard teaching]",
        "In **CLEAR Outcomes** (13,970 statin-intolerant adults, median 40.6 months) it reduced major events from **13.3% to 11.7%** (hazard ratio 0.87). [CLEAR Outcomes 2023]",
        "It did **not** significantly reduce stroke, cardiovascular death or total deaths. **Gallstones were 2.2% against 1.2%**, and gout rose by about 1%. [CLEAR Outcomes 2023]",
        "India's regulator approved bempedoic acid tablets in **2022**, and an expert committee recommended a combination with **ezetimibe**. [CDSCO 2022]",
        "**PCSK9 antibodies**: evolocumab 140 mg every 2 weeks or alirocumab 75-150 mg every 2 weeks, SC. LDL falls by about **50-60%** without muscle toxicity. [Standard teaching]",
        "**Inclisiran 284 mg SC** at 0 and 3 months, then every 6 months, lowers LDL by about 50%. Outcome trial results are the point to check. [Standard teaching]",
        "**Not substitutes**: niacin, coenzyme Q10, garlic, guggul or red yeast rice. **Fenofibrate** treats high triglycerides and does not replace a statin. [Standard teaching]"
      ]
    },
    {
      heading: "Liver enzymes and new diabetes",
      points: [
        "Blinded trials confirm a real but small liver signal: abnormal transaminases had a rate ratio of **1.41**, an absolute excess of about **0.1% a year**. **Hepatitis and liver failure did not increase.** [CTT 2026]",
        "**ALT under 3 times ULN**: continue and repeat in 4-12 weeks. Look for **fatty liver**, alcohol, viral hepatitis and antitubercular drugs. [Standard teaching]",
        "**ALT over 3 times ULN twice**: lower the dose or stop, investigate, then rechallenge. [Standard teaching]",
        "**Fatty liver, stable hepatitis B or C and compensated cirrhosis are not contraindications.** These patients often gain most. Avoid statins in acute liver failure and **decompensated cirrhosis**. [Standard teaching]",
        "**New diabetes**: low or moderate intensity raises risk by **10%**, high intensity by **36%** in relative terms. [CTT 2024]",
        "About **62% of new cases** were in people already in the top quarter of baseline glucose. The statin mostly brings the diagnosis forward. [CTT 2024]",
        "**Do not stop the statin for new diabetes.** Diabetes raises vascular risk, so the case for the statin becomes stronger. [Standard teaching]",
        "Check **HbA1c** before treatment and yearly in people with prediabetes, and advise weight loss and exercise. [Standard teaching]"
      ]
    },
    {
      heading: "IPD and emergency: rhabdomyolysis and immune myopathy",
      points: [
        "**Admit** if CK is over 10 times ULN with kidney injury, dark urine or marked weakness, if CK is over 50 times ULN, or if potassium is raised. [Standard teaching]",
        "Stop the statin and **all interacting drugs**. Send CK, creatinine, potassium, calcium, phosphate, bicarbonate, urate and ECG. [Standard teaching]",
        "Give **0.9% saline early**, often 1 L in the first hour if not overloaded, then titrate to a urine output of about **200-300 mL/hour**. Watch the lungs in older people. [Standard teaching]",
        "Treat **hyperkalaemia** with calcium gluconate, insulin with glucose, and dialysis if refractory. [Standard teaching]",
        "Do **not** correct low calcium unless there are symptoms or hyperkalaemic ECG changes. Rebound hypercalcaemia can follow. [Standard teaching]",
        "**Immune-mediated myopathy** needs a rheumatologist or neurologist: **IV immunoglobulin**, steroids and methotrexate are used. **Never give a statin again**; use a PCSK9 inhibitor. [Standard teaching]",
        "After recovery from rhabdomyolysis with a **clear, removable trigger** such as clarithromycin, a specialist may retry a different low-dose statin. [Standard teaching]",
        "Continue the statin during an **acute coronary syndrome** unless CK is very high. Post-infarction CK comes from the heart. [Standard teaching]"
      ]
    },
    {
      heading: "Special situations",
      points: [
        "**CKD**: atorvastatin needs no dose change. Limit **rosuvastatin to 10 mg** if creatinine clearance is under 30 mL/min. [Standard teaching]",
        "**Elderly**: start at moderate intensity, review interactions, and weigh benefit against frailty and life expectancy. [Standard teaching]",
        "**Pregnancy and breastfeeding**: stop when pregnancy is planned or recognised in most women. Discuss with a specialist in very high-risk disease such as homozygous FH. [Standard teaching]",
        "**Tuberculosis treatment**: rifampicin lowers statin levels, and TB drugs raise ALT. Monitor clinically rather than stopping the statin automatically. [Standard teaching]",
        "**HIV**: check protease inhibitors and cobicistat. **Avoid simvastatin**; pitavastatin or rosuvastatin in limited dose is easier. [Standard teaching]",
        "**Short course of clarithromycin**: use azithromycin instead, or hold simvastatin or atorvastatin during the course. [Standard teaching]",
        "**Athletes and labourers**: test CK after about **3-7 days of rest** and accept a personal baseline. [Standard teaching]",
        "**Limited resources**: CK, TSH and ALT plus a planned pause and rechallenge settle most cases at a PHC or CHC. [Standard teaching]"
      ]
    },
    {
      heading: "Prognosis, referral, follow-up and counselling",
      points: [
        "Most people called intolerant **can take some statin** after structured rechallenge. [Standard teaching]",
        "**Stopping without a plan** exposes high-risk patients to infarction and stroke. The risk is highest soon after an acute event. [Standard teaching]",
        "**Refer** for rhabdomyolysis, weakness persisting after stopping, CK over 10 times ULN, familial hypercholesterolaemia, or LDL above goal on tolerated treatment. [Standard teaching]",
        "**Follow-up**: symptoms and CK 2-6 weeks after rechallenge if CK was high; lipids at **4-12 weeks**, then 6-12 monthly. [Standard teaching]",
        "**Record** drug, dose, onset, CK and result of stopping. Write \"ache on atorvastatin 40 mg, CK normal\", not \"statin allergy\". [Standard teaching]",
        "**Counselling**: \"In trials, aches were almost as common on dummy tablets.\" Give the warning signs: weakness and dark urine. [Standard teaching]",
        "**NP-NCD clinics** see these patients monthly for BP and sugar refills. Use the visit to ask whether the statin is still being taken. [Standard teaching]"
      ]
    },
    {
      heading: "Latest updates and exam angle",
      points: [
        "**CTT 2026** (19 trials, 123,940 people): of 66 other side effects on labels, only **four** showed an excess, including liver enzyme changes. The authors want labels revised. [CTT 2026]",
        "The same analysis found the other two signals, **oedema and urine changes**, were not supported by the high-dose against low-dose trials. [CTT 2026]",
        "**ACC/AHA 2026** replaces the 2018 cholesterol guideline and has a statin-intolerance algorithm: try another statin, **less-than-daily dosing**, or add non-statins. [ACC/AHA 2026]",
        "It names **ezetimibe, bempedoic acid and PCSK9 antibodies** as add-ons when goals are not met. [ACC/AHA 2026]",
        "**Viva**: \"Define statin intolerance.\" Say two statins, one at the lowest dose, and improvement on stopping. [Standard teaching]",
        "**Viva**: \"Myalgia or myopathy?\" CK is normal in the first and raised in the second. Weakness makes it serious. [Standard teaching]",
        "**Common mistakes**: stopping for ALT twice normal, substituting fenofibrate, forgetting TSH, and stopping because of new diabetes. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Drug table: rechallenge and substitutes",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Rosuvastatin",
          "5 mg oral daily, or 5-10 mg alternate days",
          "Raise every 4-8 weeks",
          "Myalgia; limit to 10 mg if CrCl under 30; start 5 mg in South Asians"
        ],
        [
          "Atorvastatin",
          "10 mg oral daily or alternate days",
          "Raise every 4-8 weeks",
          "CYP3A4 interactions; no renal dose change"
        ],
        [
          "Pravastatin",
          "20-40 mg oral daily",
          "Long term",
          "Few CYP interactions; weaker LDL effect"
        ],
        [
          "Pitavastatin",
          "1-4 mg oral daily",
          "Long term",
          "Contraindicated with ciclosporin"
        ],
        [
          "Ezetimibe",
          "10 mg oral daily",
          "Long term",
          "Diarrhoea, mild ALT rise; avoid in moderate or severe liver disease"
        ],
        [
          "Bempedoic acid",
          "180 mg oral daily",
          "Long term",
          "Gout, gallstones, tendon rupture; limit simvastatin to 20 mg"
        ],
        [
          "Evolocumab",
          "140 mg SC every 2 weeks",
          "Long term",
          "Injection-site reaction; cost"
        ],
        [
          "Alirocumab",
          "75-150 mg SC every 2 weeks",
          "Long term",
          "Injection-site reaction; cost"
        ],
        [
          "Inclisiran",
          "284 mg SC at 0 and 3 months, then 6-monthly",
          "Long term",
          "Injection-site reaction; cost"
        ]
      ]
    },
    {
      heading: "Statin muscle effects: classification",
      columns: [
        "Pattern",
        "CK",
        "Clinical picture",
        "Action"
      ],
      rows: [
        [
          "Myalgia",
          "Normal or under 4 times ULN",
          "Ache, normal power",
          "Continue, reduce or pause, then rechallenge"
        ],
        [
          "Moderate CK rise (SRM 3)",
          "4-10 times ULN",
          "Ache with or without weakness",
          "Stop if symptoms; retry at low dose"
        ],
        [
          "Severe myopathy (SRM 4)",
          "10-50 times ULN",
          "Pain and weakness",
          "Stop; same-day renal tests; wait 4-6 weeks"
        ],
        [
          "Rhabdomyolysis",
          "Over 10 times with kidney injury, or over 50 times",
          "Dark urine, weakness",
          "Admit, IV fluids"
        ],
        [
          "Immune-mediated necrotising myopathy",
          "High and persistent",
          "Weakness continues after stopping",
          "Anti-HMGCR test; immunosuppress; no more statin"
        ]
      ]
    },
    {
      heading: "SAMS Clinical Index: how likely is the statin?",
      columns: [
        "Item",
        "Finding",
        "Points"
      ],
      rows: [
        [
          "Site",
          "Symmetrical hip flexors or thighs",
          "3"
        ],
        [
          "Site",
          "Symmetrical calves",
          "2"
        ],
        [
          "Site",
          "Symmetrical shoulders and upper arms",
          "2"
        ],
        [
          "Site",
          "Non-specific, asymmetrical or intermittent",
          "1"
        ],
        [
          "Onset after starting",
          "Under 4 weeks",
          "3"
        ],
        [
          "Onset after starting",
          "4-12 weeks",
          "2"
        ],
        [
          "Onset after starting",
          "Over 12 weeks",
          "1"
        ],
        [
          "Improves after stopping",
          "Under 2 weeks",
          "2"
        ],
        [
          "Improves after stopping",
          "2-4 weeks",
          "1"
        ],
        [
          "Returns on rechallenge",
          "Under 4 weeks",
          "3"
        ],
        [
          "Returns on rechallenge",
          "4-12 weeks",
          "1"
        ],
        [
          "Total",
          "9-11 probable; 7-8 possible; 2-6 unlikely",
          "Out of 11"
        ]
      ]
    },
    {
      heading: "Muscle pain on a statin: differential",
      columns: [
        "Condition",
        "Discriminating feature",
        "CK",
        "Key test"
      ],
      rows: [
        [
          "Statin myalgia",
          "Symmetrical thighs, starts within 4 weeks",
          "Normal",
          "Pause and rechallenge"
        ],
        [
          "Hypothyroidism",
          "Weight gain, slow reflexes",
          "Often raised",
          "TSH"
        ],
        [
          "Osteomalacia",
          "Bone pain, waddling gait",
          "Normal",
          "Vitamin D, ALP"
        ],
        [
          "Polymyalgia rheumatica",
          "Over 50, morning stiffness",
          "Normal",
          "ESR, CRP"
        ],
        [
          "Inflammatory myopathy",
          "Progressive weakness, rash",
          "High",
          "Antibodies, EMG"
        ],
        [
          "Claudication",
          "Calf pain on walking, relieved by rest",
          "Normal",
          "Ankle-brachial index"
        ]
      ]
    },
    {
      heading: "Abnormal tests on a statin: what to do",
      columns: [
        "Finding",
        "Meaning",
        "Action"
      ],
      rows: [
        [
          "CK raised, no symptoms, under 4 times ULN",
          "Exercise or normal variant",
          "Continue"
        ],
        [
          "CK over 10 times ULN",
          "Myopathy",
          "Stop; renal function today"
        ],
        [
          "ALT under 3 times ULN",
          "Usually fatty liver or harmless",
          "Continue, repeat"
        ],
        [
          "ALT over 3 times ULN on two tests",
          "Possible drug effect",
          "Reduce or stop, investigate"
        ],
        [
          "ALT raised with jaundice",
          "Liver disease",
          "Stop and refer"
        ],
        [
          "New HbA1c 6.5% or more",
          "Diabetes brought forward",
          "Continue statin, treat diabetes"
        ]
      ]
    }
  ],
  redFlags: [
    "Muscle pain with weakness and dark or scanty urine - same-day CK, creatinine and potassium; admit.",
    "CK over 10 times the upper limit of normal, with or without symptoms.",
    "Weakness or high CK that continues for weeks after the statin has been stopped.",
    "Jaundice, or raised ALT with raised bilirubin, on a statin.",
    "Difficulty swallowing or breathing with proximal weakness.",
    "Statin stopped by the patient within a year of a myocardial infarction, stent or stroke.",
    "Clarithromycin, an azole or gemfibrozil newly added to simvastatin in a patient with muscle pain."
  ],
  pearls: [
    "Intolerance needs **two statins, one at the lowest dose**.",
    "**27.1% against 26.6%**: muscle symptoms on statin and on placebo in blinded trials.",
    "**Four and ten**: CK over 4 times ULN means pause and think; over 10 means stop and check the kidneys.",
    "Check **TSH** before you blame the statin.",
    "**Rosuvastatin and atorvastatin** last long enough for alternate-day use; simvastatin does not.",
    "Weakness persisting after stopping: think **anti-HMGCR myopathy**.",
    "**Fatty liver and new diabetes are reasons to keep the statin**, not to stop it.",
    "Bempedoic acid is switched on in the **liver, not the muscle**."
  ],
  mcqs: [
    {
      id: "cardiovascular-statin-intolerance-q1",
      stem: "Which patient meets the NLA 2022 idea of statin intolerance?",
      options: [
        "Thigh ache on atorvastatin 80 mg, no other statin tried",
        "Symptoms on atorvastatin 20 mg and on rosuvastatin 5 mg that cleared each time on stopping",
        "ALT of 1.5 times normal on atorvastatin 40 mg without symptoms",
        "Fear of side effects after reading a leaflet"
      ],
      answer: 1,
      explanation: "The definition needs at least two statins, one at the lowest approved daily dose, with improvement on reducing or stopping. A single high-dose failure should lead to a lower dose or another drug. A minor ALT rise and fear alone are not intolerance.",
      difficulty: "easy"
    },
    {
      id: "cardiovascular-statin-intolerance-q2",
      stem: "A 60-year-old woman on atorvastatin 20 mg has thigh ache. Power is normal and CK is twice normal. LDL has risen from 78 to 130 mg/dL despite regular tablets. What should be checked first?",
      options: [
        "Anti-HMGCR antibody",
        "Muscle biopsy",
        "Serum lactate",
        "TSH"
      ],
      answer: 3,
      explanation: "Hypothyroidism explains the ache, the mild CK rise and the unexpected rise in LDL, and treating it often resolves all three. Antibody testing and biopsy are for persistent weakness or high CK after stopping. Lactate does not help.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-statin-intolerance-q3",
      stem: "A 55-year-old man with a stent cannot tolerate daily rosuvastatin 5 mg or atorvastatin 10 mg. CK is normal. What is the most suitable plan?",
      options: [
        "Stop all lipid drugs",
        "Change to fenofibrate alone",
        "Rosuvastatin 5 mg on alternate days with ezetimibe 10 mg",
        "Coenzyme Q10 and wait six months"
      ],
      answer: 2,
      explanation: "Long-acting rosuvastatin can be given less than daily, and ezetimibe adds LDL lowering. Any tolerated statin dose is worth keeping after a stent. Fenofibrate does not replace a statin for LDL, coenzyme Q10 is unproven, and stopping leaves him unprotected.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-statin-intolerance-q4",
      stem: "A 52-year-old with prediabetes develops HbA1c 6.7% one year after starting atorvastatin 40 mg for high vascular risk. What is the best advice?",
      options: [
        "Continue the statin and treat the diabetes",
        "Stop the statin because it caused diabetes",
        "Replace the statin with niacin",
        "Halve the statin and give no diabetes treatment"
      ],
      answer: 0,
      explanation: "Statins bring forward diabetes mainly in people already close to the threshold, and diabetes itself increases vascular risk, so benefit outweighs this harm. Niacin worsens glucose and does not add outcome benefit. Halving the statin loses protection and leaves diabetes untreated.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-statin-intolerance-q5",
      stem: "Ten weeks after stopping atorvastatin a 64-year-old has worsening difficulty climbing stairs. CK is 25 times normal and TSH is normal. What is the likely diagnosis?",
      options: [
        "Ordinary statin myalgia",
        "Nocebo effect",
        "Anti-HMGCR immune-mediated necrotising myopathy",
        "Polymyalgia rheumatica"
      ],
      answer: 2,
      explanation: "Weakness and very high CK that continue long after stopping show an autoimmune process, confirmed by anti-HMGCR antibody and treated with immunosuppression. Ordinary myalgia and nocebo symptoms do not raise CK this much and should settle. Polymyalgia has a normal CK with raised ESR.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "cardiovascular-statin-intolerance-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "A 58-year-old man on atorvastatin 40 mg after a coronary stent complains of aching thighs. Define statin intolerance. Outline your assessment and stepwise management, including alternatives to statins.",
      openingLines: [
        "Statin intolerance is an adverse effect that improves on dose reduction or stopping, after trying at least two statins, one at the lowest approved daily dose.",
        "This man has tried one statin, so he has muscle symptoms on a statin and cannot yet be called intolerant."
      ],
      answer: [
        {
          heading: "Assessment: history and examination",
          points: [
            "Site, symmetry, time of onset, weakness, dark urine and exercise.",
            "Interacting drugs: clarithromycin, azoles, gemfibrozil, diltiazem.",
            "Test proximal power; look for hypothyroidism and check foot pulses."
          ]
        },
        {
          heading: "Investigations",
          points: [
            "CK, creatinine, potassium, TSH, ALT and vitamin D; ESR.",
            "Urine dipstick for myoglobin if weak or urine is dark."
          ]
        },
        {
          heading: "Act on CK",
          points: [
            "Under 4 times ULN: reduce, or pause 2-4 weeks.",
            "4-10 times ULN with symptoms: stop, repeat, retry at a low dose.",
            "Over 10 times ULN: stop, same-day renal function; admit if kidney injury."
          ]
        },
        {
          heading: "Rechallenge",
          points: [
            "Explain the nocebo effect without dismissing the pain.",
            "Rosuvastatin 5 mg daily, then alternate days.",
            "Lipids at 4-12 weeks; keep the highest tolerated dose."
          ]
        },
        {
          heading: "Alternatives",
          points: [
            "Ezetimibe 10 mg daily, usually first.",
            "Bempedoic acid 180 mg daily (CLEAR Outcomes, 13% fewer major events).",
            "PCSK9 antibody or inclisiran if goals are still not met."
          ]
        },
        {
          heading: "Safety and follow-up",
          points: [
            "He must not stay without lipid-lowering treatment after a stent.",
            "Teach warning signs: weakness and dark urine."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: muscle symptoms by CK level",
        "Table of non-statin substitutes with doses"
      ],
      markSplit: [
        {
          part: "Definition",
          marks: 1
        },
        {
          part: "Assessment and tests",
          marks: 3
        },
        {
          part: "CK-based action and rechallenge",
          marks: 4
        },
        {
          part: "Alternatives",
          marks: 2
        }
      ],
      keywords: [
        "CK",
        "two statins",
        "rechallenge",
        "alternate-day",
        "ezetimibe",
        "bempedoic acid"
      ]
    },
    {
      id: "cardiovascular-statin-intolerance-t2",
      paper: "I",
      kind: "differentiate",
      marks: 5,
      minutes: 9,
      frequency: "less-common",
      question: "Differentiate statin myalgia, toxic statin myopathy and anti-HMGCR immune-mediated necrotising myopathy.",
      openingLines: [
        "All three cause muscle symptoms in a statin user, but CK, power and the course after stopping separate them.",
        "The course after withdrawal is the most useful discriminator."
      ],
      answer: [
        {
          heading: "Statin myalgia",
          points: [
            "Ache with normal power and normal CK.",
            "Often nocebo; settles, and most can restart."
          ]
        },
        {
          heading: "Toxic myopathy",
          points: [
            "Weakness or pain with raised CK, dose-related, often after an interaction.",
            "Recovers in weeks after stopping; may progress to rhabdomyolysis."
          ]
        },
        {
          heading: "Immune-mediated necrotising myopathy",
          points: [
            "Progressive proximal weakness, very high CK that persists after stopping.",
            "Anti-HMGCR antibody positive; biopsy shows necrosis with little inflammation.",
            "Immunoglobulin, steroids or methotrexate; never use a statin again."
          ]
        }
      ],
      mustDraw: [
        "Three-column table: power, CK, course after stopping, treatment"
      ],
      markSplit: [
        {
          part: "Myalgia",
          marks: 1
        },
        {
          part: "Toxic myopathy",
          marks: 2
        },
        {
          part: "Immune myopathy",
          marks: 2
        }
      ],
      keywords: [
        "CK",
        "proximal weakness",
        "anti-HMGCR",
        "immunosuppression"
      ]
    }
  ],
  references: [
    "2026 ACC/AHA multisociety Guideline on the Management of Dyslipidemia. Circulation and JACC, 2026",
    "National Lipid Association scientific statement: updated definition of statin intolerance, 2022",
    "Cholesterol Treatment Trialists' Collaboration: statins and muscle symptoms. Lancet, 2022",
    "Cholesterol Treatment Trialists' Collaboration: statins and new-onset diabetes. Lancet Diabetes and Endocrinology, 2024",
    "Cholesterol Treatment Trialists' Collaboration: adverse effects listed on statin labels. Lancet, 2026",
    "CLEAR Outcomes: bempedoic acid in statin-intolerant patients. New England Journal of Medicine, 2023",
    "NHS England Accelerated Access Collaborative: Statin intolerance pathway",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025"
  ]
});

topics.push({
  id: "cardiovascular-troponin-natriuretic-interpretation",
  title: "Interpreting Troponin and Natriuretic Peptides",
  oneLiner: "A **troponin above the 99th percentile** means **myocardial injury**; it is **infarction** only when there is an acute **rise or fall plus evidence of ischaemia**. A **low natriuretic peptide** makes heart failure unlikely, while a raised value must be read against **age, kidney function, rhythm, obesity and ARNI treatment**.",
  frequency: "core",
  keywords: [
    "troponin",
    "hs-cTnT",
    "hs-cTnI",
    "high-sensitivity troponin",
    "99th percentile",
    "myocardial injury",
    "type 2 myocardial infarction",
    "universal definition",
    "delta troponin",
    "BNP",
    "NT-proBNP",
    "natriuretic peptide",
    "sacubitril valsartan",
    "ARNI",
    "CKD troponin",
    "sepsis troponin",
    "point-of-care troponin",
    "CK-MB"
  ],
  sections: [
    {
      heading: "Definitions: injury is not infarction",
      points: [
        "**Myocardial injury**: any cardiac troponin (cTn) value above the **99th percentile upper reference limit (URL)**. It says the heart muscle is hurt, not why. [Standard teaching]",
        "**Acute injury**: a **rise and/or fall** with at least one value above the 99th percentile. [5th UDMI 2026]",
        "**Chronic injury**: a **stable** raised value, as in CKD, chronic heart failure or LVH. A change of **20% or less** between samples is the usual working rule. [Standard teaching]",
        "**Acute myocardial infarction**: acute injury **plus evidence of ischaemia**. [5th UDMI 2026]",
        "Evidence of ischaemia: **symptoms, new ischaemic ECG change, new Q waves, new wall-motion loss on imaging, or coronary thrombus**. One is enough. [Standard teaching]",
        "The **Fifth Universal Definition (2026)** groups infarction as **primary, secondary and procedure-related**, replacing the numbered types 1-5 of 2018, which remain the classic exam answer. [5th UDMI 2026]",
        "**Natriuretic peptides** (BNP and NT-proBNP) are released by stretched heart muscle. They measure **wall stress**, not a diagnosis. [Standard teaching]",
        "For ACS and heart failure treatment, see those topics. This topic covers **how to order, time and read the tests**. [Standard teaching]"
      ]
    },
    {
      heading: "Epidemiology and why misreading matters",
      points: [
        "High-sensitivity troponin is detectable in **at least half of healthy adults**, so \"detectable\" does not mean \"abnormal\". [Standard teaching]",
        "Many raised troponins in medical wards are **not** due to coronary thrombosis. Sepsis, heart failure, CKD, fast AF and pulmonary embolism are common causes. [Standard teaching]",
        "Raised troponin of any cause carries a **worse prognosis**, so it is never \"false\" in a simple sense. It must be explained. [Standard teaching]",
        "Overcalling infarction exposes people to **anticoagulants, dual antiplatelets and angiography** without benefit. Undercalling sends an infarct home. [Standard teaching]",
        "Women have lower normal values. The 2026 definition uses **sex-specific 99th percentile limits** to reduce underdiagnosis in women. [5th UDMI 2026]",
        "In India, many PHCs and small hospitals have only a **qualitative card test** or none. **ECG within 10 minutes** remains the first test for chest pain. [Standard teaching]"
      ]
    },
    {
      heading: "Biology of troponin",
      points: [
        "The troponin complex has three parts: **C** binds calcium, **I** inhibits actin-myosin interaction, **T** attaches to tropomyosin. **Cardiac I and T** differ from skeletal forms; C does not. [Standard teaching]",
        "Most troponin is bound to the filament. A small **cytosolic pool** leaks first, then filament breakdown gives a prolonged rise. [Standard teaching]",
        "Necrosis is not the only cause. **Stretch, supply-demand mismatch, toxins, inflammation** and cell turnover can all release it. [Standard teaching]",
        "**High-sensitivity assays** detect a rise within **1-3 hours** of infarction. Older conventional assays need about **3-6 hours**. [Standard teaching]",
        "Troponin peaks at about **12-24 hours**. **Troponin I** stays raised for about **7-10 days** and **troponin T** for about **10-14 days**. [Standard teaching]",
        "**CK-MB** normalises in 48-72 hours. It was once used for reinfarction, but a fresh **20% rise in serial troponin** now does this better. [Standard teaching]",
        "Skeletal muscle disease can raise **cTnT** more than cTnI. A cTnI test helps in myositis or muscular dystrophy. [Standard teaching]"
      ]
    },
    {
      heading: "Biology of natriuretic peptides",
      points: [
        "Stretched ventricular muscle makes **proBNP**, which splits into active **BNP** and inactive **NT-proBNP** in equal amounts. [Standard teaching]",
        "**BNP** causes natriuresis, diuresis and vasodilatation and opposes the renin-angiotensin-aldosterone system. [Standard teaching]",
        "BNP lasts about **20 minutes** in blood and is cleared by receptors, **neprilysin** and kidney. **NT-proBNP** lasts about **60-120 minutes** and depends more on the kidney. [Standard teaching]",
        "NT-proBNP values are therefore numerically **several times higher** than BNP. **The two are not interchangeable**; follow a patient with the same test. [Standard teaching]",
        "**Sacubitril** blocks neprilysin, so BNP may rise. **NT-proBNP is not a neprilysin substrate** and falls as wall stress falls. [Standard teaching]",
        "In **obesity**, levels are lower because of reduced release and increased clearance. In **HFpEF**, small thick ventricles have less wall stress, so values are lower than in HFrEF. [Standard teaching]",
        "**Atrial fibrillation** raises levels even without heart failure, because the atria also release peptide. [Standard teaching]"
      ]
    },
    {
      heading: "Classification of myocardial infarction, old and new",
      points: [
        "**Primary MI (old type 1)**: a spontaneous acute coronary event, such as plaque rupture, erosion, thrombosis or dissection. [5th UDMI 2026]",
        "**Secondary MI (old type 2)**: an acute illness creates an oxygen **supply-demand imbalance**, for example severe anaemia, shock or fast AF. [5th UDMI 2026]",
        "**Procedure-related MI (old types 4 and 5)**: a complication of coronary intervention or cardiac surgery. [5th UDMI 2026]",
        "Under the older Fourth Definition (2018), **type 3** was cardiac death with ischaemic features before biomarkers could be taken. [Standard teaching]",
        "**MINOCA** has been renamed **myocardial injury with non-obstructive coronary arteries**. It is a **working label** that needs a cause, not a final diagnosis. [5th UDMI 2026]",
        "**Secondary MI against acute non-ischaemic injury**: both have a changing troponin. Only the first has clinical evidence of **ischaemia**. [Standard teaching]",
        "Examiners may still ask types 1-5. Give the 2018 list, then add the 2026 regrouping. [Standard teaching]"
      ]
    },
    {
      heading: "History: the pre-test probability decides the meaning",
      points: [
        "**Time of onset and time of peak pain** are the most useful facts for reading the first sample. Write the clock time. [Standard teaching]",
        "**Typical ischaemia**: pressure, arm or jaw radiation, sweating, effort-related. Diabetics, older people and women may have only **breathlessness, fatigue or epigastric discomfort**. [Standard teaching]",
        "Ask for another trigger: **fever, blood loss, asthma attack, palpitations, high BP, long run, seizure, chest injury**. [Standard teaching]",
        "Ask about **CKD, heart failure, recent MI or stent, chemotherapy and myositis**, which can raise the baseline. [Standard teaching]",
        "For breathlessness ask about **orthopnoea, paroxysmal nocturnal dyspnoea**, ankle swelling and weight gain before ordering a natriuretic peptide. [Standard teaching]",
        "List drugs: **ARNI**, diuretics (lower NT-proBNP by relieving congestion), beta-blockers and cardiotoxic chemotherapy. [Standard teaching]",
        "**Do not order troponin without a question.** In a tired patient with no cardiac features, a slightly raised value causes harm and confusion. [Standard teaching]"
      ]
    },
    {
      heading: "Examination clues that change interpretation",
      points: [
        "**Shock, fever or low oxygen** with a modest troponin rise suggests secondary injury. Treat the illness first. [Standard teaching]",
        "**Raised JVP, third heart sound, basal crackles**: raised troponin and NT-proBNP may both reflect heart failure. [Standard teaching]",
        "**Tachycardia with clear lungs, one swollen leg**: consider **pulmonary embolism**, which raises both markers through right ventricular strain. [Standard teaching]",
        "**Unequal pulses or BP over 20 mmHg between arms**: **aortic dissection** can raise troponin. Do not give thrombolysis. [Standard teaching]",
        "**Pericardial rub** with diffuse ST elevation: myopericarditis. [Standard teaching]",
        "**Pallor**: severe anaemia can cause secondary MI in someone with stable coronary disease. [Standard teaching]",
        "**BMI**: record it beside every natriuretic peptide result, because obesity lowers the value. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis of a raised troponin",
      points: [
        "**Ischaemic, primary**: plaque rupture, erosion, coronary embolism, spontaneous coronary dissection. [Standard teaching]",
        "**Ischaemic, secondary**: tachyarrhythmia, severe hypertension, shock, anaemia, respiratory failure, coronary spasm. [Standard teaching]",
        "**Cardiac, non-ischaemic**: heart failure, **myocarditis**, Takotsubo, cardiomyopathy, amyloid, ablation, cardioversion, contusion. [Standard teaching]",
        "**Systemic**: **sepsis**, CKD, pulmonary embolism, stroke, subarachnoid haemorrhage, burns, **scorpion sting**, chemotherapy, extreme exercise. [Standard teaching]",
        "**Infections common in India**: dengue, leptospirosis, scrub typhus, enteric fever and diphtheria can cause myocarditis. [Standard teaching]",
        "**Analytical false positives**: heterophile antibodies, macrotroponin, fibrin clots and haemolysis. Suspect them when a **stable high value does not fit**; repeat on another assay. [Standard teaching]",
        "**Raised BNP without left heart failure**: AF, pulmonary embolism, pulmonary hypertension, CKD, sepsis, cirrhosis, old age and severe anaemia. [Standard teaching]"
      ]
    },
    {
      heading: "Troponin kits, units and timing",
      points: [
        "Read four things on the report: **T or I, high-sensitivity or conventional, unit, and the kit's own 99th percentile**. [Standard teaching]",
        "**Unit trap**: 1 ng/L equals 1 pg/mL. Thus **0.04 ng/mL equals 40 ng/L**. [Standard teaching]",
        "Examples: **hs-cTnT 14 ng/L** overall; **hs-cTnI (Abbott Architect) 26 ng/L** overall, about 16 in women and 34 in men. **Cut-offs do not transfer between kits.** [Standard teaching]",
        "**High-sensitivity**: sample at **0 and 1 hour or 0 and 2 hours** with a validated pathway; otherwise 0 and 3 hours. [Standard teaching]",
        "**Conventional**: sample at **0 and 6 hours**, and again at 12 hours if suspicion stays high. [Standard teaching]",
        "**Qualitative card**: reads positive only at a fairly high level, often near **0.1 ng/mL (100 ng/L)** or above. A **negative card early in chest pain does not exclude infarction**. [Standard teaching]",
        "Never wait for troponin in **STEMI**. Reperfuse on symptoms and ECG. [Standard teaching]",
        "**One normal hs-troponin** can rule out MI only if it is **very low, the pain began over 3 hours ago** and the ECG is normal. [Standard teaching]"
      ]
    },
    {
      heading: "Reading serial troponins: the 0/1-hour pathway",
      points: [
        "**Roche hs-cTnT, rule out**: under **5 ng/L** at 0 hours if pain began over 3 hours ago, or under **12 ng/L with a 1-hour change under 3**. [Standard teaching]",
        "**Roche hs-cTnT, rule in**: **52 ng/L or more** at 0 hours, or a 1-hour rise of **5 ng/L or more**. [Standard teaching]",
        "**Abbott Architect hs-cTnI, rule out**: under **4 ng/L**, or under 5 with a change under 2. **Rule in**: **64 ng/L or more**, or a change of 6 or more. [Standard teaching]",
        "**Observe zone**: everyone else. Take a **3-hour sample and an echo**. These patients are often older with CKD or known heart disease. [Standard teaching]",
        "\"Rule in\" means **high probability, admit and evaluate**. It is not proof of infarction. [Standard teaching]",
        "Combine with a score such as **HEART**. In one US study the hs-cTnT 0/1-hour pathway missed the 99% safety target in middle-aged and older adults **unless a HEART score was added**. [Standard teaching]",
        "When the first value is already high, use a **relative change over 20%**. When it is near the 99th percentile, use the kit's **absolute change** (a rise of about 50% of the URL is a common rule). [Standard teaching]",
        "A **late presenter** may be on the flat top of the curve. A high stable value with a clear story and ECG change can still be a recent infarct. [Standard teaching]"
      ]
    },
    {
      heading: "Troponin in CKD, sepsis and other special settings",
      points: [
        "**CKD**: levels are often chronically raised from LVH, small-vessel disease and reduced clearance. **Do not dismiss the result as \"just the kidney\"**; look for change. [Standard teaching]",
        "In reduced kidney function, the ESC 0/1-hour pathway stays **safe for ruling out**, but **rule-in is less specific**. Changing the cut-offs did not help. [Standard teaching]",
        "**Dialysis**: compare with the patient's own earlier value. A change over **20%** with symptoms or ECG change suggests acute MI. [Standard teaching]",
        "**Sepsis**: injury results from cytokines, low perfusion, hypoxia and catecholamines. In one cohort it predicted **short-term but not one-year** death. [Standard teaching]",
        "In sepsis, treat infection and perfusion. Give **ACS drugs only** if pain, ECG change or a regional wall-motion defect supports infarction. [Standard teaching]",
        "**Heart failure**: a small stable rise is common. **Pulmonary embolism**: raised troponin marks right ventricular injury and higher risk. [Standard teaching]",
        "**After a marathon or heavy exercise**: a brief rise that falls within **24-48 hours**. **After cardioversion or CPR**: small rises are expected. [Standard teaching]",
        "**Pregnancy**: troponin is not raised by normal pregnancy. A raised value needs a cause such as pre-eclampsia, cardiomyopathy or coronary dissection. [Standard teaching]"
      ]
    },
    {
      heading: "BNP and NT-proBNP cut-offs by setting and age",
      points: [
        "**OPD, possible chronic heart failure**: values under **NT-proBNP 125 pg/mL or BNP 35 pg/mL** make it unlikely. [Standard teaching]",
        "**ESC 2026, OPD, heart failure likely**: NT-proBNP **125 or more under 50 years, 250 or more at 50-74, 500 or more at 75 and over**. [ESC HF 2026]",
        "These age values are **not rule-out limits**. If suspicion is strong, especially in obesity or possible HFpEF, arrange an echo below them. [ESC HF 2026]",
        "**Emergency, rule out decompensated failure**: NT-proBNP under **300** or BNP under **100 pg/mL**. [ESC HF 2026]",
        "**Emergency, failure likely**: NT-proBNP over **450 under 50 years, over 900 at 50-74, over 1800 at 75 and over**. [ESC HF 2026]",
        "**BNP has no agreed age cut-offs**, because data are insufficient. [ESC HF 2026] BNP 100-400 pg/mL is a grey zone in casualty; over 400 makes acute failure likely. [Standard teaching]",
        "An English study of the 2023 age bands found sensitivity of **83-89%** and specificity of **64-78%**. Age bands reduce needless referrals but miss some cases. [HFA cut-off study 2025]",
        "Never mix OPD and emergency limits. **125 is for the clinic; 300 is for casualty.** [Standard teaching]"
      ]
    },
    {
      heading: "What pushes natriuretic peptides up or down",
      points: [
        "**Up**: age, female sex, **AF**, CKD, pulmonary embolism, pulmonary hypertension, sepsis, ACS, anaemia, thyrotoxicosis and cirrhosis. [Standard teaching]",
        "**Down**: **obesity**, flash pulmonary oedema in the first hour, HFpEF, constriction or tamponade, effective diuretics and GDMT. [Standard teaching]",
        "**Obesity correction (HFA 2023)**: lower the NT-proBNP limit by **25% for BMI 30-34.9, 30% for BMI 35-39.9 and 40% for BMI 40 or more**. [HFA cut-off study 2025]",
        "Worked example: age 60, BMI 36. The OPD limit of 250 falls by 30% to **175 pg/mL**, so a value of 190 needs an echo. [Standard teaching]",
        "**CKD**: rule-out still works, but raised values are less specific. For acute breathlessness with eGFR under 60, many use **1200 pg/mL** as the rule-in limit at any age. [Standard teaching]",
        "**ARNI**: BNP roughly **doubled in 18%** of PARADIGM-HF patients by 8-10 weeks. **Use NT-proBNP** for follow-up. Commercial BNP assays differ in how much they rise. [Standard teaching]",
        "If **both** BNP and NT-proBNP rise on ARNI, outlook is worse. Look for worsening failure, not a drug effect. [Standard teaching]",
        "**AF**: an NT-proBNP of 400 may reflect the rhythm alone. Go by symptoms and echo. [Standard teaching]"
      ]
    },
    {
      heading: "OPD management: acting on the result",
      points: [
        "**Current chest pain or pain in the last 12 hours**: do an **ECG within 10 minutes** and send to hospital by **108**. Do not order an outpatient troponin and wait. [Standard teaching]",
        "**Suspected ACS before transfer**: aspirin **300 mg chewed**, sublingual nitrate if systolic BP is over 90 and no recent PDE5 inhibitor, oxygen only if SpO2 is under 90%. [Standard teaching]",
        "**Pain over 72 hours ago, now well, normal ECG**: a single troponin can be useful, with same-day reading and a safety net. [Standard teaching]",
        "**Raised troponin found by chance**: repeat in **1-3 hours** at a hospital, with ECG, creatinine, haemoglobin and echo. [Standard teaching]",
        "**NT-proBNP raised in OPD**: arrange an **echo**. ESC-style practice is to be seen within about **2 weeks if over 2000 pg/mL** and about 6 weeks if lower; NICE uses the same kind of bands. [Standard teaching]",
        "If the patient is congested, **start furosemide 20-40 mg daily** while waiting for the echo. Check kidney function and potassium. [Standard teaching]",
        "**Low NT-proBNP and low suspicion**: look for anaemia, asthma or COPD, obesity, thyroid disease and anxiety. [Standard teaching]",
        "**No natriuretic peptide test available**: go straight to echo if ECG or examination is abnormal. Cost should not delay referral. [Standard teaching]"
      ]
    },
    {
      heading: "IPD and emergency management by mechanism",
      points: [
        "**Primary MI**: ACS pathway with antiplatelets, anticoagulation, high-intensity statin and angiography. See the NSTE-ACS and STEMI topics. [Standard teaching]",
        "**Secondary MI**: **correct the cause**: transfuse severe anaemia, slow fast AF, treat hypoxia, fluids or vasopressor in shock, control BP. Avoid routine dual antiplatelets and heparin. [Standard teaching]",
        "**Acute non-ischaemic injury**: treat sepsis, embolism, myocarditis or heart failure. Repeat the ECG and get an echo. [Standard teaching]",
        "**Chronic injury**: no ACS drugs. Assess heart and kidney disease and **reduce long-term risk**. [Standard teaching]",
        "**Decompensated heart failure**: **furosemide IV 40 mg**, or 1-2 times the usual daily oral dose if already on it. Do not delay for the peptide result. [Standard teaching]",
        "**Trend**: a fall in NT-proBNP of **over 30%** from admission to discharge predicts better outcome. Little fall means residual congestion. [Standard teaching]",
        "**Do not repeat troponin daily** after the diagnosis is clear. Repeat only for new pain or ECG change. [Standard teaching]",
        "**Refer or admit**: changing troponin, ischaemic ECG, haemodynamic instability, or NT-proBNP in the likely range with breathlessness at rest. [Standard teaching]"
      ]
    },
    {
      heading: "Prognosis, latest updates and exam angle",
      points: [
        "Both markers predict death and heart failure in stable people. **Screening healthy adults** with them is still not routine. [Standard teaching]",
        "**Fifth Universal Definition (August 2026)**, by ESC, ACC, AHA and WHF: primary, secondary and procedure-related MI, sex-specific limits and guidance for **low-resource settings**. [5th UDMI 2026]",
        "**ESC heart failure 2026**: adds **age-based OPD NT-proBNP limits** of 125, 250 and 500, and defines HFrEF as LVEF under 50%. [ESC HF 2026]",
        "**Viva**: \"Is every raised troponin an MI?\" No. It is injury; MI needs a rise or fall plus ischaemia. [Standard teaching]",
        "**Viva**: \"Which peptide on ARNI?\" **NT-proBNP**, because sacubitril blocks BNP breakdown. [Standard teaching]",
        "**Mistakes**: no pain-onset time, mixing ng/mL with ng/L, one early sample, using 125 in casualty, and ignoring BMI. [Standard teaching]",
        "**Counselling**: \"The test shows strain on your heart. The next test tells us the reason.\" Do not say \"heart attack\" before the second sample. [Standard teaching]",
        "**Quality tip**: keep the kit insert at the desk, and record **kit, time and unit** with each result. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Injury or infarction?",
      columns: [
        "Pattern",
        "Troponin",
        "Ischaemia evidence",
        "Examples"
      ],
      rows: [
        [
          "Primary MI",
          "Rise or fall, one value over 99th percentile",
          "Yes",
          "Plaque rupture, coronary dissection"
        ],
        [
          "Secondary MI",
          "Rise or fall, one value over 99th percentile",
          "Yes",
          "Severe anaemia, fast AF, shock"
        ],
        [
          "Procedure-related MI",
          "Rise after the procedure",
          "Yes, by set criteria",
          "PCI, bypass surgery"
        ],
        [
          "Acute non-ischaemic injury",
          "Rise or fall",
          "No",
          "Sepsis, myocarditis, pulmonary embolism"
        ],
        [
          "Chronic injury",
          "Raised, change 20% or less",
          "No",
          "CKD, chronic heart failure, LVH"
        ]
      ]
    },
    {
      heading: "Troponin timing and cut-offs",
      columns: [
        "Item",
        "hs-cTnT (Roche)",
        "hs-cTnI (Abbott Architect)",
        "Conventional or card test"
      ],
      rows: [
        [
          "99th percentile (overall)",
          "14 ng/L",
          "26 ng/L",
          "Kit-specific"
        ],
        [
          "Rule out at 0 hours",
          "Under 5 ng/L, pain over 3 hours",
          "Under 4 ng/L, pain over 3 hours",
          "Not possible"
        ],
        [
          "Rule out at 1 hour",
          "Under 12 and change under 3",
          "Under 5 and change under 2",
          "Not possible"
        ],
        [
          "Rule in at 0 hours",
          "52 ng/L or more",
          "64 ng/L or more",
          "Positive with fitting story or ECG"
        ],
        [
          "Rule in by 1-hour change",
          "5 ng/L or more",
          "6 ng/L or more",
          "Not applicable"
        ],
        [
          "Sampling times",
          "0 and 1, 2 or 3 hours",
          "0 and 1, 2 or 3 hours",
          "0 and 6 hours, then 12 if needed"
        ]
      ]
    },
    {
      heading: "Natriuretic peptide cut-offs (pg/mL)",
      columns: [
        "Setting",
        "Age under 50",
        "Age 50-74",
        "Age 75 and over",
        "BNP"
      ],
      rows: [
        [
          "OPD: heart failure unlikely",
          "NT-proBNP under 125",
          "Under 125",
          "Under 125",
          "Under 35"
        ],
        [
          "OPD: heart failure likely (ESC 2026)",
          "125 or more",
          "250 or more",
          "500 or more",
          "35 or more; no age bands"
        ],
        [
          "Emergency: rule out",
          "Under 300",
          "Under 300",
          "Under 300",
          "Under 100"
        ],
        [
          "Emergency: likely",
          "Over 450",
          "Over 900",
          "Over 1800",
          "Over 400"
        ]
      ]
    },
    {
      heading: "Factors that change BNP and NT-proBNP",
      columns: [
        "Factor",
        "Effect",
        "What to do"
      ],
      rows: [
        [
          "Obesity",
          "Lower",
          "Reduce the limit by 25%, 30% or 40% by BMI class"
        ],
        [
          "CKD",
          "Higher, NT-proBNP more",
          "Rule-out still valid; echo to confirm"
        ],
        [
          "Atrial fibrillation",
          "Higher",
          "Rely more on echo"
        ],
        [
          "ARNI",
          "BNP may rise, NT-proBNP falls",
          "Follow NT-proBNP"
        ],
        [
          "Age",
          "Higher",
          "Use age bands"
        ],
        [
          "Flash pulmonary oedema",
          "May be falsely low early",
          "Treat on clinical signs; repeat"
        ],
        [
          "HFpEF",
          "Lower than HFrEF",
          "Echo even if near normal"
        ]
      ]
    },
    {
      heading: "Differential diagnosis: raised troponin without STEMI",
      columns: [
        "Cause",
        "Clue",
        "Confirming test"
      ],
      rows: [
        [
          "NSTEMI",
          "Ischaemic pain, ST depression",
          "Serial troponin, angiography"
        ],
        [
          "Pulmonary embolism",
          "Clear lungs, hypoxia, swollen leg",
          "CT pulmonary angiogram"
        ],
        [
          "Myocarditis",
          "Young, recent fever",
          "Echo, cardiac MRI"
        ],
        [
          "Sepsis",
          "Fever, hypotension, high lactate",
          "Cultures, echo"
        ],
        [
          "Heart failure",
          "Orthopnoea, raised JVP",
          "NT-proBNP, echo"
        ],
        [
          "CKD",
          "Stable raised value",
          "Compare with old result"
        ],
        [
          "Takotsubo",
          "Older woman after stress",
          "Echo, normal coronaries"
        ],
        [
          "Aortic dissection",
          "Tearing pain, unequal pulses",
          "CT aortogram"
        ]
      ]
    },
    {
      heading: "Drug table: first doses once the cause is clear",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Aspirin (suspected ACS)",
          "300 mg chewed once",
          "Then 75 mg daily",
          "Active bleeding, true allergy"
        ],
        [
          "Clopidogrel (ACS)",
          "300 mg oral load; 75 mg if over 75 and thrombolysed",
          "Then 75 mg daily",
          "Bleeding"
        ],
        [
          "Atorvastatin (ACS)",
          "80 mg oral daily",
          "Long term",
          "Myalgia; caution in liver failure"
        ],
        [
          "Enoxaparin (confirmed NSTE-ACS)",
          "1 mg/kg SC 12-hourly",
          "Until revascularised or up to 8 days",
          "Once daily if CrCl under 30; bleeding"
        ],
        [
          "Furosemide (congestion)",
          "40 mg IV, or 20-40 mg oral daily",
          "Titrate to urine and weight",
          "Low potassium, hypotension"
        ],
        [
          "Glyceryl trinitrate (pain or pulmonary oedema)",
          "0.5 mg sublingual",
          "Every 5 minutes, maximum 3",
          "Systolic under 90, PDE5 inhibitor"
        ]
      ]
    }
  ],
  redFlags: [
    "ST elevation or new ischaemic ECG change - act now; do not wait for troponin.",
    "Troponin rising on the second sample with chest pain, breathlessness or sweating.",
    "Raised troponin with systolic BP under 90 mmHg, syncope or ventricular arrhythmia.",
    "Raised troponin with hypoxia and clear lungs - suspect pulmonary embolism.",
    "Tearing chest or back pain with unequal pulses - suspect aortic dissection.",
    "Breathlessness at rest with NT-proBNP in the age-specific likely range.",
    "Negative card troponin within 6 hours of ongoing typical pain - not reassuring; send to hospital."
  ],
  pearls: [
    "**Injury = troponin up. Infarction = change plus ischaemia.**",
    "Troponin tells you **that** the heart is hurt, never **why**.",
    "**0.04 ng/mL is 40 ng/L**: read the unit first.",
    "**125 in clinic, 300 in casualty** for NT-proBNP rule-out.",
    "**OPD: 125, 250, 500. Emergency: 450, 900, 1800.**",
    "On ARNI, choose the peptide with **N** in front: **N**T-proBNP.",
    "**Obesity hides heart failure**; AF and CKD exaggerate it.",
    "In CKD, look at the **change**, not the single value."
  ],
  mcqs: [
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-q1",
      stem: "A 70-year-old on haemodialysis without chest pain has hs-cTnT 62 ng/L, and 63 ng/L three hours later. ECG is unchanged. What is the best label?",
      options: [
        "Primary myocardial infarction",
        "Chronic myocardial injury",
        "Acute non-ischaemic injury",
        "Laboratory error"
      ],
      answer: 1,
      explanation: "The value is above the 99th percentile but stable, and there is no evidence of ischaemia, so this is chronic injury, common in dialysis patients. Infarction and acute injury both require a rise or fall. A consistent repeat argues against laboratory error.",
      difficulty: "easy"
    },
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-q2",
      stem: "A patient with heart failure started sacubitril-valsartan 8 weeks ago and feels better. BNP has risen from 300 to 480 pg/mL. Weight is steady. What is the best interpretation?",
      options: [
        "Treatment failure; stop the drug",
        "New myocardial infarction",
        "Kidney failure",
        "Expected effect of neprilysin inhibition; measure NT-proBNP"
      ],
      answer: 3,
      explanation: "Neprilysin breaks down BNP, so blocking it can raise BNP while the patient improves. NT-proBNP is not a substrate and shows the true trend. Stopping a helpful drug because of a BNP rise is an error, and nothing here suggests infarction or kidney failure.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-q3",
      stem: "A 45-year-old man has had typical chest pain for 2 hours. ECG is normal and a card troponin test is negative at a PHC. What should be done?",
      options: [
        "Give aspirin and transfer for ECG monitoring and serial troponin",
        "Reassure and send home",
        "Repeat the card test after one week",
        "Start pantoprazole and review tomorrow"
      ],
      answer: 0,
      explanation: "Card tests turn positive only at relatively high levels, and two hours is too early. A normal first ECG does not exclude infarction either. He needs aspirin, transfer and serial tests. Reassurance, delay or acid suppression risks missing an evolving infarct.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-q4",
      stem: "A 60-year-old woman with BMI 37 has exertional breathlessness. NT-proBNP in OPD is 190 pg/mL in sinus rhythm. Using the ESC 2026 age limit and the HFA obesity correction, what is the best step?",
      options: [
        "Heart failure excluded; look only for lung disease",
        "Repeat NT-proBNP in one year",
        "Arrange an echocardiogram because 190 is above the corrected limit",
        "Start sacubitril-valsartan today"
      ],
      answer: 2,
      explanation: "The limit at 50-74 years is 250 pg/mL. A 30% reduction for BMI 35-39.9 gives 175 pg/mL, so 190 is raised for her. She needs an echo. Excluding failure ignores the effect of obesity, waiting a year is unsafe, and treatment should follow a diagnosis.",
      difficulty: "hard"
    },
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-q5",
      stem: "A 66-year-old with pneumonia, BP 84/50 and pulse 128 has hs-cTnI rising from 40 to 95 ng/L. There is no chest pain, the ECG shows sinus tachycardia only, and echo shows no regional defect. What is the best management?",
      options: [
        "Fibrinolysis",
        "Loading dose of two antiplatelets and full-dose heparin",
        "Treat sepsis and shock; no routine ACS drugs",
        "Emergency angiography within 2 hours"
      ],
      answer: 2,
      explanation: "Troponin is changing but there is no evidence of ischaemia, so this is acute non-ischaemic injury from sepsis. The treatment is antibiotics, fluids and vasopressors. Fibrinolysis, dual antiplatelets with heparin and emergency angiography add bleeding risk without benefit.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "Differentiate myocardial injury from myocardial infarction. Discuss the timing and interpretation of cardiac troponin, including its interpretation in chronic kidney disease and sepsis.",
      openingLines: [
        "Myocardial injury is a cardiac troponin above the 99th percentile upper reference limit; it is acute if there is a rise or fall.",
        "Myocardial infarction is acute myocardial injury with clinical evidence of ischaemia."
      ],
      answer: [
        {
          heading: "Evidence of ischaemia",
          points: [
            "Symptoms, new ischaemic ECG change, new Q waves, new wall-motion loss or coronary thrombus."
          ]
        },
        {
          heading: "Classification",
          points: [
            "2026 Fifth Definition: primary, secondary and procedure-related.",
            "2018 list: types 1, 2, 3, 4 and 5."
          ]
        },
        {
          heading: "Timing",
          points: [
            "High-sensitivity: 0 and 1, 2 or 3 hours. Conventional: 0 and 6 hours.",
            "Peak 12-24 hours; troponin I raised 7-10 days, troponin T 10-14 days.",
            "Example, hs-cTnT: rule out under 5 ng/L if pain is over 3 hours old; rule in at 52 ng/L or a 1-hour change of 5."
          ]
        },
        {
          heading: "CKD",
          points: [
            "Often chronically raised. Compare with an old value.",
            "Change over 20% with symptoms or ECG change suggests MI.",
            "Rule-out is safe; rule-in is less specific."
          ]
        },
        {
          heading: "Sepsis",
          points: [
            "Caused by cytokines, poor perfusion, hypoxia and catecholamines.",
            "Marks higher short-term mortality.",
            "Treat sepsis; ACS drugs only with evidence of ischaemia."
          ]
        },
        {
          heading: "Other causes and pitfalls",
          points: [
            "Heart failure, pulmonary embolism, myocarditis, stroke and exercise.",
            "Unit errors, early single sample, heterophile antibody."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: raised troponin to injury, infarction and cause",
        "Troponin time curve with CK-MB"
      ],
      markSplit: [
        {
          part: "Definitions and classification",
          marks: 3
        },
        {
          part: "Timing and cut-offs",
          marks: 3
        },
        {
          part: "CKD and sepsis",
          marks: 3
        },
        {
          part: "Pitfalls",
          marks: 1
        }
      ],
      keywords: [
        "99th percentile",
        "rise or fall",
        "ischaemia",
        "secondary MI",
        "chronic injury"
      ]
    },
    {
      id: "cardiovascular-troponin-natriuretic-interpretation-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on BNP and NT-proBNP in the diagnosis of heart failure, with cut-offs and factors affecting interpretation.",
      openingLines: [
        "BNP and NT-proBNP are released from stretched ventricular muscle and reflect wall stress.",
        "Their main strength is ruling heart failure out; a raised value needs an echocardiogram."
      ],
      answer: [
        {
          heading: "Cut-offs",
          points: [
            "OPD: unlikely if NT-proBNP is under 125 or BNP under 35 pg/mL.",
            "ESC 2026 OPD likely: 125, 250 and 500 for under 50, 50-74 and 75 and over.",
            "Emergency: rule out under 300; likely over 450, 900 and 1800."
          ]
        },
        {
          heading: "Falsely high",
          points: [
            "Age, CKD, atrial fibrillation, pulmonary embolism, sepsis."
          ]
        },
        {
          heading: "Falsely low",
          points: [
            "Obesity (lower the limit by 25-40%), HFpEF, early flash pulmonary oedema."
          ]
        },
        {
          heading: "ARNI",
          points: [
            "BNP may rise because neprilysin is blocked; follow NT-proBNP."
          ]
        }
      ],
      mustDraw: [
        "Table: cut-offs by setting and age"
      ],
      markSplit: [
        {
          part: "Physiology",
          marks: 1
        },
        {
          part: "Cut-offs",
          marks: 2
        },
        {
          part: "Factors and ARNI",
          marks: 2
        }
      ],
      keywords: [
        "NT-proBNP",
        "age-specific",
        "obesity",
        "neprilysin"
      ]
    }
  ],
  references: [
    "Fifth Universal Definition of Myocardial Infarction. ESC, ACC, AHA and WHF, 2026",
    "Fourth Universal Definition of Myocardial Infarction, 2018",
    "2026 ESC Guidelines for the management of heart failure. European Heart Journal, 2026",
    "2023 ESC Guidelines for the management of acute coronary syndromes. European Heart Journal, 2023",
    "Age-adjusted natriuretic peptide thresholds for a diagnosis of heart failure in the community: diagnostic accuracy study, 2025",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025",
    "Braunwald's Heart Disease, 12th edition, 2022"
  ]
});

topics.push({
  id: "cardiovascular-young-hypertension",
  title: "Hypertension in Adults Under 40",
  oneLiner: "**Young-onset hypertension** is confirmed hypertension in an adult **under 40 years**; most cases are primary and linked to **obesity, salt, alcohol and drugs**, but **secondary causes are commoner** than in older people, 10-year risk scores **underestimate lifetime risk**, and **pregnancy plans** decide the drug in women.",
  frequency: "core",
  keywords: [
    "young hypertension",
    "hypertension under 40",
    "early-onset hypertension",
    "isolated systolic hypertension of the young",
    "spurious hypertension",
    "central blood pressure",
    "secondary hypertension",
    "primary aldosteronism",
    "obstructive sleep apnoea",
    "oral contraceptive hypertension",
    "NSAID",
    "energy drinks",
    "anabolic steroids",
    "lifetime risk",
    "PREVENT",
    "pre-conception",
    "labetalol",
    "nifedipine",
    "white-coat hypertension"
  ],
  sections: [
    {
      heading: "Definition and epidemiology",
      points: [
        "**Young hypertension** usually means onset at **18-39 years**. The BP cut-offs are the same as for older adults. [Standard teaching]",
        "**ICMR 2026**: diagnose at **140/90 mmHg or more on two clinic visits**, or at one visit if BP is **160/100 or more**. [ICMR STW 2026]",
        "An NFHS-4 analysis found hypertension in **more than 1 in 10 younger Indian adults**. Only about **half knew** and about **one-fifth sought treatment**. [NFHS-4 2015-16]",
        "NFHS-5 put prevalence at **22.6%** in all adults, higher in men (**24.1%**) than women (**21.2%**). [NFHS-5 2019-21]",
        "Many young patients are found by chance: a **job medical, blood donation, contraception visit, dental clinic** or a home device. [Standard teaching]",
        "ESC 2024 suggests checking BP at least **every 3 years under age 40**, and at least **yearly from 40**. [ESC 2024]",
        "The special-groups topic covers age, CKD and diabetes together. This topic gives the **full work-up and treatment decision for a person under 40**. [Standard teaching]"
      ]
    },
    {
      heading: "Causes and risk factors: lifestyle",
      points: [
        "**Obesity**, especially abdominal, is the leading driver. Use Indian limits: overweight from **BMI 23**, obesity from **25**, waist **90 cm in men and 80 cm in women**. [Standard teaching]",
        "**Salt**: packaged snacks, instant noodles, pickle, papad and restaurant food. The goal is under **5 g salt (2 g sodium) a day**. [Standard teaching]",
        "**Alcohol**: regular or binge drinking raises BP in proportion to intake. It is often not volunteered by young patients. [Standard teaching]",
        "**Short sleep, night shifts, stress and inactivity** act through sympathetic drive and weight gain. [Standard teaching]",
        "**Tobacco** in any form raises BP briefly and multiplies vascular risk. Include **vapes, hookah and gutkha** in the question. [Standard teaching]",
        "**Family history**: onset before 60 in a parent makes primary hypertension more likely. It does **not** exclude a secondary cause. [Standard teaching]",
        "**Early life**: low birth weight, prematurity, childhood obesity and childhood kidney infection. [Standard teaching]",
        "**Pregnancy history**: past **pre-eclampsia or gestational hypertension** predicts early chronic hypertension. [Standard teaching]"
      ]
    },
    {
      heading: "Causes: drugs and substances to ask by name",
      points: [
        "**Combined oral contraceptive** and other oestrogen: BP usually falls over weeks to months after stopping. [Standard teaching]",
        "**NSAIDs**, including shop-bought diclofenac and ibuprofen: they retain sodium and blunt ACE inhibitors, ARBs and diuretics. [Standard teaching]",
        "**Decongestants**: pseudoephedrine and phenylephrine in cold tablets; overused xylometazoline nasal drops. [Standard teaching]",
        "**Steroids**: tablets, joint injections, strong skin-lightening creams and unlabelled **\"herbal\" arthritis or asthma powders**. [Standard teaching]",
        "**Gym products**: anabolic steroids, pre-workout stimulants and high-caffeine **energy drinks**. [Standard teaching]",
        "**Psychiatric and neurological drugs**: venlafaxine, methylphenidate, atomoxetine and some migraine drugs. [Standard teaching]",
        "**Illicit stimulants**: cocaine, amphetamine, MDMA. Think of them in sudden severe BP with agitation. [Standard teaching]",
        "**Others**: ciclosporin, tacrolimus, erythropoietin, and **liquorice (mulethi)**, which mimics aldosterone excess with low potassium. [Standard teaching]",
        "Stop or change the culprit when safe, and **recheck in 4-8 weeks** before starting lifelong tablets. [Standard teaching]"
      ]
    },
    {
      heading: "Pathophysiology: why young hypertension looks different",
      points: [
        "**Early primary hypertension** often has **raised cardiac output and fast pulse** from sympathetic drive, with near-normal vascular resistance. Resistance rises later. [Standard teaching]",
        "This gives **diastolic or combined** hypertension in obese adults in their 30s, driven by insulin resistance, sodium retention and renin activity. [Standard teaching]",
        "**Isolated systolic hypertension (ISH) in youth** has two routes: high stroke volume, or **stiffer aorta** than expected for age. [Standard teaching]",
        "In healthy tall young people the pressure wave is **amplified** as it travels to the arm. Brachial systolic can be high while **central aortic pressure is normal**. This is called spurious or pseudo-systolic hypertension. [Standard teaching]",
        "This differs from ISH in older people, in whom a **stiff aorta** raises central pressure and lowers diastolic. [Standard teaching]",
        "**Obesity** adds leptin-driven sympathetic activity, kidney compression by fat, and aldosterone release. [Standard teaching]",
        "**Long exposure matters**: a small rise carried for 40 years thickens the ventricle and damages kidney and brain vessels, even when 10-year risk looks low. [Standard teaching]"
      ]
    },
    {
      heading: "Classification and thresholds",
      points: [
        "**ESC 2024**: non-elevated under **120/70**, elevated **120-139/70-89**, hypertension **140/90 or more**. [Standard teaching]",
        "**AHA/ACC 2025**: stage 1 is **130-139 or 80-89**; stage 2 is **140/90 or more**. [AHA/ACC 2025]",
        "India uses **140/90** to diagnose. State which system you are using in an answer. [Standard teaching]",
        "**Home BP 135/85 or more**, daytime ambulatory **135/85 or more**, or 24-hour ambulatory **130/80 or more** confirms hypertension. [Standard teaching]",
        "**ISH of the young**: systolic **140 or more with diastolic under 90** in a young adult. [Standard teaching]",
        "**White-coat hypertension**: high in clinic, normal at home. **Masked hypertension**: normal in clinic, high at home; suspect it in smokers, heavy drinkers and shift workers. [Standard teaching]",
        "**By cause**: primary, drug or lifestyle induced, and secondary. Secondary disease was estimated at **15-30%** in hypertensive young adults in one 2025 commentary. [Rev Esp Cardiol 2025]"
      ]
    },
    {
      heading: "History in the OPD",
      points: [
        "Most have **no symptoms**. Do not ask only about headache. [Standard teaching]",
        "**Confirm the reading**: caffeine, exercise, smoking, pain, full bladder, anxiety and wrong cuff size. A large arm needs a **large cuff**. [Standard teaching]",
        "**Secondary clues**: cramps or weakness (aldosteronism), spells of headache, sweating and palpitations (phaeochromocytoma), snoring and sleepiness (OSA), frothy urine or childhood swelling (kidney). [Standard teaching]",
        "**Women**: last period, contraception, **plan for pregnancy**, past pre-eclampsia, irregular periods and hirsutism (PCOS or Cushing). [Standard teaching]",
        "**Men**: gym supplements, alcohol, energy drinks and **erectile dysfunction**, which may be blamed on tablets later. [Standard teaching]",
        "**Family**: early stroke, kidney failure, polycystic kidneys, sudden death, adrenal or thyroid tumours. [Standard teaching]",
        "**Work and money**: driver, soldier, shift worker, no regular meals, unable to buy tablets. These decide adherence. [Standard teaching]",
        "**Mood**: anxiety about a lifelong label is common. Ask, and correct the myth that starting tablets makes the body \"addicted\". [Standard teaching]"
      ]
    },
    {
      heading: "Examination",
      points: [
        "Take **three readings, one minute apart**, seated and rested, and average the last two. Measure **both arms** at the first visit. [Standard teaching]",
        "Measure **one leg BP** if arm BP is high in anyone under 40. Leg systolic **lower than the arm** or **radio-femoral delay** suggests **coarctation**. [Standard teaching]",
        "**Unequal arm pulses, subclavian or carotid bruit** in a young woman: **Takayasu arteritis**. [Standard teaching]",
        "**Abdominal bruit**: renal artery stenosis, usually **fibromuscular dysplasia** in young women and Takayasu arteritis in Indian patients. [Standard teaching]",
        "**Bilateral flank masses**: polycystic kidney disease. [Standard teaching]",
        "**Cushing features** that discriminate: easy bruising, wide purple striae, proximal weakness. Simple obesity does not cause these. [Standard teaching]",
        "**OSA**: neck over **40 cm**, crowded throat, sleepiness. **Thyroid**: goitre, tremor, slow reflexes. [Standard teaching]",
        "**Fundus and heart**: haemorrhages, cotton-wool spots, papilloedema or a heaving apex show that the BP is real and long-standing. [Standard teaching]"
      ]
    },
    {
      heading: "Differential diagnosis: is it real, and what drives it?",
      points: [
        "**White-coat effect**: anxious, organ tests normal, home average under 135/85. [Standard teaching]",
        "**Spurious ISH**: tall, thin, active, often male and a non-smoker; diastolic low, slow pulse, home BP normal or near normal. [Standard teaching]",
        "**True ISH**: overweight, smoker or fast pulse, home systolic high, albuminuria or LVH. [Standard teaching]",
        "**Primary hypertension**: gradual, family history, raised BMI, normal potassium and urine. [Standard teaching]",
        "**Drug or substance induced**: recent onset, clear exposure, improves after stopping. [Standard teaching]",
        "**Secondary**: sudden, severe or resistant BP, **low potassium**, abnormal urine, bruit or paroxysms. [Standard teaching]",
        "**Hyperthyroidism, anaemia, aortic regurgitation, fever and pregnancy**: wide pulse pressure from high output, mistaken for ISH. [Standard teaching]"
      ]
    },
    {
      heading: "Investigations: for everyone under 40",
      points: [
        "**Confirm first** with 7-day home BP or 24-hour ambulatory BP, unless BP is severe or organs are damaged. [Standard teaching]",
        "**Basic set**: urine dipstick and **urine albumin-creatinine ratio**, creatinine with eGFR, **sodium and potassium**, HbA1c, lipids, TSH, ECG. Add a **pregnancy test** when relevant. [Standard teaching]",
        "**ESC 2024 advises screening for secondary causes when hypertension is diagnosed before 40**. In an **obese** young adult, start with **sleep apnoea**. [ESC 2024]",
        "**Aldosterone-renin ratio**: now offered widely in confirmed hypertension, and most useful with low potassium, resistant BP or a strong family history. [ESC 2024]",
        "**Renal ultrasound**: reasonable in all under 40, since kidney disease is a common cause. Add **renal Doppler or CT angiography** if there is a bruit or a creatinine rise on a RAS blocker. [Standard teaching]",
        "**Echo**: if ECG shows LVH, there is a murmur or arm-leg difference, or treatment is uncertain in ISH. [Standard teaching]",
        "**Do not send catecholamines or cortisol to everyone.** Order **plasma metanephrines** for spells and an **overnight 1 mg dexamethasone test** for Cushing features. [Standard teaching]",
        "**Central BP or pulse wave analysis** can separate spurious from true ISH, but it is rarely available and not essential. [Standard teaching]"
      ]
    },
    {
      heading: "When to hunt harder for a secondary cause",
      points: [
        "**Age under 30** without obesity or family history. [Standard teaching]",
        "**BP 160/100 or more** at first diagnosis, sudden onset, or **180/110 or more with organ damage**. [Standard teaching]",
        "**Potassium under 3.5 mmol/L** without a diuretic, or a marked fall on a low dose. [Standard teaching]",
        "**Raised creatinine, proteinuria or haematuria.** Think of glomerulonephritis, reflux nephropathy and polycystic kidneys. [Standard teaching]",
        "**BP above goal on three drugs**, including a diuretic, with good adherence. [Standard teaching]",
        "**Creatinine rise over 30%** after an ACE inhibitor or ARB: suspect bilateral renal artery stenosis. [Standard teaching]",
        "**Bruit, pulse difference, radio-femoral delay, paroxysms, cushingoid signs, or a pregnancy with severe early hypertension.** [Standard teaching]",
        "Send these patients to a physician or hypertension clinic. For each disease in detail, see the Secondary and Resistant Hypertension topic. [Standard teaching]"
      ]
    },
    {
      heading: "OPD treatment: lifestyle and when to start drugs",
      points: [
        "**Everyone** starts lifestyle change on day one. Each **kilogram lost lowers systolic BP by about 1 mmHg**; salt reduction and a DASH-style diet add about 5 mmHg or more each. [Standard teaching]",
        "**150 minutes a week** of brisk activity plus **2-3 strength sessions**. Avoid heavy breath-holding lifts until BP is controlled. [Standard teaching]",
        "**BP 140/90 or more, confirmed**: ICMR and ESC support drug treatment at any adult age. In low-risk grade 1, a short **3-month lifestyle trial** is a fair shared choice. [Standard teaching]",
        "**BP 160/100 or more, organ damage, diabetes, CKD or cardiovascular disease**: start drugs **now**, with lifestyle change. [Standard teaching]",
        "**NICE**: under 40 with grade 1 and no organ damage, **consider specialist evaluation**. It states that 10-year scores may **underestimate lifetime risk** and that trial evidence on a threshold is lacking. [NICE NG136]",
        "**AHA/ACC 2025**: at 130-139/80-89 with 10-year **PREVENT risk under 7.5%**, add a drug if BP is still 130/80 or more after **3-6 months** of lifestyle change. [AHA/ACC 2025]",
        "**PREVENT** also gives a **30-year risk** from age 30 to 59, which helps explain to a young person why treatment matters. [Standard teaching]",
        "**Targets, ICMR 2026**: under **140/90**; under **130/80** with diabetes, CKD or cardiovascular disease if tolerated. [ICMR STW 2026]",
        "ESC 2024 aims lower, at systolic **120-129** if tolerated. Young adults usually tolerate this. [Standard teaching]"
      ]
    },
    {
      heading: "OPD treatment: isolated systolic hypertension of the young",
      points: [
        "**Step 1**: repeat with the correct cuff, then do **home or ambulatory BP**. [Standard teaching]",
        "**Step 2**: look for anaemia, thyrotoxicosis, aortic regurgitation, coarctation, stimulants and pregnancy. [Standard teaching]",
        "**Step 3**: check for **organ damage**: albuminuria, LVH on ECG or echo, fundus. [Standard teaching]",
        "**Out-of-office BP normal, no organ damage, low risk**: lifestyle advice, **no tablets**, home BP every 6 months and clinic review yearly. [Standard teaching]",
        "**Out-of-office BP high, or organ damage, smoking, obesity or diabetes**: treat as true hypertension. [Standard teaching]",
        "It is not harmless as a group. Over **31 years**, ISH at a younger age carried higher cardiovascular mortality: hazard ratio **1.23 in men and 1.55 in women**. [Yano 2015]",
        "The authors could **not** say whether drugs help this group, because it was an observational study. [Yano 2015]",
        "In a viva say: \"I will not dismiss it, and I will not treat a single arm reading.\" [Standard teaching]"
      ]
    },
    {
      heading: "Drug choice in men and in women not planning pregnancy",
      points: [
        "**ACE inhibitor or ARB** is a good first choice, since renin is often high: **telmisartan 40 mg**, losartan 50 mg or enalapril 5 mg daily. [Standard teaching]",
        "**Add amlodipine 5 mg** early. ICMR 2026 accepts a **two-drug start from different classes** for most adults. [ICMR STW 2026]",
        "**Third drug**: chlorthalidone 12.5 mg or indapamide SR 1.5 mg. Watch potassium, glucose and urate. [Standard teaching]",
        "**Beta-blockers are not first line**, unless there is migraine, angina, thyrotoxicosis, AF or a fast symptomatic pulse. [Standard teaching]",
        "**Never combine an ACE inhibitor with an ARB.** [Standard teaching]",
        "Check **creatinine and potassium 1-2 weeks** after starting a RAS blocker. Accept a creatinine rise up to 30%. [Standard teaching]",
        "**Any woman who could become pregnant** needs reliable contraception **recorded in the notes** before a RAS blocker is prescribed. Otherwise choose nifedipine ER or labetalol. [Standard teaching]",
        "**Once daily, single pill, cheap generic, same time each day** gives the best chance of adherence. Review monthly until controlled. [Standard teaching]"
      ]
    },
    {
      heading: "Women: contraception, planning pregnancy and after delivery",
      points: [
        "**Contraception**: avoid **combined pill, patch and ring** in hypertension. **Copper or levonorgestrel IUD, implant or progestogen-only pill** are suitable. Avoid DMPA if BP is 160/100 or more. [Standard teaching]",
        "**At the pre-conception visit**: confirm the diagnosis, look for a secondary cause, check urine albumin and creatinine, control weight and glucose, and start **folic acid**. [Standard teaching]",
        "**Stop ACE inhibitor, ARB, spironolactone and statin** before conception or at the first missed period. RAS blockers cause **oligohydramnios, fetal kidney failure and skull defects**. [Standard teaching]",
        "An accidental early exposure is **not** by itself a reason to end the pregnancy. Change the drug and arrange a detailed scan. [Standard teaching]",
        "**Change to**: **labetalol 100 mg twice daily** (up to 2400 mg a day), **nifedipine ER 30-60 mg daily**, or **methyldopa 250 mg two or three times daily**. [Standard teaching]",
        "In pregnancy with chronic hypertension, **treat when BP is 140/90 or more**. [AHA/ACC 2025]",
        "Counsel about **low-dose aspirin** to reduce pre-eclampsia (81 mg in the USA). Indian tablets are **75 or 150 mg**, started at 12-16 weeks. [AHA/ACC 2025]",
        "**After delivery**: BP peaks at **days 3-6**. Nifedipine, labetalol and **enalapril** suit breastfeeding. Methyldopa is best changed because of low mood. [Standard teaching]"
      ]
    },
    {
      heading: "Emergency, complications, referral and follow-up",
      points: [
        "**BP 180/110-120 or more with** headache and vomiting, visual loss, confusion, chest pain, breathlessness or haematuria: **hypertensive emergency**; admit. [Standard teaching]",
        "Lower mean BP by **no more than 25% in the first hour** with IV labetalol 20 mg boluses or nicardipine 5 mg/hour. Dissection and eclampsia need faster, specific targets. [Standard teaching]",
        "In stimulant toxicity give a **benzodiazepine first** and avoid a beta-blocker alone. In suspected phaeochromocytoma give an **alpha-blocker first**. [Standard teaching]",
        "**Malignant hypertension** in a young adult often hides **IgA nephropathy, renal artery disease or stopped medicines**. [Standard teaching]",
        "**Long-term harm**: LVH, heart failure, stroke in the 40s, CKD, pregnancy complications and later cognitive decline. [Standard teaching]",
        "**Refer** for the clues listed above, pregnancy or its planning on RAS blockers, BP above goal on three drugs, or doubt about ISH. [Standard teaching]",
        "**Follow-up**: every 2-4 weeks until controlled, then every 3-6 months. Yearly creatinine, potassium, urine albumin, glucose, lipids and weight. [Standard teaching]",
        "If BP stays normal for a year after major weight loss or after removing the cause, a **supervised step-down** can be tried. [Standard teaching]"
      ]
    },
    {
      heading: "Prevention, latest updates and exam angle",
      points: [
        "**Counselling line**: \"You feel well, and that is the best time to protect your brain, heart and kidneys.\" [Standard teaching]",
        "**Family approach**: check parents and siblings, change the household salt and oil, and cook one meal for all. [Standard teaching]",
        "**Programme**: opportunistic screening under NP-NCD centres on **age 30 and over**, so clinics must actively look for younger patients. **Ayushman Arogya Mandirs** give tests and tablets free. [Standard teaching]",
        "**ESC 2024**: screening for secondary causes under 40, with sleep apnoea first in the obese, and wider use of aldosterone-renin ratio. [ESC 2024]",
        "**AHA/ACC 2025**: PREVENT replaces the older risk equations, and drugs follow after 3-6 months if low-risk stage 1 does not settle. [AHA/ACC 2025]",
        "**ICMR May 2026**: two visits, or one visit at 160/100 or more, and combination therapy can be the default start. [ICMR STW 2026]",
        "**NICE**: the February 2026 review added healthy-living advice for people with raised BP who are **not yet hypertensive**. [NICE NG136 2026]",
        "**Common mistakes**: diagnosing from one job medical, missing the pill or NSAID, no leg pulse, and an ARB for a woman planning pregnancy. [Standard teaching]"
      ]
    }
  ],
  tables: [
    {
      heading: "Who needs drugs? Decision by BP and risk",
      columns: [
        "Confirmed BP and setting",
        "First action",
        "Drug timing"
      ],
      rows: [
        [
          "120-139/70-89, no risk factors",
          "Lifestyle; repeat yearly",
          "None in Indian practice"
        ],
        [
          "130-139/80-89, low PREVENT risk (AHA/ACC 2025)",
          "Lifestyle 3-6 months",
          "Add a drug if still 130/80 or more"
        ],
        [
          "140-159/90-99, no organ damage",
          "Lifestyle; look for causes",
          "Now, or after a trial of up to 3 months"
        ],
        [
          "160/100 or more",
          "Search for a secondary cause",
          "Start now, usually two drugs"
        ],
        [
          "Any hypertension with organ damage, diabetes, CKD or CVD",
          "Full work-up",
          "Start now"
        ],
        [
          "ISH, normal home BP, no organ damage",
          "Lifestyle; home BP every 6 months",
          "None"
        ],
        [
          "180/110 or more with acute organ symptoms",
          "Admit",
          "IV treatment"
        ]
      ]
    },
    {
      heading: "Drug table: adults under 40",
      columns: [
        "Drug",
        "Dose and route",
        "Duration / titration",
        "Key adverse effects / contraindications"
      ],
      rows: [
        [
          "Telmisartan",
          "40-80 mg oral once daily",
          "Review at 2-4 weeks",
          "High potassium; never in pregnancy"
        ],
        [
          "Enalapril",
          "5-20 mg oral daily",
          "Review at 2-4 weeks",
          "Cough, angioedema; never in pregnancy; allowed in breastfeeding"
        ],
        [
          "Amlodipine",
          "5-10 mg oral once daily",
          "Review at 2-4 weeks",
          "Ankle oedema"
        ],
        [
          "Chlorthalidone",
          "12.5-25 mg oral once daily",
          "Third drug",
          "Low potassium and sodium, gout"
        ],
        [
          "Labetalol",
          "100-200 mg oral twice daily, maximum 2400 mg a day",
          "Pregnancy or planning",
          "Asthma, heart block, postural fall"
        ],
        [
          "Nifedipine ER",
          "30-60 mg oral daily, maximum 120 mg",
          "Pregnancy or planning",
          "Headache, oedema"
        ],
        [
          "Methyldopa",
          "250 mg oral 2-3 times daily, maximum 3 g a day",
          "Pregnancy",
          "Drowsiness, low mood, hepatitis"
        ],
        [
          "Spironolactone",
          "25-50 mg oral daily",
          "Aldosteronism or fourth drug",
          "High potassium, gynaecomastia; not in pregnancy"
        ]
      ]
    },
    {
      heading: "Secondary cause: clue and first test",
      columns: [
        "Cause",
        "Clue in a young adult",
        "First test"
      ],
      rows: [
        [
          "Kidney disease",
          "Frothy urine, childhood swelling",
          "Urine albumin, creatinine, ultrasound"
        ],
        [
          "Primary aldosteronism",
          "Low potassium, resistant BP",
          "Aldosterone-renin ratio"
        ],
        [
          "Obstructive sleep apnoea",
          "Obese, snoring, sleepy",
          "STOP-Bang, sleep study"
        ],
        [
          "Fibromuscular dysplasia",
          "Woman 20-50, bruit, headache",
          "CT or MR renal angiography"
        ],
        [
          "Takayasu arteritis",
          "Weak arm pulse, raised ESR",
          "CT or MR aortography"
        ],
        [
          "Coarctation",
          "Radio-femoral delay",
          "Arm-leg BP, echo"
        ],
        [
          "Phaeochromocytoma",
          "Headache, sweating, palpitations in spells",
          "Plasma or urine metanephrines"
        ],
        [
          "Cushing syndrome",
          "Bruising, purple striae, weak thighs",
          "1 mg overnight dexamethasone test"
        ],
        [
          "Thyroid disease",
          "Tremor or slow reflexes",
          "TSH"
        ]
      ]
    },
    {
      heading: "Isolated systolic hypertension: young versus older",
      columns: [
        "Feature",
        "Spurious ISH of the young",
        "True ISH of the young",
        "ISH of older people"
      ],
      rows: [
        [
          "Typical person",
          "Tall, thin, active",
          "Overweight, smoker, fast pulse",
          "Over 60 years"
        ],
        [
          "Mechanism",
          "Wave amplified on the way to the arm",
          "High stroke volume or early stiffness",
          "Stiff aorta"
        ],
        [
          "Central pressure",
          "Normal",
          "High",
          "High"
        ],
        [
          "Home BP",
          "Normal or near normal",
          "High",
          "High"
        ],
        [
          "Organ damage",
          "Absent",
          "May be present",
          "Common"
        ],
        [
          "Treatment",
          "Lifestyle and review",
          "Lifestyle and drugs",
          "Drugs, start low"
        ]
      ]
    },
    {
      heading: "Substances that raise BP",
      columns: [
        "Group",
        "Examples",
        "What to do"
      ],
      rows: [
        [
          "Hormones",
          "Combined pill, steroids, anabolic steroids",
          "Change to non-oestrogen contraception; taper steroids"
        ],
        [
          "Pain and cold remedies",
          "Diclofenac, ibuprofen, pseudoephedrine",
          "Paracetamol, saline nasal drops"
        ],
        [
          "Stimulants",
          "Energy drinks, cocaine, methylphenidate",
          "Stop or review with the prescriber"
        ],
        [
          "Mental health drugs",
          "Venlafaxine",
          "Lower dose or change to an SSRI"
        ],
        [
          "Immune drugs",
          "Ciclosporin, tacrolimus",
          "Specialist review; amlodipine"
        ],
        [
          "Traditional products",
          "Liquorice, unlabelled powders",
          "Stop; check potassium"
        ]
      ]
    }
  ],
  redFlags: [
    "BP 180/110 mmHg or more with headache and vomiting, visual loss, confusion, chest pain or breathlessness.",
    "Flame haemorrhages, cotton-wool spots or papilloedema at any age.",
    "Pregnant or recently delivered woman with BP 160/110 mmHg or more - treat within 30-60 minutes.",
    "Potassium under 3.0 mmol/L, or muscle weakness, with hypertension.",
    "Haematuria, heavy proteinuria or rising creatinine in a young hypertensive.",
    "Unequal pulses, radio-femoral delay, or tearing chest or back pain.",
    "Spells of headache, sweating and palpitations with very high BP - no beta-blocker alone.",
    "A positive pregnancy test while on an ACE inhibitor, ARB or spironolactone."
  ],
  pearls: [
    "Under 40, ask four Ps: **Pill, Painkillers, Powders and Pregnancy plans**.",
    "**Every young hypertensive deserves a femoral pulse and a potassium.**",
    "Obese and under 40: look for **sleep apnoea first**.",
    "ISH in a tall thin youth: **trust the home BP**, not one arm reading.",
    "**10-year risk is low, lifetime risk is high**: do not be falsely reassured.",
    "**No RAS blocker without a contraception note.**",
    "Pregnancy-safe trio: **\"Lovely New Mother\"** - Labetalol, Nifedipine, Methyldopa.",
    "Normal potassium does **not** exclude primary aldosteronism."
  ],
  mcqs: [
    {
      id: "cardiovascular-young-hypertension-q1",
      stem: "A 29-year-old teacher with BP 150/96 mmHg takes telmisartan and now wants to conceive. What is the best plan?",
      options: [
        "Continue telmisartan until 12 weeks of pregnancy",
        "Change to enalapril",
        "Change to labetalol or extended-release nifedipine before conception",
        "Stop all treatment until delivery"
      ],
      answer: 2,
      explanation: "RAS blockers can cause fetal kidney failure and oligohydramnios, so she should change before conception to labetalol, nifedipine ER or methyldopa. Enalapril is also a RAS blocker. Stopping all treatment leaves BP above 140/90, the level at which treatment is advised.",
      difficulty: "easy"
    },
    {
      id: "cardiovascular-young-hypertension-q2",
      stem: "A tall, thin 21-year-old athlete has clinic BP 146/72 mmHg. Home BP averages 122/70 mmHg. ECG, urine albumin and femoral pulses are normal. What next?",
      options: [
        "Lifestyle advice and periodic home BP review, without drugs",
        "Start amlodipine 5 mg",
        "Start atenolol 50 mg",
        "Urgent renal angiography"
      ],
      answer: 0,
      explanation: "Normal home BP with no organ damage in a tall thin youth fits amplified brachial pressure or white-coat effect, so he needs advice and review. Drugs are not indicated by one clinic reading, and angiography needs a clue such as a bruit or kidney impairment.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-young-hypertension-q3",
      stem: "A 36-year-old obese man snores and is sleepy. BP is 154/98 mmHg, potassium 4.1 mmol/L, urine normal. According to ESC 2024 advice, which secondary cause should be assessed first?",
      options: [
        "Phaeochromocytoma",
        "Coarctation of the aorta",
        "Cushing syndrome",
        "Obstructive sleep apnoea"
      ],
      answer: 3,
      explanation: "For obese young adults the first step is to evaluate sleep apnoea, and he has typical symptoms. Phaeochromocytoma needs spells, coarctation needs a pulse or leg BP difference, and Cushing syndrome needs bruising, purple striae or proximal weakness.",
      difficulty: "moderate"
    },
    {
      id: "cardiovascular-young-hypertension-q4",
      stem: "A 33-year-old woman has BP 168/104 mmHg, potassium 3.0 mmol/L without any drug, and normal creatinine. Which is the best next test?",
      options: [
        "Serum uric acid",
        "Aldosterone-renin ratio",
        "Urinary VMA once",
        "Exercise stress test"
      ],
      answer: 1,
      explanation: "Hypertension with unprovoked low potassium suggests primary aldosteronism, and the aldosterone-renin ratio is the screening test, ideally after potassium is corrected. Uric acid and stress testing do not find the cause, and VMA is a less sensitive test for a tumour she has no symptoms of.",
      difficulty: "hard"
    },
    {
      id: "cardiovascular-young-hypertension-q5",
      stem: "A 34-year-old man has confirmed BP 136/86 mmHg, no diabetes, CKD or organ damage, and 10-year PREVENT risk of 1.5%. What does AHA/ACC 2025 advise?",
      options: [
        "Start two drugs today",
        "Lifestyle change for 3-6 months, then add a drug if BP is still 130/80 or more",
        "No action because the 10-year risk is low",
        "Refer for renal denervation"
      ],
      answer: 1,
      explanation: "He has stage 1 hypertension with PREVENT risk under 7.5%, so lifestyle comes first, with a drug if BP stays at or above 130/80 after 3-6 months. Two drugs suit stage 2. Ignoring him overlooks lifetime risk, and denervation is for selected resistant cases.",
      difficulty: "hard"
    }
  ],
  theory: [
    {
      id: "cardiovascular-young-hypertension-t1",
      paper: "I",
      kind: "long",
      marks: 10,
      minutes: 18,
      frequency: "common",
      question: "A 32-year-old man has BP 156/100 mmHg at a job medical examination. Discuss your evaluation, when you would suspect secondary hypertension, and your management plan.",
      openingLines: [
        "Hypertension under 40 must first be confirmed, then examined for lifestyle, drug and secondary causes.",
        "Most cases are primary, but secondary causes are commoner than in older adults and 10-year risk scores underestimate lifetime risk."
      ],
      answer: [
        {
          heading: "Confirm",
          points: [
            "Correct cuff, three readings, both arms.",
            "Second visit plus home BP (135/85 or more) or ambulatory BP."
          ]
        },
        {
          heading: "History and examination",
          points: [
            "Salt, alcohol, sleep, NSAIDs, steroids, gym products, stimulants.",
            "Snoring, cramps, spells, frothy urine and family history.",
            "BMI, waist, femoral pulses, leg BP, bruits, fundus."
          ]
        },
        {
          heading: "Investigations",
          points: [
            "Urine albumin-creatinine ratio, creatinine, potassium, HbA1c, lipids, TSH, ECG.",
            "Renal ultrasound and aldosterone-renin ratio; sleep study if obese and snoring."
          ]
        },
        {
          heading: "Suspect secondary disease if",
          points: [
            "Under 30 without risk factors, BP 160/100 or more, sudden onset.",
            "Potassium under 3.5, abnormal urine, bruit, pulse delay, paroxysms.",
            "Uncontrolled on three drugs or creatinine rise over 30% on a RAS blocker."
          ]
        },
        {
          heading: "Management",
          points: [
            "Lifestyle: salt under 5 g, weight loss, 150 minutes of exercise, limit alcohol.",
            "His diastolic of 100 mmHg is grade 2, so once confirmed start drugs now: telmisartan 40 mg plus amlodipine 5 mg.",
            "A 3-month lifestyle trial alone suits only low-risk grade 1 (140-159/90-99).",
            "Target under 140/90 (ICMR); systolic 120-129 if tolerated (ESC)."
          ]
        },
        {
          heading: "Follow-up",
          points: [
            "Every 2-4 weeks until controlled, then 3-6 monthly.",
            "Potassium and creatinine 1-2 weeks after the RAS blocker.",
            "Screen the family and discuss lifetime risk."
          ]
        }
      ],
      mustDraw: [
        "Flow chart: BP raised under 40",
        "Table: secondary cause, clue and test"
      ],
      markSplit: [
        {
          part: "Confirmation and assessment",
          marks: 3
        },
        {
          part: "Secondary causes",
          marks: 3
        },
        {
          part: "Management",
          marks: 3
        },
        {
          part: "Follow-up",
          marks: 1
        }
      ],
      keywords: [
        "home BP",
        "under 40",
        "secondary hypertension",
        "potassium",
        "lifetime risk"
      ]
    },
    {
      id: "cardiovascular-young-hypertension-t2",
      paper: "I",
      kind: "short-note",
      marks: 5,
      minutes: 9,
      frequency: "common",
      question: "Write a short note on the management of a hypertensive woman planning pregnancy.",
      openingLines: [
        "Pre-conception care aims to control BP with safe drugs, find secondary disease and reduce the risk of pre-eclampsia.",
        "ACE inhibitors, ARBs and spironolactone must be stopped before conception or as soon as pregnancy is recognised."
      ],
      answer: [
        {
          heading: "Assess",
          points: [
            "Confirm BP; check urine albumin, creatinine, potassium, glucose and ECG.",
            "Look for a secondary cause and past pre-eclampsia."
          ]
        },
        {
          heading: "Change drugs",
          points: [
            "Labetalol 100 mg twice daily, nifedipine ER 30-60 mg daily or methyldopa 250 mg two or three times daily.",
            "Use contraception until BP is controlled on a safe drug."
          ]
        },
        {
          heading: "Prepare",
          points: [
            "Folic acid, weight, salt and tobacco advice.",
            "Low-dose aspirin from 12-16 weeks."
          ]
        },
        {
          heading: "During and after pregnancy",
          points: [
            "Treat at 140/90 or more; urgent care at 160/110 or more.",
            "BP peaks on days 3-6 after delivery; enalapril is allowed in breastfeeding."
          ]
        }
      ],
      mustDraw: [
        "Table: antihypertensives to stop and to use"
      ],
      markSplit: [
        {
          part: "Assessment",
          marks: 1
        },
        {
          part: "Drug change",
          marks: 2
        },
        {
          part: "Preparation and aspirin",
          marks: 1
        },
        {
          part: "Follow-through",
          marks: 1
        }
      ],
      keywords: [
        "pre-conception",
        "labetalol",
        "nifedipine",
        "aspirin",
        "RAS blocker"
      ]
    }
  ],
  references: [
    "2024 ESC Guidelines for the management of elevated blood pressure and hypertension. European Heart Journal, 2024",
    "2025 AHA/ACC multisociety Guideline for the Prevention, Detection, Evaluation and Management of High Blood Pressure in Adults, 2025",
    "ICMR Standard Treatment Workflow: Hypertension in Adults, May 2026",
    "NICE guideline NG136: Hypertension in adults: diagnosis and management",
    "Yano Y et al. Isolated systolic hypertension in young and middle-aged adults and 31-year risk for cardiovascular mortality. JACC, 2015",
    "Harrison's Principles of Internal Medicine, 22nd edition, 2025"
  ]
});

export default topics;
