# NetGuard AI handover v1
Generated: 2026-12-13T03:46:53+07:00 | Model: NetGuard-LR-v1.0 | Simulation only.

- training_v1: full synthetic telemetry, separate ground truth and grouped split.
- qa_test_v1: holdout telemetry, predictions, separate labels, metrics, confusion matrix, stress variants, edge and parity report, metadata and verifier.
- model_v1: original frozen portable model and 295 parity fixtures.
- docs: draft Data Card, Model Card, Evaluation Report, integration guide and QA checklist.

Run `python qa_test_v1/verify_qa.py` and `node model_v1/test_model.js` after extracting. The original generator/training notebook must be saved separately to GitHub; this ZIP does not contain it. No incident/reliability data or production acceptance is claimed.
