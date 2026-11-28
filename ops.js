/* Zihin Ops — notifications, alerts, lifecycle, undo, saved views, drawer, control bar */
Z.actions=Z.actions||{};Z.sel={};Z.drawerId=null;
Z.ui={density:"cozy",sort:"name",filter:"active",notif:true,sound:true,lockMin:5};
(function(){
var D={tr:{notify:"Bildirimler",markRead:"Okundu",clearAll:"Tümünü temizle",noNotify:"Bildirim yok",archive:"Arşivle",archived:"Arşiv",restore:"Geri yükle",delete:"Sil",cancel:"İptal",reschedule:"Yeniden planla",undo:"Geri al",deleted:"silindi",restored:"geri yüklendi",cancelled:"iptal edildi",bulk:"seçili",exportSel:"Dışa aktar",clearSel:"Temizle",savedViews:"Kayıtlı görünümler",saveView:"Görünümü kaydet",viewName:"Görünüm adı",density:"Yoğunluk",cozy:"Rahat",compact:"Sıkı",sort:"Sırala",filter:"Filtre",all:"Tümü",activeF:"Aktif",archivedF:"Arşiv",edit:"Düzenle",drawer:"Detay",quick:"Hızlı işlemler",alerts:"Uyarılar",overdue:"Gecikmiş randevu",consentMissing:"Onam eksik",crisisAlert:"Kriz bayrağı",newScreening:"Yeni tarama",lowMood:"Düşük duygu",sound:"Ses",reset:"Sıfırla",export:"Dışa aktar",undoLast:"Son işlemi geri al",drag:"Sürükleyerek sırala",name:"Ad",recent:"Son",risk:"Risk"},
en:{notify:"Notifications",markRead:"Mark read",clearAll:"Clear all",noNotify:"No notifications",archive:"Archive",archived:"Archived",restore:"Restore",delete:"Delete",cancel:"Cancel",reschedule:"Reschedule",undo:"Undo",deleted:"deleted",restored:"restored",cancelled:"cancelled",bulk:"selected",exportSel:"Export",clearSel:"Clear",savedViews:"Saved views",saveView:"Save view",viewName:"View name",density:"Density",cozy:"Cozy",compact:"Compact",sort:"Sort",filter:"Filter",all:"All",activeF:"Active",archivedF:"Archived",edit:"Edit",drawer:"Detail",quick:"Quick actions",alerts:"Alerts",overdue:"Overdue appointment",consentMissing:"Consent missing",crisisAlert:"Crisis flag",newScreening:"New screening",lowMood:"Low mood",sound:"Sound",reset:"Reset",export:"Export",undoLast:"Undo last",drag:"Drag to reorder",name:"Name",recent:"Recent",risk:"Risk"}};
["tr","en"].forEach(function(l){for(var k in D[l])Z.T[l][k]=D[l][k];});
var css=document.createElement("style");css.textContent=
"#ctl{position:sticky;top:52px;z-index:55;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 14px;background:color-mix(in srgb,var(--card) 90%,transparent);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}"+
"#ctl label{font-size:10px;color:var(--mut);display:flex;flex-direction:column;gap:2px;margin:0}"+
"#ctl select,#ctl input[type=number]{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:4px 10px;font-size:11.5px;color:var(--ink2);width:auto}"+
"#ctl .tg{display:flex;align-items:center;gap:5px;font-size:11px;color:var(--ink2);background:var(--card);border:1px solid var(--line);border-radius:999px;padding:4px 10px;cursor:pointer}"+
"#ctl .tg input{width:auto;margin:0;accent-color:var(--teal)}"+
"#ctl .act{background:var(--grad);color:#fff;border:none;border-radius:999px;padding:6px 12px;font-size:11.5px;font-weight:700;cursor:pointer}"+
"#ctl .act.gh{background:var(--card);color:var(--ink2);border:1px solid var(--line)}"+
".bulkbar{display:flex;gap:8px;align-items:center;background:var(--mint);border:1px solid var(--teal2);border-radius:14px;padding:8px 12px;margin-bottom:10px;font-size:12.5px;flex-wrap:wrap}"+
".drawer{position:fixed;top:0;right:0;bottom:0;width:min(420px,94vw);background:var(--card);border-left:1px solid var(--line);box-shadow:-20px 0 50px rgba(0,0,0,.25);z-index:90;padding:18px;overflow-y:auto;transform:translateX(102%);transition:transform .32s cubic-bezier(.2,.9,.25,1)}"+
".drawer.on{transform:none}"+
".drawer .x{position:sticky;top:0;float:right;background:var(--card);border:1px solid var(--line);border-radius:50%;width:32px;height:32px;cursor:pointer;z-index:2}"+
".drag{cursor:grab;color:var(--mut);font-size:16px;user-select:none}"+
".item.dragging{opacity:.4;border-style:dashed}"+
".item.dragover{border-color:var(--vio);box-shadow:0 0 0 3px rgba(124,108,240,.25)}"+
".notif{display:flex;gap:10px;align-items:flex-start;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px}"+
".notif.unread{border-left:4px solid var(--teal)}"+
".notif .ic{font-size:20px}"+
".bell{position:relative}"+
".bell .dot{position:absolute;top:-4px;right:-4px;background:var(--red);color:#fff;border-radius:999px;font-size:9px;font-weight:800;padding:1px 5px}"+
"[data-density=compact] .card{padding:12px}[data-density=compact] .item{padding:8px}[data-density=compact] #main{padding-top:10px}";
document.head.appendChild(css);
/* ---- notifications ---- */
Z.ops={undoStack:[]};
Z.ops.chime=function(){if(!Z.ui.sound)return;try{var c=Z._ac||(Z._ac=new (window.AudioContext||window.webkitAudioContext)());var o=c.createOscillator(),g=c.createGain();o.type="sine";o.frequency.value=880;g.gain.value=.06;o.connect(g);g.connect(c.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.4);o.stop(c.currentTime+.45);}catch(e){}};
Z.ops.push=function(key,icon,msg){Z.db.notifications=Z.db.notifications||[];if(Z.db.notifications.some(function(n){return n.key===key;}))return;
 Z.db.notifications.unshift({id:Z.uid("n"),key:key,icon:icon,msg:msg,ts:new Date().toISOString(),read:false});Z.save();Z.ops.chime();};
Z.ops.alerts=function(){var today=new Date().toISOString().slice(0,10);
 Z.db.appointments.forEach(function(a){if(a.status==="scheduled"&&a.date<today){var p=Z.pat(a.patientId);Z.ops.push("ovd"+a.id,"⏰",Z.t("overdue")+": "+(p?p.name:"")+" "+a.date);}});
 Z.db.patients.forEach(function(p){if(!p.consent&&!p.archived)Z.ops.push("cns"+p.id,"📝",Z.t("consentMissing")+": "+p.name);});
 Z.db.screenings.forEach(function(s){if(s.crisis){var p=Z.pat(s.patientId);Z.ops.push("crs"+s.id,"🚨",Z.t("crisisAlert")+": "+(p?p.name:""));}});
 Z.db.mood.slice(0,10).forEach(function(m){if(m.mood<=2){var p=Z.pat(m.patientId);Z.ops.push("mood"+m.id,"💧",Z.t("lowMood")+": "+(p?p.name:""));}});};
Z.ops.unread=function(){return (Z.db.notifications||[]).filter(function(n){return !n.read;}).length;};
Z.notifyView=function(){var n=Z.db.notifications||[];
 return '<div class="card"><div class="row" style="align-items:center"><h2 style="flex:1">🔔 '+Z.t("notify")+'</h2><button class="btn sm gh" data-act="ntRead">'+Z.t("markRead")+'</button><button class="btn sm red" data-act="ntClear">'+Z.t("clearAll")+"</button></div></div>"+
  '<div class="list">'+(n.map(function(x){return '<div class="notif'+(x.read?"":" unread")+'"><span class="ic">'+x.icon+'</span><div style="flex:1"><b style="font-size:13px">'+x.msg+'</b><div class="sub" style="margin:2px 0 0">'+new Date(x.ts).toLocaleString()+"</div></div>"+(x.read?"":'<button class="btn sm gh" data-act="ntOne" data-id="'+x.id+'">✓</button>')+"</div>";}).join("")||'<div class="empty"><span class="e">🔔</span>'+Z.t("noNotify")+"</div>")+"</div>";};
Z.actions.ntRead=function(){(Z.db.notifications||[]).forEach(function(n){n.read=true;});Z.save();Z.go("notify");};
Z.actions.ntOne=function(el){var n=Z.db.notifications.find(function(x){return x.id===el.dataset.id;});n.read=true;Z.save();Z.go("notify");};
Z.actions.ntClear=function(){Z.db.notifications=[];Z.save();Z.go("notify");};
/* ---- undo ---- */
Z.ops.snap=function(){return JSON.parse(JSON.stringify(Z.db));};
Z.ops.pushUndo=function(label,snap){Z.ops.undoStack.push({label:label,snap:snap});if(Z.ops.undoStack.length>10)Z.ops.undoStack.shift();};
Z.ops.undo=function(){var u=Z.ops.undoStack.pop();if(!u){Z.toast("—");return;}Z.db=u.snap;Z.save();Z.toast("↺ "+u.label);Z.render();};
Z.actions.undo=function(){Z.ops.undo();};
/* ---- lifecycle ---- */
Z.actions.archPat=function(el){if(!Z.guard("patient.archive"))return;var p=Z.pat(el.dataset.id);var s=Z.ops.snap();p.archived=!p.archived;Z.save();Z.ops.pushUndo(p.name,s);Z.toast(p.archived?Z.t("archived"):Z.t("restored"));Z.render();};
Z.actions.delPat=function(el){if(!Z.guard("patient.delete"))return;var id=el.dataset.id;var p=Z.pat(id);if(!confirm(Z.t("delete")+" "+p.name+"?"))return;var s=Z.ops.snap();
 Z.db.patients=Z.db.patients.filter(function(x){return x.id!==id;});
 ["screenings","notes","appointments","mood","reminders"].forEach(function(k){Z.db[k]=Z.db[k].filter(function(x){return x.patientId!==id;});});
 Z.save();Z.ops.pushUndo(p.name+" "+Z.t("deleted"),s);Z.toast("🗑 "+p.name+" "+Z.t("deleted"));Z.drawerId=null;Z.render();};
Z.actions.editPat=function(el){if(!Z.guard("patient.edit"))return;var p=Z.pat(el.dataset.id);
 Z.modal('<h3>'+Z.t("edit")+'</h3><label class="f">'+Z.t("name")+'</label><input id="eName" value="'+p.name+'"><label class="f">'+Z.t("age")+'</label><input id="eAge" type="number" value="'+p.age+'"><label class="f">'+Z.t("city")+'</label><input id="eCity" value="'+(p.city||"")+'"><label class="f">'+Z.t("phone")+'</label><input id="ePhone" value="'+(p.phone||"")+'"><label style="display:flex;gap:8px;font-size:12px;margin-top:10px"><input type="checkbox" id="eConsent" style="width:auto" '+(p.consent?"checked":"")+"> KVKK</label><button class=\"btn\" style=\"margin-top:12px\" data-act=\"saveEdit\" data-id=\""+p.id+'">'+Z.t("save")+"</button>");};
Z.actions.saveEdit=function(el){var p=Z.pat(el.dataset.id);p.name=document.getElementById("eName").value.trim()||p.name;p.age=+document.getElementById("eAge").value||p.age;p.city=document.getElementById("eCity").value;p.phone=document.getElementById("ePhone").value;p.consent=document.getElementById("eConsent").checked;Z.save();Z.closeModal();Z.toast(Z.t("saved"));Z.render();};
Z.actions.cancelAppt=function(el){if(!Z.guard("appt.cancel"))return;var a=Z.db.appointments.find(function(x){return x.id===el.dataset.id;});var s=Z.ops.snap();a.status="cancelled";Z.save();Z.ops.pushUndo(Z.t("cancelled"),s);Z.toast(Z.t("cancelled"));Z.render();};
Z.actions.reschedAppt=function(el){if(!Z.guard("appt.reschedule"))return;var a=Z.db.appointments.find(function(x){return x.id===el.dataset.id;});
 Z.modal('<h3>'+Z.t("reschedule")+'</h3><label class="f">'+Z.t("date")+'</label><input id="rDate" type="date" value="'+a.date+'"><label class="f">'+Z.t("time")+'</label><input id="rTime" type="time" value="'+a.time+'"><button class="btn" style="margin-top:12px" data-act="saveResched" data-id="'+a.id+'">'+Z.t("save")+"</button>");};
Z.actions.saveResched=function(el){var a=Z.db.appointments.find(function(x){return x.id===el.dataset.id;});a.date=document.getElementById("rDate").value;a.time=document.getElementById("rTime").value;a.status="scheduled";Z.save();Z.closeModal();Z.toast(Z.t("saved"));Z.render();};
Z.actions.delNote=function(el){if(!Z.guard("note.delete"))return;var s=Z.ops.snap();Z.db.notes=Z.db.notes.filter(function(n){return n.id!==el.dataset.id;});Z.save();Z.ops.pushUndo(Z.t("deleted"),s);Z.toast("🗑");Z.render();};
/* ---- bulk ---- */
Z.actions.sel=function(el){Z.sel[el.dataset.id]=el.checked;Z.render();};
Z.actions.bulkClear=function(){Z.sel={};Z.render();};
Z.actions.bulkArchive=function(){if(!Z.guard("patient.archive"))return;var s=Z.ops.snap();Object.keys(Z.sel).forEach(function(id){if(Z.sel[id]){var p=Z.pat(id);if(p)p.archived=true;}});Z.save();Z.ops.pushUndo(Z.t("archived"),s);Z.sel={};Z.toast(Z.t("archived"));Z.render();};
Z.actions.bulkDelete=function(){if(!Z.guard("patient.delete"))return;if(!confirm(Z.t("delete")+"?"))return;var s=Z.ops.snap();Object.keys(Z.sel).forEach(function(id){if(Z.sel[id]){Z.db.patients=Z.db.patients.filter(function(x){return x.id!==id;});["screenings","notes","appointments","mood","reminders"].forEach(function(k){Z.db[k]=Z.db[k].filter(function(x){return x.patientId!==id;});});}});Z.save();Z.ops.pushUndo(Z.t("deleted"),s);Z.sel={};Z.toast("🗑");Z.render();};
Z.actions.bulkExport=function(){var rows=Object.keys(Z.sel).filter(function(id){return Z.sel[id];}).map(function(id){var p=Z.pat(id);return p?[p.name,p.age,p.city,p.consent?1:0].join(","):"";});var a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["name,age,city,consent\n"+rows.join("\n")],{type:"text/csv"}));a.download="zihin-selection.csv";a.click();};
/* ---- saved views ---- */
Z.actions.saveView=function(){var n=prompt(Z.t("viewName"));if(!n)return;Z.db.savedViews=Z.db.savedViews||[];Z.db.savedViews.push({id:Z.uid("v"),name:n,q:Z.ui.q,filter:Z.ui.filter,sort:Z.ui.sort});Z.save();Z.toast(Z.t("saved"));Z.render();};
Z.actions.applyView=function(el){var v=(Z.db.savedViews||[]).find(function(x){return x.id===el.value;});if(!v)return;Z.ui.q=v.q;Z.ui.filter=v.filter;Z.ui.sort=v.sort;Z.render();};
Z.actions.delView=function(el){Z.db.savedViews=(Z.db.savedViews||[]).filter(function(x){return x.id!==el.dataset.id;});Z.save();Z.render();};
/* ---- drawer ---- */
Z.actions.drawer=function(el){Z.drawerId=el.dataset.id;Z.render();};
Z.actions.closeDrawer=function(){Z.drawerId=null;Z.render();};
Z.drawerHTML=function(){var p=Z.pat(Z.drawerId);if(!p)return "";var r=Z.ai?Z.ai.risk(p.id):{score:0,level:"—",factors:[]};
 var l=Z.lastScr(p.id);
 return '<button class="x" data-act="closeDrawer">✕</button><h2 style="margin:6px 0">'+p.name+'</h2><div class="sub">'+p.age+" · "+(p.city||"")+" · "+(p.phone||"")+'</div>'+
  '<div class="row" style="margin:8px 0"><span class="badge '+(p.consent?"s0":"s4")+'">KVKK '+(p.consent?"✓":"✗")+'</span><span class="badge '+(p.archived?"s2":"info")+'">'+(p.archived?Z.t("archived"):Z.t("activeF"))+"</span>"+(l?'<span class="badge s'+l.severity+'">'+(l.type==="phq9"?"PHQ ":"GAD ")+l.score+"</span>":"")+"</div>"+
  '<div class="gauge" style="--p:'+r.score+';--gc:'+(r.score>=70?"#dc2626":r.score>=40?"#d97706":"#16a34a")+';width:90px;height:90px"><b style="font-size:20px">'+r.score+'</b></div><div class="sub" style="text-align:center">'+r.level+" · "+r.factors.slice(0,2).join(" · ")+"</div>"+
  '<h3 style="margin:12px 0 6px">'+Z.t("quick")+'</h3><div class="row">'+
  (Z.can("screening.create")?'<button class="btn sm" data-act="newScr" data-id="'+p.id+'" data-type="phq9">+ PHQ-9</button>':"")+
  (Z.can("note.create")?'<button class="btn sm gh" data-act="openPat" data-id="'+p.id+'">📋</button>':"")+
  (Z.can("patient.edit")?'<button class="btn sm gh" data-act="editPat" data-id="'+p.id+'">✎</button>':"")+
  (Z.can("patient.archive")?'<button class="btn sm gh" data-act="archPat" data-id="'+p.id+'">'+(p.archived?"↺":"🗄")+"</button>":"")+
  (Z.can("patient.delete")?'<button class="btn sm red" data-act="delPat" data-id="'+p.id+'">🗑</button>':"")+"</div>"+
  '<h3 style="margin:12px 0 6px">'+Z.t("appts")+'</h3><div class="list">'+Z.apptsOf(p.id).slice(0,4).map(function(a){return '<div class="item" style="cursor:default"><div class="g"><b>'+Z.fmt(a.date)+" "+a.time+'</b><span>'+Z.t(a.status)+'</span></div>'+(a.status==="scheduled"?'<button class="btn sm gh" data-act="reschedAppt" data-id="'+a.id+'">↻</button><button class="btn sm red" data-act="cancelAppt" data-id="'+a.id+'">✕</button>':"")+"</div>";}).join("")+"</div>";};
