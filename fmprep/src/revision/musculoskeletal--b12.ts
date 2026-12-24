import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "musculoskeletal-polymyalgia-gca": {
    checked: "2026-12",
    updated: [
      "EULAR 2025 (published July 2026): first joint PMR and large-vessel vasculitis recommendations; GCA specialist assessment within 24 hours; GCA steroid 15-20 mg by 2-3 months and stop aimed at 12-18 months",
      "EMA/FDA April 2025: upadacitinib 15 mg daily approved for adult GCA",
      "FDA 2023: sarilumab approved for PMR with inadequate steroid response",
      "ACR/EULAR 2022: halo sign equals biopsy at 5 points; 6 or more classifies as GCA",
    ],
    master: {
      heading: "PMR and GCA on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "PMR: girdle pain and stiffness over 50 with high ESR. GCA: granulomatous large-vessel arteritis"],
        ["Link", "Half of GCA has PMR; 15-20% of PMR develops GCA"],
        ["Mechanism", "Dendritic cells, Th17/IL-6 (systemic), Th1/interferon-gamma (vessel), giant cells, intimal narrowing"],
        ["PMR history", "Both shoulders and hips, stiffness over 45 minutes, cannot turn in bed or comb hair"],
        ["GCA history", "New headache, scalp tenderness, jaw claudication, amaurosis, diplopia"],
        ["Signs", "Normal power; tender pulseless temporal artery; chalky-white disc; arm BP difference"],
        ["Tests", "ESR, CRP, CBC, CK normal, TSH, anti-CCP, protein electrophoresis"],
        ["Confirm", "Ultrasound halo; temporal artery biopsy 1 cm or more; PET or CT angiography"],
        ["PMR treatment", "Prednisolone 15-25 mg; 10 mg by 4-8 weeks; then 1 mg less every 4 weeks"],
        ["GCA treatment", "Prednisolone 40-60 mg today; IV methylprednisolone if eye or brain signs"],
        ["Steroid-sparing", "Methotrexate; tocilizumab; sarilumab (PMR); upadacitinib (GCA)"],
        ["Protect", "Calcium, vitamin D, alendronate, glucose, BP, TB check, vaccines, steroid card"],
        ["Refer", "GCA within 24 hours; visual symptoms the same hour"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Over 50 with girdle pain or new headache",
        steps: [
          {
            label: "Visual loss, amaurosis, diplopia or stroke?",
            detail: "Yes: methylprednisolone 500 mg-1 g IV now, or prednisolone 60 mg orally, and transfer",
            tone: "warn",
          },
          {
            label: "New headache, jaw claudication or scalp tenderness?",
            detail: "Yes: treat as GCA; prednisolone 40-60 mg today, specialist within 24 hours",
            tone: "warn",
          },
          {
            label: "Girdle pain only: test power and CK",
            detail: "Weak or CK high: work up for myositis, statin, thyroid",
            tone: "decision",
          },
          {
            label: "Send ESR, CRP, CBC, TSH, anti-CCP, calcium, ALP, SPEP",
            detail: "ESR and CRP normal: think fibromyalgia, capsulitis",
          },
          {
            label: "PMR likely: prednisolone 15-25 mg daily",
            detail: "Review at 1 week",
          },
          {
            label: "Marked relief within a week?",
            detail: "Yes: PMR supported, start taper. No: revise the diagnosis",
            tone: "good",
          },
        ],
      },
      {
        kind: "ladder",
        heading: "Steroid-sparing steps in PMR and GCA",
        steps: [
          {
            label: "Prednisolone alone",
            detail: "PMR 15-25 mg; GCA 40-60 mg; bone protection from day 1",
          },
          {
            label: "Relapse: go back to last effective dose",
            detail: "Reduce again over 4-8 weeks; check for infection first",
            tone: "decision",
          },
          {
            label: "Add methotrexate weekly",
            detail: "PMR 7.5-10 mg; GCA 10-15 mg; folic acid 5 mg weekly",
          },
          {
            label: "IL-6 receptor blocker by specialist",
            detail: "Tocilizumab 162 mg SC weekly (GCA); sarilumab 200 mg every 2 weeks (PMR)",
            tone: "good",
          },
          {
            label: "Upadacitinib 15 mg daily for GCA",
            detail: "Check TB, zoster, clot and heart risk first",
            tone: "warn",
          },
        ],
      },
      {
        kind: "compare",
        heading: "PMR versus GCA",
        columns: ["Feature", "PMR", "GCA"],
        rows: [
          ["Site", "Shoulder and hip girdle bursae", "Carotid branches and aorta"],
          ["Main symptom", "Pain and morning stiffness", "Headache, jaw claudication"],
          ["Danger", "Steroid side effects", "Permanent blindness, stroke, aneurysm"],
          ["Best test", "Clinical plus ESR and CRP", "Ultrasound halo or biopsy"],
          ["Start dose", "Prednisolone 15-25 mg", "Prednisolone 40-60 mg or IV pulse"],
          ["Referral", "Routine specialist review", "Within 24 hours"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**PMR**: pain and stiffness of both shoulders and hips after 50, with high ESR and normal power.",
            "**GCA**: granulomatous inflammation of the aorta and carotid branches; can blind within hours.",
            "About **half of GCA patients have PMR**; 15-20% of PMR patients develop GCA.",
            "Peak age is **70-80 years**; women are affected 2-3 times more often.",
            "GCA is under-recognised in India; it does occur here.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "Adventitial dendritic cells recruit **CD4 T cells**.",
            "**Th17 and IL-6** cause fever, high CRP and anaemia; steroids quieten this arm fast.",
            "**Th1 and interferon-gamma** drive giant cells and vessel damage; this arm persists, so relapse is common.",
            "**Intimal thickening** narrows the lumen and causes ischaemia.",
            "Posterior ciliary artery occlusion causes **arteritic AION**.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Cannot turn in bed, comb hair or rise from a low seat; stiffness **over 45 minutes**.",
            "Low fever, weight loss and fatigue may mimic tuberculosis.",
            "GCA: new headache, scalp tenderness, **jaw claudication**.",
            "**Amaurosis fugax or double vision** warns of permanent blindness.",
            "Large-vessel GCA may show only fever, arm claudication and very high ESR.",
          ],
        },
        {
          title: "Examination",
          points: [
            "Power is **normal** once pain is allowed for.",
            "Temporal artery may be thick, tender and pulseless; a normal artery does not exclude GCA.",
            "Check visual acuity, pupils and fundus: **chalky-white swollen disc**.",
            "Measure **BP in both arms** and listen for bruits.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Myositis**: weakness and high CK.",
            "**Elderly-onset RA**: small joints, anti-CCP positive.",
            "**Osteomalacia and hypothyroidism**: check vitamin D, ALP and TSH.",
            "**Fibromyalgia**: ESR and CRP normal.",
            "**Myeloma, TB, endocarditis**: high ESR with fever, bone pain or murmur.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**ESR usually over 50**; CRP is more sensitive; CK is normal.",
            "High platelets support GCA.",
            "Ultrasound **halo sign** first; it fades within days of steroids.",
            "Biopsy **1 cm or more**; positive for at least 2 weeks after starting steroids.",
            "GCA criteria: **6 or more points**; halo or biopsy scores 5.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**PMR**: prednisolone **15-25 mg** daily; expect relief within a week.",
            "Reach 10 mg by 4-8 weeks, then cut 1 mg every 4 weeks.",
            "**GCA**: prednisolone **40-60 mg** daily, first dose in the clinic.",
            "**Eye or brain signs**: methylprednisolone 500 mg-1 g IV for 3 days.",
            "Start calcium, vitamin D and **alendronate** on the same day.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "GCA taper: **15-20 mg by 2-3 months**; stop by 12-18 months.",
            "Relapse: return to last effective dose; add **methotrexate**.",
            "**Tocilizumab** 162 mg weekly or **upadacitinib** 15 mg daily for GCA.",
            "**Sarilumab** 200 mg every 2 weeks for relapsing PMR.",
            "CRP is unreliable on IL-6 blockers; follow symptoms and imaging.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Blindness** is permanent; the second eye may follow in 1-2 weeks.",
            "Stroke, scalp necrosis and late **thoracic aortic aneurysm** can occur.",
            "No response to 20-25 mg prednisolone: look for cancer, infection or RA.",
            "Collapse on long-term steroid: **adrenal crisis**, hydrocortisone 100 mg IV.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Suspected GCA: specialist **within 24 hours**; visual symptoms the same hour.",
            "Review at 1-2 weeks, then every 4-8 weeks in year one.",
            "Each visit: headache, jaw, vision, BP, glucose, ESR and CRP.",
            "Give a written taper chart, steroid card and sick-day rule.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs for PMR and GCA",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Prednisolone (PMR)", "15-25 mg oral daily", "1-2 years with taper", "Sugar, BP, bone loss, infection"],
            ["Prednisolone (GCA)", "40-60 mg oral daily", "12-18 months target", "As above; delirium, myopathy"],
            ["Methylprednisolone", "500 mg-1 g IV daily", "3 days", "High sugar, low potassium, psychosis"],
            ["Methotrexate", "7.5-15 mg once weekly", "Months to years", "Cytopenia, liver; folic acid 5 mg weekly"],
            ["Tocilizumab (GCA)", "162 mg SC weekly", "With 26-week taper", "Infection, perforation; masks CRP"],
            ["Sarilumab (PMR)", "200 mg SC every 2 weeks", "With short taper", "Neutropenia; masks CRP"],
            ["Upadacitinib (GCA)", "15 mg oral daily", "With 26-week taper", "Zoster, TB, clots, heart events"],
            ["Alendronate", "70 mg oral weekly", "While on steroid", "Oesophagitis; avoid eGFR under 35"],
          ],
        },
        {
          heading: "PMR versus mimics",
          columns: ["Condition", "Clue", "ESR", "CK"],
          rows: [
            ["PMR", "Stiffness over 45 minutes, power normal", "High", "Normal"],
            ["Myositis", "Proximal weakness", "Variable", "High"],
            ["Elderly-onset RA", "Small joints, anti-CCP", "High", "Normal"],
            ["Fibromyalgia", "Widespread tenderness", "Normal", "Normal"],
            ["Osteomalacia", "High ALP, low vitamin D", "Normal", "Normal"],
            ["Myeloma", "Bone pain, M band", "Very high", "Normal"],
          ],
        },
        {
          heading: "GCA criteria (ACR/EULAR 2022; age 50 or more)",
          columns: ["Item", "Points"],
          rows: [
            ["Biopsy positive or halo sign", "5"],
            ["ESR 50 or more, or CRP 10 mg/L or more", "3"],
            ["Sudden visual loss", "3"],
            ["Jaw claudication, temporal headache, scalp tenderness, abnormal artery", "2 each"],
            ["Shoulder or neck morning stiffness", "2"],
            ["Bilateral axillary disease, aortic PET activity", "2 each"],
            ["Classify as GCA", "6 or more"],
          ],
        },
      ],
      remember: [
        "**15 for shoulders, 60 for the skull, 1 gram for the eye**.",
        "**Treat first, biopsy later**: histology stays positive for at least 2 weeks.",
        "**Pain is PMR, weakness is myositis**.",
        "**Jaw claudication** predicts visual loss.",
        "**Chalky-white disc** is arteritic AION.",
        "**Normal CRP on tocilizumab means nothing**.",
        "**Poor steroid response** means wrong diagnosis, not low dose.",
      ],
    },
  },
};

export default revision;
