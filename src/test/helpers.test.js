import {describe,it,expect} from 'vitest';
import {verdict,fp,toCSV,parseCSV,mkVN} from '../utils/helpers.js';
const base={student:'A',institution:'I',course:'C',issue:'2025-01-01',expiry:'2099-01-01',certNo:'CC-1',status:'Verified'};
describe('verdict',()=>{
 it('valid',()=>expect(verdict(base).k).toBe('valid'));
 it('expired',()=>expect(verdict({...base,expiry:'2000-01-01'}).k).toBe('expired'));
 it('revoked wins over expiry',()=>expect(verdict({...base,status:'Revoked',expiry:'2000-01-01'}).k).toBe('revoked'));
 it('pending',()=>expect(verdict({...base,status:'Pending'}).k).toBe('pending'));
 it('rejected and missing are invalid',()=>{expect(verdict({...base,status:'Rejected'}).k).toBe('invalid');expect(verdict(undefined).k).toBe('invalid')});
});
describe('fingerprint',()=>{
 it('is stable',()=>expect(fp(base)).toBe(fp({...base})));
 it('changes when a field changes',()=>expect(fp(base)).not.toBe(fp({...base,course:'C2'})));
});
describe('csv',()=>{
 it('escapes quotes and round-trips',()=>{const t=toCSV([['a','b"c'],['1','2']]);expect(parseCSV(t)).toEqual([['a','b"c'.replace(/"/g,'""')],['1','2']])});
 it('parses plain rows',()=>expect(parseCSV('x,y\n1,2')).toEqual([['x','y'],['1','2']]));
});
describe('ids',()=>it('verification numbers are unique',()=>{const s=new Set(Array.from({length:200},mkVN));expect(s.size).toBe(200)}));
