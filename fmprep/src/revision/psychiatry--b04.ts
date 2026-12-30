import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "psychiatry-antidepressants-practice": {
    checked: "2026-10",
    updated: [
      "CANMAT 2023 MDD update (published 2024): first-line list and choice by side-effect profile",
      "NICE NG222 2022: less severe vs more severe depression; withdrawal can be severe and long-lasting",
      "Maudsley Deprescribing Guidelines 2024: hyperbolic tapering",
      "Henssler 2024 Lancet Psychiatry meta-analysis: discontinuation symptom incidence about 31% (17% placebo), severe about 3%",
      "AGS Beers Criteria 2023: avoid strongly anticholinergic antidepressants in older adults",
      "FDA 2022-2025: dextromethorphan-bupropion, zuranolone, gepirone, esketamine monotherapy (specialist only)",
      "CPIC 2023 genotype-guided dosing of SSRIs/SNRIs (not routine)",
    ],
    master: {
      heading: "Antidepressants in primary care - the whole topic in one table",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "Drugs raising synaptic 5-HT/NA/DA by reuptake block, receptor block or MAO inhibition; used for depression, anxiety, OCD, PTSD, pain"],
        ["Burden", "India NMHS 2015-16: depression 2.7% current, treatment gap about 79%; all antidepressants beat placebo (Cipriani 2018), NNT 6-8"],
        ["Classification", "SSRI, SNRI, NaSSA (mirtazapine), NDRI (bupropion), SARI (trazodone), multimodal (vortioxetine), melatonergic (agomelatine), TCA, MAOI"],
        ["Mechanism and lag", "5-HT1A autoreceptor desensitisation and BDNF rise over 2-4 weeks; side effects from day one"],
        ["Choice", "By side effects, comorbidity, interactions, overdose safety, past response, cost; sertraline or escitalopram first"],
        ["Before starting", "Screen for mania, grade suicide risk, drug history (tramadol, linezolid, triptans, NSAIDs, tamoxifen), pregnancy"],
        ["Dosing", "Sertraline 50-200 mg; escitalopram 10-20 mg (10 mg over 65); fluoxetine 20-60 mg; mirtazapine 15-45 mg nocte; venlafaxine XR 75-225 mg"],
        ["Adequate trial", "4 weeks at therapeutic dose (6 in elderly); under 20-25% better: optimise, then switch"],
        ["Duration", "6-12 months after remission; 2 years or more if recurrent or severe"],
        ["Monitoring", "PHQ-9; sodium at 2-4 weeks in elderly; ECG for TCA/citalopram; BP for venlafaxine; LFTs for agomelatine"],
        ["Switching", "SSRI to SSRI direct; cross-taper 1-2 weeks to SNRI/mirtazapine; 5 weeks after fluoxetine, 2 weeks after others, before MAOI"],
        ["Discontinuation", "FINISH within 2-4 days; taper over 4 weeks or more, hyperbolically; restart and slow taper if troublesome"],
        ["Serotonin syndrome", "Hunter criteria (clonus); stop drugs, benzodiazepines, cyproheptadine 12 mg then 2 mg 2-hourly; ICU over 41.1 °C"],
        ["Special groups", "Pregnancy/cardiac/breastfeeding: sertraline; child: fluoxetine; tamoxifen: venlafaxine; elderly: avoid TCAs, paroxetine"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Starting an antidepressant in OPD",
        steps: [
          { label: "Confirm indication", detail: "PHQ-9 10 or more, persistent mild depression, anxiety disorder, OCD, neuropathic pain" },
          { label: "Screen for mania and grade suicide risk", detail: "Past mania: no antidepressant alone; high risk: avoid TCA, small supply", tone: "decision" },
          { label: "Check interactions and special groups", detail: "Tramadol, linezolid, triptans, NSAIDs, anticoagulants, tamoxifen; pregnancy; age", tone: "decision" },
          { label: "Start SSRI at low-normal dose", detail: "Sertraline 50 mg or escitalopram 10 mg OD; half dose in anxiety/elderly" },
          { label: "Review at 1-2 weeks", detail: "1 week if under 25; side effects, suicidality, sodium in elderly", tone: "warn" },
          { label: "Judge at 4 weeks on therapeutic dose", detail: "Under 25% better: check adherence, increase dose, then switch", tone: "decision" },
          { label: "Remission (PHQ-9 under 5)", detail: "Continue 6-12 months, then taper over at least 4 weeks", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Escalation when the first antidepressant fails",
        steps: [
          { label: "Check adherence, alcohol, diagnosis", detail: "Bipolarity, hypothyroidism, substance use" },
          { label: "Optimise dose", detail: "Sertraline up to 200 mg; escitalopram 20 mg; give 4 more weeks" },
          { label: "Switch within or between class", detail: "Another SSRI direct; venlafaxine, duloxetine or mirtazapine by cross-taper" },
          { label: "Augment or combine", detail: "Aripiprazole 2-10 mg, quetiapine XR 150-300 mg, lithium, or add mirtazapine/bupropion", tone: "decision" },
          { label: "Treatment-resistant: refer", detail: "Two failed trials; ECT, rTMS, esketamine, MAOI", tone: "warn" },
        ],
      },
      {
        kind: "compare",
        heading: "Serotonin syndrome vs neuroleptic malignant syndrome",
        columns: ["Feature", "Serotonin syndrome", "NMS"],
        rows: [
          ["Trigger", "Serotonergic drugs combined", "Dopamine antagonist"],
          ["Onset", "Hours (under 24 h)", "Days"],
          ["Muscle and reflexes", "Clonus, hyperreflexia, legs more", "Lead-pipe rigidity, bradyreflexia"],
          ["Pupils and bowel", "Mydriasis, diarrhoea", "Normal pupils, normal bowel"],
          ["Resolution", "Within 24 hours", "9-14 days"],
          ["Treatment", "Benzodiazepine, cyproheptadine", "Bromocriptine, dantrolene"],
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Antidepressants** raise synaptic serotonin, noradrenaline or dopamine by reuptake block, receptor block or MAO inhibition.",
            "They treat depression, **anxiety disorders, OCD, PTSD**, neuropathic pain and migraine prophylaxis.",
            "All antidepressants beat placebo; **NNT is about 6-8**, larger benefit in more severe depression.",
            "About **one-third remit** on the first SSRI; two-thirds after up to four steps (STAR*D).",
            "In India, depression affects **2.7%** with a treatment gap of about 79% (NMHS 2015-16).",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "**SSRIs** block SERT; **SNRIs** block SERT and NET; **TCAs** also block muscarinic, H1, alpha-1 and sodium channels.",
            "The **2-4 week lag** reflects slow 5-HT1A autoreceptor desensitisation and rising BDNF.",
            "**Mirtazapine** blocks alpha-2, 5-HT2, 5-HT3 and H1 receptors: sedation, appetite, little nausea.",
            "**Bupropion** blocks NA and DA reuptake: no sexual dysfunction, but lowers seizure threshold.",
            "**Fluoxetine, paroxetine, bupropion** strongly inhibit CYP2D6; fluvoxamine inhibits CYP1A2.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**SSRIs**: fluoxetine, sertraline, escitalopram, citalopram, paroxetine, fluvoxamine.",
            "**SNRIs**: venlafaxine, desvenlafaxine, duloxetine.",
            "**Others**: mirtazapine, bupropion, trazodone, vortioxetine, agomelatine.",
            "**TCAs**: amitriptyline, imipramine, clomipramine, nortriptyline. **MAOIs**: phenelzine, moclobemide.",
            "CANMAT 2023: TCAs, quetiapine, trazodone and moclobemide are **second line**.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "Choose by **side effects, comorbidity, interactions, overdose safety** and cost, not efficacy.",
            "Start **sertraline 50 mg** or **escitalopram 10 mg** once daily; half dose in anxiety and elderly.",
            "Review at **1-2 weeks**; at 1 week if under 25 years or at suicide risk.",
            "Judge after **4 weeks at therapeutic dose**; 6 weeks in older adults.",
            "Continue **6-12 months after remission**; 2 years or more if recurrent.",
            "Dispense **small quantities** when suicide risk is present, especially TCAs.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Under 25% improvement: check adherence, then **increase the dose**.",
            "**SSRI to SSRI**: direct switch. To SNRI or mirtazapine: **cross-taper 1-2 weeks**.",
            "After fluoxetine wait **4-7 days**; before an MAOI wait **5 weeks**.",
            "Two failed trials is **treatment-resistant**: augment with aripiprazole, quetiapine or lithium, or refer.",
            "Stop by tapering over **at least 4 weeks**, using smaller cuts at lower doses (hyperbolic).",
          ],
        },
        {
          title: "Inpatient / emergency care",
          points: [
            "**Serotonin syndrome**: clonus, hyperreflexia, sweating, fever within 24 hours of a new serotonergic drug.",
            "Stop all serotonergic drugs; give **benzodiazepines** and IV fluids.",
            "**Cyproheptadine 12 mg**, then 2 mg every 2 hours while symptoms persist.",
            "Temperature above **41.1 °C**: ICU, sedation, non-depolarising paralysis, intubation; antipyretics do not work.",
            "**TCA overdose** with QRS over 100 ms: sodium bicarbonate 1-2 mEq/kg IV.",
          ],
        },
        {
          title: "Special groups",
          points: [
            "**Pregnancy and breastfeeding**: sertraline; avoid paroxetine in pregnancy.",
            "**Elderly**: sertraline, escitalopram (max 10 mg) or mirtazapine; avoid amitriptyline and paroxetine.",
            "**Cardiac disease**: sertraline; avoid TCAs; citalopram max 20 mg over 60.",
            "**Tamoxifen**: venlafaxine, escitalopram or sertraline; avoid fluoxetine, paroxetine, bupropion.",
            "**Children**: fluoxetine with therapy; boxed suicidality warning under 25.",
            "**Liver disease**: avoid duloxetine and agomelatine. **eGFR under 30**: avoid duloxetine.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "**Hyponatraemia** in older women on diuretics in the first month; check sodium.",
            "**GI bleeding** with SSRI plus NSAID or anticoagulant; add a PPI.",
            "**Manic switch** suggests bipolar disorder; stop the antidepressant and refer.",
            "**Discontinuation (FINISH)** starts 2-4 days after stopping; relapse starts weeks later.",
            "Discontinuation occurs in about **31%** (17% with placebo); severe in about 3%.",
          ],
        },
        {
          title: "Referral and follow-up",
          points: [
            "Review every 2-4 weeks for 3 months with **PHQ-9**, suicide question and side effects.",
            "Refer urgently for **suicidal intent**, psychosis, mania, severe serotonin syndrome or overdose.",
            "Give **Tele-MANAS 14416** to every patient started on an antidepressant.",
            "Review every long-term prescription **yearly** for need and dose.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**CANMAT 2023**: choose by patient profile; measurement-based care with PHQ-9.",
            "**NICE NG222 2022**: withdrawal can be severe and prolonged; taper gradually.",
            "**Maudsley Deprescribing 2024**: hyperbolic tapering with liquid or small doses at the end.",
            "**AGS Beers 2023**: avoid strongly anticholinergic antidepressants in older adults.",
            "New agents (zuranolone, esketamine monotherapy) remain **specialist-only**.",
          ],
        },
      ],
      tables: [
        {
          heading: "Common antidepressants",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Sertraline", "50 mg oral OD, up to 200 mg", "6-12 months after remission", "GI upset, sexual dysfunction; safest in cardiac disease and pregnancy"],
            ["Escitalopram", "10 mg oral OD, up to 20 mg", "6-12 months after remission", "QT prolongation; max 10 mg over 65; hyponatraemia"],
            ["Fluoxetine", "20 mg oral OD morning, up to 60 mg", "6-12 months; self-tapers", "Activation; CYP2D6 inhibitor; 5-week washout before MAOI"],
            ["Venlafaxine XR", "75 mg oral OD, up to 225 mg", "6-12 months; slow taper", "Hypertension, severe discontinuation, toxic in overdose"],
            ["Duloxetine", "30 mg then 60 mg oral OD", "6-12 months; pain long-term", "Nausea; avoid in liver disease and eGFR under 30"],
            ["Mirtazapine", "15 mg oral at night, up to 45 mg", "6-12 months", "Sedation, weight gain; little sexual dysfunction"],
            ["Amitriptyline", "25 mg at night, up to 75-150 mg (10-75 mg for pain)", "As needed; review yearly", "Anticholinergic, QRS widening, fatal in overdose"],
          ],
        },
        {
          heading: "Serotonin syndrome versus look-alikes",
          columns: ["Feature", "Serotonin syndrome", "NMS", "Anticholinergic toxicity"],
          rows: [
            ["Trigger", "Serotonergic combination", "Dopamine antagonist", "TCA, antihistamine"],
            ["Onset", "Under 24 hours", "Days", "Hours"],
            ["Reflexes", "Hyperreflexia, clonus", "Bradyreflexia, lead-pipe rigidity", "Normal"],
            ["Skin", "Sweaty", "Sweaty", "Hot and dry"],
            ["Bowel", "Diarrhoea", "Normal", "Absent sounds"],
            ["Treatment", "Benzodiazepine, cyproheptadine", "Bromocriptine, dantrolene", "Supportive"],
          ],
        },
        {
          heading: "Antidepressant classes",
          columns: ["Class", "Examples", "Hallmark"],
          rows: [
            ["SSRI", "Sertraline, escitalopram, fluoxetine", "First line; safe in overdose"],
            ["SNRI", "Venlafaxine, duloxetine", "Pain; raises BP"],
            ["NaSSA", "Mirtazapine", "Sedation, weight gain"],
            ["NDRI", "Bupropion", "No sexual dysfunction; seizures"],
            ["TCA", "Amitriptyline, imipramine", "Anticholinergic; lethal in overdose"],
            ["MAOI", "Phenelzine, moclobemide", "Tyramine cheese reaction"],
          ],
        },
      ],
      remember: [
        "**FINISH**: Flu-like, Insomnia, Nausea, Imbalance, Sensory disturbance, Hyperarousal - discontinuation.",
        "**Hunter criteria** hinge on clonus: check ankle clonus in a sweaty, agitated patient on an SSRI.",
        "**Sertraline** for heart, pregnancy, breastfeeding and the elderly.",
        "Adequate trial: **4 weeks** at a therapeutic dose; continue **6-12 months** after remission.",
        "Mirtazapine **15 mg sedates more** than 45 mg.",
        "Fluoxetine needs a **5-week washout** before an MAOI.",
        "**Tramadol and linezolid** with an SSRI can trigger serotonin syndrome.",
        "**CYP2D6 blockers** (fluoxetine, paroxetine, bupropion) make tamoxifen fail.",
      ],
    },
  },
};

export default revision;
