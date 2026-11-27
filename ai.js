/* Zihin AI — explainable risk, clinical draft summary, safe companion */
(function(){
var S_TR={crisis:["kendime zarar","kendimi öldür","intihar","ölmek istiy","yaşamak istemiy","canıma kıy"],
 crisisEn:["suicide","kill myself","self harm","end my life","want to die","hurt myself"],
 sleep:["uyku","uyuyam","insomnia"],sleepEn:["sleep","insomnia","can't sleep"],
 anx:["kayg","panik","endişe","nefes alam"],anxEn:["anxiety","panic","worry","can't breathe"],
 sad:["üzgün","mutsuz","depres","ağlı","yalnız"],sadEn:["sad","down","depressed","cry","lonely"],
 mot:["isteksiz","zevk alm","enerji yok","yorgun"],motEn:["no motivation","no energy","tired","anhedonia"]};
Z.ai={};
Z.ai.risk=function(pid){
 var s=Z.scrOf(pid,"phq9");var f=[];var score=10;
 var last=s[s.length-1],first=s[0];
 if(last&&last.answers&&last.answers[8]>0){score+=40;f.push(Z.lang==="tr"?"PHQ-9 madde 9 pozitif (kendine zarar)":"PHQ-9 item 9 positive (self-harm)");}
 if(last){score+=last.severity*8;f.push((Z.lang==="tr"?"Son PHQ-9 şiddeti: ":"Latest PHQ-9 severity: ")+Z.sevLabel("phq9",last.severity));}
 if(first&&last&&last.score>first.score){score+=10;f.push(Z.lang==="tr"?"Skorlar yükseliyor":"Scores worsening");}
 if(first&&last&&first.score-last.score>=5){score-=8;f.push(Z.lang==="tr"?"Yanıt var (≥5 puan düşüş)":"Response (≥5 pt drop)");}
 var g=Z.scrOf(pid,"gad7");var gl=g[g.length-1];if(gl){score+=gl.severity*5;f.push((Z.lang==="tr"?"GAD-7: ":"GAD-7: ")+gl.score);}
 var m=Z.moodOf(pid).slice(0,5);if(m.length){var avg=m.reduce(function(a,b){return a+b.mood;},0)/m.length;if(avg<2.5){score+=10;f.push(Z.lang==="tr"?"Duygu günlüğü düşük":"Low mood journal");}}
 score=Math.max(0,Math.min(100,score));
 var level=score>=70?(Z.lang==="tr"?"YÜKSEK":"HIGH"):score>=40?(Z.lang==="tr"?"ORTA":"MODERATE"):(Z.lang==="tr"?"DÜŞÜK":"LOW");
 return {score:score,level:level,factors:f};};
Z.ai.summary=function(pid){
 var s=Z.scrOf(pid,"phq9");var r=Z.ai.risk(pid);var p=Z.pat(pid);
 if(!s.length)return Z.lang==="tr"?"Henüz tarama yok.":"No screenings yet.";
 var b=s[0].score,l=s[s.length-1].score,d=b-l;
 var tr=Z.lang==="tr";
 return (tr? p.name+" için klinik özet taslağı: Başlangıç PHQ-9 "+b+" ("+Z.sevLabel("phq9",s[0].severity)+"), güncel "+l+" ("+Z.sevLabel("phq9",s[s.length-1].severity)+"). "
 +(d>=5?"Belirgin iyileşme ("+d+" puan) gözleniyor; mevcut plan sürdürülebilir.":d<=-5?"Kötüleşme ("+(-d)+" puan) gözleniyor; tedavi planının gözden geçirilmesi önerilir.":"Değişim sınırlı; izlem sıklığı artırılabilir.")
 +" Bileşik risk skoru "+r.score+"/100 ("+r.level+"). ":"Clinical draft for "+p.name+": baseline PHQ-9 "+b+", latest "+l+". "
 +(d>=5?"Meaningful improvement ("+d+" pts); current plan may continue.":d<=-5?"Worsening ("+(-d)+" pts); review treatment plan.":"Limited change; consider closer monitoring.")
 +"Composite risk "+r.score+"/100 ("+r.level+"). ")
 +(tr?"Bu metin bir taslaktır; klinik karar hekimindir.":"This is a draft; clinical judgment rests with the clinician.");};
Z.ai.reply=function(txt){
 var t=txt.toLowerCase();var tr=Z.lang==="tr";
 function has(arr){return arr.some(function(k){return t.indexOf(k)>=0;});}
 if(has(S_TR.crisis)||has(S_TR.crisisEn)){setTimeout(Z.showCrisis,200);return tr?"Bu söylediklerin çok önemli ve yalnız değilsin. Şu an güvenlik protokolünü açıyorum; lütfen 112'yi ara veya yanındaki birinden destek iste. Ben bir yapay zekâyım ve acil durumda yardımcı olamam.","What you're sharing matters and you are not alone. I'm opening the safety protocol now; please call 112 or reach someone near you. I'm an AI and can't help in an emergency.";}
 if(has(S_TR.sleep)||has(S_TR.sleepEn))return tr?"Uyku zorluğu ruh sağlığını doğrudan etkiler. Bu gece için küçük bir hedef koyalım: ekranları 30 dk erken bırak ve 4-7-8 nefes egzersizini deneyelim mi? Egzersizler sekmesinde seni bekliyor.","Sleep difficulty directly affects mood. Let's set a tiny goal tonight: screens off 30 min earlier, then try the 4-7-8 breathing in the Exercises tab.";
 if(has(S_TR.anx)||has(S_TR.anxEn))return tr?"Kaygı bir alarm sistemidir; tehlike geçince söner. Şu an bedeni yavaşlatmak işe yarar: 5-4-3-2-1 topraklama tekniğini birlikte yapalım mı?","Anxiety is an alarm system; it fades once the threat passes. Slowing the body helps now — shall we do the 5-4-3-2-1 grounding together?";
 if(has(S_TR.sad)||has(S_TR.sadEn))return tr?"Bu duyguyu duyman anlaşılır ve geçici değilmiş gibi hissettirse de öyle. Bugün seni biraz olsun iyi hissettiren tek bir şey oldu mu? Onu duygu günlüğüne yazmak iyileşmeyi görünür kılar.","It makes sense you feel this way, and though it feels permanent, it isn't. Was there one small thing today that felt even slightly okay? Logging it makes progress visible.";
 if(has(S_TR.mot)||has(S_TR.motEn))return tr?"İsteksizlik depresyonun çekirdek belirtisidir, tembellik değil. Davranışsal aktivasyonla başlayalım: 10 dakikalık bir yürüyüş gibi çok küçük bir eylem seç.","Loss of drive is a core symptom, not laziness. Let's start behavioral activation: pick one tiny action, like a 10-minute walk.";
 if(t.indexOf("merhaba")>=0||t.indexOf("hello")>=0||t.indexOf("hi")>=0)return tr?"Merhaba 🌿 Ben Zihin destek asistanıyım; tanı koymam, ama yanında dururum. Bugün nasılsın?","Hello 🌿 I'm Zihin's support assistant; I don't diagnose, but I'm here. How are you today?";
 if(t.indexOf("teşekkür")>=0||t.indexOf("thanks")>=0)return tr?"Rica ederim. İhtiyacın olursa buradayım; acil bir durumda 112'yi unutma.","You're welcome. I'm here if you need me; remember 112 in an emergency.";
 return tr?"Seni duyuyorum ve bu his gerçek. Biraz daha açar mısın — bu durum ne zamandır böyle? Gerekirse klinisyeninle paylaşman için not alabilirim.","I hear you, and that feeling is real. Can you tell me a bit more — how long has this been going on? I can note it for your clinician if you wish.";};
Z.ai.view=function(){
 var rows=Z.db.patients.map(function(p){return {p:p,r:Z.ai.risk(p.id)};}).sort(function(a,b){return b.r.score-a.r.score;});
 return '<div class="card"><h2>🤖 '+ (Z.lang==="tr"?"AI Klinik İçgörüler":"AI Clinical Insights")+'</h2><div class="sub">'+(Z.lang==="tr"?"Açıklanabilir risk sıralaması — karar hekime aittir.":"Explainable risk ranking — decision rests with the clinician.")+'</div></div>'+
  '<div class="list">'+rows.map(function(x){var c=x.r.score>=70?"#dc2626":x.r.score>=40?"#d97706":"#16a34a";
   return '<div class="item" data-act="openPat" data-id="'+x.p.id+'"><div class="gauge" style="--p:'+x.r.score+';--gc:'+c+';width:52px;height:52px"><b style="font-size:14px">'+x.r.score+'</b></div><div class="g"><b>'+x.p.name+'</b><span>'+x.r.level+" · "+x.r.factors.slice(0,2).join(" · ")+'</span></div><span class="badge '+(x.r.score>=70?"crisis":"info")+'">'+x.r.level+"</span></div>";}).join("")+"</div>";};
Z.ai.chatView=function(){
 Z._chat=Z._chat||[{me:false,t:Z.lang==="tr"?"Merhaba 🌿 Ben Zihin destek asistanıyım. Tanı koymam; dinlerim, desteklerim ve gerektiğinde güvenliğine bakarım. Bugün nasılsın?":"Hello 🌿 I'm Zihin's support assistant. I don't diagnose; I listen, support, and watch your safety. How are you today?"}];
 return '<div class="card"><h2>🤖 '+(Z.lang==="tr"?"AI Destek Yoldaşı":"AI Support Companion")+'</h2><div class="sub">'+(Z.lang==="tr"?"Gizli görüşme: sohbet kaydedilmez.":"Private session: chat is never stored.")+'</div>'+
  '<div class="chat" id="chatBox">'+Z._chat.map(function(m){return '<div class="msg '+(m.me?"me":"ai")+'">'+m.t+"</div>";}).join("")+"</div>"+
  '<div class="row" style="margin-top:10px"><input id="chatIn" placeholder="…"><button class="btn sm" data-act="chatSend">➤</button></div>'+
  '<p class="disc">'+(Z.lang==="tr"?"Acil durumda 112. Bu bir terapi yerine geçmez.":"In emergency call 112. This is not a substitute for therapy.")+"</p></div>";};
Z.actions.chatSend=function(){var i=document.getElementById("chatIn");var t=i.value.trim();if(!t)return;i.value="";
 Z._chat.push({me:true,t:t});Z.render();
 setTimeout(function(){Z._chat.push({me:false,t:Z.ai.reply(t)});Z.render();var b=document.getElementById("chatBox");if(b)b.scrollTop=b.scrollHeight;},450);};
/* inject AI panel into clinician patient detail */
var _pd=Z.clinicPatientDetail;
Z.clinicPatientDetail=function(id){var h=_pd(id);var r=Z.ai.risk(id);
 var c=r.score>=70?"#dc2626":r.score>=40?"#d97706":"#16a34a";
 h+='<div class="card" style="border-color:var(--vio)"><div class="row" style="align-items:center"><div class="gauge" style="--p:'+r.score+';--gc:'+c+'"><b>'+r.score+'</b></div><div style="flex:1"><h2>🤖 '+(Z.lang==="tr"?"AI Risk Değerlendirmesi":"AI Risk Assessment")+'</h2><span class="badge '+(r.score>=70?"crisis":"info")+'">'+r.level+'</span><div class="sub" style="margin-top:6px">'+r.factors.join(" · ")+"</div></div></div>"+
  '<label class="f">'+(Z.lang==="tr"?"AI klinik özet taslağı (düzenlenebilir)":"AI clinical draft (editable)")+'</label><textarea id="aiSum" rows="4">'+Z.ai.summary(id).replace(/</g,"&lt;")+'</textarea>'+
  '<div class="row" style="margin-top:8px"><button class="btn sm vio" data-act="aiToNote" data-id="'+id+'">📋 '+(Z.lang==="tr"?"Nota ekle":"Add to note")+'</button><button class="btn sm gh" data-act="aiCopy">⧉ Copy</button></div></div>';
 return h;};
Z.actions.aiToNote=function(el){var t=document.getElementById("aiSum").value;Z.db.notes.push({id:Z.uid("n"),patientId:el.dataset.id,date:new Date().toISOString().slice(0,10),type:"clinical",text:"[AI draft] "+t});Z.save();Z.sec.log&&Z.sec.log("ai_note","AI taslağı nota eklendi");Z.toast(Z.t("saved"));Z.go("cpdetail");};
Z.actions.aiCopy=function(){var t=document.getElementById("aiSum");t.select();document.execCommand("copy");Z.toast("⧉");};
/* wrap patient home to add companion entry */
var _ph=Z.patientHome;
Z.patientHome=function(){return _ph()+'<div class="card" style="border-color:var(--vio)"><h2>🤖 '+(Z.lang==="tr"?"AI Destek Yoldaşı":"AI Support Companion")+'</h2><div class="sub">'+(Z.lang==="tr"?"7/24 dinleyen, güvenliği gözeten asistan.":"An assistant that listens and guards your safety.")+'</div><button class="btn vio" data-act="nav" data-v="aichat">'+(Z.lang==="tr"?"Sohbeti aç":"Open chat")+"</button></div>";};
/* audit screenings */
var _fs=Z.finishScreening;
Z.finishScreening=function(){_fs();if(Z.sec&&Z.sec.log)Z.sec.log("screening","Yeni tarama kaydedildi");};
Z.navExtra.push({v:"ai",i:"🤖",role:"clin",label:function(){return "AI";}});
Z.navExtra.push({v:"aichat",i:"🤖",role:"pat",label:function(){return "AI";}});
})();
