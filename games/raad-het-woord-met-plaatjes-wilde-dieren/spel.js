(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  function tekenDier(ctx, s){
    ctx.clearRect(0,0,300,220);
    ctx.save(); ctx.translate(120,120); ctx.lineJoin="round";
    var k = s.k || "#999";
    function duister(hex){ var n=parseInt(hex.slice(1),16); var r=(n>>16)&255,g=(n>>8)&255,b=n&255;
      r=Math.max(0,r-70); g=Math.max(0,g-70); b=Math.max(0,b-70);
      return "rgb("+r+","+g+","+b+")"; }
    var d = duister(k);
    if(s.t==="vis"){
      ctx.fillStyle=k; ctx.beginPath(); ctx.ellipse(0,0,62,34,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(56,0); ctx.lineTo(96,-26); ctx.lineTo(96,26); ctx.closePath(); ctx.fill();
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(-34,-6,7,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-34,-6,3,0,Math.PI*2); ctx.fill();
    } else if(s.t==="vogel"){
      var g = s.klein?0.7:1;
      ctx.save(); ctx.scale(g,g);
      ctx.fillStyle=k; ctx.beginPath(); ctx.ellipse(0,10,48,40,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(-40,-24,26,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle=d; ctx.lineWidth=4; ctx.beginPath();
      ctx.moveTo(-14,44); ctx.lineTo(-14,62); ctx.moveTo(14,44); ctx.lineTo(14,62); ctx.stroke();
      ctx.fillStyle="#f59e0b"; ctx.beginPath(); ctx.moveTo(-66,-24); ctx.lineTo(-86,-18); ctx.lineTo(-66,-12); ctx.closePath(); ctx.fill();
      if(s.kam){ ctx.fillStyle="#c0272d"; ctx.beginPath(); ctx.arc(-40,-46,10,Math.PI,0); ctx.fill(); }
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(-48,-30,6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-48,-30,3,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=d; ctx.beginPath(); ctx.ellipse(20,20,20,14,0.4,0,Math.PI*2); ctx.fill();
      ctx.restore();
    } else if(s.t==="schildpad"){
      ctx.fillStyle="#6b8f4e"; ctx.beginPath(); ctx.ellipse(-70,-6,18,16,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle=k; ctx.beginPath(); ctx.ellipse(0,4,58,34,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle=d; ctx.lineWidth=3;
      for(var i=-2;i<=2;i++){ ctx.beginPath(); ctx.moveTo(i*18,4-32); ctx.lineTo(i*18,4+32); ctx.stroke(); }
      ctx.beginPath(); ctx.moveTo(-56,4); ctx.lineTo(56,4); ctx.stroke();
      ctx.fillStyle="#6b8f4e";
      ctx.beginPath(); ctx.ellipse(-40,32,10,8,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(34,32,10,8,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-74,-10,3,0,Math.PI*2); ctx.fill();
    } else if(s.t==="slang"){
      ctx.strokeStyle=k; ctx.lineWidth=22; ctx.lineCap="round"; ctx.beginPath();
      ctx.moveTo(-90,40); ctx.bezierCurveTo(-40,-40,40,60,80,-30); ctx.stroke();
      ctx.fillStyle=k; ctx.beginPath(); ctx.ellipse(-96,44,26,20,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(-104,40,5,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-104,40,2,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle="#b91c1c"; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-118,52); ctx.lineTo(-88,52); ctx.stroke();
    } else if(s.t==="olifant"){
      ctx.fillStyle=k; ctx.beginPath(); ctx.ellipse(10,0,66,40,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(-56,-18,32,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-40,-22,20,26,0,0,Math.PI*2); ctx.fill();
      ctx.strokeStyle=k; ctx.lineWidth=16; ctx.beginPath();
      ctx.moveTo(-72,0); ctx.quadraticCurveTo(-100,26,-84,54); ctx.stroke();
      ctx.fillStyle=d;
      ctx.fillRect(-40,30,16,34); ctx.fillRect(-6,32,16,34); ctx.fillRect(24,32,16,34); ctx.fillRect(50,30,16,34);
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(-66,-24,6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-66,-24,3,0,Math.PI*2); ctx.fill();
    } else {
      // viervoeter
      ctx.fillStyle=d; ctx.fillRect(-40,20,16,44); ctx.fillRect(-6,20,16,44); ctx.fillRect(26,20,16,44);
      ctx.fillStyle=k; ctx.beginPath(); ctx.ellipse(0,-6,64,32,0,0,Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(-62,-22,28,0,Math.PI*2); ctx.fill();
      // oren
      var oren = s.oren || "klein";
      ctx.fillStyle=k;
      function oor(cx,cy,rx,ry){ ctx.beginPath(); ctx.ellipse(cx,cy,rx,ry,0,0,Math.PI*2); ctx.fill(); }
      if(oren==="hang"){ ctx.fillStyle=d; oor(-80,-18,10,18); oor(-44,-18,10,18); }
      else if(oren==="punt"){ ctx.beginPath(); ctx.moveTo(-80,-36); ctx.lineTo(-70,-64); ctx.lineTo(-58,-38); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-52,-38); ctx.lineTo(-42,-64); ctx.lineTo(-32,-36); ctx.closePath(); ctx.fill(); }
      else if(oren==="lang"){ oor(-76,-58,9,28); oor(-48,-58,9,28); }
      else { oor(-80,-40,8,11); oor(-46,-40,8,11); }
      if(s.plukjes){ ctx.strokeStyle=d; ctx.lineWidth=3;
        ctx.beginPath(); ctx.moveTo(-70,-64); ctx.lineTo(-74,-80); ctx.moveTo(-42,-64); ctx.lineTo(-38,-80); ctx.stroke(); }
      if(s.horen){ ctx.strokeStyle="#8a7f6b"; ctx.lineWidth=4;
        ctx.beginPath(); ctx.moveTo(-70,-44); ctx.lineTo(-78,-70); ctx.moveTo(-52,-44); ctx.lineTo(-44,-70); ctx.stroke(); }
      if(s.gewei){ ctx.strokeStyle="#7c5a2a"; ctx.lineWidth=4;
        ctx.beginPath(); ctx.moveTo(-70,-44); ctx.lineTo(-70,-78); ctx.moveTo(-70,-62); ctx.lineTo(-86,-76);
        ctx.moveTo(-52,-44); ctx.lineTo(-52,-78); ctx.moveTo(-52,-62); ctx.lineTo(-36,-76); ctx.stroke(); }
      // manen
      if(s.manen){ ctx.strokeStyle=d; ctx.lineWidth=5;
        for(var a=-1.4;a<=1.4;a+=0.28){ ctx.beginPath(); ctx.moveTo(-62+Math.cos(a)*26,-22+Math.sin(a)*26);
          ctx.lineTo(-62+Math.cos(a)*40,-22+Math.sin(a)*40); ctx.stroke(); } }
      // snuit + oog
      ctx.fillStyle=d; ctx.beginPath(); ctx.ellipse(-78,-10,12,9,0,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#fff"; ctx.beginPath(); ctx.arc(-70,-26,6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle="#111"; ctx.beginPath(); ctx.arc(-70,-26,3,0,Math.PI*2); ctx.fill();
      // staart
      var st = s.staart || "geen";
      if(st==="krul"){ ctx.strokeStyle=k; ctx.lineWidth=6; ctx.beginPath(); ctx.arc(66,-14,10,Math.PI*0.2,Math.PI*1.6); ctx.stroke(); }
      else if(st==="lang"){ ctx.strokeStyle=k; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(60,-8); ctx.lineTo(84,-40); ctx.stroke();
        ctx.beginPath(); ctx.arc(88,-46,8,0,Math.PI*2); ctx.fillStyle=k; ctx.fill(); }
      else if(st==="pluis"){ ctx.fillStyle=k; ctx.beginPath(); ctx.arc(72,-24,22,0,Math.PI*2); ctx.fill(); }
      else if(st==="recht"){ ctx.strokeStyle=k; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(60,-8); ctx.lineTo(80,-30); ctx.stroke(); }
      else if(st==="klein"){ ctx.strokeStyle=k; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(60,-8); ctx.lineTo(76,-18); ctx.stroke(); }
      // patronen
      var p = s.patroon;
      if(p==="vlekken"){ ctx.fillStyle=d; var vlek=[[-20,-14,12],[18,-2,14],[40,-16,10],[-2,10,9]];
        vlek.forEach(function(v){ ctx.beginPath(); ctx.ellipse(v[0],v[1],v[2],v[2]*0.8,0,0,Math.PI*2); ctx.fill(); }); }
      else if(p==="strepen"){ ctx.strokeStyle=d; ctx.lineWidth=5;
        for(var x=-40;x<=44;x+=16){ ctx.beginPath(); ctx.moveTo(x,-30); ctx.lineTo(x-6,22); ctx.stroke(); } }
      else if(p==="wolk"){ ctx.strokeStyle=d; ctx.lineWidth=4;
        for(var c=-56;c<=56;c+=14){ ctx.beginPath(); ctx.arc(c,-30,8,Math.PI,0); ctx.stroke(); } }
      else if(p==="masker"){ ctx.fillStyle="#1b1f2a"; ctx.fillRect(-86,-24,44,10); }
      else if(p==="stekels"){ ctx.fillStyle=d;
        for(var sx=-52;sx<=52;sx+=10){ ctx.beginPath(); ctx.moveTo(sx,-30); ctx.lineTo(sx+5,-50); ctx.lineTo(sx+10,-30); ctx.closePath(); ctx.fill(); } }
    }
    ctx.restore();
  }

  var LIJST=[{"w": "leeuw", "s": {"t": "viervoeter", "k": "#d9a441", "oren": "klein", "staart": "pluis", "manen": true}, "c": "Koning van de savanne met een grote manen."}, {"w": "tijger", "s": {"t": "viervoeter", "k": "#e08a2a", "oren": "klein", "staart": "lang", "patroon": "strepen"}, "c": "Groot gestreept roofdier uit de jungle."}, {"w": "beer", "s": {"t": "viervoeter", "k": "#6b4a2b", "oren": "klein", "staart": "klein"}, "c": "Groot harig dier dat van honing houdt."}, {"w": "wolf", "s": {"t": "viervoeter", "k": "#8f8f8f", "oren": "punt", "staart": "lang"}, "c": "Jaagt in een roedel en huilt naar de maan."}, {"w": "vos", "s": {"t": "viervoeter", "k": "#c9642a", "oren": "punt", "staart": "pluis"}, "c": "Slimme roodharige jager."}, {"w": "hert", "s": {"t": "viervoeter", "k": "#a97742", "oren": "punt", "staart": "klein", "gewei": true}, "c": "Draagt een groot gewei op zijn kop."}, {"w": "eekhoorn", "s": {"t": "viervoeter", "k": "#b5651d", "oren": "klein", "staart": "pluis"}, "c": "Springt van tak naar tak en eet noten."}, {"w": "das", "s": {"t": "viervoeter", "k": "#6b6b6b", "oren": "klein", "staart": "klein", "patroon": "masker"}, "c": "Graaft holen en heeft een zwart-wit gezicht."}, {"w": "egel", "s": {"t": "viervoeter", "k": "#7d6b57", "oren": "klein", "staart": "klein", "patroon": "stekels"}, "c": "Rolt zich op met scherpe stekels."}, {"w": "otter", "s": {"t": "viervoeter", "k": "#7a5a3a", "oren": "klein", "staart": "lang"}, "c": "Zwemt vrolijk in de rivier om vis."}, {"w": "lynx", "s": {"t": "viervoeter", "k": "#cfae7a", "oren": "punt", "staart": "klein", "plukjes": true}, "c": "Wilde kat met plukjes aan de oren."}, {"w": "olifant", "s": {"t": "olifant", "k": "#9aa0a6"}, "c": "Reus met een lange slurf."}]; var volgorde=schud(LIJST.slice()), i=0, goed=0, klaar=false, begin=0;
  var canvas=el("canvas"); canvas.width=300; canvas.height=220; canvas.style.background="#fff";
  var ctx=canvas.getContext("2d");
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  var rij=el("div"); rij.style.cssText="display:flex;gap:.5rem;justify-content:center;";
  var skip=knop("Sla over"); rij.appendChild(invoer); rij.appendChild(skip);
  vlak.appendChild(canvas); vlak.appendChild(kop); vlak.appendChild(rij);
  function toon(){ if(i>=volgorde.length) return einde();
    tekenDier(ctx, volgorde[i].s);
    kop.textContent="Raad het woord ("+(i+1)+" van "+volgorde.length+") \u2014 begint met '"+volgorde[i].w[0].toUpperCase()+"', "+volgorde[i].w.length+" letters";
    invoer.value=""; invoer.focus(); }
  function volgende(){ i++; setTimeout(toon,350); }
  invoer.addEventListener("keydown",function(e){ if(e.key!=="Enter") return;
    if(invoer.value.trim().toLowerCase()===volgorde[i].w){ goed++; invoer.style.borderColor="#0f9d58"; Speelhal.bezig(goed*100); volgende(); }
    else { invoer.style.borderColor="#c0272d"; setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; },400); } });
  skip.addEventListener("click",function(){ if(!klaar) volgende(); });
  function einde(){ klaar=true; Speelhal.klaar({ score:goed*100, tijdMs: Date.now()-begin, gewonnen:goed>=Math.ceil(volgorde.length/2),
    detail: goed+" van "+volgorde.length+" geraden" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ volgorde=schud(LIJST.slice()); i=0; goed=0; begin=Date.now(); klaar=false; Speelhal.bezig(0); toon(); }
  nieuw();

})();
