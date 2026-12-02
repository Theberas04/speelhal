(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var B=10, H=6, CELLEN=[{"r": 3, "c": 3, "l": "O"}, {"r": 3, "c": 4, "l": "L"}, {"r": 3, "c": 5, "l": "I"}, {"r": 3, "c": 6, "l": "F"}, {"r": 3, "c": 7, "l": "A"}, {"r": 3, "c": 8, "l": "N"}, {"r": 3, "c": 9, "l": "T"}, {"r": 2, "c": 3, "l": "W"}, {"r": 4, "c": 3, "l": "L"}, {"r": 5, "c": 3, "l": "F"}, {"r": 4, "c": 0, "l": "E"}, {"r": 4, "c": 1, "l": "G"}, {"r": 4, "c": 2, "l": "E"}, {"r": 0, "c": 9, "l": "H"}, {"r": 1, "c": 9, "l": "E"}, {"r": 2, "c": 9, "l": "R"}, {"r": 2, "c": 7, "l": "D"}, {"r": 4, "c": 7, "l": "S"}], NUMMER={"0,9": 1, "2,3": 2, "2,7": 3, "3,3": 4, "4,0": 5}, CLUES=[{"n": 1, "richting": "verticaal", "lengte": 4, "tekst": "Draagt een groot gewei op zijn kop.", "r": 0, "c": 9}, {"n": 2, "richting": "verticaal", "lengte": 4, "tekst": "Jaagt in een roedel en huilt naar de maan.", "r": 2, "c": 3}, {"n": 3, "richting": "verticaal", "lengte": 3, "tekst": "Graaft holen en heeft een zwart-wit gezicht.", "r": 2, "c": 7}, {"n": 4, "richting": "horizontaal", "lengte": 7, "tekst": "Reus met een lange slurf.", "r": 3, "c": 3}, {"n": 5, "richting": "horizontaal", "lengte": 4, "tekst": "Rolt zich op met scherpe stekels.", "r": 4, "c": 0}];
  var opl={}, inputs={}, klaar=false, begin=0;
  CELLEN.forEach(function(c){ opl[c.r+","+c.c]=c.l.toUpperCase(); });
  var grid=el("div"); grid.style.cssText="display:inline-grid;gap:2px;grid-template-columns:repeat("+B+",34px);";
  for(var r=0;r<H;r++){ for(var c=0;c<B;c++){ var key=r+","+c; var cel=el("div"); cel.style.cssText="width:34px;height:34px;position:relative;";
    if(opl[key]){ var n=NUMMER[key];
      if(n){ var s=el("span",n); s.style.cssText="position:absolute;top:1px;left:2px;font-size:.55rem;color:#6b7280;z-index:1;"; cel.appendChild(s); }
      var inp=el("input"); inp.maxLength=1;
      inp.style.cssText="width:100%;height:100%;text-align:center;font-weight:700;font-size:1rem;text-transform:uppercase;border:1px solid #e6e8f0;border-radius:6px;box-sizing:border-box;";
      (function(){ inp.addEventListener("input",function(){ inp.value=inp.value.toUpperCase().replace(/[^A-Z]/g,""); }); })();
      cel.appendChild(inp); inputs[key]=inp;
    } else { cel.style.background="#f1f2f7"; cel.style.borderRadius="6px"; }
    grid.appendChild(cel); } }
  var hints=el("div"); hints.style.cssText="text-align:left;max-width:520px;margin:.6rem auto 0;font-size:.85rem;color:#374151;";
  CLUES.forEach(function(cl){ var p=el("p", cl.n+". "+cl.richting+" ("+cl.lengte+"): "+cl.tekst); hints.appendChild(p); });
  var controleer=knop("Controleer"); controleer.style.cssText="margin:.6rem auto 0;display:block;padding:.5rem 1rem;font-weight:700;";
  vlak.appendChild(grid); vlak.appendChild(hints); vlak.appendChild(controleer);
  function telGoed(){ var g=0; Object.keys(inputs).forEach(function(k){ if(inputs[k].value.toUpperCase()===opl[k]) g++; }); return g; }
  function controleerAlles(){ var g=0, tot=Object.keys(opl).length;
    Object.keys(inputs).forEach(function(k){ var goed=inputs[k].value.toUpperCase()===opl[k];
      inputs[k].style.background=goed?"#dcfce7":"#fee2e2"; if(goed) g++; });
    Speelhal.bezig(g*10);
    if(g===tot) einde(); }
  controleer.addEventListener("click",controleerAlles);
  grid.addEventListener("keydown",function(e){ if(e.key==="Enter") controleerAlles(); });
  function einde(){ klaar=true; var s=Math.round((Date.now()-begin)/1000);
    Speelhal.klaar({ score: Math.max(0,600-s), tijdMs: Date.now()-begin, gewonnen:true, detail: Object.keys(opl).length+" vakjes gevuld" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ klaar=false; begin=Date.now();
    Object.keys(inputs).forEach(function(k){ inputs[k].value=""; inputs[k].style.background="#fff"; });
    Speelhal.bezig(0); }
  nieuw();

})();
