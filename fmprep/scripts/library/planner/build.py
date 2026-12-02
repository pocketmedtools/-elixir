import json, re, sys, collections
sys.path.insert(0, sys.argv[1])
from pyq_topics import P
from extra_topics import X, W
ROOT = "/home/user/-elixir/fmprep/scripts/library/plan"
d = json.load(open(sys.argv[1] + "/dedup.json"))
existing = json.load(open(f"{ROOT}/existing.json"))
SUBJ = "cardiovascular respiratory endocrine gastro-hepatology infectious-fever neurology renal-urology musculoskeletal psychiatry surgery-office dermatology eye-ent emergency pediatrics obstetrics gynaecology fm-principles preventive geriatrics-ethics symptom-approach".split()
exid = {r["id"][len(r["subject"]) + 1:] for r in existing}
exkey = {(r["subject"], r["id"][len(r["subject"]) + 1:]) for r in existing}

REMOVE = set("""acute-coronary-emergency stroke-code-ed dka-hhs-ed acute-asthma-copd-ed hypoglycaemia-ed dengue-shock-ed seizure-ed covid-19
sinusitis-acute-chronic childhood-pneumonia dementia-alzheimer first-seizure iron-deficiency-child neonatal-danger-signs measles-varicella-child
type1-diabetes-child thalassaemia-child sickle-cell-child short-stature-child childhood-uti vector-control leprosy-programme hwc-comprehensive-phc
mission-indradhanush hepatitis-a-e renal-colic-acute chronic-urticaria herpes-zoster-simplex-skin heavy-menstrual-bleeding fibroids endometriosis
normal-labour-management rh-isoimmunisation-anti-d fever-in-pregnancy-obst advance-directives deprescribing geriatric-pharmacology
urinary-incontinence-elderly consumer-protection-act dog-bite-wound haemorrhoids fistula-in-ano acute-cholecystitis-surgical surgical-jaundice
constipation-adult nausea-vomiting palpable-purpura-bruising family-assessment-tools falls-collapse fatty-liver-screening dyspepsia-nsaid
lipid-lowering-drugs chest-pain-noncardiac diabetes-elderly diabetes-ramadan-fasting thyroid-nodule-approach acute-hyperkalaemia-ed
ocular-trauma-hyphaema ent-emergencies ankylosing-spondylitis reactive-psoriatic-arthritis post-viral-arthritis spinal-tb-pott rotator-cuff
de-quervain-trigger-finger scabies-mass-treatment osteoporosis-treatment diabetic-eye-screening-programme sore-throat-children""".split())
RENAME = {  # bad id -> id matching the title
 "hair-loss-approach": "night-sweats", "khat-tobacco-smokeless": "smokeless-tobacco-areca", "hypothyroid-pregnancy-screening": "antenatal-lab-tests", "striae-acanthosis": "acanthosis-nigricans", "cardiac-rehab-community": "hf-self-care", "somatic-symptoms-anxiety-depression-mixed": "mixed-anxiety-depression",
 "undescended-testis-adult": "male-infertility", "haematospermia-testicular-lumps": "testicular-lumps-cancer",
 "thyroid-other-endocrine-pregnancy": "nutrition-obesity-pregnancy", "acute-otitis-media-child": "common-infections-under-five",
 "hypertensive-emergency-ed": "methanol-toxic-alcohol", "eye-ent-emergencies-ed": "bee-wasp-stings",
 "dyselectrolyte-alcohol": "acute-drug-overdose", "generalised-itching-approach": "hair-nail-skin-complaints",
 "palpitations-anxiety": "medically-unexplained-symptoms", "pallor-jaundice": "pancytopenia-abnormal-counts",
 "hoarse-voice-approach": "oropharyngeal-dysphagia-elderly", "hiccup-respiratory": "pneumoconiosis-compensation",
 "celiac-india": "lactose-intolerance", "anal-fissure-medical": "bloating-flatulence", "fungal-skin-deep": "cryptococcosis-histoplasmosis",
 "leg-ulcers-skin": "cutaneous-vasculitis-purpura", "childhood-headache-epilepsy": "headache-children",
 "juvenile-adolescent-substance": "adolescent-risk-behaviours", "geriatric-depression-loneliness": "loneliness-elderly",
 "bites-stings-surgical": "snakebite-local-wound", "sports-wound": "tetanus-prophylaxis-wounds", "tinea-capitis-cruris": "recalcitrant-dermatophytosis",
 "ocular-emergencies": "ocular-chemical-injury", "generalised-anxiety-panic": "panic-disorder", "kerosene-corrosive": "corrosive-hydrocarbon-ingestion",
 "acute-flaccid-weakness": "acute-weakness-paraplegia", "dehydration-electrolytes-child": "iv-fluids-children",
 "intussusception-surgical-abdomen": "acute-abdomen-children", "lead-poisoning-pica": "pica-lead", "teething-oral-health-child": "oral-health-children",
 "infant-feeding-formula": "infant-formula-feeding", "neck-mass-ent": "head-neck-cancer", "allergic-conjunctivitis-vkc": "vernal-keratoconjunctivitis",
 "sebaceous-cyst-excision": "excision-skin-lesions", "lymphadenitis-abscess": "tb-lymphadenitis-cold-abscess", "peripheral-arterial-gangrene": "gangrene-amputation",
 "pressure-and-friction-dermatoses": "corns-calluses", "cutaneous-leishmaniasis-larva": "larva-migrans-tropical-skin", "hypermobility": "joint-hypermobility",
 "renal-cystic-disease": "polycystic-kidney", "iga-nephropathy-glomerulonephritis": "glomerulonephritis-adults", "snakebite-aki-tropical": "tropical-aki",
 "renal-cell-bladder-cancer": "renal-bladder-cancer", "pregnancy-kidney": "kidney-disease-pregnancy", "lactation-suppression-drugs": "medications-breastfeeding",
 "thromboembolism-pregnancy": "vte-pregnancy", "dysphagia-surgical": "oesophageal-gastric-cancer-recognition", "abdominal-pain-chronic": "chronic-abdominal-pain",
 "tiredness-sleepiness": "excessive-daytime-sleepiness", "raised-esr-crp": "abnormal-lab-results", "kala-azar-pkdl": "pkdl",
 "monkeypox-nipah": "outbreak-prone-infections", "osteoarthritis-hand-hip": "osteoarthritis-hip-hand", "musculoskeletal-examination": "msk-examination",
}
FREQ_RANK = {"core": 0, "common": 1, "less-common": 2, "uncommon": 3}

