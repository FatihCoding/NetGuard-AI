# Evaluation Report — NetGuard-LR-v1.0
Mode: simulation only. Export time: 2026-12-13T03:46:53+07:00. Not independent UAT.

| Method | N | Accuracy | Macro F1 | Errors |
|---|---:|---:|---:|---:|
| Hybrid | 288 | 95.83% | 95.82% | 12 |
| Logistic Regression (Online) | 216 | 94.44% | 94.43% | 12 |
| Rule-Based (Online) | 216 | 91.20% | 91.20% | 19 |

## Hybrid confusion matrix
Rows = actual; columns = predicted.
| Actual | Normal | Lemot | Tidak stabil | Down |
|---|---:|---:|---:|---:|
| Normal | 72 | 0 | 0 | 0 |
| Lemot | 1 | 68 | 3 | 0 |
| Tidak stabil | 0 | 8 | 64 | 0 |
| Down | 0 | 0 | 0 | 72 |

## Stress testing (Online only, 216 rows per scenario)
| Scenario | Method | Macro F1 | Missed anomalies | False alarms |
|---|---|---:|---:|---:|
| S00 | Logistic Regression | 94.43% | 1 | 0 |
| S00 | Rule-Based | 91.20% | 1 | 1 |
| S01 | Logistic Regression | 94.93% | 0 | 1 |
| S01 | Rule-Based | 87.32% | 0 | 10 |
| S02 | Logistic Regression | 93.07% | 0 | 1 |
| S02 | Rule-Based | 86.82% | 1 | 11 |
| S03 | Logistic Regression | 93.52% | 0 | 1 |
| S03 | Rule-Based | 88.42% | 1 | 1 |
| S04 | Logistic Regression | 89.41% | 0 | 15 |
| S04 | Rule-Based | 80.97% | 0 | 18 |

S01 latency +15 ms; S02 throughput -20%; S03 jitter +3 ms and loss +1 percentage point; S04 combined. The same holdout observations are perturbed; no independent external validation. Full 288-row stress files retain unchanged Offline rows for UI replay; these are not the denominator of the Online-only stress metrics.

## Functional checks
Frozen Python fixture matches: 295/295. Seven original edge cases matched. Node result:

Python-JavaScript matches: 295/295
PARITY TEST: PASS

Independent QA: pending. Browser integration: pending. This report does not assert that Q01–Q12 have passed.
