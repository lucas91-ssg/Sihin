/* Zihin Clinic v2 — full workspace: CRUD, search/filter/sort, bulk, drag, saved views, drawer */
Z.clinicDash=function(){
 var pats=Z.db.patients.filter(function(p){return !p.archived;});var scrs=Z.db.screenings;
 var crisis=scrs.filter(function(s){return s.crisis;}).length;
 var month=scrs.filter(function(s){return s.date>=Z.daysAgo(30);}).length;
 return '<div class="hero"><h1>'+Z.t("heroT")+'</h1><p>'+Z.t("heroS")+'</p><div class="tags"><span>'+Z.t("t1")+'</span><span>'+Z.t("t2")+'</span><span>'+Z.t("t3")+'</span><span>'+Z.t("t4")+'</span><span class="badge ai">AI</span></div></div>'+
 '<div class="kpis">'+kpi(pats.length,Z.t("patients"),"#0d9488")+kpi(month,Z.t("scrN")+" 30g","#2dd4bf")+kpi(crisis,Z.t("crisisN"),"#dc2626")+kpi(Z.db.appointments.filter(function(a){return a.status==="scheduled";}).length,Z.t("agenda"),"#d97706")+kpi((Z.db.notifications||[]).filter(function(n){return !n.read;}).length,Z.t("notify"),"#7c6cf0")+"</div>"+
 '<div class="card"><h2>'+Z.t("alerts")+'</h2><div class="list">'+(Z.db.notifications||[]).filter(function(n){return !n.read;}).slice(0,4).map(function(n){return '<div class="notif unread"><span class="ic">'+n.icon+'</span><div style="flex:1"><b style="font-size:13px">'+n.msg+"</b></div></div>";}).join("")||'<div class="empty">—</div>'+"</div></div>"+
 '<div class="card"><h2>'+Z.t("patients")+'</h2>'+Z.patientRows(pats.slice(0,5))+"</div>";
 function kpi(v,l,c){return '<div class="kpi" style="--kc:'+c+'"><b>'+v+"</b><span>"+l+"</span></div>";}};
Z.patientRows=function(list){
 if(!list.length)return '<div class="empty"><span class="e">👥</span>'+Z.t("noPat")+"</div>";
 return '<div class="list" id="pList">'+list.map(function(p){var l=Z.lastScr(p.id);
  return '<div class="item" draggable="true" data-drag="'+p.id+'"><span class="drag" title="'+Z.t("drag")+'">⠿</span><input type="checkbox" style="width:auto" data-act="sel" data-id="'+p.id+'"'+(Z.sel[p.id]?" checked":"")+'><div class="av" data-act="drawer" data-id="'+p.id+'">'+p.name[0]+'</div><div class="g" data-act="openPat" data-id="'+p.id+'"><b>'+p.name+(p.archived?' <span class="badge s2">'+Z.t("archived")+"</span>":"")+'</b><span>'+p.age+" · "+(p.city||"")+"</span></div><div class=\"r\">"+
   (l?'<span class="badge s'+l.severity+'">'+(l.type==="phq9"?"PHQ ":"GAD ")+l.score+"</span>":'<span class="badge info">'+Z.t("noScr")+"</span>")+
   (l&&l.crisis?' <span class="badge crisis">⚠</span>':"")+"</div>"+
   '<button class="btn sm gh" data-act="drawer" data-id="'+p.id+'">⋯</button></div>';}).join("")+"</div>";};
