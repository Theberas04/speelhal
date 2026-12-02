(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koning", "heerser over een land"], ["ridder", "strijder in een harnas"], ["kasteel", "versterkte woning"], ["oorlog", "strijd tussen landen"], ["verdrag", "afspraak tussen landen"], ["keizer", "heerser over een rijk"], ["revolutie", "omverwerping van het bestuur"], ["piramide", "grafmonument in Egypte"], ["viking", "zeeman uit het noorden"], ["museum", "bewaart het verleden"], ["romein", "inwoner van het oude Rome"], ["hunebed", "graf van grote stenen"], ["kompas", "wijst het noorden"], ["kruistocht", "tocht van ridders"], ["dynastie", "heersers uit een familie"], ["slavernij", "mensen als eigendom"], ["volk", "groep mensen"], ["troon", "zetel van een vorst"], ["munt", "oud geldstuk"], ["opgraving", "sporen uit de grond halen"], ["geschrift", "oud beschreven papier"], ["vorst", "heerser"], ["leger", "groep soldaten"], ["macht", "invloed van een heerser"], ["vlag", "doek als symbool"], ["zwaard", "wapen met een lemmet"], ["kroon", "sieraad van een koning"], ["vazal", "dient een leenheer"]], "vijf": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "vrede", "slaaf", "muren", "graaf", "kaart"], "lettergrepen": ["ko-ning", "rid-der", "kas-teel", "oor-log", "ver-drag", "re-vo-lu-tie", "pi-ra-mi-de", "vi-king", "mu-se-um", "kom-pas", "kruis-tocht", "dy-nas-tie", "sla-ver-nij", "ge-schrift"], "rijm": [["koning", "woning"], ["kasteel", "deel"], ["ridder", "ladder"], ["verdrag", "vlag"], ["revolutie", "politie"], ["troon", "kroon"]], "spelling": [["geschiedenis", "geschedenis"], ["revolutie", "revolusie"], ["koning", "konnin"], ["museum", "museaum"], ["dynastie", "dinastie"], ["kruistocht", "kruistogt"], ["hunebed", "hunnebed"], ["piramide", "pyramide"], ["slavernij", "slavernei"], ["kompas", "kompás"]], "sorteren": {"categorieen": ["bestuur", "oorlog", "vondst"], "indeling": {"bestuur": ["koning", "keizer", "troon", "macht"], "oorlog": ["ridder", "zwaard", "leger", "kruistocht"], "vondst": ["museum", "opgraving", "hunebed", "geschrift"]}}, "zinnen": [["De", "ridder", "verdedigt", "het", "kasteel", "tegen", "de", "vijand"], ["Lang", "geleden", "leefde", "een", "koning", "in", "een", "groot", "kasteel"], ["De", "viking", "vaart", "over", "de", "woeste", "zee"], ["In", "het", "museum", "zien", "we", "een", "oud", "geschrift"]], "quiz": [["Wie woonde in een kasteel?", ["een ridder", "een piloot", "een leraar"], 0], ["Wat is een verdrag?", ["een afspraak tussen landen", "een wapen", "een munt"], 0], ["Wat is een piramide?", ["een grafmonument", "een kerk", "een schip"], 0], ["Wie was een viking?", ["een zeeman uit het noorden", "een ridder uit Spanje", "een boer uit Italië"], 0], ["Wat bewaart het verleden?", ["een museum", "een school", "een winkel"], 0], ["Wat wijst het noorden?", ["een kompas", "een kroon", "een munt"], 0], ["Wat is een dynastie?", ["heersers uit één familie", "een lange oorlog", "een oud gebouw"], 0], ["Wat is slavernij?", ["mensen als eigendom", "vrij werk", "een feest"], 0], ["Wat is een opgraving?", ["sporen uit de grond halen", "een huis bouwen", "een boek lezen"], 0], ["Wat was een troon?", ["de zetel van een vorst", "een wapen", "een schip"], 0]], "onnodig": [["wortel", "koning", "ridder", "keizer"], ["appel", "piramide", "kasteel", "museum"], ["koe", "viking", "romein", "hunebed"], ["melk", "verdrag", "oorlog", "troon"]], "trappen": [["munt", "oorlog", "kasteel", "revolutie"]], "raad": [["kasteel", "Versterkte woning met torens."], ["piramide", "Grafmonument in Egypte."], ["kroon", "Sieraad van een koning."], ["kompas", "Wijst altijd het noorden."], ["zwaard", "Wapen met een lang lemmet."], ["troon", "Zetel van een vorst."]], "ladder": {"start": "troon", "doel": "kroon", "dict": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "appel", "aapje", "baard", "bakje", "balen", "bedel", "beker", "beurt", "blauw", "bloed", "bloem", "boord", "brand", "brood", "bruin", "daken", "dalen", "drink", "droom", "druif", "fiets", "fluit", "graan", "groen", "groot", "grond", "hemel", "hoofd", "hoorn", "kaart", "kamer", "klein", "koken", "koren", "kraan", "kring", "kruid", "laken", "leven", "lucht", "molen", "nacht", "paard", "plant", "pluim", "poort", "regen", "schip", "slaap", "sloot", "smaak", "staal", "steen", "stoel", "storm", "tafel", "toren", "vlees", "vogel", "water", "weide", "zomer", "beeld"]}};var HINT=false;
var GALG=[
 "\n\n\n\n\n\n_____",
 " |\n |\n |\n |\n |\n_|___",
 " |___\n |/  |\n |\n |\n |\n_|___",
 " |___\n |/  |\n |   O\n |\n |\n_|___",
 " |___\n |/  |\n |   O\n |   |\n |\n_|___",
 " |___\n |/  |\n |   O\n |  /|\\\n |\n_|___",
 " |___\n |/  |\n |   O\n |  /|\\\n |  / \\\n_|___"];
var woord,fout,geraden,gewonnen,beginTijd;
function nieuw(){
  var p=D.woorden[Math.floor(Math.random()*D.woorden.length)];
  woord=p[0].toLowerCase();fout=0;geraden={};gewonnen=false;beginTijd=Date.now();
  Speelhal.bezig(0);teken();
}
function goed(c){return woord.indexOf(c)>=0;}
function teken(){
  vlak.innerHTML="";
  var pre=maak("pre","font-family:monospace;font-size:.85rem;line-height:1;margin:0;",GALG[Math.min(fout,6)]);
  vlak.appendChild(pre);
  var zicht=woord.split("").map(function(c){return (geraden[c]||gewonnen)?c:"_";}).join(" ");
  vlak.appendChild(maak("p","font-size:1.6rem;letter-spacing:.15em;font-weight:700;margin:.5rem 0;",zicht));
  if(HINT){var p2=D.woorden.filter(function(w){return w[0].toLowerCase()===woord;})[0];
    if(p2)vlak.appendChild(maak("p","color:#64748b;margin:.2rem 0;",p2[1]));}
  if(HINT&&fout>0){vlak.appendChild(maak("p","color:#b45309;margin:.2rem 0;","Hint na "+fout+" fout "+(fout===1?"letter":"letters")+":")); }
  var rij=maak("div","display:flex;flex-wrap:wrap;gap:.3rem;max-width:26rem;margin-top:.4rem;");
  "abcdefghijklmnopqrstuvwxyz".split("").forEach(function(c){
    var b=maak("button","");b.className="knopje klein";b.textContent=c;
    b.disabled=!!geraden[c]||gewonnen;
    b.addEventListener("click",function(){raad(c);});
    rij.appendChild(b);
  });
  vlak.appendChild(rij);
}
function raad(c){
  if(gewonnen||geraden[c])return;
  geraden[c]=true;
  if(goed(c)){Speelhal.bezig(10*(Object.keys(geraden).filter(function(k){return goed(k);}).length));}
  else fout++;
  var gewonnenNu=woord.split("").every(function(ch){return geraden[ch];});
  if(gewonnenNu||fout>=6){
    gewonnen=gewonnenNu;
    teken();
    Speelhal.klaar({score:gewonnen?100-fout*10:0,tijdMs:Date.now()-beginTijd,
      zetten:Object.keys(geraden).length,gewonnen:gewonnen,detail:gewonnen?"het woord geraden":"te veel fouten"});
    return;
  }
  teken();
}
window.spelOpnieuw=nieuw;nieuw();
})();
