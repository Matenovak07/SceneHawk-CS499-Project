# Colab results

Outputs of `notebooks/train_feelings.ipynb`, one folder per training round and
one subfolder per seed. The model weights stay in Google Drive
(`MyDrive/scenehawk/models/<model_version>/`); here are the run records, the
predictions and the results notes. Prediction files hold review ids and scores
only, no review text.

## `11-21_roberta/`: roberta-base, live until 11/29/26

roberta-base f21, training data with Roger's 150 hand labels from 11/21/26.

| Folder | Run | Val mAP (21 feelings) | Headline* |
|---|---|---|---|
| `seed1/` | seed 49900 (`..._s49900-20261121-0724`) | 0.565 | 0.526 |
| `seed2/` | seed 49901 (`..._s49901-20261121-1726`) | 0.512 | 0.570 |
| `seed3/` | seed 49902 (`..._s49902-20261121-1754`) | 0.552 | 0.574 |
| `seed_average/` | equal-weight average of seed1-3 | 0.564 | 0.552 |

\*macro-F1 over the 11 feelings with >= 3 team-labelled examples, 111 team
reviews. Reported score for roberta-base f21: **0.557 +/- 0.027**, the mean
over the three seeds. seed1 was picked on val, before the others were graded.

This was the reported result until roberta-large (below) replaced it on
11/29/26. None of the other later rounds beat it on val, and the 11/28/26 proposal to
count negative reactions to a bad film as feelings was dropped, so the
labelling rule, the answer key and val are as they were on 11/21/26.

Until 11/29/26 the website table was filled from these `seed_average` models
(version `roberta_e12_headtail_f21_seedavg3-20261121`), and step 15 reads
`seed_average/thresholds_val.json`.

## `11-28_roberta_al150/`: not adopted, files not kept in the repo

Same settings, training data plus the 150 reviews step 15 picked by model
uncertainty (`data/labeling/al_manifest_2026-11-28.json`).

| Folder | Run | Val mAP (21 feelings) | Headline |
|---|---|---|---|
| `seed1/` | seed 49900 (`..._s49900-20261128-2259`) | 0.545 | not graded |
| `seed2/` | seed 49901 (`..._s49901-20261128-2318`) | 0.527 | not graded |
| `seed3/` | seed 49902 (`..._s49902-20261128-2335`) | 0.517 | not graded |
| `seed_average/` | equal-weight average of seed1-3 | 0.560 | not graded |

The three seeds' mean val mAP is 0.529, below the 11/21/26 runs' 0.543, so it was
not graded. See `seed_average/NOTE.md` for a void grade on 11/28/26.

## `11-29_tapt_roberta/`: one seed, not graded, files not kept in the repo

Same settings and training data as `11-28_roberta_al150/`, but fine-tuned from
`tapt_roberta-20261129-0151` (roberta-base after task-adaptive pretraining,
`notebooks/tapt_roberta.ipynb`) instead of plain `roberta-base`.

| Folder | Run | Val mAP (21 feelings) | Headline |
|---|---|---|---|
| `seed1/` | seed 49900 (`..._s49900-20261129-0244`) | 0.553 | not graded |

Against the plain run with the same seed and data (0.545) that is +0.008,
smaller than the seed-to-seed spread, so one seed shows no clear TAPT effect.

## `11-29_average7/`: graded once, not adopted, files not kept in the repo

Average of all seven runs above. Val mAP 0.583; headline 0.548 (live 0.552),
wide 0.485 (live 0.471). See its `NOTE.md`.

## 11/29/26 `microsoft/deberta-v3-base`: dropped, no files kept

Three runs, seed 49900, `BATCH 8, ACCUM 2`, stopped once they could not reach
roberta with the same seed and data. Each learnt far more slowly than roberta
and levelled off near val mAP 0.43. The training loss also fell more slowly,
so the model was fitting less, not overfitting.

| Training data | LR | Epochs run | Best val mAP | roberta, same seed and data |
|---|---|---|---|---|
| 11/28/26 (with batch 2) | 2e-5 | 9 | 0.424 (epoch 7) | 0.545 |
| 11/28/26 (with batch 2) | 3e-5 | 7 | 0.437 (epoch 6) | 0.545 |
| 11/21/26 (`data/training/11-21/`) | 3e-5 | 4 | 0.157 (epoch 4) | 0.565 |

## `11-29_robertalarge/`: the live model and the reported result

`roberta-large`, `BATCH 4, ACCUM 4, LR 1e-5`, otherwise the 11/21/26 settings, on
the 11/21/26 training data (`data/training/11-21/`, 2,793 reviews).

| Folder | Run | Best epoch | Val mAP (21 feelings) | roberta-base, same seed and data | Headline | Wide |
|---|---|---|---|---|---|---|
| `seed1/` | seed 49900 (`..._s49900-20261129-1615`) | 8 | 0.598 | 0.565 | 0.606 | 0.514 |
| `seed2/` | seed 49901 (`..._s49901-20261129-1712`) | 10 | 0.625 | 0.512 | 0.655 | 0.514 |
| `seed3/` | seed 49902 (`..._s49902-20261129-1758`) | 12 | 0.627 | 0.552 | 0.650 | 0.566 |
| mean | | | 0.617 +/- 0.016 | 0.543 | **0.637 +/- 0.027** | **0.531** |
| `seed_average/` | equal-weight average of seed1-3 | | 0.655 | 0.564 | 0.670 | 0.568 |

seed1 was graded first, on its own (it had the best val mAP of any single run
at the time); seed2 and seed3 were trained after that and graded the same way.
Each seed's thresholds were tuned on val only (`seedN/thresholds_val.json`);
results are in `seedN/grade_headline.txt` and `seedN/grade_wide.txt`.

| | Headline (11 feelings, 111 team reviews) | Wide (18 feelings, 206 reviews) |
|---|---|---|
| roberta-large, mean of 3 seeds (reported) | **0.637 +/- 0.027** | **0.531** |
| roberta-large seed average (live) | 0.670 | 0.568 |
| roberta-base, mean of 3 seeds (reported until 11/29/26) | 0.557 +/- 0.027 | 0.472 |
| roberta-base seed average (live until 11/29/26) | 0.552 | 0.471 |

Every roberta-large seed beats every roberta-base seed on val mAP, and on the
headline the lowest large seed (0.606) is above the highest base seed (0.574).
+/- is the sample standard deviation over the three seeds. seed3's best epoch
was its last, so it might have gained a little from more epochs.

**Adopted 11/29/26.** The reported score is now **0.637 +/- 0.027** (macro-F1
over the 11 feelings with >= 3 team-labelled examples, mean of three seeds).
The website table is filled from the `seed_average` models
(`notebooks/fill_feelings_table.ipynb`, version
`robertalarge_e12_headtail_f21_seedavg3-20261129`); see
`seed_average/results_seedavg_11-29.md`.