Z.filteredPatients=function(){
 var q=(Z.ui.q||"").toLowerCase();
 var list=Z.db.patients.filter(function(p){
  if(Z.ui.filter==="active"&&p.archived)return false;
  if(Z.ui.filter==="archived"&&!p.archived)return false;
  return !q||p.name.toLowerCase().indexOf(q)>=0||(p.city||"").toLowerCase().indexOf(q)>=0;});
 var order=Z.db.patientOrder||[];
 if(Z.ui.sort==="name")list.sort(function(a,b){return a.name.localeCompare(b.name);});
 if(Z.ui.sort==="recent")list.sort(function(a,b){var la=Z.lastScr(a.id),lb=Z.lastScr(b.id);return (lb?lb.date:"")<(la?la.date:"")?-1:1;});
 if(Z.ui.sort==="risk")list.sort(function(a,b){return (Z.ai?Z.ai.risk(b.id).score:0)-(Z.ai?Z.ai.risk(a.id).score:0);});
 if(Z.ui.sort==="name"&&order.length)list.sort(function(a,b){var ia=order.indexOf(a.id),ib=order.indexOf(b.id);return (ia<0?999:ia)-(ib<0?999:ib);});
 return list;};
Z.clinicPatients=function(){
 var list=Z.filteredPatients();var selN=Object.keys(Z.sel).filter(function(k){return Z.sel[k];}).length;
 var sv=Z.db.savedViews||[];
 return '<div class="card"><div class="row"><input id="pSearch" placeholder="'+Z.t("search")+'" value="'+(Z.ui.q||"")+'" style="flex:1">'+
  (Z.can("patient.create")?'<button class="btn sm" data-act="addPat">+ '+Z.t("addPatient")+"</button>":"")+"</div>"+
  '<div class="row" style="margin-top:8px"><select data-act="applyView" style="flex:1"><option value="">'+Z.t("savedViews")+"</option>"+sv.map(function(v){return '<option value="'+v.id+'">'+v.name+"</option>";}).join("")+'</select><button class="btn sm gh" data-act="saveView">💾</button>'+
  sv.map(function(v){return '<button class="btn sm red" data-act="delView" data-id="'+v.id+'">✕</button>';}).join("")+"</div></div>"+
  (selN?'<div class="bulkbar"><b>'+selN+" "+Z.t("bulk")+'</b>'+(Z.can("patient.archive")?'<button class="btn sm gh" data-act="bulkArchive">🗄 '+Z.t("archive")+"</button>":"")+(Z.can("patient.delete")?'<button class="btn sm red" data-act="bulkDelete">🗑 '+Z.t("delete")+"</button>":"")+'<button class="btn sm gh" data-act="bulkExport">⬇ '+Z.t("exportSel")+'</button><button class="btn sm gh" data-act="bulkClear">'+Z.t("clearSel")+"</button></div>":"")+
  Z.patientRows(list);};
