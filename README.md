# Zihin 🧠 — Türkiye Ruh Sağlığı Platformu

Klinik ruh sağlığı platformu: standart tarama (PHQ-9 / GAD-7), otomatik puanlama,
kriz güvenlik protokolü (112), boylamsal izlem, klinisyen paneli ve hasta portalı.
TR / EN. **Tanı koymaz; klinisyeni destekler.**

## Çalıştırma
1. Bu klasörü bir GitHub repo'suna at ve **Settings → Pages → Deploy from branch (main)** yap.
2. Aç: `https://KULLANICI.github.io/REPO/`
3. Giriş: **Klinisyen** (demo doktor) veya **Danışan** (demo hasta seç).

## KVKK / Güvenlik (demo)
- Tüm veriler **yalnızca cihazda** (localStorage). Hiçbir sunucuya gönderilmez.
- Onam (consent) olmadan tarama yapılmaz.
- Üretim sürümünde KVKK-uyumlu, şifreli bir backend zorunludur.

## Dosyalar
index.html · styles.css · i18n.js · store.js · screening.js · crisis.js · clinic.js · patient.js · app.js · manifest.webmanifest · sw.js · icon.svg

## Klinik uyarı
Bu yazılım bir tıbbi cihaz değildir; tarama ve izlem amaçlıdır. Kriz durumunda 112.
