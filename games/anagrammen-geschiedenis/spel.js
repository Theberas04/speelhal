(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koning", "heerser over een land"], ["ridder", "strijder in een harnas"], ["kasteel", "versterkte woning"], ["oorlog", "strijd tussen landen"], ["verdrag", "afspraak tussen landen"], ["keizer", "heerser over een rijk"], ["revolutie", "omverwerping van het bestuur"], ["piramide", "grafmonument in Egypte"], ["viking", "zeeman uit het noorden"], ["museum", "bewaart het verleden"], ["romein", "inwoner van het oude Rome"], ["hunebed", "graf van grote stenen"], ["kompas", "wijst het noorden"], ["kruistocht", "tocht van ridders"], ["dynastie", "heersers uit een familie"], ["slavernij", "mensen als eigendom"], ["volk", "groep mensen"], ["troon", "zetel van een vorst"], ["munt", "oud geldstuk"], ["opgraving", "sporen uit de grond halen"], ["geschrift", "oud beschreven papier"], ["vorst", "heerser"], ["leger", "groep soldaten"], ["macht", "invloed van een heerser"], ["vlag", "doek als symbool"], ["zwaard", "wapen met een lemmet"], ["kroon", "sieraad van een koning"], ["vazal", "dient een leenheer"]], "vijf": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "vrede", "slaaf", "muren", "graaf", "kaart"], "lettergrepen": ["ko-ning", "rid-der", "kas-teel", "oor-log", "ver-drag", "re-vo-lu-tie", "pi-ra-mi-de", "vi-king", "mu-se-um", "kom-pas", "kruis-tocht", "dy-nas-tie", "sla-ver-nij", "ge-schrift"], "rijm": [["koning", "woning"], ["kasteel", "deel"], ["ridder", "ladder"], ["verdrag", "vlag"], ["revolutie", "politie"], ["troon", "kroon"]], "spelling": [["geschiedenis", "geschedenis"], ["revolutie", "revolusie"], ["koning", "konnin"], ["museum", "museaum"], ["dynastie", "dinastie"], ["kruistocht", "kruistogt"], ["hunebed", "hunnebed"], ["piramide", "pyramide"], ["slavernij", "slavernei"], ["kompas", "kompás"]], "sorteren": {"categorieen": ["bestuur", "oorlog", "vondst"], "indeling": {"bestuur": ["koning", "keizer", "troon", "macht"], "oorlog": ["ridder", "zwaard", "leger", "kruistocht"], "vondst": ["museum", "opgraving", "hunebed", "geschrift"]}}, "zinnen": [["De", "ridder", "verdedigt", "het", "kasteel", "tegen", "de", "vijand"], ["Lang", "geleden", "leefde", "een", "koning", "in", "een", "groot", "kasteel"], ["De", "viking", "vaart", "over", "de", "woeste", "zee"], ["In", "het", "museum", "zien", "we", "een", "oud", "geschrift"]], "quiz": [["Wie woonde in een kasteel?", ["een ridder", "een piloot", "een leraar"], 0], ["Wat is een verdrag?", ["een afspraak tussen landen", "een wapen", "een munt"], 0], ["Wat is een piramide?", ["een grafmonument", "een kerk", "een schip"], 0], ["Wie was een viking?", ["een zeeman uit het noorden", "een ridder uit Spanje", "een boer uit Italië"], 0], ["Wat bewaart het verleden?", ["een museum", "een school", "een winkel"], 0], ["Wat wijst het noorden?", ["een kompas", "een kroon", "een munt"], 0], ["Wat is een dynastie?", ["heersers uit één familie", "een lange oorlog", "een oud gebouw"], 0], ["Wat is slavernij?", ["mensen als eigendom", "vrij werk", "een feest"], 0], ["Wat is een opgraving?", ["sporen uit de grond halen", "een huis bouwen", "een boek lezen"], 0], ["Wat was een troon?", ["de zetel van een vorst", "een wapen", "een schip"], 0]], "onnodig": [["wortel", "koning", "ridder", "keizer"], ["appel", "piramide", "kasteel", "museum"], ["koe", "viking", "romein", "hunebed"], ["melk", "verdrag", "oorlog", "troon"]], "trappen": [["munt", "oorlog", "kasteel", "revolutie"]], "raad": [["kasteel", "Versterkte woning met torens."], ["piramide", "Grafmonument in Egypte."], ["kroon", "Sieraad van een koning."], ["kompas", "Wijst altijd het noorden."], ["zwaard", "Wapen met een lang lemmet."], ["troon", "Zetel van een vorst."]], "ladder": {"start": "troon", "doel": "kroon", "dict": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "appel", "aapje", "baard", "bakje", "balen", "bedel", "beker", "beurt", "blauw", "bloed", "bloem", "boord", "brand", "brood", "bruin", "daken", "dalen", "drink", "droom", "druif", "fiets", "fluit", "graan", "groen", "groot", "grond", "hemel", "hoofd", "hoorn", "kaart", "kamer", "klein", "koken", "koren", "kraan", "kring", "kruid", "laken", "leven", "lucht", "molen", "nacht", "paard", "plant", "pluim", "poort", "regen", "schip", "slaap", "sloot", "smaak", "staal", "steen", "stoel", "storm", "tafel", "toren", "vlees", "vogel", "water", "weide", "zomer", "beeld"]}};var woorden,idx,beginTijd,gevonden;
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
