(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var LIJST=[{"w": "leeuw", "h": "Koning van de savanne met een grote manen."}, {"w": "tijger", "h": "Groot gestreept roofdier uit de jungle."}, {"w": "beer", "h": "Groot harig dier dat van honing houdt."}, {"w": "wolf", "h": "Jaagt in een roedel en huilt naar de maan."}, {"w": "vos", "h": "Slimme roodharige jager."}, {"w": "hert", "h": "Draagt een groot gewei op zijn kop."}, {"w": "eekhoorn", "h": "Springt van tak naar tak en eet noten."}, {"w": "das", "h": "Graaft holen en heeft een zwart-wit gezicht."}, {"w": "egel", "h": "Rolt zich op met scherpe stekels."}, {"w": "otter", "h": "Zwemt vrolijk in de rivier om vis."}, {"w": "lynx", "h": "Wilde kat met plukjes aan de oren."}, {"w": "olifant", "h": "Reus met een lange slurf."}]; var N=4; var kaart=[], klaar=false, begin=0, gevraagd=null, streep=0;
  var clue=el("p"); clue.style.cssText="font-weight:700;text-align:center;min-height:2.4rem;";
  var rooster=el("div"); rooster.className="grid"; rooster.style.gridTemplateColumns="repeat("+N+",84px)"; rooster.style.justifyContent="center";
  vlak.appendChild(clue); vlak.appendChild(rooster);
  var vakken=[];
  function tekenKaart(){ rooster.innerHTML=""; vakken=[];
    for(var i=0;i<N*N;i++){ var b=knop(kaart[i].w); b.style.cssText="width:84px;height:64px;font-weight:700;font-size:.8rem;padding:.2rem;";
      (function(idx){ b.addEventListener("click",function(){ klik(idx,b); }); })(i); vakken.push(b); rooster.appendChild(b); } }
  function vraag(){ if(klaar) return;
    var open=[]; for(var i=0;i<N*N;i++){ if(!kaart[i].gemerkt) open.push(i); }
    if(!open.length){ return einde(); }
    var idx=open[Math.floor(Math.random()*open.length)];
    gevraagd=kaart[idx].w; clue.textContent="Welk woord past hierbij?  "+kaart[idx].h; }
  function klik(idx,b){ if(klaar||kaart[idx].gemerkt) return;
    if(kaart[idx].w===gevraagd){ kaart[idx].gemerkt=true; b.style.background="#bbf7d0"; b.disabled=true; streep++; Speelhal.bezig(streep*10);
      if(heeftStreep()){ return einde(true); } vraag(); }
    else { b.style.borderColor="#c0272d"; setTimeout(function(){ b.style.borderColor="#e6e8f0"; },400); } }
  function heeftStreep(){ var i,j;
    for(i=0;i<N;i++){ var r=true,c=true; for(j=0;j<N;j++){ if(!kaart[i*N+j].gemerkt) r=false; if(!kaart[j*N+i].gemerkt) c=false; } if(r||c) return true; }
    var d1=true,d2=true; for(i=0;i<N;i++){ if(!kaart[i*N+i].gemerkt) d1=false; if(!kaart[i*N+(N-1-i)].gemerkt) d2=false; }
    return d1||d2; }
  function einde(gewonnen){ klaar=true; clue.textContent=gewonnen?"Bingo! Een hele rij vol.":"Kaart vol.";
    Speelhal.klaar({ score:gewonnen?100:0, tijdMs: Date.now()-begin, gewonnen:!!gewonnen, detail: streep+" vakjes gemarkeerd" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ kaart=[]; for(var i=0;i<N*N;i++){ var k=LIJST[Math.floor(Math.random()*LIJST.length)]; kaart.push({ w:k.w, h:k.h, gemerkt:false }); }
    streep=0; klaar=false; begin=Date.now(); Speelhal.bezig(0); tekenKaart(); vraag(); }
  nieuw();

})();
