import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "geriatrics-ethics-nmc-regulations": {
    checked: "2026-10",
    updated: [
      "NMC Guidelines on Ethical Advertising and Public Communication (6 October 2026): cover doctors, hospitals, social media, influencers and AI.",
      "NMC RMP Conduct Regulations 2023 remain in abeyance (notification of 23 August 2023); IMC Regulations 2002 apply.",
      "UCPMP 2024: companies barred from gifts, travel and hospitality to doctors and families.",
      "Punjab and Haryana High Court (August 2025): legible prescription is part of the right to health.",
    ],
    master: {
      heading: "NMC conduct regulations on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Law in force", "**IMC Regulations 2002** (amended 2009, 2016, 2020). NMC RMP Regulations 2023 **in abeyance since 23 August 2023**."],
        ["Prescribing", "**1.5**: generic, legible, preferably capitals, rational. **1.4**: registration number on pad, certificate, receipt."],
        ["Drugs with extra rules", "Steroids or psychotropics need an absolute indication (7.8); no secret remedies (6.5); Schedule X and NDPS never by teleconsultation."],
        ["Records", "**3 years; copies in 72 hours**; certificate register with thumb impression (1.3)."],
        ["Fees and commission", "Display fees; no fee-splitting (6.4); no open shop (6.3)."],
        ["Industry", "**6.8**: no gifts, travel, hospitality, cash; no endorsement. UCPMP 2024 binds the company."],
        ["Advertising allowed", "Seven announcements; plain signboard; factual information; health education."],
        ["Advertising banned (2026)", "Testimonials even with consent, superlatives, guarantees, discounts, bought reviews, paid ranking, AI promotional campaigns."],
        ["Duty to patient", "Never refuse an emergency; no withdrawal without notice (2.4); chaperone; secrecy (7.14)."],
        ["Misconduct", "False certificates, sex determination, improper conduct, covering a quack, no written consent, touts, false specialist claim."],
        ["Process", "State Medical Council decides within 6 months; appeal to EMRB, then NMC, 60 days."],
        ["Punishment", "Warning, temporary removal, permanent erasure. No compensation from the council."],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Can I publish this? Check before posting",
        steps: [
          { label: "Is any patient recognisable?", detail: "If yes: stop, unless written permission, anonymised, and for teaching or science", tone: "decision" },
          { label: "Does it praise me or my hospital?", detail: "Best, No. 1, success rate, testimonial: do not post", tone: "warn" },
          { label: "Does it offer a price deal?", detail: "Discount, coupon, limited offer: do not post", tone: "warn" },
          { label: "Is every fact verifiable?", detail: "Evidence-based and not frightening", tone: "decision" },
          { label: "Show who you are", detail: "Name, qualification, registration status and number" },
          { label: "Post as health education", detail: "Do not treat individuals in comments or messages", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Complaint and appeal pathway",
        steps: [
          { label: "Written complaint", detail: "To the State Medical Council of registration" },
          { label: "Notice and hearing", detail: "Doctor heard in person or through a pleader; decision within 6 months" },
          { label: "Order", detail: "Warning, removal for a period, or permanent erasure", tone: "warn" },
          { label: "Appeal to EMRB", detail: "NMC Act Section 30; remember 60 days", tone: "decision" },
          { label: "Appeal to the Commission", detail: "Then writ in the High Court" },
        ],
      },
      {
        kind: "compare",
        heading: "2002 code versus the suspended 2023 code",
        columns: ["Point", "2002 (in force)", "2023 (in abeyance)"],
        rows: [
          ["Generics", "Should; preferably capitals", "Compulsory with penalty"],
          ["Industry meetings", "No travel or hospitality (6.8)", "No sponsored education at all"],
          ["Refusing abusive patient", "Not expressly stated", "Expressly allowed, not in emergency"],
          ["Social media", "Not mentioned", "Specific rules (now in 2026 guidelines)"],
          ["Penalties", "Council's discretion", "Five graded levels"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "The **conduct code** sets out what is punishable in a doctor's behaviour.",
            "**Professional misconduct** is a breach of the code; harm need not be proved.",
            "**IMC Regulations 2002 are in force**.",
            "**NMC Regulations 2023 are in abeyance** since 23 August 2023.",
            "Parent law: **NMC Act 2019**; ethics is handled by the **EMRB** and State Medical Councils.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Eight chapters: code, patients, consultation, colleagues, public, **unethical acts (6)**, **misconduct (7)**, punishment (8).",
            "Chapter 6: advertising, open shop, commission, secret remedies, industry.",
            "Chapter 7: certificates, sex determination, improper conduct, secrecy, consent, touts.",
            "Know the numbers **1.3, 1.5, 6.1, 6.4, 6.8, 7.7 and 7.14**.",
          ],
        },
        {
          title: "Prescribing and records",
          points: [
            "**Generic name, legible, preferably capitals, rational** (1.5).",
            "**Registration number** on prescription, certificate, receipt and in the clinic (1.4).",
            "Write dose, route, frequency, duration, quantity, date and signature.",
            "No steroid or psychotropic without an **absolute indication** (7.8).",
            "Keep indoor records **3 years**; give copies within **72 hours**.",
            "Certify only what you examined, on that date; **never backdate**.",
          ],
        },
        {
          title: "Fees and industry",
          points: [
            "**Display fees** and tell them before the service.",
            "Commission for referral is **fee-splitting** (6.4), whatever name it is given.",
            "**6.8 bars gifts, travel, hospitality and cash** from industry, for self and family.",
            "Do not endorse any product in public.",
            "**UCPMP 2024** places the matching ban on companies.",
          ],
        },
        {
          title: "Advertising and social media",
          points: [
            "**Soliciting patients is unethical** (6.1).",
            "Seven announcements allowed: start, type, address, absence, resumption, succession, charges.",
            "Signboard: name, qualification, speciality, registration number only (7.13).",
            "2026 guidelines ban **testimonials even with consent**.",
            "Also banned: superlatives, guarantees, discounts, bought reviews, paid rankings, AI promotional campaigns.",
            "**Health education is allowed** if you show your name and registration number.",
          ],
        },
        {
          title: "Duties to the patient",
          points: [
            "You may choose patients, but **never refuse an emergency**.",
            "Do not withdraw **without adequate notice** and handover (2.4).",
            "Use a chaperone; improper conduct is misconduct (7.4).",
            "Written consent before operation (7.16); secrecy always (7.14).",
          ],
        },
        {
          title: "Complaint and punishment",
          points: [
            "Complaint goes to the **State Medical Council**; decision within **6 months**.",
            "Punishment: warning, temporary removal, or permanent erasure.",
            "Appeal to **EMRB**, then the **NMC**, within **60 days**.",
            "**Compensation** comes only from consumer or civil courts.",
            "On getting a notice: call the insurer, preserve records, reply on time.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**6 October 2026**: NMC advertising guidelines for doctors and hospitals.",
            "**August 2025**: High Court made legible prescription part of Article 21.",
            "**March 2024**: UCPMP for drug companies.",
            "**2023 code** proposed 30 CPD credits in 5 years and compulsory generics.",
          ],
        },
      ],
      tables: [
        {
          heading: "Prescription rules by drug class",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Cefixime (H1)", "200 mg oral twice daily", "Exact days, no refill", "Chemist keeps H1 register 3 years"],
            ["Alprazolam (H1)", "0.25 mg oral at night", "2-4 weeks at most", "Falls, dependence; never by teleconsultation"],
            ["Tramadol (H1)", "50 mg oral up to 6-hourly", "Few days", "Seizures; never by teleconsultation"],
            ["Methylphenidate (X)", "5-10 mg oral, specialist", "Limited dated supply", "Prescription in duplicate"],
            ["Morphine (NDPS)", "5 mg oral 4-hourly to start", "Regular review", "Recognised institution; add laxative"],
            ["Prednisolone (H)", "By indication, oral", "Write stop date or taper", "Needless use is misconduct (7.8)"],
          ],
        },
        {
          heading: "Advertising - allowed and not allowed",
          columns: ["Item", "Allowed", "Not allowed"],
          rows: [
            ["Signboard", "Name, degree, speciality, registration number", "Photo, slogans, board at chemist"],
            ["Claims", "Verifiable facts", "Best, guaranteed, 100% success"],
            ["Reviews", "Unprompted by patient", "Testimonials, bought or requested"],
            ["Images", "Anonymised teaching use", "Before-after for promotion"],
            ["Price", "Displayed charges", "Discounts, coupons, cashback"],
          ],
        },
        {
          heading: "Misconduct versus negligence",
          columns: ["Feature", "Misconduct", "Negligence"],
          rows: [
            ["Harm needed", "No", "Yes"],
            ["Forum", "State Medical Council, EMRB, NMC", "Consumer, civil or criminal court"],
            ["Result", "Warning, suspension, erasure", "Compensation or punishment"],
            ["Example", "False certificate", "Injury from missed allergy"],
          ],
        },
      ],
      remember: [
        "**2002 is the law, 2023 is asleep, 2026 is for advertising.**",
        "**3 and 72**: records for 3 years, copies in 72 hours.",
        "**START + CA**: Start, Type, Address, Resumption, Taking over, Charges, Absence - the seven announcements.",
        "**6.8 binds the doctor, UCPMP binds the company.**",
        "Council takes the **licence**; court gives the **money**.",
        "Consent does **not** make a promotional testimonial legal.",
        "Pad, board, receipt, certificate: registration number on all four.",
      ],
    },
  },
};

export default revision;
