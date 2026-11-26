import {createContext,useContext,useEffect,useState,useCallback,useMemo} from 'react';
import {uid,mkVN,fp,idb} from '../utils/helpers.js';
const Ctx=createContext();export const useApp=()=>useContext(Ctx);
const K='certicheck_db',U='certicheck_user',T='certicheck_theme';
export const USERS=[{email:'admin@certicheck.demo',password:'admin123',role:'admin',name:'Alex Admin'},
{email:'inst@certicheck.demo',password:'inst123',role:'institution',name:'Registrar Office',institution:'Nova Institute of Technology'},
{email:'student@certicheck.demo',password:'student123',role:'student',name:'Priya Sharma'}];
const seed=()=>{const insts=[{id:'i1',name:'Nova Institute of Technology',email:'info@nova.edu',city:'Bengaluru',website:'nova.edu'},
{id:'i2',name:'Greenfield Business School',email:'hello@greenfield.edu',city:'Mumbai',website:'greenfield.edu'},
{id:'i3',name:'Helix Data Academy',email:'team@helix.academy',city:'Hyderabad',website:'helix.academy'}];
const names=['Priya Sharma','Rahul Verma','Ananya Iyer','Karan Mehta','Sneha Rao','Arjun Nair','Meera Das','Vikram Singh','Isha Kapoor','Rohan Gupta','Divya Menon','Aditya Joshi'];
const courses=['Full-Stack Web Development','Data Science Essentials','Digital Marketing','Cloud Computing','Cybersecurity Basics','Project Management'];
const st=['Verified','Verified','Verified','Pending','Rejected','Revoked'];
const certs=names.map((n,i)=>{const m=(i%12)+1,y=i<4?2022:2025,c={id:'c'+i,student:n,studentEmail:n.split(' ')[0].toLowerCase()+'@mail.demo',
institution:insts[i%3].name,course:courses[i%6],issue:`${y}-${String(m).padStart(2,'0')}-10`,expiry:i%4===0?'2024-12-31':'2030-12-31',status:st[i%6],
certNo:'CC-'+(2000+i),verifyNo:mkVN()+i,template:['classic','modern','emerald'][i%3],fileName:''};
if(i===0)c.studentEmail='student@certicheck.demo';c.fp=fp(c);return c});
return{certs,insts,logs:[],verifs:[],notes:[{id:uid(),text:'Welcome to CertiCheck demo.',time:new Date().toISOString(),read:false}],logo:''}};
const load=()=>{try{return JSON.parse(localStorage.getItem(K))||seed()}catch{return seed()}};
export function AppProvider({children}){
 const [db,setDb]=useState(load);const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem(U))}catch{return null}});
 const [theme,setTheme]=useState(localStorage.getItem(T)||'light');const [toasts,setToasts]=useState([]);
 const toast=useCallback((msg,type='ok')=>{const id=uid();setToasts(t=>[...t,{id,msg,type}]);setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)),3200)},[]);
 useEffect(()=>{try{localStorage.setItem(K,JSON.stringify(db))}catch{toast('Storage full – export a backup','error')}},[db,toast]);
 useEffect(()=>{user?localStorage.setItem(U,JSON.stringify(user)):localStorage.removeItem(U)},[user]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem(T,theme)},[theme]);
 const log=useCallback((action,detail='')=>setDb(d=>({...d,logs:[{id:uid(),time:new Date().toISOString(),user:user?.email||'public',action,detail},...d.logs].slice(0,500)})),[user]);
 const notify=useCallback(text=>setDb(d=>({...d,notes:[{id:uid(),text,time:new Date().toISOString(),read:false},...d.notes].slice(0,50)})),[]);
 const dupe=(c,ignore)=>db.certs.some(x=>x.id!==ignore&&x.student.toLowerCase()===c.student.toLowerCase()&&x.course.toLowerCase()===c.course.toLowerCase()&&x.institution===c.institution&&x.issue===c.issue);
 const nextNo=(list=db.certs)=>'CC-'+(Math.max(1999,...list.map(c=>+c.certNo.slice(3)||0))+1);
 const saveCert=c=>{if(dupe(c,c.id))return 'Duplicate certificate detected (same student, course, institution and issue date).';
  if(db.certs.some(x=>x.id!==c.id&&x.certNo===c.certNo))return 'Certificate ID already exists.';
  const exists=db.certs.some(x=>x.id===c.id);const f={...c,fp:fp(c)};
  setDb(d=>({...d,certs:exists?d.certs.map(x=>x.id===c.id?f:x):[f,...d.certs]}));log(exists?'Certificate updated':'Certificate created',c.certNo);return null};
 const value=useMemo(()=>({db,setDb,user,setUser,theme,setTheme,toasts,toast,log,notify,dupe,nextNo,saveCert,
  login:(e,p)=>{const u=USERS.find(x=>x.email===e.trim().toLowerCase()&&x.password===p);if(u){const{password,...rest}=u;setUser(rest);setDb(d=>({...d,logs:[{id:uid(),time:new Date().toISOString(),user:u.email,action:'Login',detail:u.role},...d.logs]}))}return !!u},
  logout:()=>{log('Logout');setUser(null)},
  resetDemo:async()=>{await idb.clear();setDb(seed());log('Demo data reset')}}),[db,user,theme,toasts,log,toast,notify]);
 return <Ctx.Provider value={value}>{children}</Ctx.Provider>}
