(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var PAREN=[["haan", "maan"], ["kip", "dip"], ["lam", "ram"], ["gans", "kans"], ["koe", "moe"]]; var klaar=false, begin=0, goed=0, gekozen=null;
  var lb=el("div"), rb=el("div"), koppen=el("div");
  koppen.style.cssText="display:flex;gap:2rem;justify-content:center;font-weight:700;";
  var k1=el("span","Woord"), k2=el("span","Rijmwoord"); koppen.appendChild(k1); koppen.appendChild(k2);
  lb.className="grid"; rb.className="grid"; lb.style.gap=".4rem"; rb.style.gap=".4rem";
  var rij=el("div"); rij.style.cssText="display:flex;gap:2rem;justify-content:center;align-items:flex-start;";
  rij.appendChild(lb); rij.appendChild(rb);
  vlak.appendChild(koppen); vlak.appendChild(rij);
  var L={}, R={};
  PAREN.forEach(function(p){ var b=knop(p[0]); b.style.cssText="padding:.4rem .9rem;min-width:100px;";
    b.dataset.k=p[0]; (function(k){ b.addEventListener("click",function(){ kiesL(k,b); }); })(p[0]); lb.appendChild(b); L[p[0]]=b; });
  schud(PAREN.map(function(p){ return p[1]; })).forEach(function(t){ var b=knop(t); b.style.cssText="padding:.4rem .9rem;min-width:100px;";
    b.dataset.k=t; (function(k){ b.addEventListener("click",function(){ kiesR(k,b); }); })(t); rb.appendChild(b); R[t]=b; });
  function kiesL(k,b){ if(klaar||b.disabled) return; gekozen=k; Object.keys(L).forEach(function(x){ L[x].style.outline=""; }); b.style.outline="3px solid #2563eb"; }
  function kiesR(k,b){ if(klaar||b.disabled||!gekozen) return;
    var doel=PAREN.filter(function(p){ return p[0]===gekozen; })[0][1];
    if(k===doel){ L[gekozen].disabled=true; b.disabled=true; L[gekozen].style.opacity=".4"; b.style.opacity=".4"; goed++;
      Speelhal.bezig(goed*20); gekozen=null;
      if(goed===PAREN.length) einde(); }
    else { b.style.borderColor="#c0272d"; setTimeout(function(){ b.style.borderColor="#e6e8f0"; },400); } }
  function einde(){ klaar=true; Speelhal.klaar({ score:PAREN.length*20, tijdMs: Date.now()-begin, gewonnen:true, detail:PAREN.length+" rijmwoorden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ goed=0; gekozen=null; klaar=false; begin=Date.now();
    Object.keys(L).forEach(function(x){ L[x].disabled=false; L[x].style.opacity="1"; L[x].style.outline=""; });
    Object.keys(R).forEach(function(x){ R[x].disabled=false; R[x].style.opacity="1"; });
    Speelhal.bezig(0); }
  nieuw();

})();
