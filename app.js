/* Zihin app v3.2 — defensive routing */
Z.state={view:"gate",pid:null};
Z.go=function(v){Z.state.view=v;Z.render();window.scrollTo(0,0);};
Z.modal=function(h){var m=document.getElementById("modal");m.innerHTML='<div class="box">'+h+"</div>";m.classList.add("on");};
Z.closeModal=function(){document.getElementById("modal").classList.remove("on");};
Z.toast=function(msg){var t=document.getElementById("toast");t.textContent=msg;t.classList.add("on");setTimeout(function(){t.classList.remove("on");},2400);};
Z.consentGate=function(cb){Z._ccb=cb;Z.modal('<h3>🔐 '+Z.t("consentT")+'</h3><p style="font-size:13px;color:var(--ink2);margin:8px 0">'+Z.t("consentBody")+'</p><div class="row" style="margin-top:12px"><button class="btn gh" data-act="consNo">'+Z.t("consentDecline")+'</button><button class="btn" data-act="consYes">'+Z.t("consentAccept")+"</button></div>");};
Z.actions.consYes=function(){var p=Z.pat(Z.session.patientId);if(p){p.consent=true;Z.save();}Z.closeModal();if(Z._ccb){var f=Z._ccb;Z._ccb=null;f();}};
Z.actions.consNo=function(){Z.closeModal();};
Z.viewGate=function(){return '<div class="hero"><h1>Zihin 🧠</h1><p>'+Z.t("tag")+'</p><div class="tags"><span>'+Z.t("t1")+'</span><span>'+Z.t("t2")+'</span><span>'+Z.t("t3")+'</span><span>'+Z.t("t4")+'</span><span class="badge ai">AI</span></div></div>'+
 '<div class="card"><h2>'+Z.t("role")+'</h2><div class="row" style="margin-top:10px"><button class="btn" data-act="loginClin">🩺 '+Z.t("clin")+'</button><button class="btn gh" data-act="loginPat">🧑 '+Z.t("patient")+'</button></div><p class="disc">'+Z.t("disc")+"</p></div>";};
Z.viewPatPick=function(){return '<div class="card"><h2>'+Z.t("patient")+'</h2><div class="list" style="margin-top:8px">'+Z.db.patients.filter(function(p){return !p.archived;}).map(function(p){return '<div class="item" data-act="pickPat" data-id="'+p.id+'"><div class="av">'+p.name[0]+'</div><div class="g"><b>'+p.name+"</b><span>"+(p.city||"")+"</span></div></div>";}).join("")+"</div></div>";};
Z.header=function(){var s=Z.session;var un=Z.ops?Z.ops.unread():0;
 return '<span class="logo">Zihin.tr</span><span class="sp"></span>'+
  (s?'<button class="chip bell" data-act="nav" data-v="notify">🔔'+(un?'<span class="dot">'+un+"</span>":"")+"</button>":"")+
  (s?'<span class="chip '+(s.role==="pat"?"":"on")+'">'+(s.name||Z.t(s.role==="pat"?"patient":s.role))+"</span>":"")+
  '<button class="chip" data-act="lang">'+Z.t("lang")+'</button>'+(s?'<button class="chip" data-act="logout">⎋</button>':"");};
Z.nav=function(){var s=Z.session;if(!s)return "";
 var items=s.role==="pat"?[["phome","🏠",Z.t("home")],["pmood","💭",Z.t("mood")],["pex","🧘",Z.t("ex")],["prem","⏰",Z.t("rem")]]
  :[["cdash","📊",Z.t("dash")],["cpatients","👥",Z.t("patients")],["cagenda","📅",Z.t("agenda")],["creports","📈",Z.t("reports")]];
 (Z.navExtra||[]).forEach(function(n){if(n.role!==(s.role==="pat"?"pat":"clin"))return;if(n.perm&&!Z.can(n.perm))return;items.push([n.v,n.i,n.label()]);});
 return items.map(function(n){return '<button data-act="nav" data-v="'+n[0]+'" class="'+(Z.state.view===n[0]?"on":"")+'"><span class="i">'+n[1]+"</span>"+n[2]+"</button>";}).join("");};
