/* Zihin Docs — prominent demo banner + clinical/security/AI documentation (TR/EN) */
Z.navExtra=Z.navExtra||[];Z.actions=Z.actions||{};
(function(){
var D={tr:{docs:"Klinik & Güvenlik",demo:"DEMO · SENTETİK VERİ",demoBody:"Bu bir demo prototiptir. Tanı koymaz, tıbbi cihaz değildir. Gerçek hasta verisi GİRMEYİN. Klinik ve KVKK incelemesi tamamlanana dek yalnızca sentetik veri kullanın.",
 sec:"Güvenlik mimarisi",secBody:"Tüm veriler cihazda AES-256-GCM ile şifrelenir (PBKDF2 150k). Sunucuya veri gitmez. Otomatik kilit, denetim kaydı (200 olay), KVKK dışa aktar/sil hakları. Erişim yalnızca aktif ekip üyeleri + rol (RBAC). Yetkisiz eylemler 'denied' olarak kaydedilir.",
 rbac:"Erişim kontrol matrisi",ret:"Saklama & silme",retBody:"Veri yalnızca bu cihazda, şifreli tutulur; saklama süresi kullanıcı silene kadardır. 'Tümünü sil' vault'u ve anahtarı kalıcı olarak yok eder. Denetim kaydı 200 olayla sınırlıdır. Yedek/sunucu yoktur.",
 ai:"AI nasıl çalışır & sınırları",aiBody:"Risk skoru KURAL tabanlı ve açıklanabilirdir (ML kara kutusu değil): PHQ-9 madde 9, son şiddet, eğilim yönü, GAD-7 ve duygu günlüğü girdileridir. Klinik özet bir TASLAKTIR; hekim düzenleyip onaylamadan nota girmez. Hasta yoldaşı kriz kelimelerinde 112 protokolüne yükseltir ve sohbeti kaydetmez. AI tanı koymaz, tedavi önermez; karar hekimindir.",
 lim:"Sınırlılıklar",limBody:"Doğrulanmamış prototip; klinik geçerlilik çalışması yok. Tıbbi cihaz yönetmeliği ve KVKK uygunluğu yetkin uzmanlarca değerlendirilmelidir. Gerçek dünya kullanımı yok. Sentetik veriyle test.",
 walk:"Demo turu",replay:"Turu yeniden oynat",shots:"Ekran görüntüleri",shotsBody:"README.tr.md içinde docs/screens/ altına eklenen görüntülerle adım adım tur.",
 close:"Kapat",next:"İleri",start:"Turu başlat"},
en:{docs:"Clinical & Safety",demo:"DEMO · SYNTHETIC DATA",demoBody:"This is a demo prototype. It does not diagnose and is not a medical device. Do NOT enter real patient data. Use synthetic data only until clinical and KVKK reviews are complete.",
 sec:"Security architecture",secBody:"All data encrypted on-device with AES-256-GCM (PBKDF2 150k). Nothing leaves the device. Auto-lock, audit trail (200 events), KVKK export/delete rights. Access only for active team members + role (RBAC). Unauthorized actions logged as 'denied'.",
 rbac:"Access-control matrix",ret:"Retention & deletion",retBody:"Data lives only on this device, encrypted; retention lasts until the user deletes it. 'Delete all' permanently destroys the vault and key. Audit capped at 200 events. No backups/server.",
 ai:"How AI works & limits",aiBody:"The risk score is RULE-based and explainable (not an ML black box): inputs are PHQ-9 item 9, latest severity, trend direction, GAD-7 and mood journal. The clinical summary is a DRAFT; it enters the record only after a clinician edits/approves it. The patient companion escalates to the 112 protocol on crisis keywords and never stores chat. AI does not diagnose or prescribe; judgment rests with the clinician.",
 lim:"Limitations",limBody:"Unvalidated prototype; no clinical validation study. Medical-device regulation and KVKK conformity must be assessed by qualified specialists. No real-world use. Test with synthetic data.",
 walk:"Demo walkthrough",replay:"Replay walkthrough",shots:"Screenshots",shotsBody:"Step-by-step tour in README.tr.md with images placed under docs/screens/.",
 close:"Close",next:"Next",start:"Start tour"}};
["tr","en"].forEach(function(l){for(var k in D[l])Z.T[l][k]=D[l][k];});
var css=document.createElement("style");css.textContent=
".demoBanner{position:sticky;top:0;z-index:58;background:linear-gradient(90deg,#b45309,#dc2626);color:#fff;padding:8px 14px;font-size:11.5px;font-weight:700;text-align:center;letter-spacing:.2px;box-shadow:0 4px 14px rgba(220,38,38,.3)}"+
".demoBanner b{font-weight:800}"+
".docTable{width:100%;border-collapse:collapse;font-size:11px}"+
".docTable th,.docTable td{border:1px solid var(--line);padding:5px 6px;text-align:center}"+
".docTable th:first-child,.docTable td:first-child{text-align:start;font-weight:700}"+
".walk{position:fixed;inset:0;background:rgba(10,20,19,.6);backdrop-filter:blur(6px);z-index:130;display:flex;align-items:center;justify-content:center;padding:16px}"+
".walk .wb{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px;max-width:420px;width:100%;box-shadow:var(--sh2)}"+
".walk .step{font-size:11px;color:var(--mut);font-weight:800;letter-spacing:.5px}"+
".walk h3{margin:6px 0}"+
".walk p{font-size:13px;color:var(--ink2)}";
document.head.appendChild(css);
Z.docsView=function(){
 var roles=["owner","admin","clinician","nurse","reception","auditor"];
 var perms=["patient.create","patient.edit","patient.delete","patient.archive","appt.cancel","note.delete","screening.create","report.export","team.manage"];
 var matrix='<table class="docTable"><tr><th></th>'+roles.map(function(r){return "<th>"+Z.t(r)+"</th>";}).join("")+"</tr>"+
  perms.map(function(p){return "<tr><td>"+p+"</td>"+roles.map(function(r){var s=Z.PERMS[r]||[];return "<td>"+((s.indexOf("*")>=0||s.indexOf(p)>=0)?"✓":"—")+"</td>";}).join("")+"</tr>";}).join("")+"</table>";
 function card(t,b){return '<div class="card"><h2>'+t+'</h2><p style="font-size:13px;color:var(--ink2)">'+b+"</p></div>";}
 return '<div class="card" style="border-color:var(--red)"><h2>🧪 '+Z.t("demo")+'</h2><p style="font-size:13px;color:var(--ink2)">'+Z.t("demoBody")+"</p></div>"+
  card("🔐 "+Z.t("sec"),Z.t("secBody"))+
  '<div class="card"><h2>🔑 '+Z.t("rbac")+"</h2>"+matrix+"</div>"+
  card("🗄 "+Z.t("ret"),Z.t("retBody"))+
  card("🤖 "+Z.t("ai"),Z.t("aiBody"))+
  card("⚠️ "+Z.t("lim"),Z.t("limBody"))+
  '<div class="card"><h2>🎬 '+Z.t("walk")+'</h2><p style="font-size:13px;color:var(--ink2)">'+Z.t("shotsBody")+'</p><button class="btn" style="margin-top:10px" data-act="walkStart">▶ '+Z.t("replay")+"</button></div>";};
Z.navExtra.push({v:"docs",i:"📚",role:"clin",label:function(){return Z.t("docs");}});
Z.navExtra.push({v:"docs",i:"📚",role:"pat",label:function(){return Z.t("docs");}});
/* permanent demo banner on every render */
var _r=Z.render;
Z.render=function(){_r();var m=document.getElementById("main");if(m&&!m.querySelector(".demoBanner")){var b=document.createElement("div");b.className="demoBanner";b.innerHTML="🧪 <b>"+Z.t("demo")+"</b> — "+Z.t("demoBody");m.insertBefore(b,m.firstChild);}};
})();
