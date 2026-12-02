(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koe", "geeft melk"], ["schaap", "geeft wol"], ["varken", "dier in de modder"], ["kip", "legt eieren"], ["paard", "dier om op te rijden"], ["tractor", "machine op het land"], ["stal", "schuilplaats voor dieren"], ["hooi", "gedroogd gras"], ["melk", "drank van de koe"], ["akker", "stuk grond met gewas"], ["weiland", "grasveld voor het vee"], ["boer", "werkt op het land"], ["schuur", "bergplaats op de boerderij"], ["geit", "dier met horens"], ["eend", "zwemt in de sloot"], ["graan", "zaad van de akker"], ["wortel", "oranje groente"], ["appel", "vrucht van de boom"], ["kalf", "jong van de koe"], ["konijn", "dier met lange oren"], ["vacht", "haren van een dier"], ["bonen", "groente in een peul"], ["ploeg", "keert de grond om"], ["hond", "waakhond op de boerderij"], ["eieren", "legt de kip"], ["hark", "gereedschap om te harken"], ["eg", "maakt de grond fijn"], ["wei", "grasland bij de boerderij"]], "vijf": ["paard", "akker", "graan", "appel", "vacht", "bonen", "ploeg", "weide", "plant", "koren", "bijen", "bomen"], "lettergrepen": ["koe", "schaap", "var-ken", "kip", "paard", "trac-tor", "stal", "hooi", "melk", "ak-ker", "wei-land", "boer", "schuur", "geit", "eend", "graan", "wor-tel", "ap-pel", "ko-nijn", "vacht"], "rijm": [["schuur", "muur"], ["kalf", "half"], ["geit", "bijt"], ["stal", "wal"], ["hooi", "fooi"], ["konijn", "wijn"], ["akker", "bakker"]], "spelling": [["tractor", "traktor"], ["akker", "aker"], ["geit", "geid"], ["eend", "eent"], ["wortel", "wordel"], ["konijn", "konnein"], ["weiland", "weijland"], ["varken", "varreken"], ["appel", "apel"], ["schuur", "schuhr"]], "sorteren": {"categorieen": ["dieren", "gewassen", "machines"], "indeling": {"dieren": ["koe", "schaap", "varken", "kip"], "gewassen": ["graan", "wortel", "appel", "hooi"], "machines": ["tractor", "ploeg", "hark", "eg"]}}, "zinnen": [["De", "boer", "rijdt", "met", "de", "tractor", "over", "de", "akker"], ["Elke", "ochtend", "meldt", "de", "boer", "zijn", "koeien"], ["Het", "schaap", "graast", "rustig", "in", "het", "weiland"], ["De", "kip", "legt", "een", "ei", "in", "het", "hok"]], "quiz": [["Welk dier geeft melk?", ["de koe", "de kip", "het schaap"], 0], ["Welk dier legt eieren?", ["de kip", "de koe", "het paard"], 0], ["Wat is hooi?", ["gedroogd gras", "vloeibaar voer", "een dier"], 0], ["Waar wonen de dieren op de boerderij?", ["in de stal", "in de bioscoop", "op school"], 0], ["Wat groeit op een akker?", ["graan", "een koe", "een tractor"], 0], ["Wat doe je met een tractor?", ["werken op het land", "melken", "eieren rapen"], 0], ["Wat is een kalf?", ["het jong van de koe", "een groente", "een machine"], 0], ["Wat geeft een schaap?", ["wol", "melk", "eieren"], 0], ["Wat is een weiland?", ["een grasveld voor het vee", "een schuur", "een sloot"], 0], ["Welk dier zwemt in de sloot?", ["de eend", "de kip", "het konijn"], 0]], "onnodig": [["camera", "koe", "schaap", "kip"], ["acteur", "tractor", "ploeg", "akker"], ["film", "graan", "wortel", "appel"], ["zender", "stal", "schuur", "weiland"]], "trappen": [["ei", "koe", "hooi", "akker", "konijn"]], "raad": [["koe", "Dier dat melk geeft."], ["schaap", "Dier met een dikke vacht."], ["tractor", "Machine op het land."], ["stal", "Schuilplaats voor de dieren."], ["kip", "Dier dat eieren legt."], ["schuur", "Bergplaats op de boerderij."]], "ladder": {"start": "eend", "doel": "hond", "dict": ["stal", "hooi", "melk", "boer", "geit", "eend", "kalf", "hond", "hark", "eind", "wind", "wond", "bond", "pond", "bont", "half", "halm", "kalk", "talk", "welk", "wolk", "doel", "deel", "boei", "boel", "gein", "wens", "mens", "been", "boon", "boot", "boom", "rood", "koei", "stil", "stap", "stak", "dier"]}};var woorden,idx,beginTijd,gevonden;
function nieuw(){
  woorden=schud(D.woorden.slice());idx=0;gevonden=0;beginTijd=Date.now();
  Speelhal.bezig(0);toon();
}
function scramble(w){if(w.length<2)return w;var a=w.split("");var p=w;var n=0;
  while(p===w&&n<20){schud(a);p=a.join("");n++;}return p;}
function toon(){
  vlak.innerHTML="";
  if(idx>=woorden.length)return einde();
  var w=woorden[idx][0].toLowerCase();
  vlak.appendChild(maak("p","font-weight:600;margin:.4rem 0;","Woord "+(idx+1)+" van "+woorden.length));
  vlak.appendChild(maak("p","font-size:1.7rem;letter-spacing:.2em;font-weight:700;margin:.4rem 0;",scramble(w).toUpperCase()));
  var rij=maak("div","display:flex;flex-wrap:wrap;gap:.3rem;max-width:26rem;margin-top:.4rem;");
  w.split("").forEach(function(c){
    var b=maak("button","");b.className="knopje klein";b.textContent=c;
    b.addEventListener("click",function(){kies(c,b);});
    rij.appendChild(b);
  });
  vlak.appendChild(rij);
  var gebouwd=maak("p","font-size:1.4rem;letter-spacing:.15em;font-weight:700;margin:.5rem 0;","");
  gebouwd.id="bouw";vlak.appendChild(gebouwd);
}
function kies(c,b){
  var el=document.getElementById("bouw");
  if(el.textContent.length>=woorden[idx][0].length)return;
  el.textContent+=c;b.disabled=true;
  if(el.textContent.length===woorden[idx][0].length){
    if(el.textContent.toLowerCase()===woorden[idx][0].toLowerCase()){gevonden++;Speelhal.bezig(gevonden*10);}
    setTimeout(function(){idx++;toon();},700);
  }
}
function einde(){Speelhal.klaar({score:gevonden*10,tijdMs:Date.now()-beginTijd,zetten:woorden.length,gewonnen:gevonden>=woorden.length-1,detail:gevonden+" van "+woorden.length+" goed"});}
window.spelOpnieuw=nieuw;nieuw();
})();
