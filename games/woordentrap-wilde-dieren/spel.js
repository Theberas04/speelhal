(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var TRAPPEN=[{"lengte": 3, "opties": ["vos", "das", "aap", "ree", "mol"]}, {"lengte": 4, "opties": ["beer", "wolf", "hert", "egel", "lynx"]}, {"lengte": 5, "opties": ["leeuw", "otter"]}, {"lengte": 6, "opties": ["tijger"]}, {"lengte": 7, "opties": ["olifant"]}]; var i=0, punten=0, begin=0, klaar=false;
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var ladder=el("p"); ladder.style.cssText="font-size:1.2rem;letter-spacing:.1rem;text-align:center;min-height:1.6rem;";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  vlak.appendChild(kop); vlak.appendChild(ladder); vlak.appendChild(invoer);
  var gedaan=[];
  function toon(){ if(i>=TRAPPEN.length) return einde();
    kop.textContent="Maak een woord van "+TRAPPEN[i].lengte+" letters ("+(i+1)+" van "+TRAPPEN.length+")";
    ladder.textContent=gedaan.join(" \u2192 "); invoer.value=""; invoer.focus(); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return;
    var w=invoer.value.trim().toLowerCase();
    if(w.length===TRAPPEN[i].lengte && TRAPPEN[i].opties.indexOf(w)>=0){ punten++; gedaan.push(w); invoer.style.borderColor="#0f9d58";
      Speelhal.bezig(punten*10); }
    else { invoer.style.borderColor="#c0272d"; }
    setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; if(invoer.value.trim().length===TRAPPEN[i].lengte && TRAPPEN[i].opties.indexOf(w)>=0){ i++; } toon(); },450); });
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*10, tijdMs: Date.now()-begin, gewonnen:punten>=1, detail: punten+" treden beklommen" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ i=0; punten=0; gedaan=[]; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
