import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "pediatrics-breath-holding-spells": {
    checked: "2026-10",
    updated: [
      "NICE NG217 Epilepsies (2022): use home video, no EEG to exclude epilepsy in suspected syncope or non-epileptic events, 12-lead ECG for cardiac causes.",
      "WHO haemoglobin cut-offs (2024): anaemia at 6-23 months is now Hb under 10.5 g/dL; 24-59 months stays under 11.0 g/dL.",
      "WHO ferritin guideline (2020): iron deficiency is ferritin under 12 microgram/L in under-5s, under 30 with inflammation.",
      "ILAE 2022: breath-holding spells and reflex anoxic seizures listed as mimics to exclude before an epilepsy syndrome.",
    ],
    master: {
      heading: "Breath-holding spells - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Involuntary reflex non-epileptic event: trigger, cry, apnoea, cyanosis or pallor, loss of consciousness, recovery under 1 minute"],
        ["Epidemiology", "About 5% of children; onset 6-18 months; peak 1-2 years; gone by 5-6 years; family history 20-35%"],
        ["Types", "Cyanotic 55-60% (anger, frustration); pallid 20% (pain, fright, head bump); mixed 20%"],
        ["Mechanism", "Cyanotic: expiratory apnoea with intrapulmonary shunt. Pallid: vagal bradycardia or asystole. Anoxia over 10-15 s gives jerks"],
        ["Risk factors", "Iron deficiency (with or without anaemia), family history, autonomic dysregulation"],
        ["History clues", "Clear trigger, colour change before jerks, never in sleep, brief tiredness only; ask for phone video"],
        ["Examination", "Normal between spells; look for pallor, growth, murmur, neurology, hearing"],
        ["Differentials", "Epilepsy, long QT and arrhythmia, tet spell, vasovagal syncope, choking, GER with Sandifer, tantrum"],
        ["Investigations", "Hb and ferritin in all; ECG for pallid, mixed or atypical spells; Holter if frequent pallid; EEG only if atypical"],
        ["OPD treatment", "Reassure, side position during spell, do not reinforce; oral iron 3 mg/kg/day (trials 5 mg/kg/day for 16 weeks); deworm"],
        ["Avoid", "Antiepileptics, routine EEG, shaking or splashing water during a spell"],
        ["Refractory", "Piracetam 40 mg/kg/day in 2 doses (specialist); pacemaker for documented prolonged asystole"],
        ["Prognosis", "Benign; no epilepsy, normal IQ; 17% of pallid later get vasovagal syncope"],
        ["Refer", "Abnormal ECG, sleep or exertional spells, onset under 6 months or after 6 years, regression, family history of sudden death"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Toddler with a blue or white spell - work-up",
        steps: [
          { label: "Take the sequence and watch a phone video", detail: "Trigger, cry, apnoea, colour change, limpness, jerks, recovery time", tone: "neutral" },
          { label: "Typical features present?", detail: "Trigger, age 6 months-6 years, colour before jerks, never in sleep, recovery under 1 minute", tone: "decision" },
          { label: "Atypical: no trigger, sleep, exercise, over 1 minute", detail: "ECG, consider EEG, refer to neurology or cardiology", tone: "warn" },
          { label: "Typical cyanotic spell", detail: "Haemogram and ferritin only", tone: "good" },
          { label: "Pallid or mixed spell", detail: "Haemogram, ferritin and 12-lead ECG (QTc over 460 ms abnormal); Holter if frequent", tone: "decision" },
        ],
      },
      {
        kind: "ladder",
        heading: "Management ladder for breath-holding spells",
        steps: [
          { label: "Reassure and educate", detail: "Involuntary, harmless, no epilepsy, outgrown by 5-6 years", tone: "good" },
          { label: "First aid plan", detail: "Side position, safe surface, time it, nothing in mouth, no shaking or water" },
          { label: "Behavioural advice", detail: "Stay calm, do not reward the spell, consistent limits" },
          { label: "Oral iron and deworming", detail: "Elemental iron 3 mg/kg/day (trials 5 mg/kg/day for 16 weeks), even without anaemia; albendazole 400 mg" },
          { label: "Piracetam for refractory severe spells", detail: "40 mg/kg/day in 2 divided doses under paediatrician", tone: "decision" },
          { label: "Pacing for documented asystole", detail: "Paediatric cardiology; rare", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Breath-holding spell versus epileptic seizure",
        columns: ["Feature", "Breath-holding spell", "Epileptic seizure"],
        rows: [
          ["Trigger", "Always", "Usually none"],
          ["In sleep", "Never", "Often"],
          ["Sequence", "Colour change, then jerks", "Jerks, then cyanosis"],
          ["Duration", "Under 1 minute", "Often longer"],
          ["After event", "Quick recovery", "Postictal confusion"],
          ["Treatment", "Reassurance and iron", "Antiepileptic drug"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "A **breath-holding spell** is an involuntary reflex event, not epilepsy and not a deliberate tantrum.",
            "It affects about **5% of children** and starts at **6-18 months**.",
            "Spells peak at 1-2 years and stop in almost all by **5-6 years**.",
            "A **family history** is present in 20-35% of children.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Cyanotic** (55-60%) follows anger or frustration with vigorous crying.",
            "**Pallid** (about 20%) follows sudden pain or fright, often a minor head bump.",
            "**Mixed** spells show both features in the same child.",
            "Severe spells include tonic stiffening or jerks, called **anoxic seizures**.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "Cyanotic: **expiratory apnoea** raises chest pressure and causes intrapulmonary shunting and hypoxaemia.",
            "Pallid: an exaggerated **vagal reflex** causes bradycardia or brief asystole.",
            "Brain anoxia over 10-15 seconds causes limpness and then anoxic jerks.",
            "**Iron deficiency** impairs autonomic control and is the main modifiable factor.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Sequence: **trigger, cry, apnoea, colour change**, limpness, sometimes jerks, recovery.",
            "Recovery comes within a minute with only brief tiredness.",
            "Spells **never occur in sleep** and never without a trigger.",
            "Between spells examination is normal; look for **pallor** and a heart murmur.",
            "A **phone video** of the event is the best diagnostic tool.",
          ],
        },
        {
          title: "Differential diagnosis",
          points: [
            "**Epilepsy**: no trigger, jerks before cyanosis, sleep events, postictal confusion.",
            "**Long QT**: collapse with exercise, swimming or startle, family history of sudden death.",
            "**Tet spell**: deep cyanosis with fast deep breathing, not apnoea, in cyanotic heart disease.",
            "Others: vasovagal syncope, choking, reflux with Sandifer posturing, temper tantrum.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "**Haemogram and ferritin** in every child with spells.",
            "WHO 2024: anaemia is Hb under **10.5 g/dL** at 6-23 months, under 11.0 at 24-59 months.",
            "Ferritin under **12 microgram/L** means iron deficiency; under 30 if CRP is raised.",
            "**12-lead ECG** for pallid, mixed or atypical spells; QTc over 460 ms is abnormal.",
            "**EEG is not routine**; use it only when epilepsy is genuinely suspected.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Reassure** parents: harmless, no brain damage, no epilepsy, outgrown.",
            "During a spell lay the child **on the side** and wait; never shake or splash water.",
            "Do not reward the spell; keep **discipline consistent**.",
            "Give oral **iron 3 mg/kg/day**; trials used 5 mg/kg/day for 16 weeks.",
            "Iron cut spells in **88% versus 6%** on placebo, even without anaemia.",
            "**Antiepileptics are not indicated** for anoxic jerks.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "**Piracetam 40 mg/kg/day** in two doses for very frequent severe spells despite iron.",
            "**Holter monitoring** for frequent pallid spells to document asystole.",
            "**Cardiac pacing** only for severe pallid spells with proven prolonged asystole.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Prognosis is excellent; **17% of pallid** spells later become vasovagal syncope.",
            "Commonest harm is **injury from falls** and a wrong epilepsy label.",
            "Red flags: spell in sleep, with exercise, over 1 minute, or family sudden death.",
            "Refer if onset under 6 months, persistence after 6 years or **developmental regression**.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review at **4 weeks**: expect Hb to rise by at least 1 g/dL on iron.",
            "Keep a **spell diary** and videos to judge response.",
            "Continue **Anemia Mukt Bharat** IFA syrup twice weekly after treatment.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs in breath-holding spells",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Elemental iron", "3 mg/kg/day orally (trials 5 mg/kg/day)", "3 months after Hb normal; trials 16 weeks", "Dark stools, constipation, tooth staining; not for thalassaemia trait"],
            ["IFA syrup (AMB)", "20 mg iron + 100 microgram folic acid, 1 mL orally twice weekly", "6-59 months, ongoing prophylaxis", "Not a treatment dose"],
            ["Albendazole", "200 mg (1-2 years), 400 mg (over 2 years) orally once", "Every 6 months", "Mild abdominal pain"],
            ["Piracetam", "40 mg/kg/day orally in 2 doses", "2-3 month specialist trial", "Irritability, sleep upset; avoid in renal impairment"],
          ],
        },
        {
          heading: "Cyanotic versus pallid spell",
          columns: ["Feature", "Cyanotic", "Pallid"],
          rows: [
            ["Trigger", "Anger, frustration", "Pain, fright, head bump"],
            ["Crying", "Vigorous", "Brief or none"],
            ["Mechanism", "Expiratory apnoea, shunt", "Vagal bradycardia or asystole"],
            ["Pulse", "Normal or fast", "Slow or absent"],
            ["Extra test", "None beyond Hb and ferritin", "12-lead ECG, Holter if frequent"],
          ],
        },
        {
          heading: "BHS versus epilepsy versus cardiac syncope",
          columns: ["Feature", "BHS", "Epilepsy", "Cardiac syncope"],
          rows: [
            ["Trigger", "Emotion or pain", "None", "Exercise, swimming, startle"],
            ["In sleep", "Never", "Often", "Possible"],
            ["Sequence", "Colour then jerks", "Jerks then colour", "Sudden collapse"],
            ["Key test", "Hb, ferritin", "EEG", "ECG with QTc"],
          ],
        },
      ],
      remember: [
        "**Colour before convulsion** is BHS; convulsion before colour is epilepsy.",
        "**No trigger, no BHS** - and never in sleep.",
        "**TRAP**: Trigger, Recovery under a minute, Age 6 months-6 years, Preceding colour change.",
        "Pallid spell = vagal asystole, so always get an **ECG for long QT**.",
        "**Iron works even without anaemia** (Daoud RCT, 88% vs 6%).",
        "Anoxic jerks need **no antiepileptic and no EEG**.",
        "Best test of all: a **phone video** of the spell.",
      ],
    },
  },
  "pediatrics-paediatric-surgical-conditions": {
    checked: "2026-10",
    updated: [
      "HIP trial (JAMA 2024): preterm NICU infants with inguinal hernia do better with repair after discharge than before.",
      "EAU/ESPU Paediatric Urology Guidelines (2025): orchidopexy before 12 months, by 18 months at the latest; hydrocele surgery after 12-24 months.",
      "AUA Cryptorchidism (2014, amended 2018): no imaging before referral, no hormones to induce descent, urgent DSD work-up for bilateral impalpable testes.",
      "GAS trial (Lancet 2019): under 1 hour of anaesthesia in infancy does not lower IQ at 5 years - do not delay needed surgery.",
    ],
    master: {
      heading: "Paediatric hernia, hydrocele, UDT and umbilical hernia - one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Basic defect", "Patent processus vaginalis: wide = indirect inguinal hernia; narrow = communicating hydrocele; partial = encysted hydrocele of cord or canal of Nuck"],
        ["Hernia numbers", "1-5% of term, about 30% of preterm under 32 weeks; boys 6:1; right 60%, left 30%, bilateral 10%"],
        ["Hernia diagnosis", "Swelling on crying, cannot get above it, reducible, cough impulse; clinical diagnosis"],
        ["Hernia treatment", "Never resolves: herniotomy soon after diagnosis (2-4 weeks in infants); preterm NICU after discharge (HIP 2024)"],
        ["Incarceration", "Highest under 1 year; taxis under sedation (80-90% success), repair in 24-72 hours; emergency if strangulated"],
        ["Hydrocele", "Transilluminant, can get above, testis not felt; newborn hydrocele resolves by 12-24 months; surgery after that, inguinal ligation of PPV"],
        ["UDT numbers", "1-4.6% term, 30-45% preterm, about 1% at 1 year; 80% palpable, 20% non-palpable"],
        ["UDT work-up", "Warm examination, milk testis down; no ultrasound; laparoscopy for non-palpable; karyotype and 17-OHP if bilateral impalpable or hypospadias"],
        ["UDT treatment", "Refer at 6 months corrected age; orchidopexy 6-12 months, by 18 months; no hormones; retractile testis reviewed yearly"],
        ["UDT complications", "Infertility (bilateral), germ-cell tumour 2-8 times (seminoma), torsion, hernia, trauma"],
        ["Umbilical hernia", "Ring defect; most close by 4-5 years if under 1.5 cm; no coins or strapping; repair if persistent, large, proboscoid or complicated"],
        ["Paraumbilical / epigastric", "Linea alba defects; do not close; elective repair at diagnosis"],
        ["Acute scrotum", "Torsion until proved otherwise; TWIST 5 or more explore; salvage 90-100% within 6 hours, under 10% at 24 hours"],
        ["Red flags", "Irreducible tender lump, vomiting, discoloured skin, acute scrotum, irreducible ovary, bilateral impalpable testes with hypospadias"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Child with an inguinoscrotal swelling - diagnosis",
        steps: [
          { label: "Painful, tense or irreducible?", detail: "Incarcerated hernia or torsion - emergency referral", tone: "warn" },
          { label: "Can you get above the swelling?", detail: "No = inguinal hernia; yes = scrotal swelling", tone: "decision" },
          { label: "Transilluminant, testis not felt separately", detail: "Hydrocele (but infant hernia with bowel can transilluminate)", tone: "neutral" },
          { label: "Size varies through the day?", detail: "Communicating hydrocele - behaves like a hernia, operate after 12-24 months", tone: "decision" },
          { label: "Empty hemiscrotum with groin lump", detail: "Canalicular or ectopic testis - refer for orchidopexy by 6-12 months", tone: "good" },
        ],
      },
      {
        kind: "flow",
        heading: "Undescended testis - management pathway",
        steps: [
          { label: "Examine warm, frog-legged, milk testis down", detail: "At birth, 6 weeks and every visit", tone: "neutral" },
          { label: "Retractile (stays down after release)?", detail: "No surgery; review yearly until puberty", tone: "good" },
          { label: "Bilateral impalpable or with hypospadias?", detail: "Urgent karyotype, 17-OHP, electrolytes - rule out CAH", tone: "warn" },
          { label: "Not down by 6 months corrected age", detail: "Refer to paediatric surgeon or urologist; no ultrasound, no hormones", tone: "decision" },
          { label: "Palpable: inguinal or scrotal orchidopexy", detail: "Between 6 and 12 months, by 18 months at the latest", tone: "good" },
          { label: "Non-palpable: diagnostic laparoscopy", detail: "Laparoscopic orchidopexy or Fowler-Stephens; excise vanishing nubbin", tone: "good" },
        ],
      },
      {
        kind: "compare",
        heading: "When to operate - the four conditions",
        columns: ["Condition", "Natural history", "Timing of surgery"],
        rows: [
          ["Inguinal hernia", "Never resolves", "Soon after diagnosis; preterm NICU after discharge"],
          ["Hydrocele", "Resolves by 12-24 months", "If persisting after 12-24 months"],
          ["Undescended testis", "Rarely descends after 6 months", "6-12 months, by 18 months"],
          ["Umbilical hernia", "Closes by 4-5 years", "After 4-5 years or if large or complicated"],
          ["Paraumbilical / epigastric", "Does not close", "At diagnosis"],
          ["Testicular torsion", "Infarcts in hours", "Emergency, within 6 hours"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "Childhood hernia is **indirect**, through a **patent processus vaginalis**.",
            "Hernia affects 1-5% of term and about **30% of preterm** babies; boys 6:1, right side 60%.",
            "**Undescended testis** affects 1-4.6% of term and 30-45% of preterm boys, 1% at 1 year.",
            "**Umbilical hernia** is common in preterm, LBW and African-descent babies and usually closes.",
          ],
        },
        {
          title: "Causes and pathophysiology",
          points: [
            "A **wide PPV** lets bowel in (hernia); a **narrow PPV** lets fluid in (communicating hydrocele).",
            "Infants have a small internal ring, so **incarceration** is commonest under 1 year.",
            "A trapped hernia can infarct the **testis** by compressing cord vessels.",
            "A testis at body temperature loses **germ cells from 6-12 months**, so operate early.",
            "Hernia risks: prematurity, UDT, VP shunt, peritoneal dialysis, connective tissue disorders.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "Hernia: **reducible, incarcerated, obstructed, strangulated**.",
            "Hydrocele: **communicating, non-communicating, encysted** hydrocele of cord, canal of Nuck.",
            "UDT: **palpable 80%** (canalicular, ectopic) and **non-palpable 20%** (abdominal, absent).",
            "**Retractile** testis stays down after release; **gliding** testis springs back and needs surgery.",
            "**Paraumbilical and epigastric** hernias are linea alba defects that do not close.",
          ],
        },
        {
          title: "Clinical features and examination",
          points: [
            "Hernia: swelling on crying, **cannot get above it**, reducible, cough impulse.",
            "Hydrocele: **transilluminant**, can get above it, testis not felt separately.",
            "Bowel in an **infant hernia can transilluminate** - do not rely on light alone.",
            "Examine testes warm, frog-legged, and **milk the testis** down the canal.",
            "**Bilateral impalpable testes with hypospadias** means DSD until proved otherwise.",
            "Measure the **umbilical ring**: under 1.5 cm usually closes.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Hernia and hydrocele are **clinical diagnoses**; ultrasound only if in doubt.",
            "**No ultrasound for UDT** before referral; it cannot find impalpable testes reliably.",
            "**Diagnostic laparoscopy** is the gold standard for a non-palpable testis.",
            "Bilateral impalpable: **karyotype, 17-OHP, electrolytes, AMH**.",
            "Acute scrotum: **TWIST 5 or more** means explore; Doppler must not delay surgery.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Inguinal hernia: **herniotomy** soon after diagnosis; within 2-4 weeks in infants.",
            "Newborn hydrocele: **observe to 12-24 months**, then inguinal ligation of PPV.",
            "Never **aspirate** a hydrocele in a child.",
            "UDT: refer at 6 months; **orchidopexy 6-12 months**, by 18 months at the latest.",
            "No **hormones** (hCG, GnRH) to bring the testis down.",
            "Umbilical hernia: reassure, **no coins or strapping**, repair after 4-5 years if persisting.",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "Incarcerated hernia: sedation and **taxis**, then repair within 24-72 hours.",
            "**Strangulation** (red or blue skin, peritonitis, shock) needs emergency surgery.",
            "Resuscitate: nil by mouth, **20 mL/kg** crystalloid, nasogastric tube, antibiotics.",
            "**Torsion**: explore within 6 hours and fix both testes.",
            "Ex-preterm under 60 weeks PMA need **overnight apnoea monitoring** after anaesthesia.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "Preterm NICU hernia: **repair after discharge** (HIP trial 2024).",
            "Girl with hernia: about 1-2% have **androgen insensitivity**; check the gonad.",
            "**Irreducible ovary** in a hernia needs surgery within days.",
            "Umbilical hernia with constipation or prolonged jaundice: check **TSH**.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Hernia: strangulation, **testicular infarction**, recurrence about 1%.",
            "UDT: infertility in bilateral cases and **germ-cell tumour** 2-8 times commoner.",
            "Orchidopexy before puberty about **halves** the cancer risk.",
            "Red flags: irreducible tender lump, vomiting, **acute scrotum**, discoloured skin.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Same day: incarceration, **torsion**, bilious vomiting with groin swelling.",
            "Within days: infant hernia, irreducible ovary, **DSD** suspicion.",
            "Yearly review: **retractile testis** until puberty, umbilical hernia until 4-5 years.",
            "After orchidopexy, teach **testicular self-examination** from puberty.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs around paediatric hernia and scrotal surgery",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Paracetamol", "15 mg/kg orally or IV 6-hourly, max 60 mg/kg/day", "2-3 days after surgery", "Liver toxicity in overdose"],
            ["Ibuprofen", "10 mg/kg orally 8-hourly (over 3 months)", "1-3 days", "Avoid in dehydration, renal disease, bleeding"],
            ["Midazolam for taxis", "Intranasal 0.2-0.3 mg/kg (max 10 mg)", "Single dose", "Respiratory depression; monitor SpO2"],
            ["Bupivacaine 0.25% caudal", "0.5-1 mL/kg, max 2.5 mg/kg (anaesthetist)", "Single shot", "Local anaesthetic toxicity"],
            ["Ceftriaxone + metronidazole", "50-100 mg/kg/day IV + 7.5 mg/kg IV 8-hourly", "Single dose; 5-7 days if gangrene", "No ceftriaxone with calcium IV fluids in neonates"],
          ],
        },
        {
          heading: "Inguinoscrotal swelling - bedside differentiation",
          columns: ["Condition", "Get above it", "Transilluminant", "Reducible", "Testis felt"],
          rows: [
            ["Inguinal hernia", "No", "No (yes in some infants)", "Yes", "Yes, below"],
            ["Hydrocele", "Yes", "Yes", "No (communicating empties slowly)", "No"],
            ["Encysted hydrocele of cord", "Yes", "Yes", "No", "Yes, separate"],
            ["Ectopic or canalicular testis", "Yes", "No", "No", "Hemiscrotum empty"],
            ["Testicular torsion", "Yes", "No", "No", "Swollen, high, horizontal"],
          ],
        },
        {
          heading: "Undescended testis - classification",
          columns: ["Type", "Clue", "Plan"],
          rows: [
            ["Canalicular or suprascrotal", "Palpable on the normal path", "Orchidopexy 6-12 months"],
            ["Ectopic", "Superficial inguinal pouch commonest", "Orchidopexy"],
            ["Intra-abdominal", "Non-palpable", "Laparoscopy, Fowler-Stephens if needed"],
            ["Vanishing testis", "Blind-ending vessels, contralateral hypertrophy", "Excise nubbin"],
            ["Retractile", "Stays down after release", "Yearly review"],
            ["Gliding", "Springs back at once", "Orchidopexy"],
          ],
        },
      ],
      remember: [
        "**A hernia never resolves; a newborn hydrocele usually does.**",
        "Child hernia operation = **herniotomy**, no mesh.",
        "UDT **6-12-18**: refer at 6 months, operate by 12, never later than 18.",
        "**No ultrasound for UDT** - laparoscopy finds the impalpable testis.",
        "**Bilateral impalpable testes + hypospadias = CAH** until proved otherwise.",
        "Umbilical hernia: **under 1.5 cm closes, no coins, repair after 4-5 years**.",
        "**Time is testis**: explore torsion within 6 hours.",
        "Preterm NICU hernia: **repair after discharge** (HIP 2024).",
      ],
    },
  },
};

export default revision;
