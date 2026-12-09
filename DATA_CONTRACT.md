# NetGuard AI — Data contract v1 (draft)
**PIC:** Fatih (producer), Aris (consumer). Confirm with Vito and Daniel before acceptance. Aligned with Role Brief 05/06 and worksheet 14 Dataset.

| Field | Type / unit | Meaning and validation |
|---|---|---|
| id | string | Unique observation identifier; join key for later predictions |
| timestamp | ISO 8601 +07:00 | Time of observation in WIB |
| area_id | string | Stable synthetic area ID, not a real device/user identity |
| latency_ms | number / ms | Proposed RTT, mean over valid round-trip probes in a window; null if no response |
| packet_loss_fraction | number 0–1 | Lost round-trip probes / sent probes in window, only if probes sent; 0.02 displays as 2% |
| throughput_mbps | number / Mbps | Measured received payload bits / duration / 1e6, only when transfer test performed; null otherwise |
| jitter_ms | number / ms | Proposed mean absolute difference of consecutive valid RTT values in a window; not standardized RTP jitter; null if fewer than two valid observations |
| connection_status | enum | Online / Offline / Tidak diketahui, based on defined observed connection test; not predicted quality class |
| data_type | enum | Dummy for starter; other permitted types require authorized data and separate review |
| source_ref | string | Provenance / dataset version |

CSV UTF-8 with comma separator, decimal point; column headers must match exactly in starter. Null is empty cell, not zero. Loss 1 requires probes actually sent and all lost; offline RTT/jitter may be null. Time interval 5 minutes in fixture is illustrative, not an approved sampling schedule. No campus SLA, numeric class thresholds or actual network measurement inferred from fixture. Vito, Fatih and Daniel must review window, probe count, endpoint, timeout, measurement conditions, baseline and class labels before training.

## Future interfaces (not implemented today)
- `predictions.csv`: id,predicted_label,anomaly_score,detection_method,model_version,prediction_timestamp. Label enum: Normal,Lemot,Tidak stabil,Down. Missing prediction = Belum dianalisis.
- `test_labels.csv`: id,actual_label. Ground truth not an input feature.
- `incidents.csv`: incident_id,area_id,start_time,recovery_time,status,severity,owner,source_ref,data_type.
- `reliability.csv`: area_id,window_start,window_end,coverage_complete,coverage_evidence,downtime_min,uptime_fraction,incident_count,mttr_min,validation_status. Follow worksheet 18; no valid coverage = N/A.
- `metadata.json`: schema_version,dataset_version,model_version,generation_time,mode,source_ref,definitions/config/limitations. Starter metadata is partial; extend before integration.

## Technical references
- RFC 2681, A Round-trip Delay Metric for IPPM: https://www.rfc-editor.org/info/rfc2681/
- RFC 6673, Round-Trip Packet Loss Metrics: https://www.rfc-editor.org/info/rfc6673/
- ESnet, Science DMZ Performance Monitoring (latency/loss and throughput measurement): https://fasterdata.es.net/science-dmz/science-dmz-performance-monitoring/
- perfSONAR Grafana Dashboard Cookbook (loss fraction and visualization): https://docs.perfsonar.net/grafana_cookbook.html

The proposed operational definitions adapt these references; they are not claims of full conformance or measured UNS ranges. Fixture values are hand-authored solely to exercise integration.
