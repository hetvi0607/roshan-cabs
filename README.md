# Roshan Cabs — cab enquiry website

Original responsive design inspired by service categories at https://rishicabs.in/. Roshan Cabs is a placeholder brand, not an affiliation. No reference-site assets or testimonials copied.

## Run locally (Windows PowerShell)
Install Node.js 22.13+ (Node 24 LTS recommended). Extract the ZIP, open its project folder in VS Code, and run:

```powershell
Copy-Item .env.example .env
notepad .env
```
Set a unique ADMIN_PASSWORD (minimum 12 characters), client BRAND_NAME and real BUSINESS_PHONE (e.g. +91 followed by the number), BUSINESS_WHATSAPP (country code and number). Save and close Notepad. Then:

```powershell
node --env-file=.env server.js
```
Website: http://localhost:3000
Admin: http://localhost:3000/admin — use the password you set. No npm install is required; the application uses Node built-ins and SQLite.

## Test
`npm test` runs a local API integration test with an in-memory database. Enquiries submitted to the running app persist in enquiries.sqlite. To test visually, submit a future-date enquiry, sign in, find it, change status, add an internal note and refresh. Check 375px and desktop widths in browser devtools. Test real phone and WhatsApp after configuration.

## Deploy
Use a Node-compatible host or VPS with a persistent writable disk (not static-only hosting). Set environment variables as above, use HTTPS with a reverse proxy and COOKIE_SECURE=true. Keep the SQLite file on persistent storage, back it up, and restrict access. Use a single application process: sessions and rate limits are in memory and reset on restart. Configure proxy-aware rate limiting at the edge. Review client privacy policy and retention process before publishing. No payment, live GPS, automated notifications or fare engine included; this is an enquiry-based workflow.

## Checklist
- [x] Five requested service categories
- [x] Original theme, responsive CSS, local car illustration
- [x] Fleet, destinations, FAQ and trip enquiry form
- [x] Server validation, SQLite persistence, enquiry reference
- [x] Call and WhatsApp controls (require real contact details)
- [x] Admin password login, session cookie, logout
- [x] View/search/filter enquiries, change status, internal notes, counts
- [x] Automated API integration test
- [ ] Replace placeholder brand and contact details, verify fleet and copy
- [ ] Browser/device visual acceptance test and actual call/WhatsApp test
- [ ] Production hosting, HTTPS, backup and privacy review
