# Production notes (not implemented – outside the frontend-only scope)
Items that need real infrastructure:
- Authentication: server-side accounts, hashed passwords, sessions/JWT, MFA, rate limiting.
- Authenticity: sign each certificate server-side (e.g. Ed25519) and publish the public key; verify signatures on the server.
- Tamper-proof storage: managed database with append-only audit log (optionally an external anchoring/timestamp service).
- E-mail: transactional e-mail service. The "Email link" button here only opens the user's own mail client via mailto:.
- Hosted verification: HTTPS domain so QR codes work for any device (QR links here point to the local origin).
Demo logins and the local fingerprint check in this app are simulations and offer no security.
