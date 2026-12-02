(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var VRAGEN=[{"goed": "leeuw", "opties": ["eleuw", "leauw", "leeuw", "leuew"]}, {"goed": "tijger", "opties": ["tijgeer", "tijger", "tijgger", "tiijger"]}, {"goed": "beer", "opties": ["beer", "baer", "beeer", "bbeer"]}, {"goed": "wolf", "opties": ["walf", "wofl", "wollf", "wolf"]}, {"goed": "vos", "opties": ["vso", "vas", "voss", "vos"]}, {"goed": "hert", "opties": ["hurt", "hirt", "hetr", "hert"]}, {"goed": "eekhoorn", "opties": ["eikhoorn", "eekhoorn", "eekkhoorn", "eukhoorn"]}, {"goed": "das", "opties": ["dus", "dsa", "dos", "das"]}, {"goed": "egel", "opties": ["egal", "egell", "egel", "geel"]}, {"goed": "otter", "opties": ["otter", "itter", "ottor", "otetr"]}, {"goed": "lynx", "opties": ["lynx", "lyynx", "ylnx", "llynx"]}, {"goed": "olifant", "opties": ["oolifant", "loifant", "olifant", "olifannt"]}]; var i=0, punten=0, begin=0, klaar=false;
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
