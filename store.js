/* Zihin data layer — localStorage only (KVKK-safe demo) */
Z.KEY="zihin_db_v1";
Z.db=null;Z.session=null;
Z.uid=function(p){return (p||"id")+Date.now().toString(36)+Math.random().toString(36).slice(2,6);};
Z.daysAgo=function(n){var d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10);};
Z.fmt=function(iso){var d=new Date(iso);return d.toLocaleDateString(Z.lang==="tr"?"tr-TR":"en-GB",{day:"2-digit",month:"short",year:"numeric"});};
Z.load=function(){try{Z.db=JSON.parse(localStorage.getItem(Z.KEY));}catch(e){Z.db=null;}
 if(!Z.db){Z.seed();}
 try{Z.session=JSON.parse(sessionStorage.getItem("zihin_session"));}catch(e){Z.session=null;}};
Z.save=function(){localStorage.setItem(Z.KEY,JSON.stringify(Z.db));};
Z.setSession=function(s){Z.session=s;sessionStorage.setItem("zihin_session",JSON.stringify(s));};
Z.seed=function(){
 var c={id:"c1",name:"Dr. Elif Yılmaz",title:"Uzman Klinik Psikolog"};
 var P=function(id,name,age,g,city,ph){return {id:id,name:name,age:age,gender:g,city:city,phone:ph,consent:true,createdAt:Z.daysAgo(90),clinicianId:"c1"};};
 var patients=[P("p1","Ayşe K.",34,"K","İstanbul","05xx xxx 11 22"),P("p2","Mehmet D.",41,"E","Ankara","05xx xxx 33 44"),P("p3","Zeynep A.",27,"K","İzmir","05xx xxx 55 66"),P("p4","Emre T.",19,"E","Bursa","05xx xxx 77 88")];
 var S=function(pid,type,ans,days){var sc=ans.reduce(function(a,b){return a+b;},0);var crisis=(type==="phq9"&&ans[8]>0);
  return {id:Z.uid("s"),patientId:pid,type:type,answers:ans,score:sc,severity:Z.sevIdx(type,sc),crisis:crisis,date:Z.daysAgo(days)};};
 var screenings=[
  S("p1","phq9",[2,2,2,2,1,2,2,1,0],84),S("p1","phq9",[1,2,1,2,1,1,1,1,0],56),S("p1","phq9",[1,1,1,1,0,1,1,0,0],28),S("p1","phq9",[0,1,1,1,0,1,0,0,0],7),
  S("p1","gad7",[2,2,2,2,1,2,1],84),S("p1","gad7",[1,1,2,1,1,1,1],28),
  S("p2","phq9",[3,3,2,3,2,3,2,2,1],70),S("p2","phq9",[2,3,2,2,2,2,2,1,1],35),S("p2","phq9",[2,2,2,2,1,2,1,1,0],10),
  S("p3","phq9",[1,1,1,1,0,1,1,0,0],40),S("p3","gad7",[3,3,2,3,2,3,2],40),S("p3","gad7",[2,2,2,2,1,2,2],12),
  S("p4","phq9",[2,2,3,3,2,2,2,1,1],20),S("p4","gad7",[2,2,2,2,2,2,2],20)];
 var A=function(pid,days,time,type,status){return {id:Z.uid("a"),patientId:pid,date:Z.daysAgo(days),time:time,type:type,status:status,note:""};};
 var appts=[A("p1",-2,"10:00","followup","done"),A("p2",-1,"14:30","therapy","done"),A("p3",0,"11:00","followup","scheduled"),A("p4",1,"16:00","initial","scheduled"),A("p1",3,"09:30","therapy","scheduled")];
 var N=function(pid,days,type,text){return {id:Z.uid("n"),patientId:pid,date:Z.daysAgo(days),type:type,text:text};};
 var notes=[N("p1",28,"session","Bilişsel yeniden yapılandırma çalışıldı. Uyku hijyeni ödevi verildi."),N("p2",10,"clinical","PHQ-9 düşüş eğiliminde; ilaç uyumu iyi, psikiyatri kontrolü önerildi."),N("p3",12,"session","Kaygı için gevşeme eğitimi; maruz bırakma hiyerarşisi oluşturuldu.")];
 var M=function(pid,days,m,note){return {id:Z.uid("m"),patientId:pid,date:Z.daysAgo(days),mood:m,note:note||""};};
 var mood=[M("p1",0,4,""),M("p1",1,3,""),M("p1",2,4,"Yürüyüş yaptım"),M("p1",3,3,""),M("p1",4,2,"")];
 var rem=[{id:Z.uid("r"),patientId:"p1",text:"İlaç saati 21:00",time:"21:00"},{id:Z.uid("r"),patientId:"p1",text:"Nefes egzersizi",time:"12:00"}];
 Z.db={clinician:c,patients:patients,screenings:screenings,appointments:appts,notes:notes,mood:mood,reminders:rem};
 Z.save();};
/* helpers */
Z.pat=function(id){return Z.db.patients.find(function(p){return p.id===id;});};
Z.scrOf=function(pid,type){return Z.db.screenings.filter(function(s){return s.patientId===pid&&(!type||s.type===type);}).sort(function(a,b){return a.date<b.date?-1:1;});};
Z.lastScr=function(pid){var a=Z.scrOf(pid);return a[a.length-1]||null;};
Z.notesOf=function(pid){return Z.db.notes.filter(function(n){return n.patientId===pid;}).sort(function(a,b){return a.date<b.date?1:-1;});};
Z.apptsOf=function(pid){return Z.db.appointments.filter(function(a){return a.patientId===pid;}).sort(function(a,b){return a.date<b.date?-1:1;});};
Z.moodOf=function(pid){return Z.db.mood.filter(function(m){return m.patientId===pid;}).sort(function(a,b){return a.date<b.date?1:-1;});};
Z.remsOf=function(pid){return Z.db.reminders.filter(function(r){return r.patientId===pid;});};
