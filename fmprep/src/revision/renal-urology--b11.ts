import type { RevisionSet } from "./index";

const revision: RevisionSet = {
  "renal-urology-male-infertility": {
    checked: "2026-10",
    updated: [
      "WHO first global infertility guideline (November 2025): repeat an abnormal semen test after at least 11 weeks; treat clinical varicocele; no position on antioxidants.",
      "NICE NG257 (March 2026) replaced CG156: larger male section, karyotype for persistent counts under 5 million/mL, no DNA fragmentation testing.",
      "AUA/ASRM amendment (2024): Y microdeletion threshold lowered to 1 million/mL; azoospermia sorted first by volume, examination and FSH.",
      "EAU 2025: new sections on exome sequencing and probiotics, neither for routine use.",
      "WHO semen manual 6th edition (2021) lower limits used throughout.",
    ],
    master: {
      heading: "Male infertility on one page",
      columns: ["Heading", "What to write"],
      rows: [
        ["Definition", "No pregnancy after **12 months** of regular unprotected intercourse; start at 6 months if the woman is over 35"],
        ["Burden", "1 in 6 people; male factor sole in 20%, present in about half"],
        ["Causes", "Pre-testicular, testicular, post-testicular, idiopathic; **varicocele** commonest correctable"],
        ["Semen limits (WHO 2021)", "1.4 mL, 16 million/mL, 39 million total, 42% motile, 30% progressive, 54% alive, 4% normal"],
        ["Examination", "Standing: testis 15-25 mL, **vas present?**, epididymis, varicocele grade"],
        ["Hormones", "High FSH = testicular failure; low FSH and LH = central; normal FSH and testes = obstruction"],
        ["Genetics", "Karyotype under 5 million/mL; Y deletion at 1 million/mL or less; CFTR if vas absent"],
        ["Primary care", "Stop testosterone and tobacco, weight loss, sex every 2-3 days, treat STI, assess the wife"],
        ["Varicocele", "Repair only if **palpable + abnormal semen + infertile couple + treatable partner**"],
        ["Hypogonadotropic", "hCG 1,500-2,500 IU 2-3 times weekly, then FSH 75-150 IU three times weekly"],
        ["Azoospermia", "Obstructive: reconstruct or retrieve plus ICSI; non-obstructive: micro-TESE plus ICSI"],
        ["Law", "ART Act 2021: man 21-55, woman 21-50; Level 1 clinic IUI only"],
        ["Never", "Testosterone for a man who wants a child"],
      ],
    },
    flows: [
      {
        kind: "flow",
        heading: "Abnormal semen report: what to do next",
        caption: "The wife is evaluated in parallel from the first visit",
        steps: [
          { label: "Is the sample valid?", detail: "2-7 days' abstinence, whole sample, tested within 1 hour, no fever in last 3 months", tone: "decision" },
          { label: "Repeat the test", detail: "WHO: after at least 11 weeks; sooner if azoospermia or under 5 million/mL" },
          { label: "Examine standing", detail: "Testis volume, vas, epididymis, varicocele on Valsalva" },
          { label: "FSH and morning testosterone", detail: "Add LH and prolactin if testosterone is low" },
          { label: "Which pattern?", detail: "High FSH: failure. Low FSH: central. Normal FSH and testes: obstruction or varicocele", tone: "decision" },
          { label: "Genetic tests", detail: "Karyotype under 5; Y deletion at 1 or less; CFTR if no vas" },
          { label: "Treat the cause and refer", detail: "Do not start testosterone or a blind tonic", tone: "good" },
        ],
      },
      {
        kind: "ladder",
        heading: "Treatment steps in male infertility",
        steps: [
          { label: "Remove the harm", detail: "Testosterone, steroids, tobacco, heat, gonadotoxic drugs; lose weight", tone: "good" },
          { label: "Treat the correctable", detail: "Palpable varicocele repair; STI; erectile dysfunction; cabergoline for high prolactin" },
          { label: "Hormones if hypogonadotropic", detail: "hCG 1,500-2,500 IU 2-3 times weekly, then add FSH 75-150 IU three times weekly" },
          { label: "IUI", detail: "Needs several million motile sperm; Level 1 or 2 clinic" },
          { label: "IVF or ICSI", detail: "Severe oligozoospermia or surgically retrieved sperm; Level 2 clinic" },
          { label: "Donor sperm or adoption", detail: "AZFa or AZFb deletion, or failed retrieval", tone: "warn" },
        ],
      },
      {
        kind: "branch",
        heading: "Azoospermia: three roads",
        root: "No sperm in the centrifuged pellet, twice",
        arms: [
          { label: "Obstructive", tone: "good", steps: ["Normal testes, normal FSH", "Absent vas or full epididymis", "CFTR for him and wife, renal scan", "Reconstruct, or retrieve plus ICSI"] },
          { label: "Non-obstructive", tone: "warn", steps: ["Small testes, high FSH", "Klinefelter, Y deletion, mumps, chemotherapy", "Karyotype and Y deletion first", "Micro-TESE plus ICSI unless AZFa or AZFb"] },
          { label: "Hypogonadotropic", tone: "decision", steps: ["Small testes, low FSH and LH", "Kallmann, pituitary, testosterone use", "Prolactin and pituitary MRI", "Stop androgen; hCG then FSH"] },
        ],
      },
    ],
    notes: {
      sections: [
        {
          title: "Definition and key facts",
          points: [
            "**Infertility** is no pregnancy after 12 months of regular unprotected intercourse.",
            "Start at **6 months** if the woman is over 35, or at once if a cause is obvious.",
            "A male factor is the sole cause in 20% and present in about **half of couples**.",
            "About **1 in 6 people** are affected in their lifetime.",
            "**Azoospermia** affects 1% of men and 10-15% of infertile men.",
          ],
        },
        {
          title: "Causes and risk factors",
          points: [
            "**Pre-testicular**: Kallmann, pituitary tumour, high prolactin, obesity, testosterone or gym steroids.",
            "**Testicular**: varicocele, Klinefelter, Y deletion, undescended testis, mumps, chemotherapy.",
            "**Post-testicular**: absent vas, gonorrhoea, tuberculosis, vasectomy, retrograde ejaculation.",
            "**Varicocele** is found in 15% of all men and 35-40% of infertile men.",
            "Drugs: **sulfasalazine**, spironolactone, opioids, tamsulosin, cyclophosphamide.",
            "Tobacco, alcohol, obesity and work near heat all lower sperm quality.",
          ],
        },
        {
          title: "Pathophysiology",
          points: [
            "LH drives **Leydig** cells (testosterone); FSH drives **Sertoli** cells (sperm support).",
            "Germ cell loss lowers **inhibin B**, so FSH rises. High FSH means testicular failure.",
            "Injected testosterone shuts off LH and FSH, so **testicular testosterone collapses** and sperm stop.",
            "Sperm take about **3 months** to form, so judge every change at 3 months.",
            "Varicocele raises scrotal heat and **oxidative stress**.",
          ],
        },
        {
          title: "Classification that matters",
          points: [
            "**Oligozoospermia** is under 16 million/mL; severe is under 5 million/mL.",
            "**Asthenozoospermia** is progressive motility under 30%; **teratozoospermia** is normal forms under 4%.",
            "Varicocele grade 1 is felt on Valsalva, **grade 2** felt standing, grade 3 visible.",
            "Azoospermia is **obstructive**, **non-obstructive** or hypogonadotropic.",
          ],
        },
        {
          title: "Clinical features",
          points: [
            "Ask about frequency, erection, **ejaculation inside the vagina** and lubricants.",
            "Ask about undescended testis, **mumps**, hernia surgery, STI, tuberculosis and recent fever.",
            "Ask in private about **gym injections** and hair-loss tablets.",
            "Examine standing in a warm room; normal testis is about **15-25 mL**.",
            "**Feel for the vas** on both sides; its absence is a bedside diagnosis.",
            "Small firm testes with gynaecomastia suggest **Klinefelter syndrome**.",
          ],
        },
        {
          title: "Investigations",
          points: [
            "Collect semen after **2-7 days** of abstinence and test within 1 hour.",
            "One normal test is enough; repeat an abnormal one after **11 weeks** (WHO 2025).",
            "**FSH and morning testosterone** if sperm are under 10 million/mL or testes are small.",
            "**Karyotype** under 5 million/mL; **Y deletion** at 1 million/mL or less.",
            "**CFTR** test for an absent vas, in both husband and wife, plus renal ultrasound.",
            "Sperm DNA fragmentation is **not** a first-line test.",
          ],
        },
        {
          title: "Treatment - first line",
          points: [
            "**Stop testosterone** and steroids; recovery takes 6-12 months, sometimes 2 years.",
            "Stop tobacco, lose weight, avoid heat, and have sex every **2-3 days**.",
            "Treat proven chlamydia with **doxycycline 100 mg twice daily for 7 days**, with the partner.",
            "Antioxidants have **no proven benefit**; tell the couple before they pay.",
            "Investigate the **wife at the same visit**.",
          ],
        },
        {
          title: "Treatment - next steps",
          points: [
            "Repair a varicocele only if **palpable with abnormal semen** in an infertile couple.",
            "Never operate on a varicocele seen **only on Doppler**.",
            "Hypogonadotropic men get **hCG, then FSH**; about three quarters produce sperm.",
            "Obstruction needs **microsurgery or sperm retrieval with ICSI**.",
            "Testicular failure needs **micro-TESE with ICSI**; none if AZFa or AZFb is deleted.",
            "ART Act 2021: man **21-55 years**, woman **21-50 years**; Level 1 clinics do IUI only.",
          ],
        },
        {
          title: "Complications and red flags",
          points: [
            "Infertile men have more **testicular cancer**; a hard lump needs urgent ultrasound.",
            "**Torsion** needs exploration within 6 hours.",
            "Freeze sperm **before** chemotherapy; avoid conception for 12 months after it.",
            "Headache, field loss and low LH mean a **pituitary mass**.",
            "Refer azoospermia, two abnormal samples, or a wife over 35.",
          ],
        },
        {
          title: "Latest updates",
          points: [
            "**WHO November 2025**: first global guideline, 40 recommendations.",
            "**NICE NG257, March 2026** replaced CG156 with a larger male section.",
            "**AUA/ASRM 2024**: Y deletion threshold is now 1 million/mL, not 5.",
          ],
        },
      ],
      tables: [
        {
          heading: "Drugs to know",
          columns: ["Drug", "Dose and route", "Duration", "Key side effects / cautions"],
          rows: [
            ["hCG", "1,500-2,500 IU SC or IM, 2-3 times weekly", "3-6 months, then add FSH", "Gynaecomastia, acne, high haematocrit"],
            ["FSH", "75-150 IU SC three times weekly", "Up to 12-24 months", "Cost, gynaecomastia"],
            ["Clomiphene (off-label)", "25 mg orally daily", "3-6 months, specialist use", "Visual symptoms, mood change, thrombosis"],
            ["Cabergoline", "0.25-0.5 mg orally once or twice weekly", "Until prolactin is normal", "Nausea, low BP, impulse control problems"],
            ["Doxycycline", "100 mg orally twice daily", "7 days, treat partner", "Photosensitivity, oesophagitis"],
            ["Testosterone", "Do not give", "Stop if already taking", "Causes azoospermia"],
          ],
        },
        {
          heading: "Semen limits (WHO 2021)",
          columns: ["Parameter", "Lower limit", "Name if low"],
          rows: [
            ["Volume", "1.4 mL", "Hypospermia"],
            ["Concentration", "16 million/mL", "Oligozoospermia"],
            ["Total count", "39 million", "Oligozoospermia"],
            ["Total motility", "42%", "Asthenozoospermia"],
            ["Progressive motility", "30%", "Asthenozoospermia"],
            ["Vitality", "54%", "Necrozoospermia"],
            ["Normal forms", "4%", "Teratozoospermia"],
          ],
        },
        {
          heading: "Obstructive or non-obstructive azoospermia",
          columns: ["Feature", "Obstructive", "Non-obstructive"],
          rows: [
            ["Testes", "Normal size", "Small"],
            ["FSH", "Normal", "High, over 7.6 IU/L"],
            ["Vas and epididymis", "Absent vas or full epididymis", "Normal"],
            ["Volume", "Often low and acidic", "Normal"],
            ["Genetic test", "CFTR, both partners", "Karyotype, Y deletion"],
            ["Treatment", "Microsurgery, or retrieval plus ICSI", "Micro-TESE plus ICSI"],
          ],
        },
      ],
      remember: [
        "Semen numbers: 1.4, 16, 39, 42, 30, 54, 4.",
        "Testosterone is a male contraceptive.",
        "Karyotype below 5; Y deletion at 1.",
        "Three months for sperm, so three months before you judge.",
        "The vas is diagnosed by the finger; the kidney by the scan; the risk by the wife's blood.",
        "High FSH, factory closed; normal FSH, road blocked; low FSH, no orders from head office.",
        "Repair the varicocele you can feel, not the one you can only scan.",
      ],
    },
  },
};

export default revision;
