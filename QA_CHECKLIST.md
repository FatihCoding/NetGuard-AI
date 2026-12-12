# Daniel — Independent QA handover
All statuses below are PENDING independent review; not completion claims.

| ID | Evidence / action |
|---|---|
| Q01 | Valid telemetry, malformed CSV/headers, null preserved, provenance visible. |
| Q02 | Verify all 4 metric trends and dashboard calculations against CSV. |
| Q03 | Area/status filter, Offline and unknown cases. |
| Q04 | Compare holdout actual labels vs predictions; verify stress and missing input. |
| Q05 | Test alerts and deduplication by episode; verify no alerts for predicted Normal. |
| Q06 | Test ticket status, priority, PIC, persistence and recovery time. |
| Q07 | Verify reliability manually using a separate approved complete-window incident fixture; overlap handling, clipping and N/A. |
| Q08 | Check privacy: synthetic areas only, no personal identifiers or traffic. |
| Q09 | Demo on another computer following README. |
| Q10 | End-to-end flow for four classes and four stress scenarios; record actual outcomes. |
| Q11 | Run python qa_test_v1/verify_qa.py; compare with confusion matrix and evaluation report; rerun model independently. |
| Q12 | Dummy/simulation notices on all metrics, exports and documentation. |

Numeric acceptance threshold is pending Vito and Daniel. Stress cases reuse the same holdout; no production claims. Browser and reliability tests are not supplied as completed results.
