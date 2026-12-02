(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var VRAGEN=[{"goed": "koe", "opties": ["koe", "keo", "koa", "oke"]}, {"goed": "varken", "opties": ["varken", "varkeen", "varkken", "vaarken"]}, {"goed": "schaap", "opties": ["schaap", "schaapp", "scheap", "scahap"]}, {"goed": "geit", "opties": ["geit", "ggeit", "goit", "geti"]}, {"goed": "kip", "opties": ["kap", "kpi", "kipp", "kip"]}, {"goed": "haan", "opties": ["haun", "hain", "hana", "haan"]}, {"goed": "eend", "opties": ["eend", "uend", "eeend", "iend"]}, {"goed": "gans", "opties": ["ggans", "gens", "gasn", "gans"]}, {"goed": "paard", "opties": ["paard", "paerd", "paarrd", "paadr"]}, {"goed": "ezel", "opties": ["ozel", "eezl", "ezel", "ezol"]}, {"goed": "lam", "opties": ["lam", "alm", "lamm", "llam"]}, {"goed": "kuiken", "opties": ["ukiken", "kuikenn", "kuiken", "kkuiken"]}]; var i=0, punten=0, begin=0, klaar=false;
  var kop=el("p"); kop.style.cssText="font-weight:700;text-align:center;";
  var vak=el("div"); vak.className="grid"; vak.style.gridTemplateColumns="repeat(2,minmax(110px,auto))"; vak.style.justifyContent="center"; vak.style.gap=".5rem";
  vlak.appendChild(kop); vlak.appendChild(vak);
  function toon(){ if(i>=VRAGEN.length) return einde();
    kop.textContent="Welke spelling is goed? ("+(i+1)+" van "+VRAGEN.length+")"; vak.innerHTML="";
    VRAGEN[i].opties.forEach(function(o){ var b=knop(o); b.style.cssText="padding:.5rem 1rem;font-weight:700;";
      b.addEventListener("click",function(){ kies(o,b); }); vak.appendChild(b); }); }
  function kies(o,b){ if(klaar||b.disabled) return;
    if(o===VRAGEN[i].goed){ punten++; b.style.background="#bbf7d0"; Speelhal.bezig(punten*10); }
    else { b.style.background="#fecaca"; }
    Array.prototype.forEach.call(vak.children,function(x){ x.disabled=true; });
    setTimeout(function(){ i++; toon(); },450); }
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*10, tijdMs: Date.now()-begin, gewonnen:punten>=VRAGEN.length/2,
    detail: punten+" van "+VRAGEN.length+" goed gespeld" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ i=0; punten=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
