/* Zihin router v2 — vault-aware boot, AI & security routes */
Z.state={view:"gate",pid:null};
Z.go=function(v){Z.state.view=v;Z.render();window.scrollTo(0,0);};
Z.modal=function(h){var m=document.getElementById("modal");m.innerHTML='<div class="box">'+h+"</div>";m.classList.add("on");};
Z.closeModal=function(){document.getElementById("modal").classList.remove("on");};
Z.toast=function(msg){var t=document.getElementById("toast");t.textContent=msg;t.classList.add("on");setTimeout(function(){t.classList.remove("on");},2200);};
Z.consentGate=function(cb){Z._ccb=cb;Z.modal('<h3>🔐 '+Z.t("consentT")+'</h3><p style="font-size:13px;color:var(--ink2);margin:8px 0">'+Z.t("consentBody")+'</p><div class="row" style="margin-top:12px"><button class="btn gh" data-act="consNo">'+Z.t("consentDecline")+'</button><button class="btn" data-act="consYes">'+Z.t("consentAccept")+"</button></div>");};
Z.actions.consYes=function(){var p=Z.pat(Z.session.patientId);if(p){p.consent=true;p.consentVersion="v2";Z.save();}Z.closeModal();if(Z._ccb){var f=Z._ccb;Z._ccb=null;f();}};
Z.actions.consNo=function(){Z.closeModal();};
Z.viewGate=function(){return '<div class="hero"><h1>Zihin 🧠</h1><p>'+Z.t("tag")+'</p><div class="tags"><span>'+Z.t("t1")+'</span><span>'+Z.t("t2")+'</span><span>'+Z.t("t3")+'</span><span>'+Z.t("t4")+'</span><span class="badge ai">AI</span></div></div>'+
 '<div class="card"><h2>'+Z.t("role")+'</h2><div class="row" style="margin-top:10px"><button class="btn" data-act="loginClin">🩺 '+Z.t("clin")+'</button><button class="btn gh" data-act="loginPat">🧑 '+Z.t("pat")+'</button></div><p class="disc">'+Z.t("disc")+"</p></div>";};
Z.viewPatPick=function(){return '<div class="card"><h2>'+Z.t("pat")+' (demo)</h2><div class="list" style="margin-top:8px">'+Z.db.patients.map(function(p){return '<div class="item" data-act="pickPat" data-id="'+p.id+'"><div class="av">'+p.name[0]+'</div><div class="g"><b>'+p.name+'</b><span>'+p.city+"</span></div></div>";}).join("")+"</div></div>";};
Z.header=function(){var s=Z.session;return '<span class="logo">Zihin.tr</span><span class="sp"></span>'+
 (s?'<span class="chip '+(s.role==="clin"?"on":"")+'">'+(s.role==="clin"?Z.t("clin"):Z.pat(s.patientId).name)+"</span>":"")+
 '<button class="chip" data-act="lang">'+Z.t("lang")+'</button>'+(s?'<button class="chip" data-act="logout">⎋</button>':"");};
Z.nav=function(){var s=Z.session;if(!s)return "";
 var items=s.role==="clin"?[["cdash","📊",Z.t("dash")],["cpatients","👥",Z.t("patients")],["cagenda","📅",Z.t("agenda")],["creports","📈",Z.t("reports")]]
  :[["phome","🏠",Z.t("home")],["pmood","💭",Z.t("mood")],["pex","🧘",Z.t("ex")],["prem","⏰",Z.t("rem")]];
 (Z.navExtra||[]).forEach(function(n){if(n.role===s.role)items.push([n.v,n.i,n.label()]);});
 return items.map(function(n){return '<button data-act="nav" data-v="'+n[0]+'" class="'+(Z.state.view===n[0]?"on":"")+'"><span class="i">'+n[1]+"</span>"+n[2]+"</button>";}).join("");};
Z.render=function(){
 if(Z.sec&&Z.sec.locked){document.getElementById("top").innerHTML="";document.getElementById("nav").innerHTML="";document.getElementById("main").innerHTML=Z.sec.screen();return;}
 document.getElementById("top").innerHTML=Z.header();
 var m=document.getElementById("main"),v=Z.state.view,s=Z.session;
 if(v==="gate")m.innerHTML=Z.viewGate();
 else if(v==="patpick")m.innerHTML=Z.viewPatPick();
 else if(v==="screening")m.innerHTML=Z.viewScreening();
 else if(v==="screenresult")m.innerHTML=Z.viewResult()+'<button class="btn gh" data-act="back">'+Z.t("home")+"</button>";
 else if(v==="security")m.innerHTML=Z.sec.view();
 else if(v==="ai")m.innerHTML=Z.ai.view();
 else if(v==="aichat")m.innerHTML=Z.ai.chatView();
 else if(!s)m.innerHTML=Z.viewGate();
 else if(s.role==="clin"){
  m.innerHTML=v==="cpatients"?Z.clinicPatients():v==="cpdetail"?Z.clinicPatientDetail(Z.state.pid):v==="cagenda"?Z.clinicAgenda():v==="creports"?Z.clinicReports():Z.clinicDash();
 }else{
  m.innerHTML=v==="pmood"?Z.patientMood():v==="pex"?Z.patientEx():v==="prem"?Z.patientRem():Z.patientHome();
 }
 document.getElementById("nav").innerHTML=Z.nav();
 var b=document.getElementById("pSearch");if(b)b.addEventListener("input",function(){Z.actions.pSearch(b);});
 var c=document.getElementById("chatBox");if(c)c.scrollTop=c.scrollHeight;};
Z.actions.lang=function(){Z.lang=Z.lang==="tr"?"en":"tr";document.documentElement.lang=Z.lang;Z.render();};
Z.actions.logout=function(){Z.setSession(null);Z.state.view="gate";Z.render();};
Z.actions.nav=function(el){Z.go(el.dataset.v);};
Z.actions.back=function(){var s=Z.session;if(s&&s.role==="clin")Z.go(Z.state.pid?"cpdetail":"cpatients");else Z.go("phome");};
Z.actions.loginClin=function(){Z.setSession({role:"clin",userId:"c1"});Z.go("cdash");};
Z.actions.loginPat=function(){Z.go("patpick");};
Z.actions.pickPat=function(el){Z.setSession({role:"pat",patientId:el.dataset.id});Z.go("phome");};
Z.actions.ans=function(el){Z.draft.answers[+el.dataset.i]=+el.dataset.v;Z.render();};
Z.actions.finishScr=function(){Z.finishScreening();};
document.addEventListener("click",function(e){var a=e.target.closest("[data-act]");if(!a)return;var f=Z.actions[a.dataset.act];if(f)f(a,e);});
document.getElementById("modal").addEventListener("click",function(e){if(e.target.id==="modal")Z.closeModal();});
(async function(){await Z.sec.boot();await Z.load();Z.render();})();
