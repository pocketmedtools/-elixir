import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "gastro-hepatology-gerd-refractory": {
    checked: "2026-12",
    updated: [
      "Lyon Consensus 2.0 (2024): LA grade B is conclusive; acid exposure above 6% confirms and below 4% refutes GERD",
      "AGA 2024: P-CABs kept for LA grade C/D or documented GERD failing twice-daily PPI",
      "AGA 2023: isolated throat or cough symptoms are tested before a PPI is started",
      "Seoul Consensus 2025 update (published January 2026): P-CABs placed in phenotype-based treatment",
    ],
    master: {
      heading: "Refractory GERD on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "No response to **optimal PPI over 8 weeks**"],
        ["Commonest fault", "Wrong timing: must be **30-60 minutes before a meal**"],
        ["Other causes", "Wrong diagnosis, hernia, weakly acidic reflux, hypersensitivity"],
        ["Alarm features", "Dysphagia, bleeding, anaemia, weight loss, vomiting, mass"],
        ["PPI trial", "Standard dose once daily for 4-8 weeks; twice daily if partial response"],
        ["Endoscopy", "After 8 weeks of failure; off PPI 2-4 weeks; LA **B or higher** conclusive"],
        ["pH study off PPI", "**Above 6%** GERD, **below 4%** not GERD, 4-6% borderline"],
        ["Impedance on PPI", "Only for already proven GERD"],
        ["P-CAB", "Vonoprazan 20 mg daily for 8 weeks, then 10 mg; not first-line"],
        ["Functional heartburn", "Amitriptyline 10-25 mg at night; stop escalating acid suppression"],
        ["Throat or cough only", "Test first; with heartburn, PPI trial up to 12 weeks"],
        ["Surgery", "Proven reflux, manometry done; Nissen or Toupet; bypass in severe obesity"],
        ["Lifelong PPI", "LA grade C/D, Barrett oesophagus, stricture"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Heartburn persisting on a PPI",
        steps: [
          { label: "Alarm feature or cardiac pain?", detail: "Yes: urgent endoscopy, or ECG and troponin", tone: "warn" },
          { label: "Check timing and adherence", detail: "30-60 minutes before a meal, every day" },
          { label: "Optimise for 4-8 weeks", detail: "Twice-daily PPI, weight loss, bed head up, alginate" },
          { label: "Still symptomatic: endoscopy with biopsies", detail: "LA grade B or higher, or Barrett: GERD proven", tone: "decision" },
          { label: "Normal or LA grade A: pH study off PPI", detail: "Above 6% GERD; below 4% not GERD", tone: "decision" },
          { label: "Treat the phenotype", detail: "Proven: P-CAB or surgery. Functional: neuromodulator", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment ladder for proven GERD",
        steps: [
          { label: "Lifestyle plus once-daily PPI", detail: "4-8 weeks, before breakfast" },
          { label: "Twice-daily PPI", detail: "Before breakfast and before dinner, 4-8 weeks" },
          { label: "Add-on by symptom", detail: "Alginate after meals; famotidine 20-40 mg at bedtime" },
          { label: "P-CAB", detail: "Vonoprazan 20 mg daily for 8 weeks, then 10 mg" },
          { label: "Anti-reflux surgery", detail: "After manometry and objective proof of reflux", tone: "decision" },
        ],
      },
      {
        kind: "branch",
        heading: "Throat, cough or asthma blamed on reflux",
        root: "Exclude cancer, TB, asthma, ACE inhibitor first",
        arms: [
          { label: "Heartburn or regurgitation present", tone: "neutral", steps: ["PPI once daily, up to twice daily", "Up to 12 weeks", "No response: test, do not switch PPI"] },
          { label: "No typical reflux symptoms", tone: "decision", steps: ["Consider reflux testing before a PPI", "Positive: treat GERD", "Negative: stop PPI, look elsewhere"] },
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["**Refractory GERD** means no response to optimal PPI therapy over 8 weeks.", "About 15.6% of Indian adults have GERD in pooled studies.", "Up to one-third report an incomplete response to a PPI.", "Many so-called refractory patients **do not have GERD** when tested."] },
        { title: "Causes and risk factors", points: ["**Wrong timing** is the commonest correctable cause.", "Wrong diagnosis: functional heartburn, eosinophilic oesophagitis, achalasia, rumination.", "Hiatus hernia and obesity keep reflux going despite a PPI.", "Weakly acidic reflux causes **persistent regurgitation**.", "Check nitrates, calcium-channel blockers, GLP-1 drugs and bisphosphonates."] },
        { title: "Pathophysiology", points: ["Most reflux occurs during **transient sphincter relaxations** after meals.", "A **PPI binds only active pumps**, so it needs a meal to follow.", "A **P-CAB** needs no activation and works from the first dose, with or without food.", "Alginate floats on the **acid pocket**.", "Airway symptoms come from micro-aspiration or a vagal reflex."] },
        { title: "Classification that matters", points: ["**Non-erosive reflux disease**: normal scope, raised acid exposure.", "**Reflux hypersensitivity**: normal acid exposure, symptoms match reflux.", "**Functional heartburn**: normal acid exposure, symptoms do not match.", "Hiatus hernia: I sliding, II rolling, III mixed, IV with other organs."] },
        { title: "Clinical features", points: ["Ask exactly **when the tablet is taken** and when the next meal is.", "Ask about cough, hoarseness, asthma and dental erosion.", "Food returning within minutes, not sour, is **rumination**.", "Exertional burning needs an **ECG** first.", "Tight finger skin suggests systemic sclerosis."] },
        { title: "Investigations", points: ["Endoscopy after 8 weeks of failure, ideally **2-4 weeks off PPI**.", "**LA grade B, C or D** proves GERD; grade A is borderline.", "Acid exposure **above 6%** confirms and **below 4%** refutes GERD.", "Test **off PPI to diagnose**, on PPI only when GERD is already proven.", "Stop the PPI 7 days before a pH study.", "**Manometry** is compulsory before surgery."] },
        { title: "Treatment - first line", points: ["Standard-dose PPI once daily, **30-60 minutes before breakfast**, for 4-8 weeks.", "Partial response: twice daily for another 4-8 weeks.", "Weight loss, no late meals, left-side sleep, bed head up 15-20 cm.", "Good response: step down, then on-demand, then stop.", "Cover rebound acid with alginate for 2-4 weeks."] },
        { title: "Treatment - next steps", points: ["Add alginate after meals or famotidine at bedtime.", "**P-CAB** for LA grade C/D or proven GERD failing twice-daily PPI.", "Functional heartburn: **amitriptyline 10-25 mg** at night.", "Surgery only with **objective proof** of reflux.", "Sleeve gastrectomy worsens reflux; **gastric bypass** treats it."] },
        { title: "Special groups", points: ["Throat symptoms without heartburn: **test before a PPI**.", "Throat symptoms with heartburn: PPI trial for up to 12 weeks.", "Pregnancy: alginate, then famotidine, then omeprazole.", "Clopidogrel: use **pantoprazole**, not omeprazole.", "Hoarseness over 3-4 weeks needs laryngoscopy."] },
        { title: "Complications and red flags", points: ["Dysphagia, bleeding, weight loss or vomiting needs urgent endoscopy.", "**Borchardt triad**: epigastric pain, dry retching, tube will not pass; suspect volvulus.", "Repeat endoscopy after 8 weeks in LA grade C/D.", "**Lifelong PPI** for LA grade C/D, Barrett or stricture."] },
      ],
      tables: [
        {
          heading: "Drug table",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pantoprazole", "40 mg oral before breakfast", "4-8 weeks; twice daily if partial", "Low magnesium and B12 long term"],
            ["Vonoprazan", "20 mg oral once daily", "8 weeks, then 10 mg", "Not with rilpivirine; cost"],
            ["Alginate-antacid", "10-20 mL oral after meals and at bedtime", "As needed", "Sodium load"],
            ["Famotidine", "20-40 mg oral at bedtime", "Intermittent", "Tolerance; reduce in CKD"],
            ["Baclofen", "5-10 mg oral three times daily", "Specialist trial", "Drowsiness; avoid in advanced CKD"],
            ["Amitriptyline", "10-25 mg oral at night", "8-12 weeks", "Dry mouth; avoid in heart block"],
          ],
        },
        {
          heading: "Three look-alikes with a normal endoscopy",
          columns: ["Diagnosis", "Acid exposure", "Symptoms match reflux?", "Treatment"],
          rows: [
            ["Non-erosive reflux disease", "Above 6%", "Usually yes", "PPI, P-CAB, surgery"],
            ["Reflux hypersensitivity", "Normal", "Yes", "Neuromodulator with or without PPI"],
            ["Functional heartburn", "Normal", "No", "Neuromodulator; stop PPI"],
          ],
        },
        {
          heading: "Lyon 2.0 cut-offs",
          columns: ["Test", "GERD", "Borderline", "Not GERD"],
          rows: [
            ["Endoscopy", "LA B, C, D; Barrett; stricture", "LA A", "Normal scope alone does not decide"],
            ["Acid exposure time", "Above 6%", "4-6%", "Below 4%"],
            ["96-hour wireless", "Above 6% on 2 or more days", "Mixed", "Below 4% on all days"],
          ],
        },
      ],
      remember: [
        "**TWIST**: Timing, Wrong diagnosis, Inadequate acid control, Sensitivity, Through the hernia.",
        "**Off to diagnose, on to explain failure.**",
        "More than 6 is yes, less than 4 is no.",
        "No objective reflux, no fundoplication.",
        "Red larynx is not a diagnosis.",
        "Relief on a PPI is not proof of GERD.",
      ],
    },
  },
};

export default revision;
