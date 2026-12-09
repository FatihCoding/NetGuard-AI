# NETGUARD AI | Day 1 Starter v0.1
**9 December 2026 — Fatih & Aris**

Objective: demonstrate one shared interface from Python-generated dummy telemetry to a local web dashboard, before training ML. This is an editable starter, not a final deliverable.

## Start now (both laptops)
1. Extract ZIP, open the extracted `netguard_day1` folder in VS Code.
2. Fatih: run `python generate_fixture.py` (Windows can use `py generate_fixture.py`). Python standard library only.
3. Aris: open `web/index.html` in your browser (double click, no server required). Import `data/telemetry.csv` using the file picker. Filter TI-DEMO-01, TI-DEMO-04.
4. Confirm 12 observations, 4 latest areas, 1 latest offline. TI-DEMO-01 last packet loss 2%, RTT 35 ms. TI-DEMO-04 last RTT N/A. AI remains Belum dianalisis and reliability N/A.
5. Try `invalid_duplicate.csv` and `invalid_loss.csv`: each must be rejected and previously loaded valid dataset must remain. Reset returns to empty state.
6. Optional automated checks: `node tests/test_validator.js` (Node installed). Run `node --check web/app.js` as syntax check.

## Division of work
Fatih: review DATA_CONTRACT.md, add measurement references/assumptions, confirm fields with Aris, then design reproducible episode generator and labeled train/validation/test splits. Fixture is NOT training data. Thresholds/ranges/target KPI remain TBD until evidence and review.
Aris: develop `web/` (HTML, CSS, JS), maintain contract, implement next prediction import, chart trend/window filter and incident/reliability features only after input definitions are agreed. No fabricated metrics/predictions.

## Day 1 handover evidence
Upload or share contract, fixture CSV, source code, one screenshot from your actual browser, valid/invalid import checks, and open decisions. Report which checks actually ran; Daniel independently tests later. Keep the group master spreadsheet status Dikerjakan until evidence/acceptance meets role brief. Do not mark model, full dashboard, or G3 as finished.

## Current limitations
Dummy-only local import; latest observations and per-observation average metrics, simple RTT bars for selected area. No live network access, prediction import, ML, incident management, window filter, full reliability pipeline or deployment. Full browser testing is still required on your machine. The validator tests are limited to the listed assertions, not full Q01–Q09. All examples synthetic.
