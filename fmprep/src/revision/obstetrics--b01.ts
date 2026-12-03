import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "obstetrics-hiv-hbv-syphilis-pregnancy": {
    checked: "2026-10",
    updated: [
      "WHO hepatitis B guidelines 2024: tenofovir prophylaxis for DNA 200,000 IU/mL or more, HBeAg positive, or all HBsAg-positive women where tests are unavailable",
      "WHO consolidated HIV guidelines 2021: dolutegravir-based ART for pregnant, breastfeeding and preconception women; viral load at 34-36 weeks",
      "NACO National Guidelines for HIV Care and Treatment 2021: TLD first line; risk-based infant prophylaxis (NVP 6 weeks or AZT+NVP 12 weeks)",
      "WHO EMTCT validation guidance 2021: triple elimination impact and coverage targets",
      "WHO STI guidelines 2023 and ACOG 2024: benzathine penicillin only adequate treatment; syphilis testing at first visit, 28 weeks and delivery in high-incidence settings",
    ],
    master: {
      heading: "HIV, hepatitis B and syphilis in pregnancy - the whole topic",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Vertical transmission in pregnancy, labour or breastfeeding; WHO triple elimination of HIV, syphilis and HBV"],
        ["Burden", "HIV MTCT 15-45% untreated, under 1% with ART; India about 25 lakh PLHIV, about 20,000 HIV-positive deliveries a year; HBsAg 2-4% in India"],
        ["Programme", "PPTCT 2002, Option B+ 2014, NACP V (2021-26) EVTHS; NVHCP 2018 free HBIG; four prongs of EMTCT"],
        ["Screening", "Universal opt-out HIV, syphilis and HBsAg at first ANC visit; dual HIV/syphilis RDT; ICTC confirmation by Strategy III"],
        ["HIV in mother", "Same-day lifelong TLD in any trimester; CPT if CD4 under 350; TPT; viral load at 34-36 weeks"],
        ["HIV delivery", "Mode by obstetric indication if suppressed; caesarean at 38 weeks if viral load over 1000; avoid ARM, scalp electrodes, routine episiotomy"],
        ["HIV infant", "Low risk NVP 6 weeks; high risk AZT + NVP 12 weeks; CTX from 6 weeks; DNA PCR at 6 weeks, 6 and 12 months, antibody at 18 months"],
        ["Feeding", "Exclusive breastfeeding 6 months with maternal ART; avoid mixed feeding; AFASS for replacement"],
        ["Syphilis", "Benzathine penicillin 2.4 MU IM once (weekly x3 if late latent); at least 30 days before delivery; desensitise if allergic"],
        ["Congenital syphilis", "Aqueous penicillin 50,000 U/kg IV for 10 days; early and late signs; Hutchinson triad"],
        ["HBsAg mother", "HBeAg, DNA at 24-28 weeks; tenofovir 300 mg daily from 24-28 weeks if DNA 200,000 IU/mL or more; no caesarean for HBV"],
        ["HBV newborn", "HBIG 0.5 mL + vaccine 0.5 mL IM, opposite thighs, within 12 hours; breastfeed; serology at 9-12 months"],
        ["Partners", "HIV partner testing, PrEP for negative partner; treat syphilis contacts of 90 days; vaccinate HBV contacts"],
        ["Latest", "WHO HBV 2024, WHO HIV 2021, NACO 2021, WHO EMTCT 2021, WHO STI 2023 / ACOG 2024"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Antenatal screening to diagnosis",
        caption: "Every pregnant woman, at the first visit",
        steps: [
          { label: "First ANC visit: HIV, syphilis, HBsAg (opt-out)", detail: "Point-of-care tests at AAM / sub-centre; dual HIV-syphilis RDT" },
          { label: "HIV screen reactive?", detail: "Refer to ICTC: three different tests (Strategy III)", tone: "decision" },
          { label: "Syphilis RDT reactive?", detail: "Treat the same day with benzathine penicillin; send RPR titre", tone: "decision" },
          { label: "HBsAg positive?", detail: "HBeAg, HBV DNA at 24-28 weeks, ALT, LFT, ultrasound", tone: "decision" },
          { label: "Link to ART centre / NVHCP site", detail: "Partner testing, counselling, record on MCP card" },
          { label: "Repeat test in third trimester or labour if at risk", detail: "Status unknown in labour: test in labour room", tone: "warn" },
        ],
      },
      {
        kind: "flow",
        heading: "HIV-positive mother and exposed infant",
        steps: [
          { label: "Same-day lifelong TLD", detail: "TDF 300 + 3TC 300 + DTG 50 mg once daily, any trimester", tone: "good" },
          { label: "Viral load at 34-36 weeks", detail: "Under 1000: vaginal delivery by obstetric indication; over 1000: caesarean at 38 weeks", tone: "decision" },
          { label: "Safe delivery", detail: "Avoid ARM, prolonged rupture, scalp electrode, routine episiotomy" },
          { label: "Infant prophylaxis", detail: "Low risk: NVP 6 weeks; high risk: AZT + NVP 12 weeks", tone: "warn" },
          { label: "Exclusive breastfeeding 6 months", detail: "No mixed feeding; CTX from 6 weeks" },
          { label: "Early infant diagnosis", detail: "DNA PCR 6 weeks, 6 and 12 months; antibody at 18 months", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "HIV, hepatitis B and syphilis compared",
        columns: ["Feature", "HIV", "Hepatitis B", "Syphilis"],
        rows: [
          ["Main timing of transmission", "Labour and breastfeeding", "Delivery", "Transplacental, any gestation"],
          ["Untreated risk", "15-45%", "70-90% if HBeAg positive", "Up to 70-100% in early syphilis"],
          ["Maternal drug", "TLD lifelong", "Tenofovir from 24-28 weeks if DNA high", "Benzathine penicillin 2.4 MU IM"],
          ["Baby", "NVP or AZT + NVP; CTX", "HBIG + birth dose within 12 h", "Penicillin if infected or mother inadequately treated"],
          ["Breastfeeding", "Yes, exclusive, with ART", "Yes", "Yes, unless breast lesion"],
          ["Caesarean?", "Only if viral load over 1000", "No", "No"],
          ["Infant test", "DNA PCR at 6 weeks", "HBsAg + anti-HBs at 9-12 months", "RPR titre vs mother's, repeat every 2-3 months"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**EMTCT** means eliminating vertical transmission of HIV, syphilis and hepatitis B: the WHO **triple elimination**.",
            "Untreated **HIV** transmission is 15-45%; with ART and suppressed viral load it is **under 1%**.",
            "India has about **25 lakh** people with HIV and about 20,000 HIV-positive deliveries each year.",
            "**HBsAg** prevalence in India is 2-4%; 90% of babies infected at birth become **chronic carriers**.",
            "**NACP Phase V** (2021-26) targets elimination of vertical HIV and syphilis transmission; **NVHCP** covers hepatitis B.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Most HIV passes in **labour**, through micro-transfusions and secretions, so viral load near delivery matters most.",
            "**Mixed feeding** damages infant gut mucosa and doubles HIV transmission compared with exclusive breastfeeding.",
            "Syphilis crosses the placenta at **any gestation**; only **penicillin** treats the fetus.",
            "**HBIG** gives instant passive protection; vaccine gives active immunity; **tenofovir** lowers the inoculum.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Universal **opt-out** HIV, syphilis and HBsAg testing at the first ANC visit.",
            "HIV is confirmed at **ICTC** with three different tests (Strategy III).",
            "Syphilis: **RPR/VDRL** titre plus a treponemal test; a fourfold titre change is significant.",
            "HBsAg positive: check **HBeAg, HBV DNA** at 24-28 weeks, ALT and liver ultrasound.",
            "HIV **viral load** at 34-36 weeks decides delivery plan and infant risk.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**TLD** once daily, started the same day, lifelong, in any trimester.",
            "Syphilis: **benzathine penicillin 2.4 MU IM** once; weekly for 3 weeks if late latent.",
            "Penicillin must be given at least **30 days before delivery** to count as adequate.",
            "HBV: **tenofovir 300 mg** daily from 24-28 weeks if DNA 200,000 IU/mL or more.",
            "Treat **partners**: HIV testing, PrEP if negative, penicillin for syphilis contacts, HBV vaccine.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Delivery mode follows **obstetric indications** when HIV viral load is suppressed.",
            "Offer **caesarean at 38 weeks** if HIV viral load is over 1000 copies/mL.",
            "Avoid ARM, prolonged rupture, **scalp electrodes** and routine episiotomy.",
            "Unknown status in labour: **test in the labour room** and give high-risk infant prophylaxis if positive.",
            "Watch for **Jarisch-Herxheimer** reaction with contractions after the first penicillin dose.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Low-risk HIV-exposed infant: **nevirapine** once daily for 6 weeks.",
            "High-risk infant: **zidovudine plus nevirapine** for 12 weeks.",
            "**Cotrimoxazole** from 6 weeks until HIV is excluded.",
            "HBV-exposed baby: **HBIG plus vaccine** within 12 hours, opposite thighs.",
            "Preterm under 2 kg needs **four doses** of hepatitis B vaccine.",
            "HIV-TB: give **dolutegravir twice daily** while on rifampicin.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Exclusive **breastfeeding** for 6 months with maternal ART; never mixed feeding.",
            "Infant **DNA PCR** at 6 weeks, 6 and 12 months; antibody at 18 months.",
            "Repeat **RPR** at 28-32 weeks and delivery; expect fourfold fall by 6-12 months.",
            "HBV baby: **HBsAg and anti-HBs** at 9-12 months.",
            "Check mother's **ALT** for 6 months postpartum for HBV flare.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024**: tenofovir for all HBsAg-positive pregnant women where DNA and HBeAg tests are unavailable.",
            "**WHO 2021 / NACO 2021**: dolutegravir (TLD) is preferred for pregnant and breastfeeding women.",
            "**WHO EMTCT 2021** targets: HIV MTCT under 5%, congenital syphilis 50 or fewer per 100,000.",
            "**ACOG 2024**: syphilis testing at first visit, 28 weeks and delivery in high-incidence areas.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in EMTCT",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["TLD", "1 tablet orally once daily", "Lifelong", "Weight gain, insomnia; DTG twice daily with rifampicin"],
            ["Nevirapine syrup (infant)", "10 mg (2-2.49 kg) or 15 mg (2.5 kg+) once daily", "6 weeks (12 if high risk)", "Rash, liver toxicity"],
            ["Zidovudine syrup (infant)", "4 mg/kg twice daily", "12 weeks, high risk only", "Anaemia, neutropenia"],
            ["Benzathine penicillin G", "2.4 MU IM", "Once, or weekly x3 if late latent", "Anaphylaxis; Jarisch-Herxheimer reaction"],
            ["HBIG", "0.5 mL (100 IU) IM", "Once within 12 hours", "Separate thigh from vaccine"],
            ["Hepatitis B vaccine", "0.5 mL IM", "Birth, 6, 10, 14 weeks", "Four doses if under 2 kg"],
            ["Tenofovir DF (HBV)", "300 mg orally once daily", "24-28 weeks to delivery or beyond", "Renal toxicity; ALT flare on stopping"],
          ],
        },
        {
          heading: "Syphilis serology",
          columns: ["Pattern", "Meaning", "Action"],
          rows: [
            ["RPR +, TPHA +", "Active or untreated syphilis", "Treat with penicillin"],
            ["RPR +, TPHA -", "Biological false positive", "Repeat; no treatment"],
            ["RPR -, TPHA +", "Past treated, very early or prozone", "Treat unless documented treatment"],
            ["Fourfold RPR rise", "Reinfection or failure", "Re-treat; treat partner"],
          ],
        },
        {
          heading: "HIV-exposed infant risk",
          columns: ["Feature", "Low risk", "High risk"],
          rows: [
            ["Mother", "On ART, suppressed near delivery", "Late ART, diagnosed in labour, or viral load over 1000"],
            ["Prophylaxis", "NVP once daily", "AZT twice daily + NVP once daily"],
            ["Duration", "6 weeks", "12 weeks"],
          ],
        },
      ],
      remember: [
        "Test all three at the **first visit**; treat the mother; protect the baby; test the partner.",
        "**TLD same day**, any trimester, lifelong.",
        "**Mixed feeding** is the enemy, not breastfeeding.",
        "Only **penicillin** treats the fetus; desensitise if allergic.",
        "**HBIG + birth dose within 12 hours**, different thighs.",
        "No caesarean for **HBV** or for suppressed HIV.",
        "Infant HIV test under 18 months is **DNA PCR**; maternal antibody persists.",
        "**Hutchinson triad**: notched incisors, interstitial keratitis, eighth-nerve deafness.",
      ],
    },
  },
};

export default revision;
