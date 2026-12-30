import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "surgery-office-oesophageal-gastric-cancer-recognition": {
    checked: "2026-12",
    updated: [
      "NICE NG12 (May 2025): suspected cancer referral at 3 per cent or higher risk replaces urgent direct-access endoscopy",
      "ESOPEC 2024: FLOT better than CROSS for resectable oesophageal adenocarcinoma",
      "MATTERHORN 2025: durvalumab added to FLOT improves survival in resectable gastric cancer",
      "ACG 2024: 14-day bismuth quadruple therapy first line for H. pylori",
    ],
    master: {
      heading: "Upper GI cancer recognition on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Opening line", "Alarm feature means endoscopy with biopsy, not another PPI course"],
        ["India", "Oesophagus: mostly squamous, highest in East Khasi Hills. Stomach: highest in Aizawl men"],
        ["Risks: oesophagus", "Tobacco, areca, alcohol, hot drinks; reflux and Barrett for adenocarcinoma"],
        ["Risks: stomach", "H. pylori, salted and smoked food, smoking, family history, pernicious anaemia"],
        ["Alarm features", "Dysphagia, weight loss, vomiting, bleeding, iron deficiency, mass, node"],
        ["Signs of spread", "Virchow, Sister Mary Joseph, Irish, Blumer, Krukenberg"],
        ["First test", "Upper GI endoscopy with 6-8 biopsies, aim within 2 weeks"],
        ["Staging", "CT chest and abdomen, EUS, PET-CT, laparoscopy, bronchoscopy"],
        ["Admit", "Cannot swallow liquids, bleed, outlet obstruction, aspiration, perforation"],
        ["Outlet obstruction", "Tube, saline and potassium; low chloride alkalosis"],
        ["Treatment outline", "Endoscopic resection, CROSS or FLOT with surgery, stent for palliation"],
        ["Follow-up", "B12 for life after total gastrectomy; weight, iron, vitamin D"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Dysphagia or dyspepsia in the OPD",
        steps: [
          { label: "Ask for alarm features and weigh the patient", detail: "Dysphagia, weight loss, vomiting, bleeding, anaemia" },
          { label: "Can the patient swallow liquids and saliva?", tone: "decision", detail: "No: admit now" },
          { label: "Any alarm feature or new dyspepsia after 40-45?", tone: "decision", detail: "Yes: endoscopy within about 2 weeks" },
          { label: "Endoscopy with 6-8 biopsies", detail: "Normal but still worrying: repeat deep biopsies and CT" },
          { label: "Cancer: stage and refer to the cancer team", tone: "warn", detail: "CT, EUS, PET-CT or laparoscopy" },
          { label: "No alarm and young: test and treat H. pylori", tone: "good", detail: "Safety net: return if symptoms persist" },
        ],
      },
      {
        kind: "ladder",
        heading: "Family physician's action ladder",
        steps: [
          { label: "Recognise", detail: "One alarm feature is enough" },
          { label: "Refer", tone: "warn", detail: "Book endoscopy before the patient leaves" },
          { label: "Support", detail: "Soft high-calorie diet, analgesia, iron, stop tobacco" },
          { label: "Track", tone: "decision", detail: "Phone at 2 weeks; read the biopsy report" },
          { label: "Follow", tone: "good", detail: "B12, weight, dumping, stent block, mood" },
        ],
      },
      {
        kind: "compare",
        heading: "Mechanical versus motility dysphagia",
        columns: ["Feature", "Mechanical (cancer, stricture)", "Motility (achalasia)"],
        rows: [
          ["Food", "Solids first, then liquids", "Solids and liquids together"],
          ["Tempo", "Weeks to months in cancer", "Years"],
          ["Weight loss", "Early and marked in cancer", "Late, mild"],
          ["Barium", "Shouldered irregular stricture", "Smooth bird beak"],
          ["Next test", "Endoscopy with biopsy", "Endoscopy, then manometry"],
        ],
      },
    ],
    notes: {
      sections: [
        { title: "Definition and key facts", points: ["Early cancer is **silent**, so alarm features must trigger action.", "About **80 per cent** of Indian oesophageal cancer is squamous.", "**East Khasi Hills** leads for oesophagus, **Aizawl** men for stomach.", "Half of Indian stomach cancers are **locally advanced** at diagnosis."] },
        { title: "Causes and risk factors", points: ["Squamous: **tobacco, areca, alcohol**, hot drinks, achalasia.", "Adenocarcinoma: **reflux, Barrett**, obesity.", "Stomach: **H. pylori**, salted and smoked food, family history.", "**CDH1** mutation causes diffuse cancer in the young."] },
        { title: "Pathophysiology", points: ["Solids stick once the lumen is about **13 mm** or less.", "**Correa cascade**: gastritis, atrophy, metaplasia, dysplasia, cancer.", "**Linitis plastica** is a stiff stomach under normal-looking mucosa.", "A PPI can **heal the surface** of a malignant ulcer."] },
        { title: "Clinical features", points: ["**Progressive dysphagia**, solids then liquids.", "**Weight loss** of 5 per cent or more.", "**Vomiting old food** means outlet obstruction.", "**Iron deficiency** in a man or older woman is bleeding until excluded.", "**Hoarseness** or cough on swallowing means advanced disease."] },
        { title: "Examination", points: ["**Virchow node** lies in the left supraclavicular fossa.", "**Sister Mary Joseph nodule** lies at the umbilicus.", "A **succussion splash** suggests outlet obstruction.", "A **normal examination** does not cancel an alarm symptom."] },
        { title: "Differential diagnosis", points: ["**Achalasia**: solids and liquids from the start.", "**Peptic stricture**: long heartburn, slow, still biopsy.", "**Eosinophilic oesophagitis**: young, atopic, food bolus.", "**Tuberculosis and lymphoma** can mimic gastric cancer in India."] },
        { title: "Investigations", points: ["**Endoscopy with 6-8 biopsies** is the first test.", "**Biopsy every gastric ulcer** and repeat at 8-12 weeks.", "Tumour markers **do not diagnose** cancer.", "Stage with **CT**, then EUS, PET-CT or laparoscopy."] },
        { title: "Treatment - first line", points: ["**No blind PPI** when alarm features are present.", "Book endoscopy **within 2 weeks** and track it.", "Give soft high-calorie meals, pain relief and tobacco help.", "H. pylori: **bismuth quadruple therapy for 14 days**."] },
        { title: "Inpatient / emergency care", points: ["Admit if liquids or saliva will not go down.", "Bleed: resuscitate, **pantoprazole 80 mg IV**, scope within 24 hours.", "Outlet obstruction: tube, **saline and potassium**.", "Starved patient: **thiamine first**, then feed slowly."] },
        { title: "Latest updates", points: ["**NICE May 2025**: suspected cancer referral at 3 per cent risk or more.", "**ESOPEC 2024**: FLOT beat CROSS in adenocarcinoma.", "**MATTERHORN 2025**: durvalumab plus FLOT improved survival.", "No Indian programme **screens** oesophagus or stomach."] },
      ],
      tables: [
        {
          heading: "Drugs",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["Pantoprazole", "40 mg oral daily; 80 mg IV in bleed", "After endoscopy is arranged", "Masks malignant ulcer"],
            ["Bismuth quadruple", "Bismuth 120 mg and tetracycline 500 mg four times, metronidazole 400-500 mg three to four times, PPI twice daily", "14 days", "Black stool; not in pregnancy"],
            ["Morphine", "5 mg oral 4-hourly", "Titrate", "Constipation; reduce in CKD"],
            ["Vitamin B12", "1000 microgram IM", "Every 1-3 months for life", "After total gastrectomy"],
          ],
        },
        {
          heading: "Three cancers compared",
          columns: ["Feature", "Oesophageal SCC", "Oesophageal adenocarcinoma", "Gastric"],
          rows: [
            ["Site", "Upper and middle", "Lower", "Antrum, body, cardia"],
            ["Risk", "Tobacco, alcohol", "Reflux, Barrett", "H. pylori"],
            ["Symptom", "Dysphagia", "Dysphagia", "Dyspepsia, anaemia"],
            ["Treatment", "Chemoradiotherapy", "FLOT and surgery", "FLOT and D2 surgery"],
          ],
        },
        {
          heading: "Signs of spread",
          columns: ["Sign", "Site"],
          rows: [
            ["Virchow", "Left supraclavicular"],
            ["Sister Mary Joseph", "Umbilicus"],
            ["Irish", "Left axilla"],
            ["Blumer", "Pelvic shelf on PR"],
            ["Krukenberg", "Ovaries"],
          ],
        },
      ],
      remember: [
        "**ALARMS**: Anaemia, Loss of weight, Anorexia, Recent progression, Melaena, Swallowing difficulty.",
        "Solids then liquids is mechanical; both at once is motility.",
        "PPI relief does not exclude cancer.",
        "Every gastric ulcer: biopsy and look again.",
        "Stiff stomach, normal biopsy: linitis plastica.",
        "Outlet obstruction: low chloride, low potassium alkalosis.",
        "Phone at 2 weeks: was the scope done?",
      ],
    },
  },
};

export default revision;
