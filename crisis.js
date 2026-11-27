/* Zihin crisis protocol */
Z.showCrisis=function(){
 var m=document.getElementById("modal");
 m.innerHTML='<div class="box"><div class="crisisBox" style="margin:0"><h3>🆘 '+Z.t("crisisT")+'</h3><p>'+Z.t("crisisD")+'</p><div class="num">📞 112</div>'+
  '<a class="btn red" href="tel:112" style="margin-bottom:8px">'+Z.t("crisisCall")+"</a>"+
  '<button class="btn gh" data-act="crisisSafe">'+Z.t("crisisSafe")+"</button>"+
  '<p class="disc" style="border:none;margin-top:10px">'+Z.t("crisisNote")+"</p></div></div>";
 m.classList.add("on");};
Z.actions=Z.actions||{};
Z.actions.crisisSafe=function(){document.getElementById("modal").classList.remove("on");};
document.addEventListener("DOMContentLoaded",function(){
 document.getElementById("crisisFab").onclick=Z.showCrisis;});
