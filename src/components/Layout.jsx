import {useState,useEffect} from 'react';import {NavLink,Outlet,useNavigate,Link} from 'react-router-dom';import {useApp} from '../context/AppContext.jsx';
export default function Layout(){const{user,logout,theme,setTheme,db,setDb,notify}=useApp();const nav=useNavigate();const[open,setOpen]=useState(false);const[q,setQ]=useState('');const[bell,setBell]=useState(false);
 useEffect(()=>{const t=new Date().toISOString().slice(0,10),lim=new Date(Date.now()+30*864e5).toISOString().slice(0,10);db.certs.filter(c=>c.status==='Verified'&&c.expiry&&c.expiry>=t&&c.expiry<=lim).forEach(c=>{const m=`Certificate ${c.certNo} expires on ${c.expiry}`;if(!db.notes.some(n=>n.text===m))notify(m)})},[]);// eslint-disable-line
 const r=user.role;const items=[['/','Dashboard','📊'],['/certificates',r==='student'?'My Certificates':'Certificates','🎓'],...(r!=='student'?[['/institutions','Institutions','🏛️'],['/students','Students','👥'],['/reports','Reports','📑']]:[]),...(r==='admin'?[['/audit','Audit Logs','🛡️']]:[]),['/settings','Profile & Data','⚙️']];
 const unread=db.notes.filter(n=>!n.read).length;
 return <div className="shell"><aside className={open?'side open':'side'}><div className="brand">✔ CertiCheck</div>
 {items.map(([to,l,i])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{i} {l}</NavLink>)}
 <Link to="/verify" target="_blank">🔍 Public Verify</Link><button className="btn ghost out" onClick={()=>{logout();nav('/login')}}>Sign out</button></aside>
 <div className="main"><header className="top"><button className="btn ghost burger" onClick={()=>setOpen(!open)}>☰</button>
 <form className="gsearch" onSubmit={e=>{e.preventDefault();nav('/certificates?q='+encodeURIComponent(q))}}><input placeholder="Global search: student, ID, course…" value={q} onChange={e=>setQ(e.target.value)}/></form>
 <button className="btn ghost" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀️':'🌙'}</button>
 <div className="bellw"><button className="btn ghost" onClick={()=>{setBell(!bell);setDb(d=>({...d,notes:d.notes.map(n=>({...n,read:true}))}))}}>🔔{unread>0&&<b className="cnt">{unread}</b>}</button>
 {bell&&<div className="drop">{db.notes.length?db.notes.slice(0,8).map(n=><p key={n.id}>{n.text}<small>{new Date(n.time).toLocaleString()}</small></p>):<p>No notifications</p>}</div>}</div>
 <div className="me"><b>{user.name}</b><small>{r}</small></div></header><main className="pad page"><Outlet/></main></div></div>}
