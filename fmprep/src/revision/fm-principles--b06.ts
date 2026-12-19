import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "fm-principles-health-promotion-consultation": {
    checked: "2026-10",
    updated: [
      "NICE NG209 (2021, updated 2023): Very Brief Advice for every smoker; combination NRT and varenicline.",
      "WHO tobacco cessation treatment guideline (2024): varenicline, NRT, bupropion, cytisine and brief advice by all health workers.",
      "WHO statement (2023): no safe level of alcohol consumption.",
      "ICMR-NIN Dietary Guidelines for Indians (2024): salt 5 g/day, limit ultra-processed foods and added sugar.",
      "USPSTF: mammography biennial from 40 (2024), falls exercise 65+ (2024), depression and anxiety screening (2023), osteoporosis (2025).",
      "ACIP (2024): pneumococcal vaccine for all adults 50+.",
      "MoHFW NP-NCD Operational Guidelines (2023); HWCs renamed Ayushman Arogya Mandir; intensified NCD screening campaign (2025).",
      "Lancet Commission on Clinical Obesity (2025): preclinical vs clinical obesity; confirm BMI with waist.",
    ],
    master: {
      heading: "Opportunistic health promotion in the consultation - what to write",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Ottawa Charter 1986: enabling people to increase control over and improve their health; opportunistic = in a consultation made for another reason"],
        ["Stott and Davis 1979", "Four areas: presenting problem, continuing problems, help-seeking behaviour, opportunistic health promotion"],
        ["Burden (India)", "GATS-2 tobacco 28.6% (smokeless 21.4%); ICMR-INDIAB diabetes 11.4%, hypertension 35.5%; NFHS-5 cervical screening 1.9%"],
        ["Evidence", "Physician advice to quit RR about 1.66 (Cochrane 2013); brief alcohol intervention cuts about 20 g/week (Cochrane 2018)"],
        ["Behaviour models", "Stages of change (Prochaska-DiClemente); health belief model; COM-B; motivational interviewing (OARS, DARN-CAT, rulers)"],
        ["Levels of prevention", "Primordial, primary (promotion, specific protection), secondary (screening), tertiary, quaternary (Jamoulle)"],
        ["Brief advice tools", "VBA: Ask-Advise-Act; 5As; 5Rs; FRAMES for alcohol; SMART goals"],
        ["Measurements", "BP 140/90; BMI 23/25; waist 90/80 cm; capillary RBS 140 screen-positive; oral examination; AUDIT-C"],
        ["Screening principles", "Wilson-Jungner 10 criteria (1968) plus Andermann 2008; sensitivity, specificity, PPV"],
        ["Biases", "Lead-time, length-time, overdiagnosis, selection (healthy volunteer)"],
        ["Drugs", "NRT patch 21 mg plus gum; varenicline titrated to 1 mg BD x 12 weeks; bupropion SR 150 mg BD; folic acid 400 micrograms"],
        ["Ethics and pitfalls", "Informed choice, autonomy, no victim-blaming, inverse care law, quaternary prevention, timing"],
        ["Indian programmes", "NP-NCD screening 30+, CBAC score above 4, Ayushman Arogya Mandir, NTCP/COTPA, quitline 1800-112-356, NTEP 4-symptom screen"],
        ["Latest", "NICE NG209; WHO 2024 tobacco; WHO 2023 alcohol; ICMR-NIN 2024; USPSTF 2023-2025; ACIP 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Opportunistic health promotion within one OPD visit",
        steps: [
          { label: "Deal with the presenting problem first", detail: "Patient's agenda and ICE come first" },
          { label: "Is this the right moment?", detail: "Defer if acutely ill, grieving or distressed; flag record", tone: "decision" },
          { label: "Ask and record risk factors", detail: "Tobacco (all forms), AUDIT-C, activity, diet, overdue screening" },
          { label: "Measure", detail: "BP, BMI, waist; capillary glucose if 30+; oral exam in tobacco users" },
          { label: "Symptomatic finding?", detail: "Lump, ulcer, bleeding, cough 2 weeks: diagnostic pathway, not screening", tone: "warn" },
          { label: "Advise briefly, linked to the complaint", detail: "VBA 30 s or 5As; one issue per visit" },
          { label: "Act: offer treatment, referral or test", detail: "NRT, quitline, VIA, vaccine, dietitian", tone: "good" },
          { label: "Record and arrange follow-up", detail: "Week 1 after quit date; EMR reminder", tone: "good" },
        ],
      },
      {
        kind: "cycle",
        heading: "Stages of change and the matching intervention",
        caption: "Prochaska and DiClemente; relapse is a normal re-entry point.",
        steps: [
          { label: "Precontemplation", detail: "No intention in 6 months: raise awareness, 5Rs" },
          { label: "Contemplation", detail: "Intends within 6 months: explore ambivalence, rulers", tone: "decision" },
          { label: "Preparation", detail: "Within 30 days: quit date, plan, medication" },
          { label: "Action", detail: "Under 6 months: support, treat withdrawal", tone: "good" },
          { label: "Maintenance", detail: "6 months or more: reinforce, relapse plan", tone: "good" },
          { label: "Relapse", detail: "Normalise, learn triggers, restart without blame", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Screening vs case-finding vs diagnostic testing",
        columns: ["Feature", "Organised screening", "Opportunistic case-finding", "Diagnostic test"],
        rows: [
          ["Initiated by", "Programme invitation", "Clinician during unrelated visit", "Clinician because of symptoms"],
          ["Person", "Asymptomatic population", "Asymptomatic attender", "Symptomatic patient"],
          ["Call-recall", "Yes, with quality assurance", "Usually no", "Not applicable"],
          ["Example", "NP-NCD screening of all 30+", "BP check in a patient with cough", "ECG for chest pain"],
          ["Weakness", "Cost and organisation", "Misses non-attenders", "Not screening at all"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Health promotion**: enabling people to increase control over and improve their health (Ottawa Charter 1986).",
            "**Opportunistic** means using a visit made for another reason to address prevention.",
            "**Stott and Davis 1979**: presenting problem, continuing problems, help-seeking, opportunistic health promotion.",
            "India: **GATS-2** tobacco 28.6%, mostly smokeless; ICMR-INDIAB hypertension 35.5%, diabetes 11.4%.",
            "**NFHS-5**: only 1.9% of women 30-49 ever screened for cervical cancer.",
            "Physician advice to stop smoking raises quitting about **1.66 times** (Cochrane 2013).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Behaviour change, not disease, is the mechanism: **stages of change** guide what advice fits.",
            "Stages: **precontemplation, contemplation, preparation, action, maintenance**, with relapse as normal.",
            "**Health belief model**: susceptibility, severity, benefits, barriers, cues to action, self-efficacy.",
            "**COM-B**: behaviour needs capability, opportunity and motivation.",
            "**Teachable moment**: illness, pregnancy or bereavement raises readiness to change.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Primordial**: stop risk factors arising, such as tobacco taxes and healthy school food.",
            "**Primary**: health promotion and specific protection like vaccines and folic acid.",
            "**Secondary**: screening and case-finding for early disease.",
            "**Tertiary**: limit disability and rehabilitate.",
            "**Quaternary** (Jamoulle 1986): protect patients from overdiagnosis and too much medicine.",
            "**Organised screening** invites a population; **case-finding** tests an attender opportunistically.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Bridge** from the complaint: cough to smoking, gastritis to alcohol, injury to drinking.",
            "Ask all tobacco forms: **bidi, gutka, khaini**, hookah; record pack-years.",
            "**AUDIT-C** positive at 4 or more in men, 3 or more in women.",
            "Measure **BP**, BMI (23 overweight, 25 obese) and waist (90 men, 80 women).",
            "Check overdue **VIA, CBE, oral exam**, vaccines and family history.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Wilson and Jungner 1968**: ten criteria covering condition, test, treatment and programme.",
            "**Lead-time bias**: survival looks longer but death is not delayed.",
            "**Length-time bias**: slow-growing disease is found more often.",
            "**Overdiagnosis**: finding disease that would never have caused harm.",
            "Low prevalence lowers **PPV**, so mass screening of low-risk people gives many false positives.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Very Brief Advice**: Ask, Advise, Act, in about 30 seconds.",
            "**5As**: Ask, Advise, Assess, Assist, Arrange follow-up.",
            "**5Rs** if not ready: Relevance, Risks, Rewards, Roadblocks, Repetition.",
            "**FRAMES** for alcohol: Feedback, Responsibility, Advice, Menu, Empathy, Self-efficacy.",
            "**Motivational interviewing**: OARS, listen for change talk, use importance and confidence rulers.",
            "Set one **SMART goal** per visit, linked to the patient's own concern.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Combination NRT**: patch 21 mg/24 h plus 2-4 mg gum, 8-12 weeks.",
            "**Varenicline** titrated to 1 mg twice daily for 12 weeks; halve if eGFR under 30.",
            "**Bupropion SR** 150 mg twice daily; avoid in seizures and eating disorders.",
            "Refer to **Tobacco Cessation Centre**, quitline 1800-112-356 or mCessation.",
            "Follow up in **week 1** after the quit date and again at one month.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: every ANC visit counts; NRT preferred if drugs needed; folic acid 400 micrograms.",
            "**Adolescents**: tobacco initiation, screen time, HPV vaccine (single dose allowed, WHO 2022).",
            "**Elderly**: falls, vaccines, deprescribing; pneumococcal vaccine from 50 (ACIP 2024).",
            "**Low-resource**: CBAC, VIA, oral exam, non-laboratory WHO risk charts, task-sharing with ASHA and CHO.",
            "Avoid **victim-blaming**; address social determinants and family food decisions.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Symptomatic findings like a **breast lump or oral ulcer** need diagnosis and referral, not screening.",
            "**NP-NCD** screens all adults 30+ for hypertension, diabetes and three common cancers.",
            "**CBAC score above 4** prioritises a person for screening.",
            "**Ayushman Arogya Mandir** delivers screening and wellness through the CHO-led team.",
            "Use **EMR prompts**, registers and audit to make prevention systematic.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024** tobacco guideline adds cytisine; NICE NG209 keeps VBA for all smokers.",
            "**WHO 2023**: no safe level of alcohol.",
            "**ICMR-NIN 2024**: salt 5 g a day, limit ultra-processed food.",
            "**USPSTF 2024**: mammography every two years from age 40.",
            "**E-cigarettes are banned in India** (PECA 2019), unlike the UK.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for cessation and prevention",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nicotine patch", "21 mg/24 h transdermal (14 mg if 10 or fewer cig/day)", "8-12 weeks, taper", "Skin irritation, vivid dreams; caution recent MI"],
            ["Nicotine gum / lozenge", "2 mg or 4 mg, chew-and-park, up to 15-20 a day", "8-12 weeks", "Jaw ache, hiccups, dyspepsia"],
            ["Varenicline", "0.5 mg OD x3 days, 0.5 mg BD x4 days, then 1 mg BD orally", "12 weeks", "Nausea, abnormal dreams; halve if eGFR under 30"],
            ["Bupropion SR", "150 mg OD x3 days, then 150 mg BD orally", "7-12 weeks", "Insomnia; contraindicated in seizures, eating disorders, MAOI"],
            ["Naltrexone", "50 mg OD orally", "3-6 months or more", "Nausea; avoid with opioids or liver failure"],
            ["Folic acid", "400 micrograms OD orally (5 mg if high risk)", "Pre-conception to 12 weeks", "Safe; high dose can mask B12 deficiency"],
          ],
        },
        {
          heading: "Stages of change",
          columns: ["Stage", "Time frame", "What to do"],
          rows: [
            ["Precontemplation", "No intention in next 6 months", "Raise awareness, 5Rs"],
            ["Contemplation", "Intends within 6 months", "Explore ambivalence, decisional balance"],
            ["Preparation", "Within 30 days, step taken", "Quit date, plan, medication"],
            ["Action", "Changed for under 6 months", "Support, treat withdrawal"],
            ["Maintenance", "6 months or more", "Reinforce, relapse plan"],
            ["Relapse", "Any time", "Normalise, restart cycle"],
          ],
        },
        {
          heading: "Opportunistic screening cut-offs (adults)",
          columns: ["Condition", "Who", "Test", "Action threshold"],
          rows: [
            ["Hypertension", "All adults", "Office BP", "140/90 or more on repeat"],
            ["Diabetes", "All 30+ (NP-NCD)", "Capillary RBS, then FPG or HbA1c", "RBS 140+ refer; FPG 126+, HbA1c 6.5%+"],
            ["Obesity", "All adults", "BMI, waist", "BMI 23 overweight, 25 obese; waist 90/80 cm"],
            ["Cervical cancer", "Women 30-65", "VIA or HPV DNA", "VIA every 5 years (NP-NCD)"],
            ["Alcohol", "All adults", "AUDIT-C", "4+ men, 3+ women: brief intervention"],
            ["Depression", "All adults", "PHQ-2 then PHQ-9", "PHQ-9 10 or more: assess"],
          ],
        },
      ],
      remember: [
        "Stott and Davis **ABCD**: Acute problem, Background problems, Change help-seeking, Do health promotion.",
        "VBA: **Ask, Advise, Act** in 30 seconds.",
        "**5As** to act, **5Rs** to motivate the unready.",
        "**FRAMES** for alcohol brief intervention.",
        "**Lead time** adds years to survival, not to life.",
        "Indian cut-offs: **BMI 23/25, waist 90/80**; NP-NCD screens everyone 30+.",
        "Quaternary prevention: protect patients from **too much medicine**.",
      ],
    },
  },
};

export default revision;
