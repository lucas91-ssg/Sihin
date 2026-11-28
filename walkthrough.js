/* Zihin Walkthrough — Turkish-first guided demo tour */
Z.actions=Z.actions||{};
(function(){
var W={tr:[["🛡","Vault","Parolanı gir; tüm veri cihazda AES-256-GCM ile şifrelenir. Sunucuya gitmez."],
["🔑","Ekip & rol","Yalnızca aktif üye + rolünle girersin. Yetkisiz işlem 'denied' olarak kaydedilir."],
["👥","Danışanlar","Ara, filtrele, sırala, sürükle. Çoklu seç → arşivle/sil/dışa aktar; her silme 'Geri al' ile döner."],
["📋","Tarama","PHQ-9 / GAD-7 uygula; otomatik puan ve şiddet. Madde 9 pozitifse kriz protokolü açılır."],
["🚨","Kriz","112 güvenlik ekranı. Zihin tanı koymaz; köprüdür."],
["🤖","AI incelemesi","Risk skoru açıklanabilirdir; klinik özet TASLAKTIR — hekim düzenleyip onaylar."],
["🔔","Bildirimler","Kriz, gecikmiş randevu, onam eksikliği, düşük duygu uyarıları."],
["📚","Belgeler","Güvenlik, RBAC, saklama/silme, AI sınırları ve KVKK durumu burada."]],
en:[["🛡","Vault","Enter your passphrase; all data is AES-256-GCM encrypted on-device. Nothing leaves."],
["🔑","Team & role","Sign in only as an active member with your role. Unauthorized actions log as 'denied'."],
["👥","Patients","Search, filter, sort, drag. Bulk-select → archive/delete/export; every delete has Undo."],
["📋","Screening","Run PHQ-9 / GAD-7; automatic score and severity. Positive item 9 opens the crisis protocol."],
["🚨","Crisis","112 safety screen. Zihin does not diagnose; it is a bridge."],
["🤖","AI review","Risk score is explainable; the clinical summary is a DRAFT — clinician edits and approves."],
["🔔","Notifications","Crisis, overdue appointment, missing consent, low-mood alerts."],
["📚","Docs","Security, RBAC, retention/deletion, AI limits and KVKK status live here."]]};
var i=0;
Z.walkStart=function(){i=0;paint();};
function paint(){var old=document.getElementById("walk");if(old)old.remove();
 var s=(W[Z.lang]||W.tr)[i];var d=document.createElement("div");d.id="walk";d.className="walk";
 d.innerHTML='<div class="wb"><div class="step">'+(i+1)+" / "+W.tr.length+'</div><div style="font-size:34px">'+s[0]+'</div><h3>'+s[1]+'</h3><p>'+s[2]+'</p><div class="row" style="margin-top:14px"><button class="btn gh" data-act="walkClose">'+Z.t("close")+'</button><button class="btn" data-act="walkNext">'+(i===W.tr.length-1?"✓":Z.t("next"))+"</button></div></div>";
 document.body.appendChild(d);}
Z.actions.walkStart=function(){Z.walkStart();};
Z.actions.walkNext=function(){if(i<W.tr.length-1){i++;paint();}else{document.getElementById("walk").remove();localStorage.setItem("zihin_walk","1");}};
Z.actions.walkClose=function(){var d=document.getElementById("walk");if(d)d.remove();localStorage.setItem("zihin_walk","1");};
var _lm=Z.actions.loginMember;
Z.actions.loginMember=function(el){_lm(el);if(!localStorage.getItem("zihin_walk"))setTimeout(Z.walkStart,500);};
})();
