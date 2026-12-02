(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var N=14, WOORDEN=["KOOLMEES", "OOIEVAAR", "SPREEUW", "SPECHT", "REIGER", "EKSTER", "MEREL", "VINK", "MUS", "UIL"], LETTERS="XLIUZDSMJEGUPFAOLOKAJVGHPQKXGYGUANIPQEIBUXECZSMSIWBVFRYQKTUPOUEVJYMYMKSCGROOSEORSVXUTVQEJBINMPUQIREBJETUYEELRVEERIWUWWSCVWOIYTBMXWALHPGAGOBEAEPQATZAGEAYKMYRGITJUIRSFRQIREBJOASNNVSYJYBLPRAFTJCYXNCD", GEHEIM=null;
  var gevonden={}, groen={}, eerste=-1, klaar=false, begin=0;
  var rooster=el("div"); rooster.className="grid";
  rooster.style.gridTemplateColumns="repeat("+N+",32px)"; rooster.style.gap="3px";
  var vakken=[];
  for(var i=0;i<N*N;i++){ var b=knop(LETTERS[i],"knopje"); b.style.cssText="width:32px;height:32px;font-weight:700;font-size:.78rem;";
    (function(idx){ b.addEventListener("click",function(){ klik(idx); }); })(i); vakken.push(b); rooster.appendChild(b); }
  var lijst=el("p"); lijst.className="klad"; var geheimEl=el("p"); geheimEl.className="klad";
  vlak.appendChild(rooster); vlak.appendChild(lijst); if(GEHEIM) vlak.appendChild(geheimEl);
  function toonLijst(){
    lijst.textContent="Te vinden: "+WOORDEN.map(function(w){ return gevonden[w]? w+" \u2713":w; }).join("   ");
    if(GEHEIM){ var aantal=Object.keys(gevonden).length;
      geheimEl.textContent="Geheim woord: "+GEHEIM.split("").map(function(c,idx){ return idx<aantal?c:"_"; }).join(" "); }
  }
  function lijn(a,b){
    var r1=Math.floor(a/N), c1=a%N, r2=Math.floor(b/N), c2=b%N, dr=r2-r1, dc=c2-c1;
    if(dr && dc && Math.abs(dr)!==Math.abs(dc)) return null;
    var st=Math.max(Math.abs(dr),Math.abs(dc)); if(!st) return null;
    var sr=dr?dr/Math.abs(dr):0, sc=dc?dc/Math.abs(dc):0, s="", cellen=[];
    for(var k2=0;k2<=st;k2++){ var i2=(r1+sr*k2)*N+(c1+sc*k2); s+=LETTERS[i2]; cellen.push(i2); }
    return { w:s, cellen:cellen };
  }
  function klik(i){ if(klaar) return;
    if(eerste<0){ eerste=i; teken(); return; }
    var l=lijn(eerste,i);
    if(l && WOORDEN.indexOf(l.w)>=0 && !gevonden[l.w]){ gevonden[l.w]=true; l.cellen.forEach(function(c){ groen[c]=1; }); }
    eerste=-1; teken();
    if(Object.keys(gevonden).length===WOORDEN.length) einde();
  }
  function teken(){ vakken.forEach(function(v,idx){
      v.style.background = groen[idx] ? "#bbf7d0" : (eerste===idx ? "#c7d2fe" : "#fff"); }); toonLijst(); }
  function einde(){ klaar=true; toonLijst();
    Speelhal.klaar({ score: Math.max(0,600-Math.round((Date.now()-begin)/1000)), tijdMs: Date.now()-begin,
      gewonnen:true, detail: WOORDEN.length+" woorden gevonden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ gevonden={}; groen={}; eerste=-1; klaar=false; begin=Date.now(); Speelhal.bezig(0); teken(); }
  nieuw();

})();
