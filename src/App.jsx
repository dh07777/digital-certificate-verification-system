import {lazy,Suspense} from 'react';import {Routes,Route,Navigate,NavLink,useLocation} from 'react-router-dom';
import {useApp} from './context/AppContext.jsx';import {Toasts,Skeleton} from './components/UI.jsx';
import Login from './pages/Login.jsx';import Layout from './components/Layout.jsx';
const Dashboard=lazy(()=>import('./pages/Dashboard.jsx')),Certificates=lazy(()=>import('./pages/Certificates.jsx')),Verify=lazy(()=>import('./pages/Verify.jsx')),
Institutions=lazy(()=>import('./pages/Institutions.jsx')),Students=lazy(()=>import('./pages/Students.jsx')),Reports=lazy(()=>import('./pages/Reports.jsx')),
Audit=lazy(()=>import('./pages/Audit.jsx')),Settings=lazy(()=>import('./pages/Settings.jsx'));
const Guard=({roles,children})=>{const{user}=useApp();if(!user)return <Navigate to="/login" replace/>;if(roles&&!roles.includes(user.role))return <Navigate to="/" replace/>;return children};
export default function App(){const loc=useLocation();return <><Toasts/><Suspense fallback={<div className="pad"><Skeleton/></div>}>
<Routes location={loc} key={loc.pathname}>
<Route path="/login" element={<Login/>}/><Route path="/verify" element={<Verify/>}/>
<Route element={<Guard><Layout/></Guard>}>
<Route index element={<Dashboard/>}/>
<Route path="certificates" element={<Certificates/>}/>
<Route path="institutions" element={<Guard roles={['admin','institution']}><Institutions/></Guard>}/>
<Route path="students" element={<Guard roles={['admin','institution']}><Students/></Guard>}/>
<Route path="reports" element={<Guard roles={['admin','institution']}><Reports/></Guard>}/>
<Route path="audit" element={<Guard roles={['admin']}><Audit/></Guard>}/>
<Route path="settings" element={<Settings/>}/></Route>
<Route path="*" element={<Navigate to="/" replace/>}/></Routes></Suspense></>}
