"""Generate deterministic UI integration fixtures; not training data or measured UNS data."""
from pathlib import Path
import csv, json
from datetime import datetime, timedelta, timezone

ROOT = Path(__file__).resolve().parent
DATA = ROOT / 'data'
DATA.mkdir(exist_ok=True)
FIELDS = ['id','timestamp','area_id','latency_ms','packet_loss_fraction','throughput_mbps','jitter_ms','connection_status','data_type','source_ref']
# Hand-authored values solely to exercise import/display, not calibrated assumptions.
CASES = {
 'TI-DEMO-01': [(25,0.00,70,3,'Online'),(28,0.01,65,4,'Online'),(35,0.02,40,5,'Online')],
 'TI-DEMO-02': [(34,0.01,55,4,'Online'),(90,0.03,18,10,'Online'),(125,0.05,8,14,'Online')],
 'TI-DEMO-03': [(28,0.01,65,4,'Online'),(95,0.08,22,35,'Online'),(48,0.03,44,22,'Online')],
 'TI-DEMO-04': [(40,0.01,45,7,'Online'),(None,None,None,None,'Tidak diketahui'),(None,1,None,None,'Offline')],
}
base = datetime(2026,12,9,10,0,tzinfo=timezone(timedelta(hours=7)))
rows=[]
for j in range(3):
    for i,(area,obs) in enumerate(CASES.items(),1):
        latency, loss, throughput, jitter, status = obs[j]
        rows.append(dict(zip(FIELDS,[f'DEMO-{j*4+i:03d}',(base+timedelta(minutes=5*j)).isoformat(),area,latency,loss,throughput,jitter,status,'Dummy','fixture-v0.1'])))
def write(name, items):
    with (DATA/name).open('w',encoding='utf-8',newline='') as f:
        w=csv.DictWriter(f,fieldnames=FIELDS); w.writeheader(); w.writerows(items)
write('telemetry.csv',rows)
write('invalid_duplicate.csv',rows+[rows[0]])
bad=[dict(x) for x in rows]; bad[0]['packet_loss_fraction']=1.01; write('invalid_loss.csv',bad)
meta={'schema_version':'1.0-draft','dataset_version':'fixture-v0.1','model_version':None,'generation_time':datetime.now(timezone.utc).isoformat(),'mode':'Dummy / integration fixture','source_ref':'generate_fixture.py','sampling_interval_minutes':5,'limitation':'Hand-authored UI fixture only. Not UNS measurements, training data, SLA or model evaluation. No predictions, incident durations or complete observation coverage.'}
(DATA/'metadata.json').write_text(json.dumps(meta,indent=2)+'\n',encoding='utf-8')
print(f'Generated {len(rows)} synthetic UI rows, {len(CASES)} areas, two invalid fixtures. No ML trained.')