def norm(s):
    return re.sub(r"[^a-z]", "", re.sub(r"\[[^\]]*\]", "", s.lower()))[:60]

out = []
for sub, id_, title, freq, scope, idx in P:
    keys = {norm(d[i]["q"]) for i in idx}
    marks = max(d[i].get("marks", 10) for i in idx)
    out.append(dict(subject=sub, id=id_, title=title, frequency=freq, scope=scope, pyq=len(keys), _m=marks))
out.sort(key=lambda r: (-r["pyq"], FREQ_RANK[r["frequency"]], -r["_m"]))
for r in out: del r["_m"]

used = {(r["subject"], r["id"]) for r in out}
extras = []
for sub, block in X.items():
    rank = 0
    for line in block.strip().splitlines():
        id_, title, freq, scope = [s.strip() for s in line.split("|")]
        if id_ in REMOVE: continue
        id_ = RENAME.get(id_, id_)
        if (sub, id_) in used: continue
        used.add((sub, id_))
        extras.append((rank / W[sub], FREQ_RANK[freq], dict(subject=sub, id=id_, title=title, frequency=freq, scope=scope, pyq=0)))
        rank += 1
extras.sort(key=lambda t: (t[1], t[0]))
out += [t[2] for t in extras]

# validate
errs = []
seen = set()
for r in out:
    if r["subject"] not in SUBJ: errs.append(("subject", r))
    k = (r["subject"], r["id"])
    if k in seen: errs.append(("dup", r))
    seen.add(k)
    if r["id"] in exid: errs.append(("clash-existing", r))
    if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", r["id"]): errs.append(("slug", r))
    if r["frequency"] not in FREQ_RANK: errs.append(("freq", r))
for e in errs: print("ERR", e[0], e[1]["subject"], e[1]["id"])
json.dump(out, open(f"{ROOT}/queue.json", "w"), indent=1, ensure_ascii=False)
json.loads(open(f"{ROOT}/queue.json").read())
print("total", len(out), "pyq>0", sum(r["pyq"] > 0 for r in out), "extras", len(extras))
print(collections.Counter(r["subject"] for r in out if r["pyq"] == 0))
for r in out[:40]: print(f'{r["subject"]} | {r["title"]} | {r["pyq"]}')
