/* Zihin Security — AES-256-GCM at rest, auto-lock, audit, KVKK */
Z.navExtra=Z.navExtra||[];
Z.actions=Z.actions||{};
Z.sec={key:null,locked:true,lastAct:Date.now(),lockMin:5};
(function(){
const b64=function(buf){return btoa(String.fromCharCode.apply(null,new Uint8Array(buf)));};
const unb64=function(s){var bin=atob(s);var a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return a;};
const enc=new TextEncoder(),dec=new TextDecoder();
function salt(){var s=localStorage.getItem("zihin_salt");if(!s){s=b64(crypto.getRandomValues(new Uint8Array(16)));localStorage.setItem("zihin_salt",s);}return unb64(s);}
async function derive(pass){var km=await crypto.subtle.importKey("raw",enc.encode(pass),"PBKDF2",false,["deriveKey"]);
 return crypto.subtle.deriveKey({name:"PBKDF2",salt:salt(),iterations:150000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},true,["encrypt","decrypt"]);}
async function wrap(obj){var iv=crypto.getRandomValues(new Uint8Array(12));
 var ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},Z.sec.key,enc.encode(JSON.stringify(obj)));return b64(iv)+"."+b64(ct);}
async function unwrap(str){var p=str.split(".");var pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:unb64(p[0])},Z.sec.key,unb64(p[1]));return JSON.parse(dec.decode(pt));}
function restoreSession(){try{Z.session=JSON.parse(sessionStorage.getItem("zihin_session"));}catch(e){Z.session=null;}}
Z.sec.boot=async function(){var sess=sessionStorage.getItem("zihin_key");
 if(sess&&localStorage.getItem("zihin_vault")){try{Z.sec.key=await crypto.subtle.importKey("jwk",JSON.parse(sess),{name:"AES-GCM"},true,["encrypt","decrypt"]);Z.sec.locked=false;return;}catch(e){}}
 Z.sec.locked=true;};
Z.sec.createVault=async function(pass){
 Z.sec.key=await derive(pass);
 var jwk=await crypto.subtle.exportKey("jwk",Z.sec.key);sessionStorage.setItem("zihin_key",JSON.stringify(jwk));
 var legacy=localStorage.getItem("zihin_db_v1");
 if(legacy){try{Z.db=JSON.parse(legacy);}catch(e){Z.db=null;}localStorage.removeItem("zihin_db_v1");}
 if(!Z.db)Z.seed();
 Z.db.audit=Z.db.audit||[];Z.sec.locked=false;Z.sec.log("vault_created","AES-256-GCM activado");restoreSession();};
Z.sec.unlock=async function(pass){Z.sec.key=await derive(pass);
 var db;try{db=await unwrap(localStorage.getItem("zihin_vault"));}catch(e){Z.sec.key=null;throw new Error("bad");}
 Z.db=db;var jwk=await crypto.subtle.exportKey("jwk",Z.sec.key);sessionStorage.setItem("zihin_key",JSON.stringify(jwk));
 Z.sec.locked=false;Z.sec.log("unlock","Acceso concedido");restoreSession();Z.save();};
Z.sec.lock=function(){Z.sec.key=null;Z.sec.locked=true;sessionStorage.removeItem("zihin_key");Z.db=null;Z.render();};
Z.sec.log=function(a,d){if(!Z.db)return;Z.db.audit=Z.db.audit||[];Z.db.audit.unshift({ts:new Date().toISOString(),a:a,d:d||""});if(Z.db.audit.length>200)Z.db.audit.length=200;Z.save();};
Z.save=function(){if(!Z.sec.key||!Z.db)return Promise.resolve();return wrap(Z.db).then(function(s){localStorage.setItem("zihin_vault",s);});};
Z.load=async function(){restoreSession();if(!Z.sec.key){Z.db=null;return;}
 var raw=localStorage.getItem("zihin_vault");
 if(raw){try{Z.db=await unwrap(raw);}catch(e){Z.db=null;}}
 if(!Z.db)Z.seed();};
