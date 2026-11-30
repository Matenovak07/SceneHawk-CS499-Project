# roberta-large, 3-seed average: results

Three roberta-large runs that differ only in the seed (49900, 49901, 49902): 12
epochs, lr 1e-5, head_tail 512, BATCH 4 x ACCUM 4, the 11/21 training data
(2,793 reviews). The average model is the plain mean of each review's 21
feeling probabilities across the three runs, with equal weights and nothing
tuned (`eval/seed_avg.py`). This is the model the website's feelings table is
filled from (`notebooks/fill_feelings_table.ipynb`, version
`robertalarge_e12_headtail_f21_seedavg3-20261129`).

## Val

| Run | Best epoch | Val mAP (21 feelings, 454 reviews) |
|---|---|---|
| seed 49900 | 8 | 0.5982 |
| seed 49901 | 10 | 0.6248 |
| seed 49902 | 12 | 0.6267 |
| mean of the three single runs | - | 0.617 |
| **average of 3 runs** | - | **0.6549** |

Unlike roberta-base on 11/21 (average 0.5643 against best single 0.5647), the
average clearly beats every single run on val.

## Answer key

Thresholds tuned on val only (`thresholds_val.json`); `grade_headline.txt` and
`grade_wide.txt` hold the full output.

| Run | Headline: macro-F1, 11 feelings, 111 team reviews | Wide: 18 feelings, 206 reviews |
|---|---|---|
| seed 49900 | 0.606 | 0.514 |
| seed 49901 | 0.655 | 0.514 |
| seed 49902 | 0.650 | 0.566 |
| mean of the three single runs (reported) | 0.637 +/- 0.027 | 0.531 |
| **average of 3 runs (live)** | **0.670** | **0.568** |
| roberta-base average of 3 runs (live until 11/29) | 0.552 | 0.471 |

The reported score stays the mean of the single runs, 0.637 +/- 0.027, the
same basis as roberta-base's 0.557. 0.670 is the score of the model on the
website.

## Files

- `seedavg_val.jsonl`, `seedavg_answer_key.jsonl`: the average model's
  predictions (ids and scores only)

Rebuild both from `chatbot/`:

    python eval/seed_avg.py data/colab_results/11-29_robertalarge/seed_average data/colab_results/11-29_robertalarge/seed1/robertalarge_e12_headtail_f21_s49900_val.jsonl data/colab_results/11-29_robertalarge/seed2/robertalarge_e12_headtail_f21_s49901_val.jsonl data/colab_results/11-29_robertalarge/seed3/robertalarge_e12_headtail_f21_s49902_val.jsonl
