# CertiCheck – Digital Certificate Verification System
Frontend-only React app (React 18, React Router 6 HashRouter, Hooks, LocalStorage, IndexedDB, `qrcode`).
Demo logins: admin@certicheck.demo/admin123 · inst@certicheck.demo/inst123 · student@certicheck.demo/student123
## Run
1. Install Node.js LTS (nodejs.org) and VS Code.  2. File > Open Folder > certicheck.  3. Terminal > New Terminal.
4. `npm install`  5. `npm run dev` then open http://localhost:5173   6. `npm run build` to check the production build.
## Needs a real backend in production
Secure authentication, cryptographic signing/verification, tamper-proof storage, e-mail notifications, hosted public verification domain, server-side PDF generation. Here, verification is locally simulated.

## Manual test checklist
Login (all 3 roles, bad password) · create/edit/delete certificate · duplicate rejected · invalid file rejected · revoke/reinstate · Tamper then verify (warning) · bulk generate · CSV import (use template) · filters + date range · Download PDF / Print · QR download, scan or upload QR image · reports CSV · backup/restore/reset · dark mode · refresh keeps data · resize to phone width.

## Automated tests
`npm test` runs Vitest + React Testing Library (helpers, auth, role access, verification portal, duplicate detection, persistence). Tests were written but could not be executed in the authoring environment; run them after `npm install`.
## Responsive layouts
Breakpoints at 1000px, 800px and 600px (sidebar becomes a drawer, filters/forms stack, tables scroll). Check with Chrome DevTools device toolbar (Ctrl+Shift+M).
## Backups
Export now includes uploaded files (base64) and restore writes them back to IndexedDB. See BACKEND_NOTES.md for production requirements.
