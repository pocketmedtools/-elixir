import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "preventive-food-safety-adulteration": {
    checked: "2026-12",
    updated: [
      "Jan Vishwas Act 2026: FSS Act changes in force from 1 October 2026 - section 62 omitted, section 60 term reduced.",
      "FSSAI Licensing Amendment Regulations 2026: registration up to Rs 1.5 crore turnover from 1 April 2026.",
      "FSSAI advisory of 16 April 2026: stricter inspection against calcium carbide ripening.",
    ],
    master: {
      heading: "Food safety and adulteration on one page",
      columns: ["Heading", "What to write"],
      rows: [
        [
          "Definition",
          "Adulterant = anything making food unsafe, sub-standard, misbranded or with extraneous matter",
        ],
        ["Law", "FSS Act 2006 (replaced PFA 1954); FSSAI; rules from 5 August 2011; amended 2023 and 2026"],
        ["Officers", "Commissioner of Food Safety, Designated Officer, Food Safety Officer, Food Analyst (14 days)"],
        [
          "Key sections",
          "35 notification; 40 purchaser's test; 51 sub-standard; 52 misbranded; 59 unsafe; 65 compensation",
        ],
        ["Types", "Intentional, incidental, metallic; plus natural toxicants"],
        [
          "Key tests",
          "Iodine blue = starch; HCl magenta = metanil yellow; nitric acid orange-red = argemone; Baudouin crimson = vanaspati",
        ],
        ["Epidemic dropsy", "Argemone oil, sanguinarine: leg oedema, erythema, diarrhoea, heart failure, glaucoma"],
        ["Lathyrism", "Khesari dal, BOAA: irreversible spastic paraparesis, normal sensation"],
        ["Other toxins", "Lead chromate, TOCP neuropathy, aflatoxin and HCC, pyrrolizidine VOD"],
        ["Treatment", "Stop the food, ORS, treat the toxidrome, tonometry in dropsy, chelate high lead"],
        [
          "Outbreak",
          "Case definition, epidemic curve, food-specific attack rates, samples, notify IDSP and food officer",
        ],
        ["Prevention", "WHO five keys; HACCP seven principles; danger zone 5-60 degrees C; labelled food"],
        ["India data", "2023-24: 33,808 of 170,513 samples (19.8%) non-conforming"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "From suspicion to action: illness after shared food",
        steps: [
          {
            label: "Two or more people ill after one food",
            detail: "Ask food, place, time, onset, who else ate",
            tone: "neutral",
          },
          {
            label: "Time of onset?",
            detail: "1-6 h toxin; 6-72 h infection; minutes chemical; weeks argemone or lead",
            tone: "decision",
          },
          {
            label: "Look for a toxidrome or danger sign",
            detail: "Miosis, cyanosis, paralysis, shock, heart failure: admit",
            tone: "warn",
          },
          {
            label: "Stop the food and seal a sample",
            detail: "Keep label, batch number and bill",
            tone: "neutral",
          },
          {
            label: "Send stool, vomitus, blood and food",
            detail: "Before antibiotics; keep cold",
            tone: "neutral",
          },
          {
            label: "Notify",
            detail: "District surveillance unit and Designated Officer",
            tone: "neutral",
          },
          {
            label: "Food-specific attack rates, recall, health education",
            detail: "Highest risk ratio names the vehicle",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Managing epidemic dropsy",
        steps: [
          {
            label: "Stop the oil for the whole household",
            detail: "Send the oil for the nitric acid test and chromatography",
            tone: "warn",
          },
          {
            label: "Rest, protein-rich diet, vitamins",
            detail: "No specific antidote exists",
            tone: "neutral",
          },
          {
            label: "Treat oedema and heart failure",
            detail: "Furosemide 20-40 mg; watch potassium",
            tone: "neutral",
          },
          {
            label: "Tonometry in every patient",
            detail: "Glaucoma is open-angle and often painless",
            tone: "warn",
          },
          {
            label: "Lower eye pressure",
            detail: "Timolol 0.5% twice daily; acetazolamide 250 mg up to four times daily",
            tone: "neutral",
          },
          {
            label: "Surgery if pressure stays high; follow vision",
            detail: "Refer to ophthalmology early",
            tone: "good",
          },
        ],
      },
      {
        kind: "branch",
        heading: "Non-compliant food under the FSS Act",
        root: "Food sample fails the standard",
        arms: [
          {
            label: "Sub-standard",
            tone: "neutral",
            steps: ["Below the standard, not harmful", "Penalty up to Rs 5 lakh", "Adjudicating Officer"],
          },
          {
            label: "Misbranded",
            tone: "neutral",
            steps: ["False or misleading label", "Penalty up to Rs 3 lakh", "Adjudicating Officer"],
          },
          {
            label: "Unsafe",
            tone: "warn",
            steps: ["Injurious to health", "Section 59: prison and fine, up to life if death", "Court"],
          },
          {
            label: "Extraneous matter",
            tone: "neutral",
            steps: ["Stones, husk, straw", "Penalty up to Rs 1 lakh"],
          },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Adulterant**: material that makes food unsafe, sub-standard, misbranded or containing extraneous matter.",
            "**Law**: Food Safety and Standards Act 2006; it replaced the PFA Act 1954.",
            "**FSSAI** sets standards; state Commissioners of Food Safety enforce them.",
            "In 2023-24, **19.8%** of tested Indian samples were non-conforming.",
            "Non-conforming does not mean poisonous; it includes sub-standard and misbranded food.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Economic gain** is the main reason for adulteration.",
            "**Intentional**: water, starch, dyes, vanaspati, brick powder.",
            "**Incidental**: pesticides, larvae, rodent droppings.",
            "**Metallic**: lead, arsenic, mercury, tin.",
            "Loose, unlabelled food and festival demand raise the risk.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**Sanguinarine** blocks sodium-potassium ATPase and makes capillaries leak.",
            "**BOAA** is a glutamate analogue that kills corticospinal neurons.",
            "**Lead** blocks haem synthesis and harms the child's brain.",
            "**TOCP** causes a delayed neuropathy after 1-3 weeks.",
            "**Aflatoxin** acts with hepatitis B to cause liver cancer.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Sub-standard**: below standard but not harmful; fine up to Rs 5 lakh.",
            "**Misbranded**: false label; fine up to Rs 3 lakh.",
            "**Unsafe**: injurious; section 59, up to life imprisonment if a consumer dies.",
            "**Section 40** lets a buyer have food analysed.",
            "**Section 65** gives at least Rs 5 lakh compensation for death.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "**Epidemic dropsy**: family cluster, swollen red legs, diarrhoea, breathlessness, glaucoma.",
            "**Lathyrism**: stiff scissoring gait with normal sensation and sphincters.",
            "**Lead**: colic, constipation, anaemia, poor school performance, wrist drop.",
            "**Dhatura**: dilated pupils, dry skin, delirium.",
            "**Organophosphate**: small pupils, secretions, fasciculation.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Iodine** blue means starch.",
            "**Hydrochloric acid** magenta means metanil yellow.",
            "**Nitric acid** orange-red means argemone oil; chromatography confirms.",
            "**Baudouin test** crimson means vanaspati.",
            "Home tests raise suspicion; an accredited laboratory gives legal proof.",
            "Check **eye pressure** in every dropsy patient.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop the food** for everyone and seal a sample with its label.",
            "Give **ORS**; add zinc for 14 days in children.",
            "Treat dropsy with rest, protein, cautious furosemide and glaucoma drugs.",
            "Lathyrism has **no cure**: physiotherapy, antispastic drugs and aids.",
            "Give **atropine** for cholinergic signs and **methylene blue** for symptomatic methaemoglobinaemia.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Admit shock, paralysis, cyanosis, heart failure, encephalopathy or bloody stool with fever.",
            "**Notify** the surveillance unit and the Designated Officer for any cluster.",
            "Repeat eye pressure and vision checks after dropsy.",
            "Recheck blood lead after removing the source.",
          ],
        },
        {
          title: "Prevention",
          points: [
            "**WHO five keys**: clean, separate, cook, safe temperature, safe water and raw materials.",
            "Danger zone is **5-60 degrees C**; cook to 70 degrees C.",
            "**HACCP** controls hazards during production, in seven steps.",
            "Buy sealed, labelled food with an FSSAI number.",
            "**Ethylene up to 100 ppm** is allowed for ripening; calcium carbide is banned.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**1 October 2026**: section 62 omitted; section 60 maximum term cut to three months.",
            "**1 April 2026**: registration now covers turnover up to Rs 1.5 crore.",
            "**April 2026**: FSSAI ordered stricter action on calcium carbide.",
            "**Trans fat** limit is 2% since January 2022.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["ORS", "200-400 mL oral after each stool (adult)", "Until diarrhoea stops", "Not in shock or ileus"],
            ["Zinc", "20 mg oral daily (10 mg at 2-6 months)", "14 days", "Vomiting"],
            ["Furosemide", "20-40 mg oral or IV", "By oedema", "Hypokalaemia"],
            ["Timolol 0.5%", "1 drop twice daily", "Until pressure controlled", "Asthma, heart block"],
            ["Acetazolamide", "250 mg oral up to four times daily", "Short term", "Sulfa allergy, stones"],
            ["Atropine", "1-3 mg IV, double every 5 minutes", "Until chest clear", "Delirium, ileus"],
            ["Methylene blue", "1-2 mg/kg IV over 5 minutes", "Repeat once if needed", "G6PD deficiency, SSRIs"],
            ["Succimer", "10 mg/kg oral 8-hourly, then 12-hourly", "5 days, then 14 days", "Neutropenia, rash"],
          ],
        },
        {
          heading: "Adulterant and test",
          columns: ["Food", "Adulterant", "Test"],
          rows: [
            ["Milk, paneer", "Starch", "Iodine blue"],
            ["Dal, turmeric", "Metanil yellow", "HCl magenta"],
            ["Mustard oil", "Argemone oil", "Nitric acid orange-red"],
            ["Ghee", "Vanaspati", "Baudouin crimson"],
            ["Turmeric", "Lead chromate", "Yellow streaks in water; laboratory lead test"],
            ["Vegetables", "Malachite green", "Green stain on paraffin cotton"],
          ],
        },
        {
          heading: "Dropsy versus its mimics",
          columns: ["Feature", "Epidemic dropsy", "Wet beriberi", "Nephrotic syndrome"],
          rows: [
            ["Cause", "Argemone oil", "Thiamine deficiency", "Glomerular disease"],
            ["Cluster", "Household", "Shared poor diet", "None"],
            ["Skin", "Red, warm, tender", "Warm", "Pale"],
            ["Eye", "Glaucoma", "Normal", "Normal"],
            ["Key test", "Oil test, tonometry", "Response to thiamine", "Heavy proteinuria"],
          ],
        },
      ],
      remember: [
        "**Mustard oil + swollen legs + glaucoma** = argemone.",
        "**Dal + stiff legs + normal sensation** = lathyrism.",
        "Sections **35-40-59-65**: notify, test, punish, compensate.",
        "Iodine for starch, HCl for metanil yellow, nitric acid for argemone.",
        "First act in a cluster: **stop the food, seal the sample, notify**.",
        "HACCP prevents; sampling only detects.",
        "PFA 1954 is history; write **FSS Act 2006**.",
      ],
    },
  },
};

export default revision;
