/* Zihin Roles — RBAC, team management, authorization gate */
Z.navExtra=Z.navExtra||[];Z.actions=Z.actions||{};
(function(){
var D={tr:{team:"Ekip & Yetkiler",members:"Üyeler",role:"Rol",owner:"Sahip",admin:"Yönetici",clinician:"Klinisyen",nurse:"Hemşire",reception:"Resepsiyon",auditor:"Denetçi",invite:"Davet kodu",revoke:"İptal et",active:"Aktif",revoked:"İptal",addMember:"Üye ekle",noAuth:"Yetkiniz yok",signinAs:"Giriş yap",blocked:"Bu üye iptal edildi",patient:"Hasta"},
en:{team:"Team & Permissions",members:"Members",role:"Role",owner:"Owner",admin:"Admin",clinician:"Clinician",nurse:"Nurse",reception:"Reception",auditor:"Auditor",invite:"Invite code",revoke:"Revoke",active:"Active",revoked:"Revoked",addMember:"Add member",noAuth:"Not authorized",signinAs:"Sign in as",blocked:"This member was revoked",patient:"Patient"}};
["tr","en"].forEach(function(l){for(var k in D[l])Z.T[l][k]=D[l][k];});
Z.PERMS={
 owner:["*"],admin:["*"],
 clinician:["patient.view","patient.create","patient.edit","patient.archive","appt.create","appt.cancel","appt.reschedule","note.create","note.delete","screening.create","report.view","report.export","notify.view"],
 nurse:["patient.view","patient.edit","appt.create","appt.cancel","note.create","screening.create","notify.view"],
 reception:["patient.view","patient.create","patient.edit","appt.create","appt.cancel","appt.reschedule","notify.view"],
 auditor:["patient.view","report.view","report.export","notify.view"],
 patient:[]};
Z.can=function(p){var r=Z.session&&Z.session.role;if(!r)return false;var s=Z.PERMS[r]||[];return s.indexOf("*")>=0||s.indexOf(p)>=0;};
Z.guard=function(p){if(Z.can(p))return true;Z.toast("🚫 "+Z.t("noAuth"));if(Z.sec&&Z.sec.log)Z.sec.log("denied",p);return false;};
Z.teamView=function(){
 var m=Z.db.team||[];
 return '<div class="card"><h2>🔑 '+Z.t("team")+'</h2><div class="sub">'+Z.t("invite")+': <b style="font-family:monospace">'+(Z.db.invite||"ZHN-2026")+'</b></div>'+
  '<div class="row" style="margin-bottom:10px"><input id="tmName" placeholder="'+Z.t("members")+'" style="flex:1"><select id="tmRole" style="width:130px">'+["clinician","nurse","reception","auditor","admin"].map(function(r){return '<option value="'+r+'">'+Z.t(r)+"</option>";}).join("")+'</select><button class="btn sm" data-act="tmAdd">+ '+Z.t("addMember")+"</button></div>"+
  '<table><tr><th>'+Z.t("members")+'</th><th>'+Z.t("role")+'</th><th>'+Z.t("active")+'</th><th></th></tr>'+
  m.map(function(x){return "<tr><td><b>"+x.name+"</b></td><td>"+(Z.can("team.manage")&&x.role!=="owner"?'<select data-act="tmRole" data-id="'+x.id+'">'+["admin","clinician","nurse","reception","auditor"].map(function(r){return '<option value="'+r+'"'+(x.role===r?" selected":"")+">"+Z.t(r)+"</option>";}).join("")+"</select>":Z.t(x.role))+'</td><td><span class="badge '+(x.active?"s0":"s4")+'">'+(x.active?Z.t("active"):Z.t("revoked"))+"</span></td><td>"+(Z.can("team.manage")&&x.role!=="owner"?'<button class="btn sm '+(x.active?"red":"gh")+'" data-act="tmRevoke" data-id="'+x.id+'">'+(x.active?Z.t("revoke"):"↺")+"</button>":"")+"</td></tr>";}).join("")+"</table></div>";};
Z.actions.tmAdd=function(){if(!Z.guard("team.manage"))return;var n=document.getElementById("tmName").value.trim();if(!n)return;
 Z.db.team.push({id:Z.uid("u"),name:n,role:document.getElementById("tmRole").value,active:true});Z.save();Z.sec.log("team_add",n);Z.toast(Z.t("saved"));Z.go("team");};
Z.actions.tmRevoke=function(el){if(!Z.guard("team.manage"))return;var x=Z.db.team.find(function(t){return t.id===el.dataset.id;});x.active=!x.active;Z.save();Z.sec.log("team_revoke",x.name);Z.go("team");};
document.addEventListener("change",function(e){var s=e.target.closest("[data-act=tmRole]");if(s){if(!Z.guard("team.manage"))return;var x=Z.db.team.find(function(t){return t.id===s.dataset.id;});x.role=s.value;Z.save();Z.sec.log("team_role",x.name);Z.go("team");}});
Z.loginPick=function(){var m=(Z.db.team||[]).filter(function(x){return x.active;});
 return '<div class="card"><h2>🔑 '+Z.t("signinAs")+'</h2><div class="list" style="margin-top:8px">'+m.map(function(x){return '<div class="item" data-act="loginMember" data-id="'+x.id+'"><div class="av">'+x.name[0]+'</div><div class="g"><b>'+x.name+'</b><span>'+Z.t(x.role)+'</span></div><span class="badge info">'+Z.t(x.role)+"</span></div>";}).join("")+"</div></div>";};
Z.actions.loginMember=function(el){var x=Z.db.team.find(function(t){return t.id===el.dataset.id;});if(!x||!x.active){Z.toast(Z.t("blocked"));return;}
 Z.setSession({role:x.role,userId:x.id,name:x.name});Z.sec.log("login",x.name);Z.go("cdash");};
Z.navExtra.push({v:"team",i:"🔑",role:"clin",label:function(){return Z.t("team");},perm:"team.manage"});
})();