Z.clinicPatientDetail=function(id){
 var p=Z.pat(id);if(!p)return "";
 var phq=Z.scrOf(id,"phq9"),gad=Z.scrOf(id,"gad7");
 var h='<div class="card"><div class="row" style="align-items:center"><div class="item" style="flex:1;border:none;padding:0;cursor:default"><div class="av">'+p.name[0]+'</div><div class="g"><b>'+p.name+'</b><span>'+p.age+" · "+(p.gender||"")+" · "+(p.city||"")+" · "+(p.phone||"")+"</span></div></div>"+
  '<span class="badge '+(p.consent?"s0":"s4")+'">KVKK '+(p.consent?"✓":"✗")+"</span>"+
  '<div class="row">'+(Z.can("patient.edit")?'<button class="btn sm gh" data-act="editPat" data-id="'+id+'">✎</button>':"")+(Z.can("patient.archive")?'<button class="btn sm gh" data-act="archPat" data-id="'+id+'">'+(p.archived?"↺":"🗄")+"</button>":"")+(Z.can("patient.delete")?'<button class="btn sm red" data-act="delPat" data-id="'+id+'">🗑</button>':"")+"</div></div></div>";
 h+='<div class="two"><div class="card"><h2>'+Z.t("trend")+'</h2>'+Z.trendSVG(phq)+"</div><div class="card"><h2>GAD-7</h2>"+Z.trendSVG(gad,21)+"</div></div>";
 h+='<div class="card"><div class="row">'+(Z.can("screening.create")?'<button class="btn sm" data-act="newScr" data-id="'+id+'" data-type="phq9">+ PHQ-9</button><button class="btn sm gh" data-act="newScr" data-id="'+id+'" data-type="gad7">+ GAD-7</button>':"")+"</div>"+
  '<table style="margin-top:10px"><tr><th>'+Z.t("date")+'</th><th>Tür</th><th>'+Z.t("score")+'</th><th>'+Z.t("severity")+'</th></tr>'+
  Z.scrOf(id).slice().reverse().map(function(s){return "<tr><td>"+Z.fmt(s.date)+"</td><td>"+(s.type==="phq9"?"PHQ-9":"GAD-7")+'</td><td><b>'+s.score+'</b></td><td><span class="badge s'+s.severity+'">'+Z.sevLabel(s.type,s.severity)+"</span>"+(s.crisis?' <span class="badge crisis">⚠</span>':"")+"</td></tr>";}).join("")+"</table></div>";
 h+='<div class="card"><h2>'+Z.t("notes")+'</h2><div class="list" style="margin:8px 0">'+
  Z.notesOf(id).map(function(n){return '<div class="item" style="cursor:default"><div class="g"><b>'+(n.type==="session"?Z.t("session"):Z.t("clinical"))+" · "+Z.fmt(n.date)+'</b><span style="color:var(--ink2)">'+n.text+"</span></div>"+(Z.can("note.delete")?'<button class="btn sm red" data-act="delNote" data-id="'+n.id+'">🗑</button>':"")+"</div>";}).join("")||'<div class="empty">—</div>'+"</div>"+
  (Z.can("note.create")?'<div class="row"><select id="nType" style="flex:1"><option value="session">'+Z.t("session")+'</option><option value="clinical">'+Z.t("clinical")+'</option></select><button class="btn sm" data-act="addNote" data-id="'+id+'">+ '+Z.t("addNote")+'</button></div><textarea id="nText" rows="2" style="margin-top:8px"></textarea>':"")+"</div>";
 h+='<div class="card"><h2>'+Z.t("appts")+'</h2><div class="list" style="margin:8px 0">'+
  Z.apptsOf(id).map(function(a){return '<div class="item" style="cursor:default"><div class="g"><b>'+Z.fmt(a.date)+" "+a.time+'</b><span>'+Z.t(a.type)+"</span></div><span class=\"badge "+(a.status==="done"?"s0":a.status==="cancelled"?"s4":"info")+'">'+Z.t(a.status)+"</span>"+(a.status==="scheduled"?'<button class="btn sm gh" data-act="reschedAppt" data-id="'+a.id+'">↻</button><button class="btn sm red" data-act="cancelAppt" data-id="'+a.id+'">✕</button>':"")+"</div>";}).join("")||'<div class="empty">—</div>'+"</div>"+
  (Z.can("appt.create")?'<button class="btn sm gh" data-act="addAppt" data-id="'+id+'">+ '+Z.t("addAppt")+"</button>":"")+"</div>";
 return h;};
Z.trendSVG=function(list,max){max=max||27;if(!list.length)return '<div class="empty">—</div>';
 var w=300,h=120,p=14;var pts=list.map(function(s,i){return [p+i*((w-2*p)/Math.max(1,list.length-1)),h-p-(s.score/max)*(h-2*p)];});
 var line=pts.map(function(pt,i){return (i?"L":"M")+pt[0].toFixed(1)+","+pt[1].toFixed(1);}).join(" ");
 return '<svg class="chart" viewBox="0 0 '+w+" "+h+'"><path d="'+line+'" fill="none" stroke="#0d9488" stroke-width="2.5"/>'+pts.map(function(pt,i){return '<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="4" fill="'+(list[i].crisis?"#dc2626":"#0d9488")+'"><title>'+list[i].score+"</title></circle>";}).join("")+"</svg>";};
