import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "cardiovascular-heart-murmur-approach": {
    checked: "2026-10",
    updated: [
      "ACC/AHA 2020 valvular heart disease guideline: list of murmurs that need echocardiography and those that do not.",
      "ESC/EACTS 2025 valvular heart disease guideline: severity cut-offs, echo surveillance intervals, earlier intervention in asymptomatic severe AS.",
      "ESC 2023 endocarditis guideline: prophylaxis only in high-risk patients (prosthetic and transcatheter valves, prior IE, cyanotic CHD).",
      "AHA 2021 statement: clindamycin no longer recommended for dental prophylaxis; macrolide or doxycycline for penicillin allergy.",
      "2023 Duke-ISCVID criteria for a murmur with fever.",
      "WHF 2023 echocardiographic criteria for RHD and handheld echo screening; RBSK referral pathway for children.",
    ],
    master: {
      heading: "Master revision table - Approach to a heart murmur",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Audible vibration from **turbulent flow** (Reynolds number over about 2000); a sign, not a diagnosis; innocent (normal heart) versus pathological (lesion)."],
        ["Burden", "Innocent murmurs in **up to two-thirds of children**; aortic sclerosis in 25-30% over 65; CHD 8-9/1000 births; **RHD** the leading pathological cause in young Indians."],
        ["Innocent murmurs", "**Still's** (vibratory, LLSB, 2-7 y), pulmonary flow, **venous hum** (continuous, gone supine), supraclavicular bruit, **mammary souffle**, flow murmurs of anaemia, fever, pregnancy, thyrotoxicosis."],
        ["Describe a murmur", "Timing, site, radiation, **Levine grade**, pitch, shape, variation with respiration and manoeuvres - plus the company it keeps (pulse, apex, S2, added sounds)."],
        ["Levine grade", "1 faint, 2 soft, 3 moderately loud, **4 thrill**, 5 stethoscope edge, 6 off the chest; diastolic graded 1-4."],
        ["Innocent 7 S", "**Soft, Systolic, Short, Single, Small, Sweet, Sensitive** to posture; normal split S2; no symptoms; normal growth, ECG, CXR."],
        ["Always pathological", "**Diastolic**, continuous (except hum/souffle), holosystolic, late systolic, grade 3+, **thrill**, click, opening snap, abnormal S2, symptoms."],
        ["Dynamic auscultation", "Inspiration: right-sided louder (**Carvallo**); Valsalva/standing: **HCM louder**; squatting: HCM softer; handgrip: MR, VSD, AR louder; post-pause beat: AS louder, MR unchanged."],
        ["Echo indications (ACC/AHA 2020)", "Diastolic, continuous, holosystolic, late systolic, click or radiation to neck/back, **grade 3+ midsystolic**, any murmur with symptoms or abnormal ECG/CXR; not for grade 1-2 midsystolic with normal exam."],
        ["Echo severity cut-offs", "AS **Vmax 4 m/s, MPG 40 mmHg, AVA under 1.0 cm2**; MS **MVA 1.5 cm2 or less**; MR EROA 0.40 cm2, RVol 60 mL; sclerosis Vmax under 2.5 m/s."],
        ["OPD management", "Innocent: **reassure**, no restriction, no prophylaxis, no follow-up; flow murmur: treat anaemia/fever/thyroid; pathological: TTE and cardiology; RHD: **benzathine penicillin 1.2 MU IM every 3 weeks**."],
        ["IE prophylaxis", "High risk only (prosthetic valve, prior IE, cyanotic CHD): **amoxicillin 2 g oral 30-60 min** before dental procedure; allergy: azithromycin 500 mg or doxycycline 100 mg; not clindamycin."],
        ["Emergencies", "Murmur + **fever** (blood cultures x3), new murmur **post-MI**, early diastolic + **tearing pain**, exertional **syncope** with ESM, neonatal murmur + low SpO2 (PGE1), prosthetic valve with new murmur."],
        ["Special groups", "Neonate: pulse oximetry, critical CHD may be silent; pregnancy: diastolic murmur = MS until proven otherwise; elderly: sclerosis vs AS; athlete: exclude HCM."],
        ["Latest updates", "**ESC/EACTS 2025** VHD, **ESC 2023** IE and Duke-ISCVID 2023, **WHF 2023** RHD echo criteria, AI stethoscopes and handheld echo for triage."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Murmur heard: innocent or pathological?",
        steps: [
          { label: "Murmur heard - check symptoms and context", detail: "Dyspnoea, syncope, angina, fever, poor growth, pregnancy, anaemia" },
          { label: "Red flags present?", detail: "Fever, post-MI, tearing pain, syncope, neonatal cyanosis, heart failure", tone: "decision" },
          { label: "Yes - admit or urgent echo", detail: "Blood cultures x3 before antibiotics if febrile", tone: "warn" },
          { label: "Describe murmur and the company it keeps", detail: "Timing, grade, radiation, S2, clicks, snaps, pulses, apex" },
          { label: "Diastolic, continuous, holosystolic, grade 3+ or thrill?", detail: "Any abnormal S2, click or abnormal ECG/CXR counts too", tone: "decision" },
          { label: "Yes - transthoracic echo and cardiology", detail: "ACC/AHA 2020 echo indications", tone: "warn" },
          { label: "No - soft short midsystolic, normal S2, well", detail: "Correct anaemia or fever and re-examine" },
          { label: "Innocent murmur: reassure", detail: "No restriction, no prophylaxis, no follow-up", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management by level of care",
        steps: [
          { label: "Innocent murmur - reassure and document", detail: "No echo, no prophylaxis, no follow-up" },
          { label: "Flow murmur - treat the cause", detail: "Iron 100 mg elemental daily; thyroid control; re-examine at 4-6 weeks" },
          { label: "Pathological - TTE and cardiology referral", detail: "ECG, CXR, Hb first; children via RBSK DEIC" },
          { label: "Confirmed RHD - secondary prophylaxis", detail: "Benzathine penicillin 1.2 MU deep IM every 3 weeks" },
          { label: "High-risk cardiac lesion - IE prophylaxis", detail: "Amoxicillin 2 g oral 30-60 min before dental procedure" },
          { label: "Emergency - admit", detail: "IE, post-MI rupture, dissection, AS syncope, duct-dependent CHD (PGE1)", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Dynamic auscultation at a glance",
        columns: ["Manoeuvre", "Louder", "Softer"],
        rows: [
          ["Inspiration", "Right-sided murmurs (TR, PS, PR)", "Left-sided (slightly)"],
          ["Valsalva or standing", "HCM, MVP (longer)", "AS, MR, VSD, innocent"],
          ["Squatting", "AS, MR, VSD, AR", "HCM, MVP (shorter)"],
          ["Handgrip", "MR, VSD, AR", "AS, HCM"],
          ["Beat after long pause", "AS", "MR unchanged"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **murmur** is a sound from turbulent blood flow; it is a sign, not a diagnosis.",
            "An **innocent murmur** comes from normal flow through a normal heart.",
            "Innocent murmurs are heard in **up to two-thirds** of healthy children.",
            "**Aortic sclerosis** causes a systolic murmur in about a quarter of people over 65.",
            "In young Indians, **rheumatic heart disease** is the commonest pathological cause.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Innocent: **Still's murmur**, pulmonary flow murmur, venous hum, supraclavicular bruit, mammary souffle.",
            "Flow murmurs come with **anaemia**, fever, pregnancy, thyrotoxicosis and beriberi.",
            "Pathological systolic: **aortic stenosis**, mitral regurgitation, VSD, HCM, pulmonary stenosis.",
            "Pathological diastolic: **mitral stenosis** and aortic regurgitation.",
            "Pathological continuous: **patent ductus arteriosus** and AV fistulae.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Turbulence starts when flow is fast or blood is thin, as in **anaemia**.",
            "Loudness reflects flow and gradient, so **severe AS with a weak heart** may be soft.",
            "**Ejection murmurs** rise and fall between S1 and S2; all innocent murmurs have this shape.",
            "**Pansystolic murmurs** run from S1 to S2: MR, TR and VSD.",
            "Diastolic murmurs come from leaking semilunar valves or narrowed **AV valves**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about **exertional breathlessness**, chest pain, syncope and palpitations.",
            "A murmur with **fever** is endocarditis until proven otherwise.",
            "Ask about past **rheumatic fever** and penicillin injections.",
            "In children ask about feeding, sweating, **growth** and cyanotic spells.",
            "Ask about family history of **sudden death** or cardiomyopathy.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Describe **timing, site, radiation, grade, pitch, shape** and manoeuvre response.",
            "Levine grade 4 means a **palpable thrill**, and is always pathological.",
            "A **normal splitting S2** is the best sign that a systolic murmur is innocent.",
            "Clicks, opening snap, fixed split S2 or loud P2 point to **pathology**.",
            "**Valsalva and standing** make HCM louder and most other murmurs softer.",
            "**Handgrip** makes MR, VSD and AR louder; inspiration makes right-sided murmurs louder.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Aortic sclerosis** has a normal carotid upstroke and normal A2; AS does not.",
            "**Venous hum** vanishes when the child lies flat; a PDA murmur does not.",
            "**Austin Flint** rumble has no opening snap, unlike mitral stenosis.",
            "Apical AS murmur (**Gallavardin**) gets louder after a pause; MR does not change.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ECG, chest X-ray and haemoglobin** are the first tests in the OPD.",
            "Take **three blood culture sets** before antibiotics if fever is present.",
            "**Echo** for diastolic, continuous, pansystolic, late systolic or grade 3+ murmurs.",
            "No echo is needed for a **grade 1-2 midsystolic** murmur with a normal examination.",
            "Severe AS: **Vmax 4 m/s**, mean gradient 40 mmHg, valve area under 1 cm2.",
            "Neonatal pulse oximetry passes at **95% or more** with a limb difference of 3% or less.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Innocent murmur: **reassure**, no restriction, no prophylaxis and no follow-up.",
            "Flow murmur: treat the **cause**, such as anaemia or fever, then listen again.",
            "Pathological murmur: arrange **echo** and cardiology review.",
            "Confirmed RHD: **benzathine penicillin 1.2 MU** deep IM every 3 weeks.",
            "Endocarditis prophylaxis only for **high-risk** patients: amoxicillin 2 g before dental work.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Murmur with **fever** or emboli: admit for endocarditis work-up.",
            "New pansystolic murmur **after MI**: papillary muscle or septal rupture.",
            "Early diastolic murmur with **tearing chest pain**: acute AR from dissection.",
            "Systolic murmur with **exertional syncope**: severe AS or HCM.",
            "Neonate with murmur and **low SpO2**: start prostaglandin E1 and transfer.",
            "Pregnant woman with a **diastolic murmur** and breathlessness: suspect mitral stenosis.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**ESC/EACTS 2025** valve guideline favours earlier intervention in asymptomatic severe AS.",
            "**ESC 2023** limits endocarditis prophylaxis to high-risk patients, including TAVI.",
            "**Duke-ISCVID 2023** criteria add PET-CT and cardiac CT for endocarditis.",
            "**WHF 2023** criteria support handheld echo screening for RHD.",
            "**Clindamycin** is no longer advised for dental prophylaxis (AHA 2021).",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs used in a patient with a murmur",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Amoxicillin (IE prophylaxis)", "2 g oral (child 50 mg/kg) 30-60 min before", "Single dose", "High-risk patients only; allergy"],
            ["Azithromycin (penicillin allergy)", "500 mg oral (child 15 mg/kg)", "Single dose", "QT prolongation"],
            ["Benzathine penicillin G", "1.2 MU deep IM (0.6 MU under 30 kg)", "Every 3 weeks, years by RHD severity", "Anaphylaxis rare; keep adrenaline ready"],
            ["Ferrous sulphate", "100 mg elemental iron oral daily", "3 months after Hb normal", "Constipation, black stools"],
            ["Furosemide", "20-40 mg oral once daily", "While congested", "Low potassium; over-diuresis harms AS and HCM"],
            ["Warfarin (AF with rheumatic MS)", "2-5 mg oral daily, adjust", "Lifelong, INR 2-3", "Bleeding; DOACs not for rheumatic MS"],
            ["Alprostadil (PGE1)", "0.05-0.1 microgram/kg/min IV", "Until cardiac transfer", "Apnoea, fever, hypotension"],
          ],
        },
        {
          heading: "Innocent versus pathological",
          columns: ["Feature", "Innocent", "Pathological"],
          rows: [
            ["Timing", "Midsystolic, short", "Diastolic, pansystolic, late systolic, continuous"],
            ["Grade", "1-2", "3 or more, thrill"],
            ["S2", "Normal split", "Single, soft, fixed split or loud P2"],
            ["Added sounds", "None", "Click, snap, S3, S4"],
            ["Posture", "Softer standing", "Varies by lesion"],
            ["Symptoms", "None", "Dyspnoea, syncope, angina, poor growth"],
            ["Action", "Reassure", "Echo and referral"],
          ],
        },
        {
          heading: "Murmur by timing",
          columns: ["Timing", "Site", "Commonest lesions"],
          rows: [
            ["Ejection systolic", "Base, to carotids", "AS, aortic sclerosis, HCM, PS, ASD, innocent"],
            ["Pansystolic", "Apex or left sternal border", "MR, TR, VSD"],
            ["Late systolic", "Apex, after click", "Mitral valve prolapse"],
            ["Early diastolic", "Left sternal border", "AR, pulmonary regurgitation (Graham Steell)"],
            ["Mid-diastolic", "Apex, bell, left lateral", "MS, Austin Flint, flow rumble"],
            ["Continuous", "Infraclavicular or supraclavicular", "PDA, venous hum (innocent)"],
          ],
        },
      ],
      remember: [
        "Innocent **7 S**: Soft, Systolic, Short, Single, Small, Sweet, Sensitive to posture.",
        "**All diastolic murmurs** are pathological.",
        "Only innocent continuous murmurs: **venous hum** and **mammary souffle**.",
        "**Thrill = grade 4** = never innocent.",
        "**HCM** is the murmur that gets louder on standing and Valsalva.",
        "**Carvallo sign**: TR murmur louder on inspiration.",
        "**Loudness is not severity** - a failing ventricle quietens AS.",
        "Prophylaxis is for the **high-risk patient**, not for the murmur.",
      ],
    },
  },
};

export default revision;
