(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var START="vos", DOEL="das", DICT=["AAP", "AAR", "AAS", "BAD", "BAK", "BAL", "BAN", "BAR", "BAS", "BED", "BEER", "BEK", "BEL", "BEN", "BES", "BET", "BIJ", "BIL", "BIT", "BOD", "BOE", "BOK", "BOL", "BOM", "BON", "BOS", "BOT", "DAK", "DAM", "DAN", "DAS", "DEK", "DEN", "DES", "DIJ", "DIK", "DIT", "DOE", "DOF", "DOM", "DOP", "DOT", "DUO", "DUS", "EED", "EEKHOORN", "EER", "EET", "EGEL", "EIS", "ELF", "ELK", "ELS", "ERF", "ERG", "GAL", "GAP", "GAT", "GIF", "GIS", "GOK", "GOM", "GUL", "GUM", "HEK", "HEL", "HEM", "HERT", "HES", "HIK", "HOK", "HOL", "HOM", "HOP", "HUT", "IEL", "IJS", "JAS", "JOK", "JOL", "JUF", "JUL", "KAK", "KAN", "KAP", "KAR", "KAT", "KEI", "KEN", "KIN", "KIP", "KIT", "KOE", "KOM", "KON", "KOP", "KOR", "KUS", "LAB", "LAM", "LAP", "LAS", "LAT", "LED", "LEEUW", "LEG", "LEI", "LEK", "LES", "LID", "LIG", "LIP", "LIS", "LOB", "LOG", "LOK", "LOR", "LOS", "LOT", "LUW", "LYNX", "MAT", "MES", "MET", "MIJ", "MIS", "MOL", "MOS", "MUS", "NAT", "NEB", "NEK", "NET", "NOG", "NOK", "NON", "NOR", "OLIFANT", "OOG", "OOI", "OOM", "OOR", "OTTER", "PAL", "PAN", "PAP", "PAS", "PAT", "PEN", "PER", "PET", "PIK", "PIL", "PIN", "PIT", "POF", "POK", "POL", "POM", "POP", "POR", "POT", "PUF", "PUT", "RAK", "RAM", "RAP", "RAS", "RAT", "REE", "REK", "REN", "RIB", "RIF", "RIJ", "ROB", "ROE", "ROK", "ROL", "ROS", "ROT", "RUG", "RUW", "SAP", "SIK", "SIP", "SOK", "SOL", "SOM", "SOT", "TAK", "TAP", "TAS", "TEN", "TER", "TIJGER", "TIL", "TIN", "TIP", "TOE", "TOL", "TON", "TOP", "TOR", "TOT", "TUL", "UIT", "URN", "UUR", "VAK", "VAL", "VAN", "VAR", "VAT", "VER", "VET", "VIS", "VLA", "VLO", "VOL", "VOS", "WAD", "WAK", "WAL", "WAS", "WAT", "WEB", "WED", "WEG", "WEI", "WEN", "WET", "WIE", "WIG", "WIJ", "WIL", "WIN", "WIS", "WIT", "WOL", "WOLF", "ZAG", "ZAK", "ZAL", "ZAT", "ZEE", "ZEI", "ZET", "ZIE", "ZIJ", "ZIN", "ZIT", "ZON", "ZOO", "ZOT", "ZUL", "ZUS"];
  var huidig=START, stappen=[], klaar=false, begin=0, zetten=0;
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var baan=el("p"); baan.style.cssText="font-size:1.3rem;letter-spacing:.08rem;font-weight:700;text-align:center;min-height:1.6rem;";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  vlak.appendChild(kop); vlak.appendChild(baan); vlak.appendChild(invoer);
  function verschil(a,b){ if(a.length!==b.length) return 99; var n=0; for(var i=0;i<a.length;i++){ if(a[i]!==b[i]) n++; } return n; }
  function toon(){ kop.textContent="Verander één letter per stap: van "+START+" naar "+DOEL; baan.textContent=(stappen.concat([huidig])).join(" \u2192 "); invoer.value=""; invoer.focus(); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return; var w=invoer.value.trim().toLowerCase();
    if(w.length===huidig.length && verschil(w,huidig)===1 && DICT.indexOf(w)>=0){ huidig=w; zetten++; stappen.push(w); invoer.style.borderColor="#0f9d58"; Speelhal.bezig(zetten*10);
      setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; if(huidig===DOEL){ einde(); } else { toon(); } },400); }
    else { invoer.style.borderColor="#c0272d"; setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; },400); } });
  function einde(){ klaar=true; Speelhal.klaar({ score: Math.max(0,200-zetten*10), tijdMs: Date.now()-begin, zetten:zetten, gewonnen:true,
    detail: "in "+zetten+" stappen van "+START+" naar "+DOEL }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ huidig=START; stappen=[]; zetten=0; klaar=false; begin=Date.now(); Speelhal.bezig(0); toon(); }
  nieuw();

})();