Z.clinicAgenda=function(){var rows=Z.db.appointments.slice().sort(function(a,b){return a.date<b.date?-1:1;});
 return '<div class="card"><h2>'+Z.t("agenda")+'</h2><table><tr><th>'+Z.t("date")+'</th><th>'+Z.t("patients")+'</th><th>'+Z.t("type")+'</th><th>'+Z.t("status")+'</th><th></th></tr>'+
  rows.map(function(a){var p=Z.pat(a.patientId);return "<tr><td>"+Z.fmt(a.date)+" "+a.time+"</td><td>"+(p?p.name:"?")+"</td><td>"+Z.t(a.type)+"</td><td>"+Z.t(a.status)+"</td><td>"+(a.status==="scheduled"?'<button class="btn sm" data-act="doneAppt" data-id="'+a.id+'">✓</button> <button class="btn sm gh" data-act="reschedAppt" data-id="'+a.id+'">↻</button> <button class="btn sm red" data-act="cancelAppt" data-id="'+a.id+'">✕</button>':"")+"</td></tr>";}).join("")+"</table></div>";};
Z.clinicReports=function(){
 var phqBy={};Z.db.screenings.filter(function(s){return s.type==="phq9";}).forEach(function(s){(phqBy[s.patientId]=phqBy[s.patientId]||[]).push(s);});
 var ids=Object.keys(phqBy);var base=[],last=[],resp=0,remis=0;
 ids.forEach(function(id){var a=phqBy[id];base.push(a[0].score);last.push(a[a.length-1].score);if(a[0].score-a[a.length-1].score>=5)resp++;if(a[a.length-1].score<5)remis++;});
 var avg=function(x){return x.length?(x.reduce(function(a,b){return a+b;},0)/x.length).toFixed(1):"—";};
 var crisis=Z.db.screenings.filter(function(s){return s.crisis;}).length;
 return '<div class="card"><h2>'+Z.t("repT")+'</h2><div class="sub">'+Z.t("repSub")+'</div><div class="kpis">'+
  kpi(avg(base),Z.t("basePhq"),"#d97706")+kpi(avg(last),Z.t("lastPhq"),"#0d9488")+kpi(ids.length?Math.round(resp/ids.length*100)+"%":"—",Z.t("resp"),"#2dd4bf")+kpi(ids.length?Math.round(remis/ids.length*100)+"%":"—",Z.t("remis"),"#16a34a")+kpi(crisis,Z.t("crisisN"),"#dc2626")+kpi(Z.db.screenings.length,Z.t("scrN"),"#0b6e66")+"</div>"+
  (Z.can("report.export")?'<button class="btn gh" data-act="exportCsv">⬇ '+Z.t("export")+"</button>":"")+"</div>";
 function kpi(v,l,c){return '<div class="kpi" style="--kc:'+c+'"><b>'+v+"</b><span>"+l+"</span></div>";}};
Z.exportCsv=function(){var rows=[["date","type","score","severity","crisis"]].concat(Z.db.screenings.map(function(s){return [s.date,s.type,s.score,s.severity,s.crisis?1:0];}));
 var a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.map(function(r){return r.join(",");}).join("\n")],{type:"text/csv"}));a.download="zihin-report.csv";a.click();};
