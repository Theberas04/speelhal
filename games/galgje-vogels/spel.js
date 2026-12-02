(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var LIJST=[{"w": "merel", "h": "Zwarte vogel met oranje snavel die mooi zingt."}, {"w": "mus", "h": "Klein bruin vogeltje op het terras."}, {"w": "roodborst", "h": "Klein vogeltje met een oranje borst."}, {"w": "koolmees", "h": "Geel met zwart buikje op de voedersilo."}, {"w": "vink", "h": "Bonte zangvogel met een rode borst."}, {"w": "spreeuw", "h": "Vogel met glanzend verenkleed die geluiden nadoet."}, {"w": "ekster", "h": "Zwart-witte vogel met een lange staart."}, {"w": "specht", "h": "Klopt met zijn snavel gaten in de boom."}, {"w": "uil", "h": "Jaagt 's nachts en draait zijn kop heel ver."}, {"w": "buizerd", "h": "Roofvogel die zweeft boven het veld."}, {"w": "ooievaar", "h": "Grote vogel die op één been staat."}, {"w": "reiger", "h": "Staat stil in het water om vis te vangen."}], HINTS=false;
  var canvas=el("canvas"); canvas.width=300; canvas.height=200; canvas.style.background="#fff";
  var ctx=canvas.getContext("2d");
  var woordEl=el("p"); woordEl.style.cssText="font-size:1.7rem;letter-spacing:.45rem;font-weight:700;text-align:center;margin:.4rem 0;";
  var hintEl=el("p"); hintEl.className="klad";
  var lettervak=el("div"); lettervak.className="grid"; lettervak.style.gridTemplateColumns="repeat(9,34px)"; lettervak.style.justifyContent="center";
  vlak.appendChild(canvas); vlak.appendChild(woordEl); vlak.appendChild(hintEl); vlak.appendChild(lettervak);
  var knoppen={}, geheim="", geraden={}, fout=0, klaar=false, info="", MAX=7;
  "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").forEach(function(l){
    var b=knop(l,"knopje"); b.style.cssText="width:34px;height:34px;font-weight:700;";
    b.addEventListener("click",function(){ raad(l); }); knoppen[l]=b; lettervak.appendChild(b); });
  function teken(){
    ctx.clearRect(0,0,300,200); ctx.strokeStyle="#374151"; ctx.lineWidth=5; ctx.beginPath();
    ctx.moveTo(30,180); ctx.lineTo(150,180); ctx.moveTo(70,180); ctx.lineTo(70,20); ctx.lineTo(190,20); ctx.lineTo(190,48); ctx.stroke();
    ctx.strokeStyle="#111827"; ctx.lineWidth=4;
    if(fout>0){ ctx.beginPath(); ctx.arc(190,66,17,0,Math.PI*2); ctx.stroke(); }
    if(fout>1){ ctx.beginPath(); ctx.moveTo(190,83); ctx.lineTo(190,135); ctx.stroke(); }
    if(fout>2){ ctx.beginPath(); ctx.moveTo(190,96); ctx.lineTo(164,120); ctx.stroke(); }
    if(fout>3){ ctx.beginPath(); ctx.moveTo(190,96); ctx.lineTo(216,120); ctx.stroke(); }
    if(fout>4){ ctx.beginPath(); ctx.moveTo(190,135); ctx.lineTo(170,172); ctx.stroke(); }
    if(fout>5){ ctx.beginPath(); ctx.moveTo(190,135); ctx.lineTo(210,172); ctx.stroke(); }
    if(fout>6){ ctx.beginPath(); ctx.moveTo(170,172); ctx.lineTo(172,180); ctx.moveTo(210,172); ctx.lineTo(208,180); ctx.stroke(); }
    woordEl.textContent = geheim.split("").map(function(c){ return geraden[c]?c:"_"; }).join(" ");
  }
  function raad(l){ if(klaar || geraden[l]) return; geraden[l]=true; knoppen[l].disabled=true; knoppen[l].style.opacity=".35";
    if(geheim.indexOf(l)<0){ fout++; if(HINTS && info) hintEl.textContent="Hint: "+info; }
    Speelhal.bezig(geheim.split("").filter(function(c){ return geraden[c]; }).length);
    teken();
    if(geheim.split("").every(function(c){ return geraden[c]; })) einde(true);
    else if(fout>=MAX) einde(false);
  }
  function einde(gewonnen){ klaar=true;
    Speelhal.klaar({ score: gewonnen?100:0, gewonnen:gewonnen,
      detail: gewonnen ? ("geraden met "+fout+" fout(en): "+geheim) : ("het woord was "+geheim) }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ var k=LIJST[Math.floor(Math.random()*LIJST.length)]; geheim=k.w.toUpperCase(); info=k.h;
    geraden={}; fout=0; klaar=false; hintEl.textContent=""; 
    for(var l in knoppen){ knoppen[l].disabled=false; knoppen[l].style.opacity="1"; }
    Speelhal.bezig(0); teken(); }
  nieuw();

})();
