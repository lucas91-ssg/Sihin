# Zihin 🧠 — Mental Health Platform for Türkiye (DEMO)

> **🧪 DEMO · SYNTHETIC DATA.** Does not diagnose; not a medical device. Do not enter real patient data.
> No real-world use until clinical validation and KVKK / medical-device conformity are assessed by qualified specialists.

## What it is
Clinician workspace with standardized screening (PHQ-9 / GAD-7), automatic scoring, crisis protocol (112),
longitudinal tracking, RBAC team management, encrypted on-device storage and explainable AI support. TR / EN.

## Run
1. Enable GitHub Pages (Settings → Pages → main).
2. Open `https://USER.github.io/zihin/`
3. Create vault passphrase → pick team member + role → work.

## Demo walkthrough (with screenshots)
Place images under `docs/screens/` and match the steps:
1. `01-vault.png` — vault creation / encryption.
2. `02-team.png` — team & role selection (RBAC).
3. `03-patients.png` — patient list: search / filter / sort / drag / bulk-select.
4. `04-screening.png` — PHQ-9 administration and auto scoring.
5. `05-crisis.png` — positive item 9 → 112 crisis screen.
6. `06-ai.png` — AI risk + draft clinical summary (clinician approval).
7. `07-notify.png` — notification center and alerts.
8. `08-docs.png` — clinical & safety documentation.
In-app tour: **📚 Docs → Replay walkthrough**. Turkish version: `README.tr.md`.

## Security architecture
- AES-256-GCM, PBKDF2 150k, on-device; no server.
- Auto-lock (default 5 min), audit trail (200 events).
- RBAC: owner / admin / clinician / nurse / reception / auditor / patient.
- Unauthorized action → `denied` log. KVKK: export / delete-all.

## Retention & deletion
Data stays encrypted on-device until the user deletes it. "Delete all" destroys vault + key. No backups.

## AI: how & limits
Rule-based, explainable risk (PHQ-9 item 9, severity, trend, GAD-7, mood).
Clinical summary is a DRAFT; enters the record only after clinician edit/approval.
Patient companion escalates to 112 on crisis keywords; never stores chat. Does not diagnose.

## Limitations & roadmap
Unvalidated prototype. Next: review screening/scoring/crisis flows with Turkish mental-health
professionals, test with synthetic data, then KVKK and medical-device regulation assessment
by qualified specialists.
