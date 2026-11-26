import {useState} from 'react';import {useNavigate,Link,Navigate} from 'react-router-dom';import {useApp,USERS} from '../context/AppContext.jsx';import {Field} from '../components/UI.jsx';
export default function Login(){const{login,user,toast}=useApp();const nav=useNavigate();const[f,setF]=useState({email:'',password:''});const[e,setE]=useState({});
 if(user)return <Navigate to="/" replace/>;
 const go=ev=>{ev.preventDefault();const er={};if(!/^\S+@\S+\.\S+$/.test(f.email))er.email='Enter a valid email';if(f.password.length<4)er.password='Password required';setE(er);if(Object.keys(er).length)return;
  if(login(f.email,f.password)){toast('Welcome back!');nav('/')}else setE({password:'Invalid credentials'})};
 return <div className="login"><form className="card lcard" onSubmit={go}><h1>✔ CertiCheck</h1><p className="muted">Digital Certificate Verification System</p>
 <Field label="Email" error={e.email}><input value={f.email} onChange={x=>setF({...f,email:x.target.value})}/></Field>
 <Field label="Password" error={e.password}><input type="password" value={f.password} onChange={x=>setF({...f,password:x.target.value})}/></Field>
 <button className="btn primary full">Sign in</button><div className="demo-box"><b>Demo logins (click to fill)</b>{USERS.map(u=><button type="button" key={u.role} className="btn ghost" onClick={()=>setF({email:u.email,password:u.password})}>{u.role}: {u.email}</button>)}</div>
 <Link to="/verify" className="btn ghost full">Open public verification portal</Link><p className="warn">Frontend-only prototype. Logins and verification results are locally simulated and are NOT secure or tamper-proof.</p></form></div>}
