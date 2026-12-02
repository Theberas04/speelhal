(function () {
  "use strict";

  var vlak = document.getElementById("vlak");
  function el(tag, tekst, klasse){ var e=document.createElement(tag); if(tekst!=null) e.textContent=tekst; if(klasse) e.className=klasse; return e; }
  function knop(tekst, klasse){ var b=el("button",tekst,klasse||"knopje klein"); b.type="button"; return b; }
  function schud(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function j(op){ return JSON.stringify(op); }

  var GROEPEN=[{"naam": "Roofdieren", "woorden": ["leeuw", "tijger", "beer", "wolf", "vos", "lynx"]}, {"naam": "Planteneters", "woorden": ["hert", "eekhoorn", "olifant"]}, {"naam": "Kleine zoogdieren", "woorden": ["das", "egel", "otter"]}]; var alle=[]; GROEPEN.forEach(function(g){ g.woorden.forEach(function(w){ alle.push(w); }); });
  var geplaatst=0, klaar=false, begin=0, gekozen=null;
  var chips=el("div"); chips.className="grid"; chips.style.gridTemplateColumns="repeat(4,minmax(70px,auto))"; chips.style.justifyContent="center"; chips.style.gap=".4rem";
  var dozen=el("div"); dozen.style.cssText="display:flex;gap:.8rem;justify-content:center;flex-wrap:wrap;margin-top:.8rem;";
  vlak.appendChild(chips); vlak.appendChild(dozen);
  var chipEls={};
  schud(alle.slice()).forEach(function(w){ var b=knop(w); b.style.cssText="padding:.4rem .8rem;font-weight:700;";
    (function(k){ b.addEventListener("click",function(){ kies(k,b); }); })(w); chips.appendChild(b); chipEls[w]=b; });
  GROEPEN.forEach(function(g){ var doos=knop(g.naam); doos.className="knopje"; doos.style.cssText="padding:.7rem 1rem;min-width:120px;font-weight:700;flex-direction:column;";
    doos.style.display="flex"; var inhoud=el("span",""); inhoud.style.cssText="font-weight:400;font-size:.85rem;min-height:1.1rem;";
    doos.appendChild(inhoud); (function(gr,el2){ doos.addEventListener("click",function(){ leg(gr,el2); }); })(g,inhoud); dozen.appendChild(doos); });
  var dozenEls = {};
  Array.prototype.forEach.call(dozen.children,function(dd,idx){ dozenEls[GROEPEN[idx].naam]=dd; });
  function kies(w,b){ if(klaar||b.disabled) return; gekozen=w;
    Object.keys(chipEls).forEach(function(x){ chipEls[x].style.outline=""; }); b.style.outline="3px solid #2563eb"; }
  function leg(g,inhoud){ if(klaar||!gekozen) return;
    var w=gekozen; var thuis=g.woorden.indexOf(w)>=0;
    if(thuis){ chipEls[w].disabled=true; chipEls[w].style.opacity=".35"; gekozen=null; geplaatst++; inhoud.textContent+=(inhoud.textContent?" ":"")+w;
      Speelhal.bezig(geplaatst*10); if(geplaatst===alle.length) einde(); }
    else { var b=chipEls[w]; b.style.borderColor="#c0272d"; setTimeout(function(){ b.style.borderColor="#e6e8f0"; },400); }
  }
  function einde(){ klaar=true; var s=Math.round((Date.now()-begin)/1000);
    Speelhal.klaar({ score: Math.max(0,600-s), tijdMs: Date.now()-begin, gewonnen:true, detail: alle.length+" woorden gesorteerd" }); }
  window.spelOpnieuw=function(){ nieuw(); };
  function nieuw(){ geplaatst=0; gekozen=null; klaar=false; begin=Date.now();
    Object.keys(chipEls).forEach(function(x){ chipEls[x].disabled=false; chipEls[x].style.opacity="1"; chipEls[x].style.outline=""; chipEls[x].style.borderColor="#e6e8f0"; });
    Array.prototype.forEach.call(dozen.children,function(dd){ dd.children[0].textContent=""; });
    Speelhal.bezig(0); }
  nieuw();

})();
