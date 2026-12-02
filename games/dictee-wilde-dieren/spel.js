(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var WOORDEN=["leeuw", "tijger", "beer", "wolf", "vos", "hert", "eekhoorn", "das", "egel", "otter", "lynx", "olifant"]; var i=0, punten=0, begin=0, klaar=false;
  var tel=el("p"); tel.className="klad";
  var slots=el("p"); slots.style.cssText="font-size:1.5rem;letter-spacing:.35rem;text-align:center;";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  var herhaal=knop("Herhaal"); var rij=el("div"); rij.style.cssText="display:flex;gap:.5rem;justify-content:center;";
  rij.appendChild(invoer); rij.appendChild(herhaal);
  vlak.appendChild(tel); vlak.appendChild(slots); vlak.appendChild(rij);
  function spreek(){ if(!window.speechSynthesis) return; try{ var u=new SpeechSynthesisUtterance(WOORDEN[i]);
    u.lang="nl-NL"; speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){} }
  herhaal.addEventListener("click",spreek);
  function toon(){ if(i>=WOORDEN.length) return einde();
    tel.textContent="Schrijf het woord over dat je hoort ("+(i+1)+" van "+WOORDEN.length+")";
    slots.textContent=WOORDEN[i].split("").map(function(){ return "_"; }).join(" ");
    invoer.value=""; invoer.focus(); spreek(); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return;
    if(invoer.value.trim().toLowerCase()===WOORDEN[i]){ punten++; invoer.style.borderColor="#0f9d58"; Speelhal.bezig(punten*10); }
    else { invoer.style.borderColor="#c0272d"; }
    setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; i++; toon(); },450); });
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*10, tijdMs: Date.now()-begin, gewonnen:punten>=WOORDEN.length/2,
    detail: punten+" van "+WOORDEN.length+" goed" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ i=0; punten=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
