import {describe,it,expect} from 'vitest';
import {render,screen,fireEvent,renderHook,act,waitFor} from '@testing-library/react';
import {HashRouter} from 'react-router-dom';
import App from '../App.jsx';import {AppProvider,useApp} from '../context/AppContext.jsx';
const mount=()=>render(<HashRouter><AppProvider><App/></AppProvider></HashRouter>);
const loginAs=async role=>{mount();fireEvent.click(await screen.findByText(new RegExp('^'+role+':')));fireEvent.click(screen.getByRole('button',{name:'Sign in'}))};
describe('authentication',()=>{
 it('shows validation errors',async()=>{mount();fireEvent.click(await screen.findByRole('button',{name:'Sign in'}));expect(await screen.findByText('Enter a valid email')).toBeTruthy()});
 it('rejects bad password',async()=>{mount();fireEvent.click(await screen.findByText(/^admin:/));fireEvent.change(screen.getByDisplayValue('admin123'),{target:{value:'wrong1'}});fireEvent.click(screen.getByRole('button',{name:'Sign in'}));expect(await screen.findByText('Invalid credentials')).toBeTruthy()});
 it('admin sees dynamic dashboard totals',async()=>{await loginAs('admin');await screen.findByRole('heading',{name:'Dashboard'});expect(screen.getByText('Total certificates').parentElement.textContent).toContain('12')});
 it('student only sees own certificates',async()=>{await loginAs('student');await screen.findByRole('heading',{name:'Dashboard'});window.location.hash='#/certificates';expect(await screen.findByText('CC-2000')).toBeTruthy();expect(screen.queryByText('Rahul Verma')).toBeNull()});
 it('student cannot open admin audit page',async()=>{await loginAs('student');await screen.findByRole('heading',{name:'Dashboard'});window.location.hash='#/audit';await waitFor(()=>expect(screen.queryByText('Audit logs')).toBeNull())});
});
describe('verification portal',()=>{
 const ask=async v=>{window.location.hash='#/verify';mount();fireEvent.change(await screen.findByPlaceholderText(/Certificate ID/),{target:{value:v}});fireEvent.click(screen.getByRole('button',{name:'Verify'}))};
 it('finds a valid certificate',async()=>{await ask('CC-2001');expect((await screen.findAllByText('Rahul Verma')).length).toBeGreaterThan(0);expect(screen.getAllByText('Valid').length).toBeGreaterThan(0)});
 it('reports unknown id as invalid',async()=>{await ask('ZZZ-9999');expect(await screen.findByText('No matching certificate')).toBeTruthy()});
 it('flags revoked certificate',async()=>{await ask('CC-2005');expect((await screen.findAllByText('Revoked')).length).toBeGreaterThan(0)});
 it('records verification history',async()=>{await ask('CC-2001');await screen.findAllByText('Rahul Verma');expect(JSON.parse(localStorage.getItem('certicheck_db')).verifs.length).toBe(1)});
});
describe('certificate rules',()=>{
 it('detects duplicates and allows distinct records',()=>{const{result}=renderHook(()=>useApp(),{wrapper:AppProvider});const c0=result.current.db.certs[0];let m1,m2;
  act(()=>{m1=result.current.saveCert({...c0,id:'x1',certNo:'CC-9000'})});expect(m1).toContain('Duplicate');
  act(()=>{m2=result.current.saveCert({...c0,id:'x2',certNo:'CC-9001',course:'Brand New Course'})});expect(m2).toBeNull();expect(result.current.db.certs.length).toBe(13)});
 it('persists to LocalStorage',()=>{const{result}=renderHook(()=>useApp(),{wrapper:AppProvider});act(()=>{result.current.saveCert({...result.current.db.certs[0],id:'p1',certNo:'CC-9100',course:'Persist Me'})});expect(localStorage.getItem('certicheck_db')).toContain('Persist Me')});
});
