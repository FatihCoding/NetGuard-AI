/* NetGuard contract v1 draft. No external dependencies. */
(function(root){
'use strict';
const fields=['id','timestamp','area_id','latency_ms','packet_loss_fraction','throughput_mbps','jitter_ms','connection_status','data_type','source_ref'];
const statuses=['Online','Offline','Tidak diketahui'];
// Strict CSV parser: commas, CRLF, quoted strings and escaped double quotes.
function parseCSV(s){
 s=s.replace(/^\uFEFF/,''); let rows=[], row=[], val='', quoted=false, after=false;
 const push=()=>{row.push(val);val='';after=false;};
 const end=()=>{push(); if(row.some(v=>v!==''))rows.push(row);row=[];};
 for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'){if(s[i+1]==='"'){val+='"';i++;}else{quoted=false;after=true;}}else val+=c;continue;}
  if(after && ![',','\r','\n'].includes(c))throw Error('Karakter tidak valid setelah kutip CSV');
  if(c==='"'){if(val!=='')throw Error('Kutip CSV tidak valid');quoted=true;}
  else if(c===',')push();else if(c==='\n')end();else if(c==='\r'){if(s[i+1]==='\n')i++;end();}else val+=c;
 }
 if(quoted)throw Error('Kutip CSV belum ditutup'); if(row.length||val||after)end(); return rows;
}
function validateCSV(s){
 const rows=parseCSV(s);const header=rows.shift();if(!header||header.length!==fields.length||header.some((x,i)=>x!==fields[i]))throw Error('Header tidak sesuai schema v1 draft');
 if(!rows.length)throw Error('Tidak ada observasi');const seen=new Set();
 return rows.map((arr,i)=>{const fail=m=>{throw Error(`Baris ${i+2}: ${m}`)};if(arr.length!==fields.length)fail('jumlah kolom salah');const r=Object.fromEntries(fields.map((f,j)=>[f,arr[j].trim()]));
 if(!r.id||seen.has(r.id))fail('ID kosong/duplikat: '+r.id);seen.add(r.id);
 if(!r.area_id||!r.source_ref)fail('area_id/source_ref wajib');
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?\+07:00$/.test(r.timestamp)||!Number.isFinite(Date.parse(r.timestamp)))fail('timestamp ISO 8601 WIB tidak valid');
 // Scope deliberately dummy-only until permissions and data validation are approved.
 if(r.data_type!=='Dummy')fail('starter hanya menerima Dummy');if(!statuses.includes(r.connection_status))fail('status koneksi tidak valid');
 for(const k of ['latency_ms','packet_loss_fraction','throughput_mbps','jitter_ms']){if(r[k]===''){r[k]=null;continue;}if(!/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(r[k]))fail(k+' bukan angka nonnegatif');r[k]=Number(r[k]);if(!Number.isFinite(r[k])||r[k]<0||(k==='packet_loss_fraction'&&r[k]>1))fail(k+' di luar range');}
 return r;});
}
function latestByArea(rows){const by=new Map();for(const r of rows){const old=by.get(r.area_id);if(!old||Date.parse(r.timestamp)>Date.parse(old.timestamp)||(r.timestamp===old.timestamp&&r.id>old.id))by.set(r.area_id,r);}return [...by.values()].sort((a,b)=>a.area_id.localeCompare(b.area_id));}
function mean(rows,k){const a=rows.map(r=>r[k]).filter(x=>x!==null);return a.length?a.reduce((s,x)=>s+x,0)/a.length:null;}
const api={fields,parseCSV,validateCSV,latestByArea,mean};if(typeof module==='object'&&module.exports)module.exports=api;else root.NetGuard=api;
})(typeof globalThis==='object'?globalThis:this);
