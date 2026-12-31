# Fix list 6: settle conflicts between topics in the FM Prep library
Work in /home/user/-elixir/fmprep. For each point: search the web to settle it (current Indian national guidance first, then WHO/major society), grep EVERY place it appears (src/content incl. library, rewrite, extra; src/revision; diagrams; MCQ stems, options, keys, explanations; theory answers) and make them agree. Where guidelines truly differ, say so in the text and label each source. Name a source tag only if your search confirmed it; otherwise use [Standard teaching]. If you cannot confirm a figure, say so in the text and in your report rather than guessing. If you change an MCQ, recheck the key and every option. Do not edit the newest batch files listed in scripts/library/plan/today.json (others are writing them). Small exact edits only: another agent is editing other lines. Do not commit. Finish with `npx tsc -b` and `npm run -s verify`, both clean. Report under 300 words: each point, decision, source, anything unconfirmed.

- SC morphine, opioid-naive start: fm-principles/b05 2.5-5 mg vs geriatrics b12 1-2.5 mg.
- Isotretinoin: contraception after stopping (dermatology/b07 1 month vs India 2018 CDSCO 6 months); procedure deferral (content/dermatology.ts 6 months vs ACS(I) 2017).
- Disulfiram LFT interval (rewrite/psychiatry.ts) and cyproheptadine maintenance (psychiatry/b04).
- Severe hyperkalaemia: calcium gluconate 10% 10 vs 10-30 vs 30 mL over 10 min; UKKA July 2026 changes vs rewrite/renal-urology.ts (calcium polystyrene sulfonate no acute role; SZC from K 5.5).
- rewrite/renal-urology.ts: FSGS vs minimal change as commonest in Indian adults; duloxetine second-line for stress incontinence.
- rewrite/surgery-office.ts: SSI rates class III/IV 10-17%/>27% vs 10-20%/>=30%.
- extra/pediatrics-b.ts: measles elimination target 2026, check status.
- Lignocaine gel in hand-foot-mouth ulcers: avoid in infants/toddlers.
- Bisphosphonate drug holiday age: rewrite/musculoskeletal.ts 75+ [NOGG 2024] vs endocrine/b19 70+.
- PTU in pregnancy: endocrine/b04 ATA 2017 vs endocrine/b19 ATA 2026.
- Bethesda I repeat FNAC interval: endocrine/b05 (about 3 months) vs b19 (none given).
- Nodule follow-up: rewrite/surgery-office-b.ts cites ATA 2025; check that it covers nodules.
- G6PD + cotrimoxazole: content/rewrite/infectious-fever.ts "avoid" vs symptom-approach b13 "caution, only if needed". Check CPIC category.
- Spinal TB duration: library/neurology/b06.ts 9-12 months vs neurology/b09 + musculoskeletal/b17 12 months (2HRZE+10HRE). Confirm NTEP.
- Scaphoid cast: content/musculoskeletal.ts, rewrite/musculoskeletal.ts, library/musculoskeletal/b02.ts thumb spica vs b17 below-elbow thumb free (BSSH).
- Vertebroplasty: rewrite/musculoskeletal.ts "only after 6 weeks" vs b17 (sham trials: no important benefit).
- MHT stopping: content/rewrite/gynaecology.ts "taper rather than abruptly" vs gynaecology b18 "either acceptable".
- PID Kit 6 cefixime: rewrite/gynaecology.ts 400 mg (2014) vs b18 800 mg (NACO 2024). Align on current NACO after a search.
- Active phase: content/obstetrics.ts 4 cm (modified partograph) vs 5 cm (WHO Labour Care Guide). State both clearly labelled, 5 cm current.
- RCOG Sept 2026 interim VTE statement: search for details; obstetrics b18 caesarean aftercare (and other postnatal LMWH text) uses older 10-day/6-week, 40 mg advice. At least add a note that it changed.
- APRI for cirrhosis (hep B): gastro-hepatology/b05.ts:1585 ">1.5 [WHO 2024]"; b06.ts:119,253,299 and preventive/b12.ts:676 ">2"; b18 ">1.0 WHO 2024". Confirm WHO 2024 (significant fibrosis >0.5, cirrhosis >1.0) and align.
- PPI trial for reflux cough: rewrite/symptom-approach.ts up to 12 weeks vs respiratory b20 4 weeks (BTS 2023).
- Long case timing: src/casePresentation.ts 60 min vs fm-principles b13 45-min example. Check NBEMS and label both.
- Sympathetic ophthalmia: library/eye-ent/b06.ts enucleation within 2 weeks prevents vs b21 (evidence does not support). 
- NLD probing age: extra/eye-ent.ts ~12 months vs b21 9-12.
- Audiometry quiet period: preventive/b11.ts 14-16 h vs eye-ent b21 >=12 h (NIOSH), 14 h OSHA.
