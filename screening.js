/* Zihin screening engine: PHQ-9 / GAD-7 + scoring + crisis detection */
Z.sevIdx=function(type,score){
 if(type==="phq9")return score<5?0:score<10?1:score<15?2:score<20?3:4;
 return score<5?0:score<10?1:score<15?2:3;};
Z.sevLabel=function(type,idx){var s=Z.t("sev");return type==="gad7"&&idx>3?s[4]:s[idx];};
Z.draft=null;
Z.startScreening=function(pid,type){Z.draft={pid:pid,type:type,answers:new Array(type==="phq9"?9:7).fill(null)};Z.go("screening");};
Z.viewScreening=function(){
 var d=Z.draft;if(!d)return '<div class="card"><div class="empty"><span class="e">📋</span>'+Z.t("noScr")+"</div></div>";
 var qs=d.type==="phq9"?Z.PHQ9[Z.lang]:Z.GAD7[Z.lang];
 var done=d.answers.filter(function(a){return a!=null;}).length;
 var h='<div class="card"><h2>'+(d.type==="phq9"?Z.t("startPhq"):Z.t("startGad"))+'</h2><div class="sub">'+Z.t("disc")+'</div>'+
  '<div class="bar"><i style="width:'+(done/qs.length*100)+'%"></i></div><p style="font-size:12px;color:var(--mut)">'+Z.t("prog")+": "+done+"/"+qs.length+"</p></div>";
 h+=qs.map(function(q,i){return '<div class="card q"><div class="t">'+(i+1)+". "+q+'</div><div class="opts">'+
  Z.t("opts").map(function(o,v){return '<button class="opt'+(d.answers[i]===v?" on":"")+'" data-act="ans" data-i="'+i+'" data-v="'+v+'">'+o+"</button>";}).join("")+"</div></div>";}).join("");
 if(done===qs.length)h+='<button class="btn" data-act="finishScr">'+Z.t("save")+" →</button>";
 return h;};
Z.finishScreening=function(){
 var d=Z.draft;var score=d.answers.reduce(function(a,b){return a+b;},0);
 var crisis=d.type==="phq9"&&d.answers[8]>0;
 var rec={id:Z.uid("s"),patientId:d.pid,type:d.type,answers:d.answers.slice(),score:score,severity:Z.sevIdx(d.type,score),crisis:crisis,date:new Date().toISOString().slice(0,10)};
 Z.db.screenings.push(rec);Z.save();Z.draft=null;Z.lastResult=rec;Z.go("screenresult");
 if(crisis)setTimeout(Z.showCrisis,400);};
Z.viewResult=function(){
 var r=Z.lastResult;if(!r)return "";
 var idx=r.severity;var interp=(Z.INTERP[r.type][Z.lang]||Z.INTERP[r.type].en)[idx];
 var h='<div class="card"><h2>'+Z.t("result")+'</h2><div class="score">'+r.score+'</div>'+
  '<p style="margin:6px 0">'+Z.t("severity")+': <span class="badge s'+idx+'">'+Z.sevLabel(r.type,idx)+"</span></p>"+
  '<p style="font-size:13px;color:var(--ink2)"><b>'+Z.t("interp")+":</b> "+interp+"</p>"+
  (r.crisis?'<div class="crisisBox"><h3>⚠️ '+Z.t("crisisFlag")+'</h3><p>'+Z.t("crisisD")+'</p><div class="num">📞 112</div><a class="btn red" href="tel:112">'+Z.t("crisisCall")+"</a></div>":"")+
  '<p class="disc">'+Z.t("disc")+"</p></div>";
 return h;};