Z.render=function(){
 if(Z.sec&&Z.sec.locked){document.getElementById("top").innerHTML="";document.getElementById("ctl").innerHTML="";document.getElementById("nav").innerHTML="";document.getElementById("main").innerHTML=Z.sec.screen();document.getElementById("drawer").className="drawer";return;}
 if(Z.db&&Z.ops&&Z.ops.alerts)Z.ops.alerts();
 document.getElementById("top").innerHTML=Z.header();
 document.getElementById("ctl").innerHTML=Z.controlBar?Z.controlBar():"";
 document.body.setAttribute("data-density",Z.ui?Z.ui.density:"cozy");
 var m=document.getElementById("main"),v=Z.state.view,s=Z.session;
 try{
  if(v==="gate")m.innerHTML=Z.viewGate();
  else if(v==="loginpick")m.innerHTML=Z.loginPick();
  else if(v==="patpick")m.innerHTML=Z.viewPatPick();
  else if(v==="screening")m.innerHTML=Z.viewScreening();
  else if(v==="screenresult")m.innerHTML=Z.viewResult()+'<button class="btn gh" data-act="back">'+Z.t("home")+"</button>";
  else if(v==="notify")m.innerHTML=Z.notifyView();
  else if(v==="team")m.innerHTML=Z.teamView();
  else if(v==="security")m.innerHTML=Z.sec.view();
  else if(v==="docs")m.innerHTML=Z.docsView?Z.docsView():Z.notifyView();
  else if(v==="ai")m.innerHTML=Z.ai.view();
  else if(v==="aichat")m.innerHTML=Z.ai.chatView();
  else if(!s)m.innerHTML=Z.viewGate();
  else if(s.role!=="pat"){m.innerHTML=v==="cpatients"?Z.clinicPatients():v==="cpdetail"?Z.clinicPatientDetail(Z.state.pid):v==="cagenda"?Z.clinicAgenda():v==="creports"?Z.clinicReports():Z.clinicDash();}
  else{m.innerHTML=v==="pmood"?Z.patientMood():v==="pex"?Z.patientEx():v==="prem"?Z.patientRem():Z.patientHome();}
 }catch(err){m.innerHTML='<div class="card"><h2>⚠️</h2><p style="font-size:13px;color:var(--mut)">'+String(err&&err.message||err)+'</p><button class="btn gh" data-act="nav" data-v="cdash">↺</button></div>';}
 document.getElementById("nav").innerHTML=Z.nav();
 var d=document.getElementById("drawer");
 if(Z.drawerId&&Z.drawerHTML){d.innerHTML=Z.drawerHTML();d.className="drawer on";}else{d.className="drawer";d.innerHTML="";}
 var b=document.getElementById("pSearch");if(b)b.addEventListener("input",function(){Z.ui.q=b.value;var box=document.getElementById("pList");if(box&&Z.patientRows)box.outerHTML=Z.patientRows(Z.filteredPatients());});
 var c=document.getElementById("chatBox");if(c)c.scrollTop=c.scrollHeight;};
Z.actions.lang=function(){Z.lang=Z.lang==="tr"?"en":"tr";document.documentElement.lang=Z.lang;Z.render();};
Z.actions.logout=function(){Z.setSession(null);Z.state.view="gate";Z.drawerId=null;Z.render();};
Z.actions.nav=function(el){Z.drawerId=null;Z.go(el.dataset.v);};
Z.actions.back=function(){var s=Z.session;if(s&&s.role!=="pat")Z.go(Z.state.pid?"cpdetail":"cpatients");else Z.go("phome");};
Z.actions.loginClin=function(){Z.go("loginpick");};
Z.actions.loginPat=function(){Z.go("patpick");};
Z.actions.pickPat=function(el){Z.setSession({role:"pat",patientId:el.dataset.id});Z.go("phome");};
Z.actions.ans=function(el){Z.draft.answers[+el.dataset.i]=+el.dataset.v;Z.render();};
Z.actions.finishScr=function(){Z.finishScreening();};
document.addEventListener("click",function(e){var a=e.target.closest("[data-act]");if(!a)return;var f=Z.actions[a.dataset.act];if(f)f(a,e);});
document.getElementById("modal").addEventListener("click",function(e){if(e.target.id==="modal")Z.closeModal();});
(async function(){await Z.sec.boot();await Z.load();
 if(Z.db){Z.db.team=Z.db.team||[{id:"u1",name:"Lucas Guzmán",role:"owner",active:true},{id:"u2",name:"Dr. Elif Yılmaz",role:"admin",active:true},{id:"u3",name:"Hemşire Aylin",role:"nurse",active:true},{id:"u4",name:"Resepsiyon Burak",role:"reception",active:true},{id:"u5",name:"Denetçi Selin",role:"auditor",active:true}];
  Z.db.notifications=Z.db.notifications||[];Z.db.savedViews=Z.db.savedViews||[];Z.db.patientOrder=Z.db.patientOrder||[];Z.db.invite=Z.db.invite||"ZHN-2026";Z.save();}
 Z.render();})();
