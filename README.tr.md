# Zihin 🧠 — Türkiye Ruh Sağlığı Platformu (DEMO)

> **🧪 DEMO · SENTETİK VERİ.** Tanı koymaz, tıbbi cihaz değildir. Gerçek hasta verisi girmeyin.
> Klinik geçerlilik ve KVKK / tıbbi cihaz uygunluğu yetkin uzmanlarca değerlendirilmeden gerçek dünya kullanımı YOKTUR.

## Nedir?
Klinisyenler için standart tarama (PHQ-9 / GAD-7), otomatik puanlama, kriz protokolü (112),
boylamsal izlem, RBAC ekip yönetimi, şifreli cihaz-içi depolama ve açıklanabilir AI destekli
çalışma alanı. TR / EN.

## Çalıştırma
1. Repo'yu GitHub Pages'e aç (Settings → Pages → main).
2. `https://KULLANICI.github.io/zihin/`
3. Vault parolası oluştur → ekip üyesi + rol seç → çalış.

## Demo turu (ekran görüntüleriyle)
Görüntüleri `docs/screens/` altına koy ve aşağıdaki adımlarla eşle:
1. `01-vault.png` — Vault oluşturma / şifreleme.
2. `02-team.png` — Ekip & rol seçimi (RBAC).
3. `03-patients.png` — Danışan listesi: ara / filtre / sırala / sürükle / çoklu seç.
4. `04-screening.png` — PHQ-9 uygulaması ve otomatik puan.
5. `05-crisis.png` — Madde 9 pozitif → 112 kriz ekranı.
6. `06-ai.png` — AI risk + taslak klinik özet (hekim onayı).
7. `07-notify.png` — Bildirim merkezi ve uyarılar.
8. `08-docs.png` — Klinik & Güvenlik belgeleri.
Uygulama içi tur: **📚 Belgeler → Turu yeniden oynat**.

## Güvenlik mimarisi
- AES-256-GCM, PBKDF2 150k, cihaz-içi; sunucu yok.
- Otomatik kilit (varsayılan 5 dk), denetim kaydı (200 olay).
- RBAC: owner / admin / clinician / nurse / reception / auditor / patient.
- Yetkisiz eylem → `denied` kaydı. KVKK: dışa aktar / tümünü sil.

## Saklama & silme
Veri kullanıcı silene dek cihazda şifreli kalır. "Tümünü sil" vault + anahtarı yok eder. Yedek yok.

## AI: nasıl & sınırlar
Kural tabanlı, açıklanabilir risk (PHQ-9 madde 9, şiddet, eğilim, GAD-7, duygu).
Klinik özet TASLAKTIR; hekim düzenleyip onaylamadan kayda girmez.
Hasta yoldaşı kriz kelimelerinde 112'ye yükseltir; sohbeti kaydetmez. Tanı koymaz.

## Sınırlılıklar & yol haritası
Doğrulanmamış prototip. Sıradaki adım: Türk ruh sağlığı uzmanlarıyla tarama/puanlama/kriz
akışlarının gözden geçirilmesi, sentetik veriyle test, ardından KVKK ve tıbbi cihaz
yönetmeliği değerlendirmesi (yetkin uzmanlar).
