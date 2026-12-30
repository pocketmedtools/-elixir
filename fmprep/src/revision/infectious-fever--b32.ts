import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "infectious-fever-fever-returning-traveller": {
    checked: "2026-12",
    updated: [
      "WHO Arboviral Guideline 2025: first combined guidance for dengue, chikungunya, Zika and yellow fever; avoid NSAIDs",
      "UKHSA 2026: consider malaria in any illness within a year of tropical travel; daily films for 3 days"
    ],
    master: {
      heading: "Fever in the returning traveller: the whole topic in one table",
      columns: [
        "Heading",
        "What to write"
      ],
      rows: [
        [
          "Rule one",
          "Malaria until excluded: rapid test and smear today"
        ],
        [
          "Triage",
          "Sick? VHF risk? Malaria? What else fits?"
        ],
        [
          "History",
          "Place, period, practice, protection, patient"
        ],
        [
          "Under 14 days",
          "Dengue, chikungunya, influenza, rickettsia, falciparum"
        ],
        [
          "2-6 weeks",
          "Malaria, typhoid, hepatitis, acute HIV"
        ],
        [
          "Over 6 weeks",
          "Vivax, TB, kala-azar, amoebic abscess"
        ],
        [
          "Tests",
          "Smear daily for 3 days, CBC, LFT, creatinine, cultures, NS1"
        ],
        [
          "Falciparum",
          "Artemether-lumefantrine 3 days; IV artesunate if severe"
        ],
        [
          "Vivax",
          "Chloroquine 3 days plus primaquine 14 days"
        ],
        [
          "Dengue",
          "Fluids, paracetamol, watch as fever falls, no NSAIDs"
        ],
        [
          "Typhoid",
          "Azithromycin 7 days; ceftriaxone if severe; meropenem for XDR"
        ],
        [
          "VHF",
          "Isolate, PPE, call; exposure within 21 days"
        ],
        [
          "Admit",
          "Falciparum, danger signs, pregnancy, infant, uncertain follow-up"
        ]
      ]
    },
    flows: [
      {
        kind: "flow",
        heading: "First hour with a febrile traveller",
        steps: [
          {
            label: "Vital signs, glucose, consciousness, bleeding",
            detail: "Danger sign: resuscitate and admit",
            tone: "warn"
          },
          {
            label: "VHF, Nipah or MERS exposure within 21 days?",
            detail: "Yes: isolate and call before sampling",
            tone: "decision"
          },
          {
            label: "Malaria rapid test and smear the same day",
            detail: "CBC, creatinine, LFT, blood cultures"
          },
          {
            label: "Malaria positive",
            detail: "Severe: IV artesunate. Uncomplicated: treat by species and origin",
            tone: "good"
          },
          {
            label: "Malaria negative",
            detail: "Repeat daily for 3 days"
          },
          {
            label: "Use dates, exposure and signs",
            detail: "Dengue, typhoid, rickettsia, leptospirosis, common infection"
          }
        ]
      },
      {
        kind: "branch",
        heading: "Differential by incubation period",
        root: "Time from exposure to fever",
        arms: [
          {
            label: "Under 14 days",
            tone: "warn",
            steps: [
              "Dengue and chikungunya",
              "Falciparum malaria",
              "Rickettsia, influenza, leptospirosis"
            ]
          },
          {
            label: "2-6 weeks",
            tone: "decision",
            steps: [
              "Malaria",
              "Typhoid",
              "Hepatitis A or E, acute HIV"
            ]
          },
          {
            label: "Over 6 weeks",
            steps: [
              "Vivax or ovale malaria",
              "TB, kala-azar",
              "Amoebic liver abscess, brucellosis"
            ]
          }
        ]
      },
      {
        kind: "compare",
        heading: "Malaria, dengue or typhoid",
        columns: [
          "Feature",
          "Malaria",
          "Dengue",
          "Typhoid"
        ],
        rows: [
          [
            "Onset",
            "Rigors, irregular fever",
            "Sudden high fever",
            "Gradual rise"
          ],
          [
            "Clue",
            "Spleen, jaundice",
            "Rash, eye pain, bleeding",
            "Abdominal symptoms"
          ],
          [
            "Blood count",
            "Low platelets, anaemia",
            "Low WBC, rising haematocrit",
            "Normal or low WBC"
          ],
          [
            "Test",
            "Smear and rapid test",
            "NS1, then IgM",
            "Blood culture"
          ],
          [
            "Treatment",
            "ACT or IV artesunate",
            "Fluids, paracetamol",
            "Azithromycin or ceftriaxone"
          ]
        ]
      }
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Fever after travel is **malaria until excluded**.",
            "Malaria was the top specific cause, found in **21%** of febrile returned travellers.",
            "**Dengue** leads from most of Asia and Latin America.",
            "**Enteric fever** is linked mainly to South Asia.",
            "Common infections such as influenza and UTI still occur."
          ]
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Visiting friends and relatives** carries high risk.",
            "Night bites suggest **malaria**; day bites suggest **dengue**.",
            "Fresh water suggests leptospirosis or **schistosomiasis**.",
            "Raw milk suggests **brucellosis**; unsafe food suggests typhoid or hepatitis.",
            "Past immunity fades after living away from malaria areas."
          ]
        },
        {
          title: "Classification that matters",
          points: [
            "**Under 14 days**: dengue, chikungunya, influenza, rickettsia, falciparum.",
            "**2-6 weeks**: malaria, typhoid, hepatitis, acute HIV.",
            "**Over 6 weeks**: vivax, TB, kala-azar, amoebic abscess.",
            "Fever starting over 14 days after leaving **excludes dengue**.",
            "VHF is very unlikely after **21 days**."
          ]
        },
        {
          title: "Clinical features",
          points: [
            "Use five Ps: **place, period, practice, protection, patient**.",
            "A regular 48-hour fever is often **absent** in malaria.",
            "**Eschar** suggests rickettsia; rose spots suggest typhoid.",
            "Jaundice suggests **falciparum, leptospirosis or hepatitis**.",
            "Severe joint pain suggests **chikungunya**."
          ]
        },
        {
          title: "Investigations",
          points: [
            "Do a **smear and rapid test the same day**.",
            "If negative, repeat films **daily for 3 days**.",
            "Send CBC, creatinine, LFT, glucose and **blood cultures before antibiotics**.",
            "Dengue: **NS1 to day 5**, then IgM.",
            "**Eosinophilia** points to worms.",
            "Do not rely on a single **Widal**."
          ]
        },
        {
          title: "Treatment - first line",
          points: [
            "Uncomplicated falciparum: **artemether-lumefantrine for 3 days**.",
            "Vivax: **chloroquine for 3 days plus primaquine for 14 days** after G6PD assessment.",
            "Dengue: fluids and **paracetamol**; no NSAIDs.",
            "Typhoid: **azithromycin for 7 days** if uncomplicated.",
            "Rickettsia: **doxycycline** 100 mg twice daily for 7 days."
          ]
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Severe malaria: **IV artesunate 2.4 mg/kg** at 0, 12 and 24 hours.",
            "Give the first dose **before transfer**.",
            "Severe typhoid: **ceftriaxone 2 g IV daily** for 10-14 days.",
            "Travel to Pakistan: suspect **XDR typhoid** and use meropenem.",
            "Possible VHF: **isolate, PPE, call**, then test."
          ]
        },
        {
          title: "Special groups",
          points: [
            "Pregnancy: IV artesunate is safe in all trimesters; **no primaquine or doxycycline**.",
            "Children worsen fast; check **glucose**.",
            "Asplenia: give early **ceftriaxone** and exclude malaria.",
            "Before steroids, think of **Strongyloides**."
          ]
        },
        {
          title: "Referral and follow-up",
          points: [
            "Admit for falciparum malaria, danger signs, pregnancy or unsure follow-up.",
            "Dengue is most dangerous **as the fever falls**.",
            "Check Hb on **days 7, 14 and 28** after artesunate.",
            "Any fever within a year needs a **new malaria test**.",
            "Notify malaria, dengue and other **notifiable diseases**."
          ]
        },
        {
          title: "Latest updates",
          points: [
            "**WHO 2025** has one guideline for dengue, chikungunya, Zika and yellow fever.",
            "**UKHSA 2026** advises daily films for 3 days.",
            "NCVBDC still uses **14-day primaquine** for vivax."
          ]
        }
      ],
      tables: [
        {
          heading: "Drugs for the common causes",
          columns: [
            "Drug",
            "Dose and route",
            "Duration",
            "Key side effects / cautions"
          ],
          rows: [
            [
              "Artemether-lumefantrine",
              "80/480 mg oral twice daily with fatty food",
              "3 days (6 doses)",
              "QT prolongation"
            ],
            [
              "Artesunate",
              "2.4 mg/kg IV at 0, 12, 24 hours, then daily",
              "At least 24 hours, then ACT",
              "Late haemolysis"
            ],
            [
              "Chloroquine",
              "600, 600, 300 mg base oral",
              "3 days",
              "Itching; check resistance area"
            ],
            [
              "Primaquine",
              "15 mg oral daily",
              "14 days",
              "G6PD haemolysis; not in pregnancy"
            ],
            [
              "Azithromycin",
              "500 mg-1 g oral daily",
              "7 days",
              "Nausea, QT prolongation"
            ],
            [
              "Ceftriaxone",
              "2 g IV daily",
              "10-14 days",
              "Fails in XDR typhoid"
            ],
            [
              "Doxycycline",
              "100 mg oral twice daily",
              "7 days",
              "Oesophagitis; avoid in pregnancy"
            ]
          ]
        },
        {
          heading: "Region and likely cause",
          columns: [
            "Region",
            "Think first of"
          ],
          rows: [
            [
              "Sub-Saharan Africa",
              "Falciparum malaria, tick-bite fever"
            ],
            [
              "South-East Asia",
              "Dengue, chikungunya, scrub typhus, melioidosis"
            ],
            [
              "South Asia",
              "Typhoid, dengue, vivax malaria"
            ],
            [
              "Latin America",
              "Dengue, chikungunya, Zika"
            ],
            [
              "Middle East",
              "Brucellosis, MERS, meningococcus after pilgrimage"
            ]
          ]
        },
        {
          heading: "Clue to diagnosis",
          columns: [
            "Clue",
            "Diagnosis"
          ],
          rows: [
            [
              "Rising haematocrit, falling platelets",
              "Dengue"
            ],
            [
              "Several eschars after safari",
              "African tick-bite fever"
            ],
            [
              "Red eyes, calf pain, jaundice",
              "Leptospirosis"
            ],
            [
              "High eosinophils after lake swim",
              "Acute schistosomiasis"
            ],
            [
              "Tender liver, long interval",
              "Amoebic liver abscess"
            ]
          ]
        }
      ],
      remember: [
        "**Malaria first, malaria again.**",
        "Five Ps: **place, period, practice, protection, patient**.",
        "**Over 14 days is not dengue.**",
        "**Pakistan + typhoid = XDR.**",
        "**Eosinophils = worms.**",
        "Isolate **before** you investigate possible VHF.",
        "Treat malaria by **where it was caught**."
      ]
    }
  },
};

export default revision;
