(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var VRAGEN=[{"vraag": "Welk dier geeft melk?", "opties": ["kip", "koe", "eend", "haan"], "juist": 1}, {"vraag": "Welk dier kraait in de ochtend?", "opties": ["haan", "geit", "paard", "lam"], "juist": 0}, {"vraag": "Welk dier legt eieren?", "opties": ["koe", "kip", "paard", "ezel"], "juist": 1}, {"vraag": "Welk dier zegt bèèh?", "opties": ["varken", "schaap", "geit", "gans"], "juist": 1}, {"vraag": "Welk dier is een vogel?", "opties": ["geit", "lam", "eend", "paard"], "juist": 2}, {"vraag": "Welk dier balkt?", "opties": ["ezel", "koe", "kip", "varken"], "juist": 0}, {"vraag": "Wat is het jong van een schaap?", "opties": ["kuiken", "big", "lam", "kalf"], "juist": 2}, {"vraag": "Welk dier rolt graag in de modder?", "opties": ["varken", "schaap", "haan", "gans"], "juist": 0}]; var i=0, punten=0, begin=0, klaar=false;
  var vraagEl=el("p"); vraagEl.style.cssText="font-weight:700;text-align:center;font-size:1.05rem;";
  var tel=el("p"); tel.className="klad"; tel.style.textAlign="center";
  var vak=el("div"); vak.className="grid"; vak.style.gridTemplateColumns="repeat(2,minmax(110px,auto))"; vak.style.justifyContent="center"; vak.style.gap=".5rem";
  vlak.appendChild(tel); vlak.appendChild(vraagEl); vlak.appendChild(vak);
  function toon(){ if(i>=VRAGEN.length) return einde();
    tel.textContent="Vraag "+(i+1)+" van "+VRAGEN.length; vraagEl.textContent=VRAGEN[i].vraag; vak.innerHTML="";
    VRAGEN[i].opties.forEach(function(o,idx){ var b=knop(o); b.style.cssText="padding:.5rem 1rem;";
      b.addEventListener("click",function(){ kies(idx,b); }); vak.appendChild(b); }); }
  function kies(idx,b){ if(klaar||b.disabled) return;
    if(idx===VRAGEN[i].juist){ punten++; b.style.background="#bbf7d0"; Speelhal.bezig(punten*10); }
    else { b.style.background="#fecaca"; var j=VRAGEN[i].juist; vak.children[j].style.background="#bbf7d0"; }
    Array.prototype.forEach.call(vak.children,function(x){ x.disabled=true; });
    setTimeout(function(){ i++; toon(); },550); }
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*10, tijdMs: Date.now()-begin, gewonnen:punten>=VRAGEN.length/2,
    detail: punten+" van "+VRAGEN.length+" vragen goed" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ i=0; punten=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
