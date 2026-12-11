// Fictional educational calibration; not clinically validated.
export const anchors = [
[0,100,70,112,26,97,36.2,4,5,6],
[5,90,64,122,28,97,36.1,4,5,6],
[10,80,56,132,30,96,36,4,4,6],
[15,70,48,140,32,96,35.9,3,4,5],
[20,58,38,148,34,null,35.7,2,3,4],
[25,null,null,null,null,null,35.6,1,1,3],
[30,null,null,null,null,null,35.5,1,1,1]
];
export function patientAt(minutes) {
 if(!Number.isFinite(minutes)) throw new TypeError('Invalid time');
 const t=Math.max(0,Math.min(60,minutes));
 const a=anchors.filter(x=>x[0]<=t).slice(-1)[0], b=anchors.find(x=>x[0]>t)||a;
 const f=a===b?0:(t-a[0])/(b[0]-a[0]);
 const val=(i,d=0)=>a[i]===null?null:b[i]===null?a[i]:Number((a[i]+(b[i]-a[i])*f).toFixed(d));
 return {minutes:t,sbp:val(1),dbp:val(2),hr:val(3),rr:val(4),spo2:val(5),spo2Actual:t<20?val(5):null,spo2Reliability:t>=25?'unavailable':t>=15?'unstable':'normal',temperature:t>=30?null:val(6,1),gcs:a[7]+a[8]+a[9],gcsComponents:a.slice(7),arrest:t>=30,death:null,pulse:t>=30?'absent':t>=25?'weak irregular':'present',breathing:t>=30?'no normal breathing':t>=25?'irregular':'present'};
}
