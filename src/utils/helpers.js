import {jsPDF} from 'jspdf';import QRCode from 'qrcode';
export const uid=()=>Math.random().toString(36).slice(2,8).toUpperCase();
export const mkVN=()=>'VN-'+Date.now().toString(36).toUpperCase()+uid();
export const today=()=>new Date().toISOString().slice(0,10);
export const fp=c=>{let h=5381;const s=[c.student,c.institution,c.course,c.issue,c.expiry,c.certNo].join('|');for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(16)};
export const verdict=c=>{if(!c)return{k:'invalid',t:'Invalid'};if(c.status==='Revoked')return{k:'revoked',t:'Revoked'};
 if(c.status==='Rejected')return{k:'invalid',t:'Invalid (Rejected)'};if(c.status==='Pending')return{k:'pending',t:'Pending Review'};
 if(c.expiry&&c.expiry<today())return{k:'expired',t:'Expired'};return{k:'valid',t:'Valid'}};
export const toCSV=rows=>rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');
export const download=(name,text,type='text/csv')=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;a.click()};
export const parseCSV=t=>t.trim().split(/\r?\n/).map(l=>l.split(',').map(x=>x.replace(/^"|"$/g,'').trim()));
export const printCert=(c,logo)=>{const w=window.open('','_blank');if(!w)return false;
 w.document.write(`<html><head><title>${c.certNo}</title><style>body{font-family:Georgia,serif;text-align:center;padding:40px}.b{border:10px double #0a2a5e;padding:50px;max-width:900px;margin:auto}h1{color:#0a2a5e;font-size:40px}.n{font-size:34px;color:#059669;margin:10px}.s{display:flex;justify-content:space-around;margin-top:60px}.s div{border-top:1px solid #333;padding-top:6px;width:200px}small{color:#666}</style></head><body><div class="b">${logo?`<img src="${logo}" height="70"/>`:''}<h2>${c.institution}</h2><h1>CERTIFICATE OF COMPLETION</h1><p>This certifies that</p><div class="n">${c.student}</div><p>has successfully completed</p><h2>${c.course}</h2><p>Issued ${c.issue}${c.expiry?' · Expires '+c.expiry:''}</p><div class="s"><div>${c.sigImg?`<img src="${c.sigImg}" height="40"/><br>`:''}${c.s1Name||''}<br>${c.s1Title||'Director'}</div><div>${c.s2Name||''}<br>${c.s2Title||'Registrar'}</div></div><p><small>Certificate No: ${c.certNo} · Verification: ${c.verifyNo}<br/>DEMO document – locally simulated, not cryptographically verified.</small></p></div><script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();return true};
export const idb=(()=>{const open=()=>new Promise((res,rej)=>{const r=indexedDB.open('certicheck',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
 const tx=async(m,f)=>{const d=await open();return new Promise((res,rej)=>{const t=d.transaction('files',m);const q=f(t.objectStore('files'));t.oncomplete=()=>res(q.result);t.onerror=()=>rej(t.error)})};
 return{put:(k,v)=>tx('readwrite',s=>s.put(v,k)),get:k=>tx('readonly',s=>s.get(k)),del:k=>tx('readwrite',s=>s.delete(k)),clear:()=>tx('readwrite',s=>s.clear())}})();

const fmt=u=>u.startsWith('data:image/jpeg')?'JPEG':'PNG';
export const makePDF=async(c,logo)=>{const d=new jsPDF({orientation:'landscape',unit:'pt',format:'a4'});const W=842,H=595,C=W/2;
 d.setDrawColor(10,42,94);d.setLineWidth(6);d.rect(24,24,W-48,H-48);d.setDrawColor(5,150,105);d.setLineWidth(1.5);d.rect(36,36,W-72,H-72);
 try{if(logo)d.addImage(logo,fmt(logo),C-30,48,60,60)}catch{}
 d.setTextColor(10,42,94);d.setFont('times','bold');d.setFontSize(15);d.text(c.institution,C,130,{align:'center'});d.setFontSize(32);d.text('CERTIFICATE OF COMPLETION',C,172,{align:'center'});
 d.setFont('times','normal');d.setFontSize(14);d.text('This certifies that',C,208,{align:'center'});
 d.setTextColor(5,150,105);d.setFont('times','bolditalic');d.setFontSize(30);d.text(c.student,C,250,{align:'center'});
 d.setTextColor(10,42,94);d.setFont('times','normal');d.setFontSize(14);d.text('has successfully completed',C,280,{align:'center'});
 d.setFont('times','bold');d.setFontSize(20);d.text(c.course,C,312,{align:'center'});d.setFont('times','normal');d.setFontSize(12);
 d.text(`Issued ${c.issue}${c.expiry?'  |  Expires '+c.expiry:''}`,C,336,{align:'center'});
 try{if(c.sigImg)d.addImage(c.sigImg,fmt(c.sigImg),130,382,100,36)}catch{}
 d.line(110,425,260,425);d.text(c.s1Name||'',185,440,{align:'center'});d.setFontSize(10);d.text(c.s1Title||'Director',185,454,{align:'center'});
 d.line(W-260,425,W-110,425);d.setFontSize(12);d.text(c.s2Name||'',W-185,440,{align:'center'});d.setFontSize(10);d.text(c.s2Title||'Registrar',W-185,454,{align:'center'});
 const qr=await QRCode.toDataURL(`${location.origin}${location.pathname}#/verify?id=${encodeURIComponent(c.verifyNo)}`,{width:240,margin:1});d.addImage(qr,'PNG',C-40,375,80,80);
 d.setFontSize(9);d.setTextColor(90);d.text(`Certificate No: ${c.certNo}  |  Verification No: ${c.verifyNo}`,C,480,{align:'center'});
 d.setTextColor(180,83,9);d.text('DEMO document - locally simulated verification, not cryptographically authentic.',C,500,{align:'center'});d.save(c.certNo+'.pdf')};
