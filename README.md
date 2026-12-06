# Zihin 🧠 — Mental Health Platform for Türkiye (DEMO)

> **🧪 DEMO · SYNTHETIC DATA.** Does not diagnose; not a medical device. Do not enter real patient data.
> No real-world use until clinical validation and KVKK / medical-device conformity are assessed by qualified specialists.

**Live:** https://lucas91-ssg.github.io/Sihin/  ← capital **S**; `/zihin/` (lowercase) does not exist. Do not rename the repo: GitHub Pages paths are case-sensitive and the indexed/verified URL is `/Sihin/`.

## What it is
Clinician workspace with standardized screening (PHQ-9 / GAD-7), automatic scoring, crisis protocol (112),
longitudinal tracking, RBAC team management, encrypted on-device storage and explainable AI support. TR / EN.
Zero external requests: no server, no analytics, no third-party fonts.

## Modes
- **Demo (default):** frictionless entry with synthetic seed data and a public fixed key. NO real security — never enter real patient data.
- **Production:** Settings → Production mode. Real passphrase → PBKDF2 150k → AES-256-GCM on-device vault. Required for any real data.

## Run
1. GitHub Pages already enabled (Settings → Pages → main).
2. Open https://lucas91-ssg.github.io/Sihin/
3. Pick role (Clinician / Client) → work. In production mode: create/unlock vault passphrase first.

## Demo walkthrough
1. `01-gate.png` — role selection + synthetic-data warning.
2. `02-team.png` — team & role selection (RBAC).
3. `03-patients.png` — patient list: search / filter / sort / drag / bulk-select.
4. `04-screening.png` — PHQ-9 administration and auto scoring.
5. `05-crisis.png` — positive item 9 → 112 crisis screen.
6. `06-ai.png` — AI risk + draft clinical summary (clinician approval).
7. `07-notify.png` — notification center and alerts.
8. `08-privacy.png` — KVKK/GDPR policy, rights, controller contact.
Turkish version: `README.tr.md`.

## Security & compliance architecture
- AES-256-GCM, PBKDF2 150k, on-device (production mode); no server; zero third-party requests; CSP meta.
- Auto-lock (default 5 min), audit trail (200 events), denied-action logging.
- RBAC: owner / admin / clinician / nurse / reception / auditor / patient.
- Client role is scoped: sees, exports and deletes ONLY their own record.
- KVKK art.11 / GDPR Art.15-17: export + delete; consent timestamp recorded; controller contact in-app.
- EU AI Act Art.50 transparency notice; human oversight (AI output = draft, clinician approval); not a medical device.
- VERBİS registration + conformity assessment required before any real-world use.

## Retention & deletion
Data stays on-device until the user deletes it. Client "delete my data" removes only their own records;
owner/admin "delete account" destroys vault + key. No backups.

## AI: how & limits
Rule-based, explainable risk (PHQ-9 item 9, severity, trend, GAD-7, mood).
Clinical summary is a DRAFT; enters the record only after clinician edit/approval.
Patient companion escalates to 112 on crisis keywords; never stores chat. Does not diagnose.

## Verification files (keep forever)
`google2f7a9b3a032686ed.html` (Google Search Console) and `BingSiteAuth.xml` (Bing Webmaster) maintain site verification. Never delete.

## Limitations & roadmap
Unvalidated prototype. Next: review screening/scoring/crisis flows with Turkish mental-health professionals,
test with synthetic data, then KVKK and medical-device regulation assessment by qualified specialists.
