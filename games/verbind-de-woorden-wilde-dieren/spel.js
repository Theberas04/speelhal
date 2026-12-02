(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var LIJST=[{"w": "leeuw", "o": "Koning van de savanne met een grote manen."}, {"w": "tijger", "o": "Groot gestreept roofdier uit de jungle."}, {"w": "beer", "o": "Groot harig dier dat van honing houdt."}, {"w": "wolf", "o": "Jaagt in een roedel en huilt naar de maan."}, {"w": "vos", "o": "Slimme roodharige jager."}, {"w": "hert", "o": "Draagt een groot gewei op zijn kop."}, {"w": "eekhoorn", "o": "Springt van tak naar tak en eet noten."}, {"w": "das", "o": "Graaft holen en heeft een zwart-wit gezicht."}, {"w": "egel", "o": "Rolt zich op met scherpe stekels."}, {"w": "otter", "o": "Zwemt vrolijk in de rivier om vis."}, {"w": "lynx", "o": "Wilde kat met plukjes aan de oren."}, {"w": "olifant", "o": "Reus met een lange slurf."}]; var klaar=false, begin=0, goed=0, gekozen=null;
  var lb=el("div"), rb=el("div");
  lb.style.cssText="display:flex;flex-direction:column;gap:.4rem;"; rb.style.cssText="display:flex;flex-direction:column;gap:.4rem;max-width:340px;";
  var rij=el("div"); rij.style.cssText="display:flex;gap:1.2rem;justify-content:center;align-items:flex-start;flex-wrap:wrap;";
  rij.appendChild(lb); rij.appendChild(rb); vlak.appendChild(rij);
  var L={}, R={};
  LIJST.forEach(function(it){ var b=knop(it.w); b.style.cssText="padding:.4rem .8rem;font-weight:700;";
    (function(k){ b.addEventListener("click",function(){ kiesL(k,b); }); })(it.w); lb.appendChild(b); L[it.w]=b; });
  schud(LIJST.map(function(it){ return { w:it.w, o:it.o }; })).forEach(function(it){
    var b=knop(it.o); b.style.cssText="padding:.4rem .7rem;font-size:.85rem;text-align:left;";
    (function(k){ b.addEventListener("click",function(){ kiesR(k,b); }); })(it.w); rb.appendChild(b); R[it.w]=b; });
  function kiesL(k,b){ if(klaar||b.disabled) return; gekozen=k; Object.keys(L).forEach(function(x){ L[x].style.outline=""; }); b.style.outline="3px solid #2563eb"; }
  function kiesR(k,b){ if(klaar||b.disabled||!gekozen) return;
    if(k===gekozen){ L[gekozen].disabled=true; b.disabled=true; L[gekozen].style.opacity=".4"; b.style.opacity=".4"; goed++;
      Speelhal.bezig(goed*10); gekozen=null; if(goed===LIJST.length) einde(); }
    else { b.style.borderColor="#c0272d"; setTimeout(function(){ b.style.borderColor="#e6e8f0"; },400); } }
  function einde(){ klaar=true; var s=Math.round((Date.now()-begin)/1000);
    Speelhal.klaar({ score: Math.max(0,600-s), tijdMs: Date.now()-begin, gewonnen:true, detail: LIJST.length+" woorden verbonden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ goed=0; gekozen=null; klaar=false; begin=Date.now();
    Object.keys(L).forEach(function(x){ L[x].disabled=false; L[x].style.opacity="1"; L[x].style.outline=""; });
    Object.keys(R).forEach(function(x){ R[x].disabled=false; R[x].style.opacity="1"; });
    Speelhal.bezig(0); }
  nieuw();

})();
