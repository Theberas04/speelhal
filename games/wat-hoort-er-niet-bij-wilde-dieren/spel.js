(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var RIJEN=[{"woorden": ["leeuw", "tijger", "beer", "stoel"], "juist": 3}, {"woorden": ["vos", "hert", "das", "fiets"], "juist": 3}, {"woorden": ["egel", "otter", "lynx", "tulp"], "juist": 3}, {"woorden": ["olifant", "tijger", "wolf", "bank"], "juist": 3}]; var volgorde=schud(RIJEN.slice()), i=0, punten=0, begin=0, klaar=false;
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var vak=el("div"); vak.className="grid"; vak.style.gridTemplateColumns="repeat(4,minmax(80px,auto))"; vak.style.justifyContent="center"; vak.style.gap=".5rem";
  vlak.appendChild(kop); vlak.appendChild(vak);
  function toon(){ if(i>=volgorde.length) return einde();
    kop.textContent="Welk woord hoort er niet bij? ("+(i+1)+" van "+volgorde.length+")"; vak.innerHTML="";
    volgorde[i].woorden.forEach(function(w,idx){ var b=knop(w); b.style.cssText="padding:.5rem .8rem;";
      b.addEventListener("click",function(){ kies(idx,b); }); vak.appendChild(b); }); }
  function kies(idx,b){ if(klaar||b.disabled) return;
    if(idx===volgorde[i].juist){ punten++; b.style.background="#bbf7d0"; Speelhal.bezig(punten*10); }
    else { b.style.background="#fecaca"; vak.children[volgorde[i].juist].style.background="#bbf7d0"; }
    Array.prototype.forEach.call(vak.children,function(x){ x.disabled=true; });
    setTimeout(function(){ i++; toon(); },550); }
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*10, tijdMs: Date.now()-begin, gewonnen:punten>=volgorde.length/2,
    detail: punten+" van "+volgorde.length+" rijen goed" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(RIJEN.slice()); i=0; punten=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
