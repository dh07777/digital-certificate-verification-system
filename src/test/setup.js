import {vi,beforeEach} from 'vitest';
vi.mock('qrcode',()=>({default:{toCanvas:async()=>{},toDataURL:async()=>'data:image/png;base64,AAAA'}}));
vi.mock('jspdf',()=>({jsPDF:class{}}));
beforeEach(()=>{localStorage.clear();window.location.hash='#/login'});
