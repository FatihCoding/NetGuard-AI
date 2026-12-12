# Data Card — synthetic-v1
Status: draft for internal review; simulation only.

## Scope and provenance
NetGuard AI, Teknik Industri UNS simulated pilot. No actual UNS telemetry, no individual identity or traffic contents. Generator design: seed 42, four synthetic areas, 30 sessions, 120 single-label episodes, 12 observations per episode, 5-minute interval, 100 round-trip probes per Online observation. Synthetic scenario distributions are assumptions, not an approved SLA. Archive the original generator notebook to prove reproducibility.

## Dataset composition
| Split | Normal | Lemot | Tidak stabil | Down |
|---|---:|---:|---:|---:|
| train | 216 | 216 | 216 | 216 |
| validation | 72 | 72 | 72 | 72 |
| test | 72 | 72 | 72 | 72 |

Total: 1440 rows; unique IDs: 1440. Episode and session groups do not cross splits. The original 288 test rows were checked against the archived v1 parity fixture for ID, status, and all four numeric features. This is not proof against every possible leakage source.

## Data definitions
- Latency: mean valid RTT (ms).
- Packet loss: lost probes/sent probes, fraction 0–1, display as percent.
- Throughput: simulated received transfer rate (Mbps).
- Jitter: mean absolute difference of consecutive valid RTTs (ms), proxy only.
- Missing values: blank, not zero. Down has Offline, loss=1 and missing latency/throughput/jitter by generator construction.
- Actual labels: Normal, Lemot, Tidak stabil, Down; generated independently of the inference function, but correlated with generator features.

## Scenario assumptions
Normal, Lemot and Tidak stabil use different synthetic distributions for latency, throughput, jitter and loss, with overlap; Down is deterministic. Stress S01–S04 introduce fixed measurement/baseline perturbations while keeping labels unchanged. That assumption is suitable for sensitivity analysis, not a measured network deterioration experiment. Exact generator implementation must be preserved in the original notebook.

## Limitations and review
Balanced classes and shared synthetic generator limit external validity. Rows inside an episode are correlated. No real network SLA or production approval. Vito/Daniel to review assumptions, label semantics and acceptance criteria; DTIK permission required before actual pilot.

References: DATA_CONTRACT.md; RFC 2681, RFC 6673; training_v1 CSVs and split manifest.
