(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koe", "geeft melk"], ["schaap", "geeft wol"], ["varken", "dier in de modder"], ["kip", "legt eieren"], ["paard", "dier om op te rijden"], ["tractor", "machine op het land"], ["stal", "schuilplaats voor dieren"], ["hooi", "gedroogd gras"], ["melk", "drank van de koe"], ["akker", "stuk grond met gewas"], ["weiland", "grasveld voor het vee"], ["boer", "werkt op het land"], ["schuur", "bergplaats op de boerderij"], ["geit", "dier met horens"], ["eend", "zwemt in de sloot"], ["graan", "zaad van de akker"], ["wortel", "oranje groente"], ["appel", "vrucht van de boom"], ["kalf", "jong van de koe"], ["konijn", "dier met lange oren"], ["vacht", "haren van een dier"], ["bonen", "groente in een peul"], ["ploeg", "keert de grond om"], ["hond", "waakhond op de boerderij"], ["eieren", "legt de kip"], ["hark", "gereedschap om te harken"], ["eg", "maakt de grond fijn"], ["wei", "grasland bij de boerderij"]], "vijf": ["paard", "akker", "graan", "appel", "vacht", "bonen", "ploeg", "weide", "plant", "koren", "bijen", "bomen"], "lettergrepen": ["koe", "schaap", "var-ken", "kip", "paard", "trac-tor", "stal", "hooi", "melk", "ak-ker", "wei-land", "boer", "schuur", "geit", "eend", "graan", "wor-tel", "ap-pel", "ko-nijn", "vacht"], "rijm": [["schuur", "muur"], ["kalf", "half"], ["geit", "bijt"], ["stal", "wal"], ["hooi", "fooi"], ["konijn", "wijn"], ["akker", "bakker"]], "spelling": [["tractor", "traktor"], ["akker", "aker"], ["geit", "geid"], ["eend", "eent"], ["wortel", "wordel"], ["konijn", "konnein"], ["weiland", "weijland"], ["varken", "varreken"], ["appel", "apel"], ["schuur", "schuhr"]], "sorteren": {"categorieen": ["dieren", "gewassen", "machines"], "indeling": {"dieren": ["koe", "schaap", "varken", "kip"], "gewassen": ["graan", "wortel", "appel", "hooi"], "machines": ["tractor", "ploeg", "hark", "eg"]}}, "zinnen": [["De", "boer", "rijdt", "met", "de", "tractor", "over", "de", "akker"], ["Elke", "ochtend", "meldt", "de", "boer", "zijn", "koeien"], ["Het", "schaap", "graast", "rustig", "in", "het", "weiland"], ["De", "kip", "legt", "een", "ei", "in", "het", "hok"]], "quiz": [["Welk dier geeft melk?", ["de koe", "de kip", "het schaap"], 0], ["Welk dier legt eieren?", ["de kip", "de koe", "het paard"], 0], ["Wat is hooi?", ["gedroogd gras", "vloeibaar voer", "een dier"], 0], ["Waar wonen de dieren op de boerderij?", ["in de stal", "in de bioscoop", "op school"], 0], ["Wat groeit op een akker?", ["graan", "een koe", "een tractor"], 0], ["Wat doe je met een tractor?", ["werken op het land", "melken", "eieren rapen"], 0], ["Wat is een kalf?", ["het jong van de koe", "een groente", "een machine"], 0], ["Wat geeft een schaap?", ["wol", "melk", "eieren"], 0], ["Wat is een weiland?", ["een grasveld voor het vee", "een schuur", "een sloot"], 0], ["Welk dier zwemt in de sloot?", ["de eend", "de kip", "het konijn"], 0]], "onnodig": [["camera", "koe", "schaap", "kip"], ["acteur", "tractor", "ploeg", "akker"], ["film", "graan", "wortel", "appel"], ["zender", "stal", "schuur", "weiland"]], "trappen": [["ei", "koe", "hooi", "akker", "konijn"]], "raad": [["koe", "Dier dat melk geeft."], ["schaap", "Dier met een dikke vacht."], ["tractor", "Machine op het land."], ["stal", "Schuilplaats voor de dieren."], ["kip", "Dier dat eieren legt."], ["schuur", "Bergplaats op de boerderij."]], "ladder": {"start": "eend", "doel": "hond", "dict": ["stal", "hooi", "melk", "boer", "geit", "eend", "kalf", "hond", "hark", "eind", "wind", "wond", "bond", "pond", "bont", "half", "halm", "kalk", "talk", "welk", "wolk", "doel", "deel", "boei", "boel", "gein", "wens", "mens", "been", "boon", "boot", "boom", "rood", "koei", "stil", "stap", "stak", "dier"]}};var idx,goed,beginTijd;
function nieuw(){idx=0;goed=0;beginTijd=Date.now();Speelhal.bezig(0);toon();}
function spreek(w){
  try{if(window.speechSynthesis){var u=new SpeechSynthesisUtterance(w);u.lang="nl-NL";window.speechSynthesis.cancel();window.speechSynthesis.speak(u);}}catch(e){}
}
function toon(){
  vlak.innerHTML="";
  if(idx>=D.woorden.length)return einde();
  var w=D.woorden[idx];
  vlak.appendChild(maak("p","font-weight:600;margin:.4rem 0;","Woord "+(idx+1)+" van "+D.woorden.length));
  vlak.appendChild(maak("p","color:#334155;margin:.2rem 0;",w[1]));
  var luister=maak("button","");luister.className="knopje klein";luister.textContent="Luister";
  luister.addEventListener("click",function(){spreek(w[0]);});
  vlak.appendChild(luister);
  var toon2=maak("button","");toon2.className="knopje klein";toon2.textContent="Toon even";
  toon2.addEventListener("click",function(){var el=document.getElementById("tip");el.textContent=w[0];el.style.visibility="visible";setTimeout(function(){el.style.visibility="hidden";},1200);});
  vlak.appendChild(toon2);
  var tip=maak("p","font-size:1.4rem;font-weight:700;visibility:hidden;","");tip.id="tip";vlak.appendChild(tip);
  var inp=document.createElement("input");inp.type="text";inp.id="invoer";inp.className="knopje klein";inp.style.maxWidth="16rem";
  vlak.appendChild(inp);
  var ok=maak("button","");ok.className="knopje klein";ok.textContent="Klaar";
  ok.addEventListener("click",function(){controleer(w[0]);});
  vlak.appendChild(ok);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter")controleer(w[0]);});
  spreek(w[0]);
}
function controleer(juist){
  var inp=document.getElementById("invoer");if(!inp)return;
  if((inp.value||"").trim().toLowerCase()===juist.toLowerCase()){goed++;Speelhal.bezig(goed*10);}
  idx++;setTimeout(toon,300);
}
function einde(){Speelhal.klaar({score:goed*10,tijdMs:Date.now()-beginTijd,zetten:D.woorden.length,gewonnen:goed>=D.woorden.length-2,detail:goed+" van "+D.woorden.length+" goed"});}
window.spelOpnieuw=nieuw;nieuw();
})();
