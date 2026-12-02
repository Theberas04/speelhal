(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var WOORDEN=["leeuw", "tijger", "beer", "wolf", "hert", "eekhoorn", "egel", "otter", "lynx", "olifant"]; var volgorde=schud(WOORDEN.slice()), i=0, begin=0, klaar=false;
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var patroon=el("p"); patroon.style.cssText="font-size:1.8rem;letter-spacing:.4rem;font-weight:700;text-align:center;text-transform:uppercase;";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  vlak.appendChild(kop); vlak.appendChild(patroon); vlak.appendChild(invoer);
  function toon(){ if(i>=volgorde.length) return einde();
    kop.textContent="Vul het woord aan ("+(i+1)+" van "+volgorde.length+")";
    var w=volgorde[i], verborgen={};
    while(Object.keys(verborgen).length < Math.max(1,Math.round(w.length*0.45))){
      verborgen[Math.floor(Math.random()*w.length)]=1; }
    patroon.textContent=w.split("").map(function(c,k2){ return verborgen[k2]?"_":c; }).join(" ");
    invoer.value=""; invoer.focus(); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return;
    if(invoer.value.trim().toLowerCase()===volgorde[i]){ invoer.style.borderColor="#0f9d58"; Speelhal.bezig(i*10); }
    else { invoer.style.borderColor="#c0272d"; }
    setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; i++; toon(); },450); });
  function einde(){ klaar=true; var s=Math.round((Date.now()-begin)/1000);
    Speelhal.klaar({ score: Math.max(0,600-s), tijdMs: Date.now()-begin, detail: volgorde.length+" woorden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(WOORDEN.slice()); i=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
