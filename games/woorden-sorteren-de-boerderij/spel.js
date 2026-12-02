(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koe", "geeft melk"], ["schaap", "geeft wol"], ["varken", "dier in de modder"], ["kip", "legt eieren"], ["paard", "dier om op te rijden"], ["tractor", "machine op het land"], ["stal", "schuilplaats voor dieren"], ["hooi", "gedroogd gras"], ["melk", "drank van de koe"], ["akker", "stuk grond met gewas"], ["weiland", "grasveld voor het vee"], ["boer", "werkt op het land"], ["schuur", "bergplaats op de boerderij"], ["geit", "dier met horens"], ["eend", "zwemt in de sloot"], ["graan", "zaad van de akker"], ["wortel", "oranje groente"], ["appel", "vrucht van de boom"], ["kalf", "jong van de koe"], ["konijn", "dier met lange oren"], ["vacht", "haren van een dier"], ["bonen", "groente in een peul"], ["ploeg", "keert de grond om"], ["hond", "waakhond op de boerderij"], ["eieren", "legt de kip"], ["hark", "gereedschap om te harken"], ["eg", "maakt de grond fijn"], ["wei", "grasland bij de boerderij"]], "vijf": ["paard", "akker", "graan", "appel", "vacht", "bonen", "ploeg", "weide", "plant", "koren", "bijen", "bomen"], "lettergrepen": ["koe", "schaap", "var-ken", "kip", "paard", "trac-tor", "stal", "hooi", "melk", "ak-ker", "wei-land", "boer", "schuur", "geit", "eend", "graan", "wor-tel", "ap-pel", "ko-nijn", "vacht"], "rijm": [["schuur", "muur"], ["kalf", "half"], ["geit", "bijt"], ["stal", "wal"], ["hooi", "fooi"], ["konijn", "wijn"], ["akker", "bakker"]], "spelling": [["tractor", "traktor"], ["akker", "aker"], ["geit", "geid"], ["eend", "eent"], ["wortel", "wordel"], ["konijn", "konnein"], ["weiland", "weijland"], ["varken", "varreken"], ["appel", "apel"], ["schuur", "schuhr"]], "sorteren": {"categorieen": ["dieren", "gewassen", "machines"], "indeling": {"dieren": ["koe", "schaap", "varken", "kip"], "gewassen": ["graan", "wortel", "appel", "hooi"], "machines": ["tractor", "ploeg", "hark", "eg"]}}, "zinnen": [["De", "boer", "rijdt", "met", "de", "tractor", "over", "de", "akker"], ["Elke", "ochtend", "meldt", "de", "boer", "zijn", "koeien"], ["Het", "schaap", "graast", "rustig", "in", "het", "weiland"], ["De", "kip", "legt", "een", "ei", "in", "het", "hok"]], "quiz": [["Welk dier geeft melk?", ["de koe", "de kip", "het schaap"], 0], ["Welk dier legt eieren?", ["de kip", "de koe", "het paard"], 0], ["Wat is hooi?", ["gedroogd gras", "vloeibaar voer", "een dier"], 0], ["Waar wonen de dieren op de boerderij?", ["in de stal", "in de bioscoop", "op school"], 0], ["Wat groeit op een akker?", ["graan", "een koe", "een tractor"], 0], ["Wat doe je met een tractor?", ["werken op het land", "melken", "eieren rapen"], 0], ["Wat is een kalf?", ["het jong van de koe", "een groente", "een machine"], 0], ["Wat geeft een schaap?", ["wol", "melk", "eieren"], 0], ["Wat is een weiland?", ["een grasveld voor het vee", "een schuur", "een sloot"], 0], ["Welk dier zwemt in de sloot?", ["de eend", "de kip", "het konijn"], 0]], "onnodig": [["camera", "koe", "schaap", "kip"], ["acteur", "tractor", "ploeg", "akker"], ["film", "graan", "wortel", "appel"], ["zender", "stal", "schuur", "weiland"]], "trappen": [["ei", "koe", "hooi", "akker", "konijn"]], "raad": [["koe", "Dier dat melk geeft."], ["schaap", "Dier met een dikke vacht."], ["tractor", "Machine op het land."], ["stal", "Schuilplaats voor de dieren."], ["kip", "Dier dat eieren legt."], ["schuur", "Bergplaats op de boerderij."]], "ladder": {"start": "eend", "doel": "hond", "dict": ["stal", "hooi", "melk", "boer", "geit", "eend", "kalf", "hond", "hark", "eind", "wind", "wond", "bond", "pond", "bont", "half", "halm", "kalk", "talk", "welk", "wolk", "doel", "deel", "boei", "boel", "gein", "wens", "mens", "been", "boon", "boot", "boom", "rood", "koei", "stil", "stap", "stak", "dier"]}};var rest,gekozen,beginTijd,totaal,goedgeplaatst;
function nieuw(){
  rest=[];D.sorteren.categorieen.forEach(function(c){D.sorteren.indeling[c].forEach(function(w){rest.push({w:w,c:c});});});
  schud(rest);gekozen=null;beginTijd=Date.now();totaal=rest.length;goedgeplaatst=0;Speelhal.bezig(0);teken();
}
function teken(){
  vlak.innerHTML="";
  vlak.appendChild(maak("p","font-weight:600;margin:.4rem 0;","Tik een woord en daarna de juiste groep."));
  var wrij=maak("div","display:flex;flex-wrap:wrap;gap:.35rem;max-width:30rem;");
  rest.forEach(function(o,i){
    if(o.klaar)return;
    var b=maak("button","");b.className="knopje klein";b.textContent=o.w;
    if(gekozen===i)b.style.background="#93c5fd";
    b.addEventListener("click",function(){gekozen=i;teken();});
    wrij.appendChild(b);
  });
  vlak.appendChild(wrij);
  vlak.appendChild(maak("p","font-size:.85rem;color:#64748b;margin:.4rem 0;","Nog te sorteren: "+rest.filter(function(o){return !o.klaar;}).length));
  var g=maak("div","display:flex;gap:.5rem;flex-wrap:wrap;margin:.4rem 0;");
  D.sorteren.categorieen.forEach(function(c){
    var b=maak("button","");b.className="knopje klein";b.textContent=c;
    b.addEventListener("click",function(){plaats(c);});
    g.appendChild(b);
  });
  vlak.appendChild(g);
}
function plaats(c){
  if(gekozen===null)return;
  var o=rest[gekozen];
  if(o.c===c){o.klaar=true;goedgeplaatst++;Speelhal.bezig(goedgeplaatst*10);}
  gekozen=null;
  if(goedgeplaatst===totaal){
    teken();
    Speelhal.klaar({score:goedgeplaatst*10,tijdMs:Date.now()-beginTijd,zetten:totaal,gewonnen:true,detail:"alles goed gesorteerd"});
    return;
  }
  teken();
}
window.spelOpnieuw=nieuw;nieuw();
})();