["click","keydown","touchstart"].forEach(function(ev){document.addEventListener(ev,function(){Z.sec.lastAct=Date.now();},true);});
setInterval(function(){if(!Z.sec.locked&&Date.now()-Z.sec.lastAct>Z.sec.lockMin*60000)Z.sec.lock();},10000);
Z.sec.exportData=function(){var blob=new Blob([JSON.stringify(Z.db,null,2)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="zihin-my-data.json";a.click();Z.sec.log("kvkk_export","Veri dışa aktarıldı");};
Z.sec.eraseAll=function(){localStorage.removeItem("zihin_vault");localStorage.removeItem("zihin_salt");localStorage.removeItem("zihin_db_v1");sessionStorage.removeItem("zihin_key");sessionStorage.removeItem("zihin_session");location.reload();};
Z.sec.screen=function(){var has=!!localStorage.getItem("zihin_vault");
 return '<div class="lockwrap"><div class="lockcard"><div class="ic">'+(has?"🔐":"🛡")+'</div><h2>'+(has?"Vault kilitli":"Vault oluştur")+'</h2>'+
  '<p style="font-size:12.5px;color:var(--mut);margin:8px 0 14px">'+(has?"Hasta verileri AES-256-GCM ile şifreli. Açmak için parolanı gir.":"Tüm hasta verileri bu cihazda şifrelenecek. Güçlü bir parola seç.")+'</p>'+
  '<input type="password" id="vPass" placeholder="••••••••">'+
  (!has?'<input type="password" id="vPass2" placeholder="Parolayı doğrula" style="margin-top:8px">':"")+
  '<button class="btn" style="margin-top:12px" data-act="'+(has?"vaultUnlock":"vaultCreate")+'">'+(has?"🔓 Aç":"🛡 Şifrele ve başla")+'</button>'+
  '<p class="disc" style="border:none">KVKK · Veriler cihazdan çıkmaz · Zihin tanı koymaz</p></div></div>';};
Z.actions.vaultCreate=async function(el){var p=document.getElementById("vPass").value,p2=document.getElementById("vPass2").value;
 if(p.length<6){Z.toast("Min 6 karakter");return;}if(p!==p2){Z.toast("Parolalar eşleşmiyor");return;}
 try{await Z.sec.createVault(p);}catch(e){Z.toast("Şifreleme hatası");return;}
 Z.toast("🛡 Vault aktif");Z.go(Z.session?(Z.session.role==="clin"?"cdash":"phome"):"gate");};
Z.actions.vaultUnlock=async function(el){try{await Z.sec.unlock(document.getElementById("vPass").value);Z.toast("🔓 Açıldı");Z.go(Z.session?(Z.session.role==="clin"?"cdash":"phome"):"gate");}catch(e){Z.toast("Hatalı parola");}};
Z.actions.vaultLock=function(){Z.sec.lock();};
Z.actions.kvkkExport=function(){Z.sec.exportData();};
Z.actions.kvkkErase=function(){if(confirm("Tüm veriler kalıcı olarak silinecek?"))Z.sec.eraseAll();};
Z.sec.view=function(){var a=(Z.db&&Z.db.audit)||[];
 return '<div class="card"><h2>🔐 Güvenlik & KVKK</h2><div class="sub">AES-256-GCM · PBKDF2 150k · otomatik kilit '+Z.sec.lockMin+' dk</div>'+
  '<div class="row"><button class="btn sm gh" data-act="vaultLock">🔒 Kilitle</button><button class="btn sm" data-act="kvkkExport">⬇ Verimi indir</button><button class="btn sm red" data-act="kvkkErase">🗑 Tümünü sil</button></div></div>'+
  '<div class="card"><h2>🧾 Denetim kaydı</h2><table><tr><th>Zaman</th><th>Olay</th><th>Detay</th></tr>'+
  (a.slice(0,40).map(function(x){return "<tr><td>"+new Date(x.ts).toLocaleString()+"</td><td>"+x.a+"</td><td>"+(x.d||"")+"</td></tr>";}).join("")||'<tr><td colspan="3">—</td></tr>')+"</table></div>";};
Z.navExtra.push({v:"security",i:"🔐",role:"clin",label:function(){return Z.lang==="tr"?"Güvenlik":"Security";}});
})();
