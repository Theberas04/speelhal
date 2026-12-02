(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["film", "reeks bewegende beelden"], ["camera", "toestel dat beelden opneemt"], ["acteur", "iemand die een rol speelt"], ["regisseur", "leidt de opnames"], ["bioscoop", "zaal met een groot doek"], ["scherm", "waarop je het beeld ziet"], ["serie", "reeks afleveringen"], ["script", "tekst met de rollen"], ["decor", "nagebouwde omgeving"], ["montage", "beeld aan elkaar zetten"], ["popcorn", "lekkernij bij de film"], ["zender", "kanaal op de televisie"], ["studio", "ruimte voor opnames"], ["publiek", "mensen die kijken"], ["trailer", "kort voorfilmpje"], ["ondertiteling", "tekst onder in het beeld"], ["dialoog", "gesprek tussen spelers"], ["scenario", "het verhaal op papier"], ["documentaire", "film over de werkelijkheid"], ["presentator", "leidt een programma"], ["figurant", "speelt op de achtergrond"], ["lens", "glas in de camera"], ["kanaal", "frequentie voor uitzending"], ["opname", "het vastleggen van beeld"], ["kijker", "iemand die naar de tv kijkt"], ["monteur", "zet het beeld aan elkaar"], ["premiere", "de eerste vertoning"], ["affiche", "reclameposter van een film"]], "vijf": ["serie", "decor", "scene", "kabel", "beeld", "licht", "regie", "klank", "draai", "kleed"], "lettergrepen": ["ca-me-ra", "ac-teur", "re-gis-seur", "bio-scoop", "se-rie", "mon-ta-ge", "pop-corn", "zen-der", "pu-bliek", "trai-ler", "on-der-ti-te-ling", "pre-sen-ta-tor", "do-cu-men-tai-re", "op-na-me"], "rijm": [["acteur", "regisseur"], ["kanaal", "verhaal"], ["serie", "theorie"], ["decor", "motor"], ["kabel", "tafel"], ["lens", "grens"]], "spelling": [["camera", "kamera"], ["bioscoop", "biosscoop"], ["regisseur", "rezjisseur"], ["scenario", "senerio"], ["documentaire", "dokumentaire"], ["presentator", "presentater"], ["popcorn", "popkorn"], ["figurant", "figuurant"], ["trailer", "treiler"], ["afstandsbediening", "afstandbediening"]], "sorteren": {"categorieen": ["bioscoop", "televisie", "opname"], "indeling": {"bioscoop": ["popcorn", "scherm", "film", "publiek"], "televisie": ["zender", "serie", "kanaal", "ondertiteling"], "opname": ["camera", "decor", "regisseur", "script"]}}, "zinnen": [["De", "regisseur", "roept", "actie", "op", "de", "set"], ["Wij", "kijken", "samen", "een", "film", "in", "de", "bioscoop"], ["De", "presentator", "leest", "de", "tekst", "van", "het", "scherm"], ["Met", "de", "afstandsbediening", "kiest", "oma", "een", "andere", "zender"]], "quiz": [["Wat doet een camera?", ["beelden opnemen", "geluid maken", "tekst schrijven"], 0], ["Wie leidt de opnames?", ["de regisseur", "de popcorn", "de kijker"], 0], ["Waar kijk je een film op een groot doek?", ["in de bioscoop", "in de keuken", "op de markt"], 0], ["Wat is een serie?", ["een reeks afleveringen", "een losse film", "een boek"], 0], ["Wat is ondertiteling?", ["tekst onder in het beeld", "muziek", "reclame"], 0], ["Wat is een figurant?", ["iemand op de achtergrond", "de hoofdrolspeler", "de regisseur"], 0], ["Waar zit de lens in?", ["in de camera", "in de zender", "in de popcorn"], 0], ["Wat is een trailer?", ["een kort voorfilmpje", "een liedje", "een boek"], 0], ["Wie presenteert een programma?", ["de presentator", "de acteur", "de monteur"], 0], ["Wat is montage?", ["beeld aan elkaar zetten", "een decor bouwen", "een rol kiezen"], 0]], "onnodig": [["camera", "lens", "scherm", "wortel"], ["tractor", "acteur", "regisseur", "presentator"], ["appel", "serie", "film", "documentaire"], ["popcorn", "scherm", "script", "melk"]], "trappen": [["rol", "film", "decor", "camera", "regisseur"]], "raad": [["camera", "Toestel dat beelden opneemt."], ["scherm", "Plat vlak waarop je kijkt."], ["popcorn", "Lekkernij in de bioscoop."], ["bioscoop", "Zaal met een groot doek."], ["klapper", "Klep je dicht bij het begin van een opname."], ["film", "Reeks bewegende beelden."]], "ladder": {"start": "kijker", "doel": "kijken", "dict": ["kijker", "kijken", "kijven", "kiezen", "rijken", "rijker", "rijden", "rijder"]}};var L=D.ladder,huidig,stappen,klaarGeweest,beginTijd,actief;
function nieuw(){
  if(!L){vlak.innerHTML="";vlak.appendChild(maak("p","","Geen ladder beschikbaar."));Speelhal.bezig(0);return;}
  huidig=L.start;stappen=0;klaarGeweest=false;beginTijd=Date.now();actief=null;
  Speelhal.bezig(0);teken();
}
function teken(){
  vlak.innerHTML="";
  if(!L){return;}
  vlak.appendChild(maak("p","font-weight:600;margin:.3rem 0;","Van "+L.start+" naar "+L.doel.toUpperCase()));
  var rij=maak("div","display:flex;gap:.4rem;margin:.4rem 0;");
  huidig.split("").forEach(function(c,i){
    var b=maak("button","");b.className="knopje klein";b.textContent=c;
    if(actief===i)b.style.background="#93c5fd";
    b.addEventListener("click",function(){actief=i;teken();});
    rij.appendChild(b);
  });
  vlak.appendChild(rij);
  vlak.appendChild(maak("p","font-size:.85rem;color:#64748b;","Stappen: "+stappen+" | Tik een letter en daarna een nieuwe letter."));
  if(actief!=null){
    var pal=maak("div","display:flex;flex-wrap:wrap;gap:.25rem;max-width:26rem;");
    "abcdefghijklmnopqrstuvwxyz".split("").forEach(function(c){
      var b=maak("button","");b.className="knopje klein";b.textContent=c;
      b.addEventListener("click",function(){kies(c);});
      pal.appendChild(b);
    });
    vlak.appendChild(pal);
  }
}
function kies(c){
  if(actief==null)return;
  var nieuw=huidig.split("");nieuw[actief]=c;var woord=nieuw.join("");
  if(woord===huidig){return;}
  if(L.dict.indexOf(woord)>=0){
    huidig=woord;stappen++;Speelhal.bezig(stappen);
    if(huidig===L.doel){actief=null;teken();
      Speelhal.klaar({score:stappen,tijdMs:Date.now()-beginTijd,zetten:stappen,gewonnen:true,detail:"in "+stappen+" stappen"});return;}
  }
  actief=null;teken();
}
window.spelOpnieuw=nieuw;nieuw();
})();
