import {useMemo} from 'react';import {useApp} from '../context/AppContext.jsx';import {scope} from './Certificates.jsx';
export default function Dashboard(){const{db,user}=useApp();const certs=scope(db,user);
 const s=useMemo(()=>{const c=x=>certs.filter(k=>k.status===x).length;const mo=Array(12).fill(0),vm=Array(12).fill(0);const y=new Date().getFullYear();
  certs.forEach(k=>{if(+k.issue.slice(0,4)===y)mo[+k.issue.slice(5,7)-1]++});db.verifs.forEach(v=>{if(new Date(v.time).getFullYear()===y)vm[new Date(v.time).getMonth()]++});
  return{total:certs.length,v:c('Verified'),p:c('Pending'),r:c('Rejected'),rv:c('Revoked'),mo,vm}},[certs,db.verifs]);
 const max=Math.max(1,...s.mo,...s.vm);const M='JFMAMJJASOND'.split('');
 const cards=[['Total certificates',s.total,'blue'],['Verified',s.v,'emerald'],['Pending',s.p,'amber'],['Rejected',s.r,'red'],['Revoked',s.rv,'gray']];
 return <><h2>Dashboard</h2><div className="grid5">{cards.map(([l,n,c])=><div key={l} className={'card stat '+c}><span>{l}</span><b>{n}</b></div>)}</div>
 <div className="grid2"><div className="card"><h3>Certificate issuance ({new Date().getFullYear()})</h3><div className="bars">{s.mo.map((n,i)=><div key={i} className="bcol"><div className="bar" style={{height:(n/max*100)+'%'}}><em>{n||''}</em></div><small>{M[i]}</small></div>)}</div></div>
 <div className="card"><h3>Monthly verifications</h3><div className="bars">{s.vm.map((n,i)=><div key={i} className="bcol"><div className="bar alt" style={{height:(n/max*100)+'%'}}><em>{n||''}</em></div><small>{M[i]}</small></div>)}</div></div></div>
 <div className="card"><h3>Recent verification activity</h3>{db.verifs.length?<table><thead><tr><th>Time</th><th>Query</th><th>Result</th></tr></thead><tbody>{db.verifs.slice(0,6).map(v=><tr key={v.id}><td>{new Date(v.time).toLocaleString()}</td><td>{v.query}</td><td>{v.result}</td></tr>)}</tbody></table>:<p className="muted">No verifications yet. Use the public verify portal.</p>}</div></>}
