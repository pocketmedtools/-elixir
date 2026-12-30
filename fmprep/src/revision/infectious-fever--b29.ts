import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-needle-stick-pep": {
    checked: "2026-10",
    updated: [
      "WHO Guidelines for HIV post-exposure prophylaxis 2024: TDF + 3TC/FTC + DTG preferred, full 28-day supply at first visit, HIV testing at baseline and 3 months.",
      "CDC nPEP update 2025 (MMWR): BIC/FTC/TAF or DTG + TAF/TDF + FTC/3TC preferred; Ag/Ab testing at 4-6 and 12 weeks.",
      "NACO National Guidelines for HIV Care and Treatment 2021: TLD for all needing PEP; two-drug basic regimen and EC/SC codes withdrawn.",
      "CDC 2020 HCV exposure guidance: HCV RNA at 3-6 weeks replaces waiting 6 months for antibody.",
      "SHEA 2022: health workers with suppressed blood-borne infection need no restriction outside exposure-prone procedures.",
    ],
    master: {
      heading: "Occupational exposure and HIV PEP on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Percutaneous, mucous membrane or **non-intact skin** contact of a health worker with blood or infectious fluid; a **medical emergency**."],
        ["Transmission risk", "HIV **0.3%** percutaneous, **0.09%** mucosal; HBV up to **30% clinical / 62% seroconversion** (HBeAg+); HCV **0.2%** (older 1.8%)."],
        ["Infectious fluids", "Blood, semen, vaginal fluid, CSF, synovial, pleural, peritoneal, pericardial, amniotic; **not** urine, saliva, vomit, faeces, sweat, tears unless bloody."],
        ["Risk factors (Cardo 1997)", "**Deep injury**, visible blood on device, needle in artery or vein, terminal-AIDS source; zidovudine PEP cut risk **81%**."],
        ["First aid", "Soap and running water; let it bleed; **do not squeeze, suck or scrub**; no spirit or bleach; eyes - irrigate with water or saline."],
        ["Grading (NACO)", "**Mild** - small volume or superficial scratch; **moderate** - large volume or solid needle; **severe** - deep hollow-bore, visible blood, needle in vessel."],
        ["Source assessment", "HIV, HBsAg, anti-HCV with consent via ICTC; ART and viral load; **stop PEP if source reliably negative**."],
        ["PEP regimen", "**TLD (TDF 300 + 3TC 300 + DTG 50) once daily x 28 days**; within **2 h**, not after **72 h**; full course at first visit."],
        ["Alternatives", "Third drug ATV/r, DRV/r, LPV/r or RAL; **AZT backbone if CrCl under 50**; **never nevirapine**."],
        ["Hepatitis B", "Known responder - nothing; unvaccinated + positive source - **HBIG 0.06 mL/kg + vaccine**; non-responder x2 - HBIG twice."],
        ["Hepatitis C", "No PEP; **HCV RNA at 3-6 weeks**, anti-HCV at 4-6 months; DAA cure if infected."],
        ["Tests and follow-up", "Baseline HIV, HBsAg, anti-HBs, anti-HCV, creatinine, pregnancy; HIV at **3 months** (NACO: 6 weeks, 3 and 6 months); condoms, no blood donation."],
        ["Special groups", "Pregnancy - TLD safe; CKD - AZT; rifampicin - **DTG 50 mg BD**; metformin max about 1000 mg/day."],
        ["Prevention", "**Never recap**; white puncture-proof sharps container (**BMW Rules 2016**); safety devices; HBV vaccine for all staff; 24x7 PEP box."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Needlestick in the ward: the first hour",
        steps: [
          { label: "First aid", detail: "Soap and water, let it bleed; no squeezing, no spirit; irrigate eyes" },
          { label: "Report to PEP officer or casualty", detail: "Note time of exposure; PEP is 24x7", tone: "decision" },
          { label: "Grade the exposure", detail: "Mild, moderate, severe; intact skin or non-infectious fluid - no PEP" },
          { label: "Assess the source", detail: "Rapid HIV, HBsAg, anti-HCV with consent; ART and viral load" },
          { label: "Source positive or unknown - start TLD now", detail: "Within 2 h ideally, never after 72 h; do not wait for results", tone: "warn" },
          { label: "Baseline tests of worker", detail: "HIV, HBsAg, anti-HBs, anti-HCV, creatinine, pregnancy test" },
          { label: "Source negative - stop PEP", detail: "Unless window period with high risk", tone: "good" },
          { label: "Follow-up", detail: "72 h, 2 weeks, completion; HIV test at 3 months (NACO: 6 weeks, 3 and 6 months)", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Choosing the PEP regimen",
        steps: [
          { label: "Preferred: TLD once daily", detail: "TDF 300 + 3TC 300 + DTG 50 mg x 28 days", tone: "good" },
          { label: "DTG not possible: change third drug", detail: "ATV/r 300/100 OD, DRV/r 800/100 OD, LPV/r 400/100 BD or RAL 400 BD" },
          { label: "CrCl under 50 mL/min: change backbone", detail: "AZT 300 mg BD + dose-adjusted 3TC, or TAF" },
          { label: "On rifampicin", detail: "DTG 50 mg twice daily" },
          { label: "Resistant source", detail: "Start TLD, then adjust with ART centre or CoE", tone: "warn" },
          { label: "Never nevirapine", detail: "Fatal hepatotoxicity in HIV-negative people", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Hepatitis B prophylaxis after exposure",
        root: "Exposed worker - vaccination status",
        arms: [
          { label: "Known responder", tone: "good", steps: ["Anti-HBs 10 or more ever", "No treatment whatever the source"] },
          { label: "Unvaccinated", tone: "warn", steps: ["Source positive or high risk: HBIG 0.06 mL/kg", "Start vaccine 0, 1, 6 months"] },
          { label: "Response unknown", tone: "decision", steps: ["Test anti-HBs now", "Under 10: HBIG plus booster", "10 or more: nothing"] },
          { label: "Non-responder", tone: "warn", steps: ["After 1 series: HBIG once plus second series", "After 2 series: HBIG twice 1 month apart"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Occupational exposure** is contact of cut skin, mucosa or a sharp injury with blood or infectious fluid.",
            "It is a **medical emergency**; PEP must be available 24 hours a day.",
            "HIV risk is **0.3%** after a needlestick and **0.09%** after a mucosal splash.",
            "Hepatitis B is the most infectious: up to **30%** clinical hepatitis from an HBeAg-positive source.",
            "Most injuries happen during **recapping** and disposal; under half are reported in Indian surveys.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "Infectious fluids: **blood**, semen, vaginal fluid, CSF, pleural, peritoneal, synovial, pericardial and amniotic fluid.",
            "Urine, saliva, vomit, faeces, sweat and tears carry **no HIV risk** unless bloody.",
            "**Cardo 1997** risks: deep injury, visible blood, needle in a vessel, high viral load source.",
            "Zidovudine PEP reduced transmission by about **81%** in that study.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Mild**: small-volume splash on mucosa or cut skin, or superficial scratch.",
            "**Moderate**: large-volume splash, or superficial injury with a solid needle.",
            "**Severe**: deep hollow-bore injury, visible blood, or needle used in an artery or vein.",
            "Source is **positive, negative or unknown**; positive or unknown means start PEP.",
            "NACO 2021 dropped the old **two-drug basic regimen** and EC/SC codes.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Source: **rapid HIV test**, HBsAg and anti-HCV with consent through the ICTC.",
            "Worker baseline: HIV, HBsAg, **anti-HBs**, anti-HCV, creatinine and pregnancy test.",
            "A positive baseline HIV test means **prior infection**; refer to the ART centre.",
            "Repeat HIV test at **3 months**; NACO tests at 6 weeks, 3 and 6 months.",
            "For HCV, check **HCV RNA at 3-6 weeks**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Wash with soap and water**, let it bleed; never squeeze, suck or scrub.",
            "Irrigate an eye splash with water or saline; spit and rinse after a mouth splash.",
            "Give **TLD once daily for 28 days**: tenofovir, lamivudine and dolutegravir.",
            "Start within **2 hours** ideally and **never after 72 hours**.",
            "**Do not wait** for source or baseline results before the first dose.",
            "Stop PEP if the source is reliably **HIV-negative**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "If DTG cannot be used, change the third drug to **ATV/r, DRV/r, LPV/r or raltegravir**.",
            "If creatinine clearance is under 50, use **zidovudine** in place of tenofovir.",
            "**Never use nevirapine** for PEP because of fatal liver toxicity.",
            "Take DTG **2 hours before or 6 hours after** antacids, iron or calcium.",
            "Known HBV responder needs nothing; unvaccinated worker gets **HBIG plus vaccine**.",
            "No PEP exists for **hepatitis C**; treat with DAAs if infection appears.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy**: TLD is preferred and safe; the DTG neural tube signal did not hold.",
            "On **rifampicin**, give dolutegravir 50 mg twice daily.",
            "On **metformin**, limit the dose to about 1000 mg a day during PEP.",
            "**Resistant source**: start TLD and take ART centre advice the same day.",
            "Late presenters after 72 hours get **testing, HBV cover and counselling**, not HIV PEP.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **72 hours, 2 weeks** and at completion of 28 days.",
            "Use **condoms** and avoid blood donation until the final negative test.",
            "No need to stop work or change patient-care duties.",
            "Return at once with fever, rash or sore throat: suspect **acute HIV**.",
            "Seroconversion: start lifelong ART and report for **compensation and review**.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2024**: TLD preferred, full 28 days at first visit, tests at baseline and 3 months.",
            "**CDC 2025** nPEP: bictegravir/FTC/TAF or DTG-based regimens; tests at 4-6 and 12 weeks.",
            "**CDC 2020**: HCV RNA at 3-6 weeks for exposed health workers.",
            "Prevention follows the **BMW Rules 2016**: sharps in a white translucent puncture-proof container.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs after occupational exposure",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["TLD (TDF + 3TC + DTG)", "300/300/50 mg orally once daily", "28 days", "Nausea, insomnia; renal toxicity; separate from antacids, iron, calcium"],
            ["Zidovudine (with 3TC)", "300 mg orally twice daily", "28 days", "Anaemia, nausea; use when CrCl under 50"],
            ["Atazanavir/ritonavir", "300/100 mg orally once daily", "28 days", "Jaundice (indirect bilirubin); drug interactions"],
            ["Lopinavir/ritonavir", "400/100 mg orally twice daily", "28 days", "Diarrhoea, dyslipidaemia; poor completion"],
            ["HBIG", "0.06 mL/kg IM", "Once within 24 h (up to 7 days); twice in double non-responders", "Pain; costly and scarce"],
            ["Hepatitis B vaccine", "20 mcg IM deltoid", "0, 1, 6 months", "Local soreness; 5-10% non-response"],
          ],
        },
        {
          heading: "NACO exposure grading and decision",
          columns: ["Grade", "Example", "Source positive or unknown", "Source negative"],
          rows: [
            ["Mild", "Small splash on mucosa; superficial scratch", "TLD 28 days", "No PEP"],
            ["Moderate", "Large splash; superficial solid-needle injury", "TLD 28 days", "No PEP"],
            ["Severe", "Deep hollow-bore, visible blood, needle in vessel", "TLD at once", "No PEP"],
            ["No risk", "Intact skin; urine, saliva without blood", "No PEP", "No PEP"],
          ],
        },
        {
          heading: "Risk by virus",
          columns: ["Virus", "Needlestick risk", "Prophylaxis", "Follow-up test"],
          rows: [
            ["HIV", "0.3%", "TLD 28 days", "HIV at 3 months (NACO: 6 weeks, 3 and 6 months)"],
            ["Hepatitis B", "Up to 30% clinical, 62% seroconversion", "HBIG plus vaccine by status", "Anti-HBs; HBsAg at 6 months"],
            ["Hepatitis C", "0.2% (older 1.8%)", "None", "HCV RNA at 3-6 weeks"],
          ],
        },
      ],
      remember: [
        "**Rule of 3s**: HIV 0.3, HCV 3, HBV 30 percent (mnemonic; measured HCV is 1.8 or lower).",
        "**Wash, report, grade, TLD, test**: the order of every PEP answer.",
        "**2 hours ideal, 72 hours limit, 28 days course, 3 months test**.",
        "**Start first, test later**: never wait for the source result.",
        "**No nevirapine** in PEP; no PEP for intact skin or saliva.",
        "A **known HBV responder needs nothing** after any exposure.",
        "**HCV has no PEP**; check RNA at 3-6 weeks and cure with DAAs.",
        "**Never recap**; sharps go in the white translucent container.",
      ],
    },
  },
};

export default revision;
