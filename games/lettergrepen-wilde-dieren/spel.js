(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var LIJST=[{"w": "tijger", "s": ["tij", "ger"]}, {"w": "eekhoorn", "s": ["eek", "hoorn"]}, {"w": "otter", "s": ["ot", "ter"]}, {"w": "olifant", "s": ["o", "li", "fant"]}]; var volgorde=schud(LIJST.slice()), i=0, begin=0, klaar=false, antwoord=[];
  var doel=el("p"); doel.style.cssText="font-weight:700;text-align:center;font-size:1.1rem;";
  var bouw=el("p"); bouw.style.cssText="font-size:1.5rem;letter-spacing:.15rem;text-align:center;min-height:1.6rem;";
  var vak=el("div"); vak.className="grid"; vak.style.gridTemplateColumns="repeat(4,minmax(70px,auto))"; vak.style.justifyContent="center";
  vlak.appendChild(doel); vlak.appendChild(bouw); vlak.appendChild(vak);
  function toon(){ if(i>=volgorde.length) return einde();
    var w=volgorde[i]; doel.textContent="Tik de lettergrepen in de goede orde (woord "+(i+1)+" van "+volgorde.length+")";
    antwoord=[]; vak.innerHTML="";
    schud(w.s.slice()).forEach(function(syl){ var b=knop(syl); b.style.cssText="padding:.5rem .8rem;font-weight:700;";
      b.addEventListener("click",function(){ kies(syl,b); }); vak.appendChild(b); });
    bouw.textContent=""; }
  function kies(syl,b){ if(klaar || b.disabled) return;
    var w=volgorde[i];
    if(syl===w.s[antwoord.length]){ antwoord.push(syl); b.disabled=true; b.style.opacity=".35"; bouw.textContent=antwoord.join("-");
      if(antwoord.length===w.s.length){ i++; Speelhal.bezig(i*10); setTimeout(toon,250); } }
    else { b.style.borderColor="#c0272d"; setTimeout(function(){ b.style.borderColor="#e6e8f0"; },400); } }
  function einde(){ klaar=true; var s=Math.round((Date.now()-begin)/1000);
    Speelhal.klaar({ score: Math.max(0,600-s), tijdMs: Date.now()-begin, detail: volgorde.length+" woorden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(LIJST.slice()); i=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
