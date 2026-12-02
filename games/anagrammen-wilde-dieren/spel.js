(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var WOORDEN=["leeuw", "tijger", "beer", "wolf", "vos", "hert", "eekhoorn", "das", "egel", "otter", "lynx", "olifant"]; var volgorde=schud(WOORDEN.slice()), i=0, begin=0, klaar=false;
  var meng=el("p"); meng.style.cssText="font-size:1.7rem;letter-spacing:.35rem;font-weight:700;text-align:center;";
  var tel=el("p"); tel.className="klad";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  vlak.appendChild(meng); vlak.appendChild(tel); vlak.appendChild(invoer);
  function toon(){ if(i>=volgorde.length){ return einde(); }
    meng.textContent=schud(volgorde[i].split("")).join(" ").toUpperCase();
    tel.textContent="Woord "+(i+1)+" van "+volgorde.length; invoer.value=""; invoer.focus(); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return;
    if(invoer.value.trim().toLowerCase()===volgorde[i]){ i++; Speelhal.bezig(i*10); toon(); }
    else { invoer.style.borderColor="#c0272d"; setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; },400); } });
  function einde(){ klaar=true; var s=Math.round((Date.now()-begin)/1000);
    Speelhal.klaar({ score: Math.max(0,600-s), tijdMs: Date.now()-begin, detail: volgorde.length+" anagrammen" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(WOORDEN.slice()); i=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
