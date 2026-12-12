# Aris — Integration guide
1. Review existing branch changes; merge Fatih into main via PR, then sync Aris branch. Do not overwrite Aris work. Current original repo stores netguard_model.js at root; the ZIP also contains a copy inside model_v1 for traceability. Use ONE path in index.html, e.g. `<script defer src="netguard_model.js"></script>` before app.js.
2. After validator.js parses CSV numbers/nulls, use `NetGuardAI.predict(row)` on each row. Show label and model version. Unknown/incomplete input must show Belum dianalisis. Do not read actual_label in production inference.
3. Import qa_test_v1/telemetry.csv and each stress_cases/S01–S04/telemetry.csv separately. predictions.csv is offline replay/reference, not evidence of browser inference. test_labels.csv is QA-only. Source is Dummy.
4. Show all four trends, area/status filter, source and timestamp. Implement alerts and incident management after agreement on episode deduplication, severity and ownership. Down may have highest priority per QA draft; confirmation timing requires team review.
5. Reliability remains N/A until valid complete coverage and incident logs exist. Do not infer coverage from the gaps between independent simulated sessions. Align overlap handling with Daniel and worksheet 18.
6. Browser demo and independent Q01–Q12 testing are required. Node parity does not replace browser testing.
