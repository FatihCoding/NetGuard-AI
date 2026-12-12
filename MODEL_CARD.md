# Model Card — NetGuard-LR-v1.0
Status: candidate v1, frozen; independent QA pending.

## Architecture
StandardScaler followed by three-class Logistic Regression for valid Online observations. Offline → Down via deterministic rule; unknown or missing required Online input → Belum dianalisis. Four input features: latency_ms, packet_loss_fraction, throughput_mbps, jitter_ms. Ground truth is not an inference feature. Original trained coefficients and scaler are preserved byte-for-byte in the exported model files.

## Selection and data
Three ML candidates were compared in the original notebook; Logistic Regression selected on validation Macro F1 94.42% (reported prior experiment; notebook archive required for verification). 648 Online train rows, 216 Online validation rows, 216 Online holdout rows; Down handled by rules. No retraining or parameter change in this export.

## Computed holdout performance
- Online ML accuracy 94.44%, Macro F1 94.43%.
- Online rule baseline accuracy 91.20%, Macro F1 91.20%.
- Hybrid accuracy 95.83%, Macro F1 95.82%; 276/288 correct.
- One missed anomaly in clean holdout; deterministic Down must not be interpreted as learned performance.
- Stress metrics and per-class confusion/report are in qa_test_v1.

## Intended and prohibited use
Browser-based simulation and educational demonstration only. No claims of live monitoring, network diagnosis, intrusion detection, or production readiness. Anomaly score is not implemented; do not present a probability/confidence.

## Risks
Combined stress reduces F1; false alarms can increase. Alert debouncing is a separate feature requiring tests for detection delay and false alarms; do not tune on this holdout. Vito/Daniel must agree numeric acceptance, and Daniel must independently run QA.

Model provenance: original supplied NetGuard_AI_Model_v1.zip; sklearn version at training 1.6.1.