/* actions */
Z.actions.openPat=function(el){Z.state.pid=el.dataset.id;Z.drawerId=null;Z.go("cpdetail");};
Z.actions.newScr=function(el){if(!Z.guard("screening.create"))return;Z.startScreening(el.dataset.id,el.dataset.type);};
Z.actions.addPat=function(){if(!Z.guard("patient.create"))return;Z.modal('<h3>'+Z.t("addPatient")+'</h3><label class="f">'+Z.t("name")+'</label><input id="fName"><label class="f">'+Z.t("age")+'</label><input id="fAge" type="number"><label class="f">'+Z.t("city")+'</label><input id="fCity"><label class="f">'+Z.t("phone")+'</label><input id="fPhone"><label style="display:flex;gap:8px;font-size:12px;margin-top:10px"><input type="checkbox" id="fConsent" style="width:auto"> KVKK</label><button class="btn" style="margin-top:12px" data-act="savePat">'+Z.t("save")+"</button>");};
Z.actions.savePat=function(){var n=document.getElementById("fName").value.trim();if(!n)return;
 Z.db.patients.push({id:Z.uid("p"),name:n,age:+document.getElementById("fAge").value||0,gender:"",city:document.getElementById("fCity").value,phone:document.getElementById("fPhone").value,consent:document.getElementById("fConsent").checked,archived:false,createdAt:new Date().toISOString().slice(0,10),clinicianId:"c1"});
 Z.save();Z.sec.log("patient_add",n);Z.closeModal();Z.toast(Z.t("saved"));Z.go("cpatients");};
Z.actions.addNote=function(el){if(!Z.guard("note.create"))return;var t=document.getElementById("nText").value.trim();if(!t)return;
 Z.db.notes.push({id:Z.uid("n"),patientId:el.dataset.id,date:new Date().toISOString().slice(0,10),type:document.getElementById("nType").value,text:t});Z.save();Z.toast(Z.t("saved"));Z.go("cpdetail");};
Z.actions.addAppt=function(el){if(!Z.guard("appt.create"))return;Z.modal('<h3>'+Z.t("addAppt")+'</h3><label class="f">'+Z.t("date")+'</label><input id="aDate" type="date"><label class="f">'+Z.t("time")+'</label><input id="aTime" type="time"><label class="f">'+Z.t("type")+'</label><select id="aType"><option value="initial">'+Z.t("initial")+'</option><option value="followup">'+Z.t("followup")+'</option><option value="therapy">'+Z.t("therapy")+'</option></select><button class="btn" style="margin-top:12px" data-act="saveAppt" data-id="'+el.dataset.id+'">'+Z.t("save")+"</button>");};
Z.actions.saveAppt=function(el){Z.db.appointments.push({id:Z.uid("a"),patientId:el.dataset.id,date:document.getElementById("aDate").value||Z.daysAgo(0),time:document.getElementById("aTime").value||"10:00",type:document.getElementById("aType").value,status:"scheduled",note:""});Z.save();Z.closeModal();Z.toast(Z.t("saved"));Z.go("cpdetail");};
Z.actions.doneAppt=function(el){var a=Z.db.appointments.find(function(x){return x.id===el.dataset.id;});if(a){a.status="done";Z.save();Z.go("cagenda");}};
Z.actions.exportCsv=Z.exportCsv;
Z.actions.pSearch=function(el){Z.ui.q=el.value;var list=Z.filteredPatients();var box=document.getElementById("pList");if(box)box.outerHTML=Z.patientRows(list);};
/* drag reorder */
(function(){var dragId=null;
 document.addEventListener("dragstart",function(e){var it=e.target.closest("[data-drag]");if(!it)return;dragId=it.dataset.drag;it.classList.add("dragging");e.dataTransfer.effectAllowed="move";});
 document.addEventListener("dragend",function(e){var it=e.target.closest("[data-drag]");if(it)it.classList.remove("dragging");document.querySelectorAll(".dragover").forEach(function(x){x.classList.remove("dragover");});});
 document.addEventListener("dragover",function(e){var it=e.target.closest("[data-drag]");if(!it||!dragId)return;e.preventDefault();it.classList.add("dragover");});
 document.addEventListener("drop",function(e){var it=e.target.closest("[data-drag]");if(!it||!dragId)return;e.preventDefault();
  var ids=Z.filteredPatients().map(function(p){return p.id;});var from=ids.indexOf(dragId),to=ids.indexOf(it.dataset.drag);
  if(from<0||to<0)return;ids.splice(to,0,ids.splice(from,1)[0]);Z.db.patientOrder=ids;Z.save();dragId=null;Z.render();});
})();
