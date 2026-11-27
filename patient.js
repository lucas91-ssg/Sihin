/* Zihin patient portal: screenings, mood, exercises, reminders */
Z.patientHome=function(){
 var pid=Z.session.patientId;var mine=Z.scrOf(pid).slice().reverse();
 return '<div class="hero"><h1>Merhaba 👋</h1><p>'+Z.t("heroS")+'</p></div>'+
 '<div class="card"><div class="row"><button class="btn" data-act="pScr" data-type="phq9">'+Z.t("startPhq")+'</button><button class="btn gh" data-act="pScr" data-type="gad7">'+Z.t("startGad")+"</button></div></div>"+
 '<div class="card"><h2>'+Z.t("myScr")+'</h2><div class="list" style="margin-top:8px">'+
  (mine.map(function(s){return '<div class="item" style="cursor:default"><div class="g"><b>'+(s.type==="phq9"?"PHQ-9":"GAD-7")+" · "+Z.fmt(s.date)+'</b></div><span class="badge s'+s.severity+'">'+s.score+"</span>"+(s.crisis?'<span class="badge crisis">⚠</span>':"")+"</div>";}).join("")||'<div class="empty"><span class="e">📋</span>'+Z.t("noScr")+"</div>")+"</div></div>";};
Z.patientMood=function(){
 var pid=Z.session.patientId;var m=Z.moodOf(pid);
 return '<div class="card"><h2>'+Z.t("mood")+'</h2><div class="sub">'+Z.t("myMood")+'</div>'+
  '<div class="row" style="margin-bottom:8px">'+[1,2,3,4,5].map(function(v){return '<button class="chip'+(Z._mood===v?" on":"")+'" data-act="moodPick" data-v="'+v+'">'+["😞","😕","😐","🙂","😄"][v-1]+"</button>";}).join("")+"</div>"+
  '<input id="mNote" placeholder="'+Z.t("moodNote")+'"><button class="btn" style="margin-top:8px" data-act="moodSave">'+Z.t("saveMood")+"</button></div>"+
  '<div class="card"><h2>'+Z.t("trend")+'</h2>'+Z.moodChart(m)+"</div>"+
  '<div class="list">'+m.map(function(x){return '<div class="item" style="cursor:default"><div class="av">'+["😞","😕","😐","🙂","😄"][x.mood-1]+'</div><div class="g"><b>'+Z.fmt(x.date)+'</b><span>'+x.note+"</span></div></div>";}).join("")+"</div>";};
Z.moodChart=function(list){if(!list.length)return '<div class="empty">—</div>';
 var w=300,h=110,p=14;var arr=list.slice().reverse();
 var pts=arr.map(function(m,i){return [p+i*((w-2*p)/Math.max(1,arr.length-1)),h-p-((m.mood-1)/4)*(h-2*p)];});
 var line=pts.map(function(pt,i){return (i?"L":"M")+pt[0].toFixed(1)+","+pt[1].toFixed(1);}).join(" ");
 return '<svg class="chart" viewBox="0 0 '+w+" "+h+'"><path d="'+line+'" fill="none" stroke="#14b8a6" stroke-width="2.5"/>'+pts.map(function(pt){return '<circle cx="'+pt[0]+'" cy="'+pt[1]+'" r="4" fill="#14b8a6"/>';}).join("")+"</svg>";};
Z.patientEx=function(){
 return '<div class="card"><h2>🫁 '+Z.t("breath")+'</h2><div class="sub">'+Z.EX.breath[Z.lang]+'</div><div class="breath" id="brCircle">—</div><div class="row"><button class="btn" data-act="brStart">'+Z.t("breathStart")+'</button><button class="btn gh" data-act="brStop">'+Z.t("breathStop")+"</button></div></div>"+
 '<div class="card"><h2>🌍 '+Z.t("ground")+'</h2><div class="list" style="margin-top:8px">'+Z.EX.ground[Z.lang].map(function(g,i){return '<label style="display:flex;gap:8px;align-items:center;font-size:13px"><input type="checkbox" style="width:auto"><b>'+(i+1)+".</b> "+g+"</label>";}).join("")+"</div></div>"+
 '<div class="card"><h2>📚 '+Z.t("psycho")+'</h2><div class="list" style="margin-top:8px">'+Z.EX.psycho[Z.lang].map(function(x){return '<div class="item" style="cursor:default"><div class="g"><b>'+x[0]+'</b><span>'+x[1]+"</span></div></div>";}).join("")+"</div></div>";};
Z.patientRem=function(){
 var pid=Z.session.patientId;
 return '<div class="card"><h2>'+Z.t("rem")+'</h2><div class="row" style="margin-top:8px"><input id="rText" placeholder="'+Z.t("remText")+'" style="flex:1"><input id="rTime" type="time" style="width:110px"><button class="btn sm" data-act="remAdd">+</button></div></div>'+
  '<div class="list">'+Z.remsOf(pid).map(function(r){return '<div class="item" style="cursor:default"><div class="av">⏰</div><div class="g"><b>'+r.text+'</b><span>'+r.time+'</span></div><button class="btn sm gh" data-act="remDel" data-id="'+r.id+'">✕</button></div>";}).join("")||'<div class="empty"><span class="e">⏰</span>'+Z.t("noRem")+"</div>")+"</div>";};
/* patient actions */
Z.actions.pScr=function(el){var pid=Z.session.patientId;var p=Z.pat(pid);
 if(!p.consent){Z.consentGate(function(){Z.startScreening(pid,el.dataset.type);});return;}
 Z.startScreening(pid,el.dataset.type);};
Z.actions.moodPick=function(el){Z._mood=+el.dataset.v;Z.go("pmood");};
Z.actions.moodSave=function(){if(!Z._mood)return;Z.db.mood.push({id:Z.uid("m"),patientId:Z.session.patientId,date:new Date().toISOString().slice(0,10),mood:Z._mood,note:document.getElementById("mNote").value});Z._mood=null;Z.save();Z.toast(Z.t("saved"));Z.go("pmood");};
Z.actions.remAdd=function(){var t=document.getElementById("rText").value.trim();if(!t)return;Z.db.reminders.push({id:Z.uid("r"),patientId:Z.session.patientId,text:t,time:document.getElementById("rTime").value||"09:00"});Z.save();Z.go("prem");};
Z.actions.remDel=function(el){Z.db.reminders=Z.db.reminders.filter(function(r){return r.id!==el.dataset.id;});Z.save();Z.go("prem");};
/* breathing */
Z._br=null;
Z.actions.brStart=function(){var c=document.getElementById("brCircle");if(!c||Z._br)return;var phases=[[Z.t("in_"),4,1.25],[Z.t("hold"),7,1.25],[Z.t("out"),8,0.8]];var i=0;
 function step(){var ph=phases[i%3];c.textContent=ph[0];c.style.transform="scale("+ph[2]+")";Z._br=setTimeout(function(){i++;step();},ph[1]*1000);}
 step();};
Z.actions.brStop=function(){clearTimeout(Z._br);Z._br=null;var c=document.getElementById("brCircle");if(c){c.textContent="—";c.style.transform="scale(1)";}};
