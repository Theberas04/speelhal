(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var ZINNEN=["De leeuw brult luid over de savanne.", "De wolf huilt naar de volle maan.", "Het hert loopt rustig door het bos.", "De eekhoorn verstopt een noot in de grond.", "De egel rolt zich op bij gevaar.", "De beer zoekt honing in de bijenkorf."]; var volgorde=schud(ZINNEN.slice()), i=0, punten=0, begin=0, klaar=false, bouw=[];
  var kop=el("p"); kop.className="klad";
  var bouwEl=el("p"); bouwEl.style.cssText="font-size:1.15rem;font-weight:700;min-height:1.6rem;text-align:center;";
  var bank=el("div"); bank.className="grid"; bank.style.gridTemplateColumns="repeat(4,minmax(80px,auto))"; bank.style.justifyContent="center"; bank.style.gap=".4rem";
  vlak.appendChild(kop); vlak.appendChild(bouwEl); vlak.appendChild(bank);
  function toon(){ if(i>=volgorde.length) return einde();
    kop.textContent="Maak de zin (zin "+(i+1)+" van "+volgorde.length+")"; bouw=[]; bouwEl.textContent=""; bank.innerHTML="";
    schud(volgorde[i].split(" ")).forEach(function(woord){ var b=knop(woord); b.style.cssText="padding:.4rem .7rem;";
      b.addEventListener("click",function(){ kies(woord,b); }); bank.appendChild(b); }); }
  function kies(woord,b){ if(klaar||b.disabled) return;
    var doel=volgorde[i].split(" ")[bouw.length];
    if(woord===doel){ bouw.push(woord); b.disabled=true; b.style.opacity=".35"; bouwEl.textContent=bouw.join(" ");
      if(bouw.length===volgorde[i].split(" ").length){ punten++; Speelhal.bezig(punten*20); i++; setTimeout(toon,350); } }
    else { b.style.borderColor="#c0272d"; setTimeout(function(){ b.style.borderColor="#e6e8f0"; },400); } }
  function einde(){ klaar=true; Speelhal.klaar({ score:punten*20, tijdMs: Date.now()-begin, gewonnen:punten>=volgorde.length/2,
    detail: punten+" van "+volgorde.length+" zinnen" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(ZINNEN.slice()); i=0; punten=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
