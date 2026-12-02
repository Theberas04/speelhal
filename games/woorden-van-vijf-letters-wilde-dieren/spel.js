(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var ITEMS=[{"w": "tijger", "h": "Groot gestreept roofdier uit de jungle."}, {"w": "leeuw", "h": "Koning van de savanne met een grote manen."}, {"w": "beren", "h": ""}, {"w": "wolven", "h": ""}, {"w": "vossen", "h": ""}, {"w": "egels", "h": ""}, {"w": "otters", "h": ""}, {"w": "herten", "h": ""}]; var volgorde=schud(ITEMS.slice()), i=0, punten=0, begin=0, klaar=false;
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var meng=el("p"); meng.style.cssText="font-size:1.7rem;letter-spacing:.35rem;font-weight:700;text-align:center;text-transform:uppercase;";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off"; invoer.maxLength=5;
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  vlak.appendChild(kop); vlak.appendChild(meng); vlak.appendChild(invoer);
  function toon(){ if(i>=volgorde.length) return einde();
    kop.textContent="Maak een woord van vijf letters ("+(i+1)+" van "+volgorde.length+")";
    meng.textContent=schud(volgorde[i].w.split("")).join(" "); invoer.value=""; invoer.focus(); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return;
    if(invoer.value.trim().toLowerCase()===volgorde[i].w){ punten++; invoer.style.borderColor="#0f9d58"; Speelhal.bezig(punten*10); }
    else { invoer.style.borderColor="#c0272d"; }
    setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; i++; toon(); },400); });
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*10, tijdMs: Date.now()-begin, gewonnen:punten>=volgorde.length/2,
    detail: punten+" van "+volgorde.length+" woorden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(ITEMS.slice()); i=0; punten=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
