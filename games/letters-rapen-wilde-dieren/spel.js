(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var RACK="ABDEEORSTTV", ALLOWED=["vos", "das", "beer", "otter"], SECONDEN=70;
  var punten=0, klaar=false, begin=0, timer=null, gebruikt={};
  var kop=el("p"); kop.className="klad"; kop.style.textAlign="center";
  var rackEl=el("p"); rackEl.style.cssText="font-size:1.6rem;letter-spacing:.4rem;font-weight:700;text-align:center;text-transform:uppercase;";
  var invoer=el("input"); invoer.type="text"; invoer.autocomplete="off"; invoer.placeholder="typ een woord";
  invoer.style.cssText="font-size:1.2rem;padding:.4rem .6rem;text-align:center;border:1px solid #e6e8f0;border-radius:8px;";
  var gevondenEl=el("p"); gevondenEl.className="klad"; gevondenEl.style.textAlign="center";
  vlak.appendChild(kop); vlak.appendChild(rackEl); vlak.appendChild(invoer); vlak.appendChild(gevondenEl);
  rackEl.textContent=RACK;
  function kanVormen(w){ var pool=RACK.toLowerCase().split(""); var aan=RACK.toLowerCase().split("");
    var kopie=aan.slice(); for(var i=0;i<w.length;i++){ var idx=kopie.indexOf(w[i]); if(idx<0) return false; kopie.splice(idx,1); } return true; }
  function tel(){ var s=Math.max(0,SECONDEN-Math.round((Date.now()-begin)/1000)); kop.textContent="Nog "+s+" seconden \u2014 punten: "+punten;
    if(s<=0 && !klaar){ einde(); } }
  function check(){ if(klaar) return; var w=invoer.value.trim().toLowerCase(); invoer.value="";
    if(w.length<2 || gebruikt[w] || ALLOWED.indexOf(w)<0 || !kanVormen(w)){ invoer.style.borderColor="#c0272d";
      setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; },400); return; }
    gebruikt[w]=true; punten+=w.length; invoer.style.borderColor="#0f9d58"; setTimeout(function(){ invoer.style.borderColor="#e6e8f0"; },400);
    Speelhal.bezig(punten); gevondenEl.textContent="Gevonden: "+Object.keys(gebruikt).join(", "); }
  invoer.addEventListener("keydown",function(e){ if(e.key==="Enter") check(); });
  function einde(){ if(klaar) return; klaar=true; if(timer){ clearInterval(timer); timer=null; }
    Speelhal.klaar({ score:punten, tijdMs: Date.now()-begin, detail: Object.keys(gebruikt).length+" woorden, "+punten+" punten" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ punten=0; gebruikt={}; klaar=false; begin=Date.now(); invoer.value=""; gevondenEl.textContent="";
    Speelhal.bezig(0); if(timer) clearInterval(timer); timer=setInterval(tel,500); tel(); }
  nieuw();

})();