/* ---- control bar ---- */
Z.controlBar=function(){var s=Z.session;if(!s||s.role==="pat")return "";
 return '<label>'+Z.t("density")+'<select data-ui="density"><option value="cozy"'+(Z.ui.density==="cozy"?" selected":"")+">"+Z.t("cozy")+'</option><option value="compact"'+(Z.ui.density==="compact"?" selected":"")+">"+Z.t("compact")+"</option></select></label>"+
  '<label>'+Z.t("filter")+'<select data-ui="filter"><option value="active"'+(Z.ui.filter==="active"?" selected":"")+">"+Z.t("activeF")+'</option><option value="archived"'+(Z.ui.filter==="archived"?" selected":"")+">"+Z.t("archivedF")+'</option><option value="all"'+(Z.ui.filter==="all"?" selected":"")+">"+Z.t("all")+"</option></select></label>"+
  '<label>'+Z.t("sort")+'<select data-ui="sort"><option value="name"'+(Z.ui.sort==="name"?" selected":"")+">"+Z.t("name")+'</option><option value="recent"'+(Z.ui.sort==="recent"?" selected":"")+">"+Z.t("recent")+'</option><option value="risk"'+(Z.ui.sort==="risk"?" selected":"")+">"+Z.t("risk")+"</option></select></label>"+
  '<label class="tg"><input type="checkbox" data-ui="notif"'+(Z.ui.notif?" checked":"")+"> 🔔</label>"+
  '<label class="tg"><input type="checkbox" data-ui="sound"'+(Z.ui.sound?" checked":"")+"> "+(Z.ui.sound?"🔊":"🔇")+"</label>"+
  '<label>'+Z.t("lockMin")+'<input type="number" min="1" max="60" value="'+Z.ui.lockMin+'" data-ui="lockMin" style="width:60px"></label>'+
  '<button class="act gh" data-act="undo">↺ '+Z.t("undo")+'</button><button class="act gh" data-act="resetUi">'+Z.t("reset")+'</button><button class="act" data-act="exportAll">⬇ '+Z.t("export")+"</button>";};
Z.actions.resetUi=function(){Z.ui={density:"cozy",sort:"name",filter:"active",notif:true,sound:true,lockMin:5};Z.sel={};Z.render();};
Z.actions.exportAll=function(){if(!Z.guard("report.export"))return;Z.sec.exportData();};
document.addEventListener("change",function(e){var u=e.target.dataset.ui;if(!u)return;
 if(u==="lockMin"){Z.ui.lockMin=+e.target.value||5;Z.sec.lockMin=Z.ui.lockMin;return;}
 if(u==="notif"||u==="sound"){Z.ui[u]=e.target.checked;Z.render();return;}
 Z.ui[u]=e.target.value;document.body.setAttribute("data-density",Z.ui.density);Z.render();});
Z.navExtra.push({v:"notify",i:"🔔",role:"clin",label:function(){return Z.t("notify");}});
})();
