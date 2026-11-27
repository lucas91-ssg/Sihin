/* Zihin router, gate, consent, nav */
Z.state={view:"gate",pid:null};
Z.go=function(v){Z.state.view=v;Z.render();window.scrollTo(0,0);};
Z.modal=function(html){var m=document.getElementById("modal");m.innerHTML='<div class="box">'+html+"</div>";m.classList.add("on");};
Z.closeModal=function(){document.getElementById("modal").classList.remove("on");};
Z.toast=function(msg){var t=document.getElementById("toast");t.textContent=msg;t.classList.add("on");setTimeout(function(){t.classList.remove("on");},2200);};
Z.consentGate=function(cb){Z._consentCb=cb;
 Z.modal('<h3>🔐 '+Z.t("consentT")+'</h3><p style="font-size:13px;color:var(--ink2);margin:8px 0">'+Z.t("consentBody")+'</p><div class="row" style="margin-top:12px"><button class="btn gh" data-act="consNo">'+Z.t("consentDecline")+'</button><button class="btn" data-act="consYes">'+Z.t("consentAccept")+"</button></div>");};
Z.actions.consYes=function(){var p=Z.pat(Z.session.patientId);if(p){p.consent=true;Z.save();}Z.closeModal();if(Z._consentCb){var f=Z._consentCb;Z._consentCb=null;f();}};
Z.actions.consNo=function(){Z.closeModal();};
Z.viewGate=function(){
 return '<div class="hero"><h1>Zihin 🧠</h1><p>'+Z.t("tag")+'</p><div class="tags"><span>'+Z.t("t1")+'</span><span>'+Z.t("t2")+'</span><span>'+Z.t("t3")+'</span><span>'+Z.t("t4")+"</span></div></div>"+
 '<div class="card"><h2>'+Z.t("role")+'</h2><div class="row" style="margin-top:10px"><button class="btn" data-act="loginClin">🩺 '+Z.t("clin")+'</button><button class="btn gh" data-act="loginPat">🧑 '+Z.t("pat")+"</button></div><p class=\"disc\">"+Z.t("disc")+"</p></div>";};
Z.viewPatPick=function(){
 return '<div class="card"><h2>'+Z.t("pat")+' (demo)</h2><div class="list" style="margin-top:8px">'+
  Z.db.patients.map(function(p){return '<div class="item" data-act="pickPat" data-id="'+p.id+'"><div class="av">'+p.name[0]+'</div><div class="g"><b>'+p.name+'</b><span>'+p.city+"</span></div></div>";}).join("")+"</div></div>";};
Z.header=function(){
 var s=Z.session;
 return '<span class="logo">Zihin<b>.tr</b></span><span class="sp"></span>'+
  (s?'<span class="chip">'+(s.role==="clin"?Z.t("clin"):Z.pat(s.patientId).name)+"</span>":"")+
  '<button class="chip" data-act="lang">'+Z.t("lang")+'</button>'+
  (s?'<button class="chip" data-act="logout">⎋</button>':"");};
Z.nav=function(){
 var s=Z.session;if(!s)return "";
 if(s.role==="clin"){return nav([["cdash","📊",Z.t("dash")],["cpatients","👥",Z.t("patients")],["cagenda","📅",Z.t("agenda")],["creports","📈",Z.t("reports")]]);}
 return nav([["phome","🏠",Z.t("home")],["pmood","💭",Z.t("mood")],["pex","🧘",Z.t("ex")],["prem","⏰",Z.t("rem")]]);
 function nav(items){return items.map(function(n){return '<button data-act="nav" data-v="'+n[0]+'" class="'+(Z.state.view===n[0]?"on":"")+'"><span class="i">'+n[1]+"</span>"+n[2]+"</button>";}).join("");}};
Z.render=function(){
 document.getElementById("top").innerHTML=Z.header();
 var m=document.getElementById("main");var v=Z.state.view;var s=Z.session;
 if(v==="gate")m.innerHTML=Z.viewGate();
 else if(v==="patpick")m.innerHTML=Z.viewPatPick();
 else if(v==="screening")m.innerHTML=Z.viewScreening();
 else if(v==="screenresult")m.innerHTML=Z.viewResult()+'<button class="btn gh" data-act="back">'+(s&&s.role==="clin"?Z.t("patients"):Z.t("home"))+"</button>";
 else if(!s)m.innerHTML=Z.viewGate();
 else if(s.role==="clin"){
  if(v==="cdash")m.innerHTML=Z.clinicDash();
  else if(v==="cpatients")m.innerHTML=Z.clinicPatients();
  else if(v==="cpdetail")m.innerHTML=Z.clinicPatientDetail(Z.state.pid);
  else if(v==="cagenda")m.innerHTML=Z.clinicAgenda();
  else if(v==="creports")m.innerHTML=Z.clinicReports();
  else m.innerHTML=Z.clinicDash();
 }else{
  if(v==="phome")m.innerHTML=Z.patientHome();
  else if(v==="pmood")m.innerHTML=Z.patientMood();
  else if(v==="pex")m.innerHTML=Z.patientEx();
  else if(v==="prem")m.innerHTML=Z.patientRem();
  else m.innerHTML=Z.patientHome();
 }
 document.getElementById("nav").innerHTML=Z.nav();
 var b=document.getElementById("pSearch");if(b)b.addEventListener("input",function(){Z.actions.pSearch(b);});};
Z.actions.lang=function(){Z.lang=Z.lang==="tr"?"en":"tr";document.documentElement.lang=Z.lang;Z.render();};
Z.actions.logout=function(){Z.setSession(null);Z.state.view="gate";Z.render();};
Z.actions.nav=function(el){Z.go(el.dataset.v);};
Z.actions.back=function(){var s=Z.session;if(s&&s.role==="clin")Z.go(Z.state.pid?"cpdetail":"cpatients");else Z.go("phome");};
Z.actions.loginClin=function(){Z.setSession({role:"clin",userId:"c1"});Z.go("cdash");};
Z.actions.loginPat=function(){Z.go("patpick");};
Z.actions.pickPat=function(el){Z.setSession({role:"pat",patientId:el.dataset.id});Z.go("phome");};
Z.actions.ans=function(el){Z.draft.answers[+el.dataset.i]=+el.dataset.v;Z.render();};
Z.actions.finishScr=function(){Z.finishScreening();};
/* global delegated click */
document.addEventListener("click",function(e){
 var a=e.target.closest("[data-act]");if(!a)return;
 var fn=Z.actions[a.dataset.act];if(fn)fn(a,e);});
document.getElementById("modal").addEventListener("click",function(e){if(e.target.id==="modal")Z.closeModal();});
/* boot */
Z.load();Z.render();
