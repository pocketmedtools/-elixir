import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-tobacco-control-cotpa": {
    checked: "2026-10",
    updated: [
      "WHO Clinical Treatment Guideline for Tobacco Cessation in Adults (July 2024): varenicline, NRT, bupropion, cytisine, behavioural and digital support",
      "COTPA Amendment Rules (31 May 2023): health spots and warnings extended to OTT platforms",
      "COTPA Packaging Amendment Rules 2022: new warning images and text from December 2022 and December 2023",
      "WHO Global Tobacco Trends Report 2024: about 1.25 billion adult users worldwide",
      "NP-NCD Operational Guidelines 2023-2030: tobacco in CBAC, brief advice at Ayushman Arogya Mandir",
      "MoHFW Tobacco Free Youth Campaign 2.0 (October 2024)",
      "GST Council September 2025: tobacco moved to the 40% demerit rate",
      "Cochrane 2023 network meta-analysis: combination NRT, varenicline and cytisine most effective",
    ],
    master: {
      heading: "Master revision table - Tobacco control laws and NTCP",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "**Tobacco control**: supply, demand and harm-reduction strategies to cut use and smoke exposure (FCTC Art 1); India acts through **COTPA 2003, PECA 2019, FCTC/MPOWER and NTCP**."],
        ["Burden", "**GATS-2 (2016-17)**: **28.6%** adults, **21.4% smokeless**, **10.7% smoke**; men 42.4%, women 14.2%; **GYTS-4**: 8.5% of 13-15 year olds; about **1.35 million deaths/year**."],
        ["Forms", "Smoked: cigarette, **bidi**, hookah, **chutta** (reverse smoking); smokeless: **khaini**, **gutka**, zarda, mawa, **mishri/gudakhu**; e-cigarettes banned."],
        ["Mechanism", "Nicotine on **alpha4-beta2 nAChR** in VTA releases dopamine in nucleus accumbens; smoke carries **70 carcinogens** and CO; areca causes **OSMF**."],
        ["COTPA sections", "**4** public places, **5** advertising, **6(a)** under-18, **6(b)** 100 yards of schools, **7** pictorial warnings **85% both sides**."],
        ["COTPA numbers", "Smoking area only in **30-room hotels, 30-seat restaurants, airports**; fine **Rs 200** for Sections 4 and 6; quitline **1800-11-2356** on packs since 2018."],
        ["Allied laws", "**PECA 2019** e-cigarette ban; **FSSAI 2.3.4 (2011)** gutka bans; **JJ Act Section 77** (7 years); **OTT rules 2023**; state hookah-bar bans."],
        ["FCTC/MPOWER", "FCTC 2003, in force 2005, India ratified 2004; **Monitor, Protect, Offer, Warn, Enforce, Raise taxes**; WHO tax target **75%** of retail price."],
        ["NTCP", "Launched **2007-08**, 42 districts; NTCC, STCC, **DTCC**; Tobacco Cessation Centres, testing labs, GATS/GYTS; quitline 2016; **mCessation 011-22901701**."],
        ["Assessment", "Ask all (name smokeless products); **FTND 0-10** (6+ high); **time to first cigarette within 5 min**; oral visual exam; exhaled CO over 10 ppm."],
        ["Cessation", "**5A** (Ask, Advise, Assess, Assist, Arrange) or **5R**; **combination NRT** or **varenicline 12 weeks**; bupropion SR 150 mg BD 7-12 weeks."],
        ["Special groups", "Pregnancy: behavioural first, NRT if needed; psychiatric: varenicline safe (EAGLES), watch **clozapine levels**; CKD: varenicline 0.5 mg BD max."],
        ["Follow-up", "Contact at **1 week**, 1 month, 3, 6, 12 months; verify with CO; refer repeated failure to TCC; biopsy non-healing oral lesion."],
        ["Latest updates", "**WHO cessation guideline 2024**, OTT rules 2023, pack rotation 2022-23, NP-NCD 2023, Tobacco Free Youth Campaign 2024, GST 40% slab 2025."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Tobacco cessation in the OPD: 5A with the 5R loop",
        steps: [
          { label: "Ask every patient about tobacco, by product name", detail: "Khaini, gutka, bidi, cigarette, hookah; record as a vital sign" },
          { label: "Advise to quit - clear, strong, personal", detail: "Link to the presenting complaint" },
          { label: "Assess: ready to quit in the next 30 days?", detail: "Score FTND; 6 or more = high dependence", tone: "decision" },
          { label: "Not ready: 5R counselling", detail: "Relevance, Risks, Rewards, Roadblocks, Repetition at every visit", tone: "warn" },
          { label: "Ready: Assist - quit date, counselling, drugs", detail: "Combination NRT or varenicline; quitline 1800-11-2356" },
          { label: "Arrange follow-up", detail: "1 week, 1 month, 3, 6 and 12 months; verify with exhaled CO", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Cessation support by intensity",
        caption: "Step up after a failed attempt or with high dependence",
        steps: [
          { label: "Very brief advice by any health worker", detail: "30 seconds to 3 minutes; CHO at Ayushman Arogya Mandir" },
          { label: "Quitline or mCessation", detail: "1800-11-2356; missed call 011-22901701" },
          { label: "Single NRT plus counselling", detail: "Patch 21 mg/24 h or gum 2-4 mg, 8-12 weeks" },
          { label: "Combination NRT or varenicline", detail: "Varenicline 0.5 mg OD up to 1 mg BD, 12 weeks", tone: "good" },
          { label: "Bupropion SR or nortriptyline", detail: "Bupropion 150 mg OD x 3 days, then BD; avoid in seizures", tone: "decision" },
          { label: "Tobacco Cessation Centre or psychiatrist", detail: "Repeated failure, dual use, psychiatric illness", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Which law covers what",
        columns: ["Issue", "Law or rule", "Key provision"],
        rows: [
          ["Smoking in public places", "COTPA Section 4", "Fine up to Rs 200; smoking areas only 30 rooms/30 seats/airports"],
          ["Advertising and sponsorship", "COTPA Section 5", "Up to 2 years or Rs 1000 first offence"],
          ["Sale to minors and near schools", "COTPA Section 6(a) and 6(b)", "Under 18; within 100 yards"],
          ["Pack warnings", "COTPA Section 7", "85% both sides; quitline on pack"],
          ["E-cigarettes and heated tobacco", "PECA 2019", "Total ban; up to 1 year or Rs 1 lakh"],
          ["Gutka and flavoured chewing tobacco", "FSSAI Regulation 2.3.4 (2011)", "Tobacco banned as a food ingredient"],
          ["Giving tobacco to a child", "JJ Act 2015 Section 77", "Up to 7 years and Rs 1 lakh"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**COTPA 2003** is India's main tobacco control law, in force from 1 May 2004.",
            "**Section 4** bans smoking in public places; fine up to Rs 200.",
            "**Smoking areas** allowed only in hotels with 30 rooms, restaurants with 30 seats, and airports; no service inside.",
            "**Section 5** bans direct and indirect advertising, promotion and sponsorship.",
            "**Section 6(a)** bans sale to or by under-18s; **6(b)** bans sale within 100 yards of schools.",
            "**Section 7** requires pictorial warnings on **85%** of both sides of packs since April 2016.",
            "**PECA 2019** bans e-cigarettes; **FSSAI 2011** is the basis for gutka bans.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**GATS-2**: 28.6% of adults use tobacco; 21.4% smokeless, 10.7% smoke.",
            "**Men** 42.4%, women 14.2%; higher in rural, poor and less-educated groups.",
            "**GYTS-4**: 8.5% of students aged 13-15 use tobacco.",
            "Drivers: **low price**, loose sales, peers, family use, surrogate advertising and films.",
            "Mean **age of starting** is about 19 years, so schools are the target.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Nicotine acts on **alpha4-beta2** nicotinic receptors, releasing dopamine in the nucleus accumbens.",
            "**Withdrawal** peaks in the first week and settles over 2-4 weeks.",
            "Harm comes from **smoke**: 7000 chemicals, about 70 carcinogens, carbon monoxide.",
            "Smokeless tobacco carries **nitrosamines**; areca nut causes **oral submucous fibrosis**.",
            "Smoke induces **CYP1A2**; quitting raises clozapine and theophylline levels.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Smoked**: cigarette, bidi, hookah, chutta (reverse smoking), chillum.",
            "**Smokeless**: khaini, gutka, zarda, mawa, mishri, gul, gudakhu, snuff.",
            "**FTND** scores 0-10; 6 or more means high dependence.",
            "**MPOWER**: Monitor, Protect, Offer help, Warn, Enforce bans, Raise taxes.",
            "**FCTC** adopted 2003, in force 2005; India ratified in 2004.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Ask** every patient, naming smokeless products; women often deny smoking but chew.",
            "Record **time to first use**, amount, years, past quit attempts and triggers.",
            "Look for **leukoplakia**, erythroplakia, fibrous bands and reduced mouth opening.",
            "Screen for **alcohol use** and depression, which predict relapse.",
            "Note **stage of change**: precontemplation, contemplation, preparation, action, maintenance.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Exhaled CO** above 10 ppm suggests smoking; useful to motivate and verify quitting.",
            "**Cotinine** detects smokeless use too; unreliable during NRT.",
            "**Spirometry**: post-bronchodilator FEV1/FVC below 0.7 means COPD.",
            "**Biopsy** any oral lesion not healing after 2-3 weeks.",
            "**Chest X-ray and CBNAAT** for a smoker with cough over 2 weeks.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**5A** for the willing: Ask, Advise, Assess, Assist, Arrange.",
            "**5R** for the unwilling: Relevance, Risks, Rewards, Roadblocks, Repetition.",
            "**Combination NRT** (patch plus gum or lozenge) or **varenicline** work best.",
            "Give the **quitline** 1800-11-2356 or mCessation missed call 011-22901701.",
            "Follow up at **1 week** after the quit date, then 1 month.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Bupropion SR** if NRT and varenicline fail or are unsuitable; avoid in seizures.",
            "**Nortriptyline** is second line; avoid after recent MI.",
            "Extend varenicline a further **12 weeks** in those who have stopped.",
            "Refer repeated failures to a **Tobacco Cessation Centre**.",
            "Inpatients: start **NRT on admission** and support for 1 month after discharge.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: counselling first; NRT only if needed, patch off at night.",
            "**Psychiatric illness**: varenicline is safe (EAGLES 2016); check clozapine dose after quitting.",
            "**CKD**: varenicline maximum 0.5 mg twice daily if clearance under 30.",
            "**TB**: smoking doubles TB risk; give brief advice at diagnosis.",
            "**Children** swallowing gutka or nicotine gum need admission if symptomatic.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024** first cessation guideline: varenicline, NRT, bupropion, cytisine, digital support.",
            "**OTT rules 2023**: anti-tobacco spots and warnings on streaming platforms.",
            "**Pack warnings** rotated in December 2022 and December 2023.",
            "**NP-NCD 2023**: tobacco in CBAC and brief advice at Ayushman Arogya Mandir.",
            "**GST 2025**: tobacco placed in the 40% demerit slab.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for tobacco cessation",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Nicotine patch", "21 mg/24 h if over 10/day, else 14 mg; transdermal", "21 mg 6 weeks, 14 mg 2 weeks, 7 mg 2 weeks", "Skin irritation, vivid dreams"],
            ["Nicotine gum", "2 mg, or 4 mg if 25+/day; chew and park, max 24/day", "12 weeks, tapering", "Jaw ache, hiccups, dyspepsia"],
            ["Varenicline", "0.5 mg OD days 1-3, 0.5 mg BD days 4-7, then 1 mg BD oral", "12 weeks, start 1 week before quit date", "Nausea, odd dreams; halve dose if CrCl under 30"],
            ["Bupropion SR", "150 mg OD x 3 days, then 150 mg BD oral", "7-12 weeks, start 1-2 weeks before quit date", "Seizures, insomnia; avoid in epilepsy, eating disorders, MAOI"],
            ["Nortriptyline", "25 mg at night up to 75-100 mg oral", "12 weeks", "Anticholinergic, arrhythmia"],
          ],
        },
        {
          heading: "COTPA sections and penalties",
          columns: ["Section", "Provision", "Penalty"],
          rows: [
            ["4", "No smoking in public places", "Fine up to Rs 200"],
            ["5", "No advertising or sponsorship", "Up to 2 years or Rs 1000; repeat 5 years and Rs 5000"],
            ["6(a)", "No sale to or by under-18s", "Fine up to Rs 200"],
            ["6(b)", "No sale within 100 yards of schools", "Fine up to Rs 200"],
            ["7", "85% pictorial warning both sides", "Manufacturer up to 2 years or Rs 5000"],
          ],
        },
        {
          heading: "Oral lesions in tobacco users",
          columns: ["Lesion", "Discriminating feature", "Malignant potential"],
          rows: [
            ["Leukoplakia", "White patch, cannot be scraped off", "Moderate"],
            ["Erythroplakia", "Red velvety patch", "Highest"],
            ["Oral submucous fibrosis", "Fibrous bands, trismus, areca use", "4-6% pooled; classic 7.6%"],
            ["Candidiasis", "Wipes off, red base", "None"],
            ["Frictional keratosis", "Next to sharp tooth, resolves in 2 weeks", "None"],
          ],
        },
      ],
      remember: [
        "COTPA **4-5-6-7**: Public place, Publicity, Purchase by minors and near schools, Pack warning.",
        "**30 rooms, 30 seats, airports** - the only places with smoking areas.",
        "**85% both sides**, **100 yards**, **18 years**, **Rs 200** - the COTPA numbers.",
        "Quitline **1800-11-2356**; mCessation **011-22901701**.",
        "**MPOWER**: Monitor, Protect, Offer, Warn, Enforce, Raise taxes.",
        "E-cigarettes are **banned by PECA 2019**, not regulated by COTPA.",
        "**Time to first cigarette within 5 minutes** means high dependence.",
        "Quitting raises **clozapine** levels - smoke, not nicotine, induced CYP1A2.",
      ],
    },
  },
};

export default revision;
