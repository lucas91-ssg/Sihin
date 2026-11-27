/* Zihin UX — theme, ripple (se carga DESPUÉS de app.js) */
(function(){
Z.theme=localStorage.getItem("zihin_theme")||"light";
document.documentElement.setAttribute("data-theme",Z.theme);
Z.actions=Z.actions||{};
Z.actions.theme=function(){Z.theme=Z.theme==="light"?"dark":"light";localStorage.setItem("zihin_theme",Z.theme);document.documentElement.setAttribute("data-theme",Z.theme);Z.render();};
var _h=Z.header;
Z.header=function(){return _h()+'<button class="chip" data-act="theme" title="theme">'+(Z.theme==="light"?"🌙":"☀️")+"</button>";};
document.addEventListener("pointerdown",function(e){var b=e.target.closest(".btn,.chip,.opt");if(!b)return;
 var r=b.getBoundingClientRect();var s=document.createElement("span");s.className="ripple";
 var d=Math.max(r.width,r.height);s.style.width=s.style.height=d+"px";s.style.left=(e.clientX-r.left-d/2)+"px";s.style.top=(e.clientY-r.top-d/2)+"px";
 b.appendChild(s);setTimeout(function(){s.remove();},600);});
})();
