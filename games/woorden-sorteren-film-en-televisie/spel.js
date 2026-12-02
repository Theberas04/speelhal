(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["film", "reeks bewegende beelden"], ["camera", "toestel dat beelden opneemt"], ["acteur", "iemand die een rol speelt"], ["regisseur", "leidt de opnames"], ["bioscoop", "zaal met een groot doek"], ["scherm", "waarop je het beeld ziet"], ["serie", "reeks afleveringen"], ["script", "tekst met de rollen"], ["decor", "nagebouwde omgeving"], ["montage", "beeld aan elkaar zetten"], ["popcorn", "lekkernij bij de film"], ["zender", "kanaal op de televisie"], ["studio", "ruimte voor opnames"], ["publiek", "mensen die kijken"], ["trailer", "kort voorfilmpje"], ["ondertiteling", "tekst onder in het beeld"], ["dialoog", "gesprek tussen spelers"], ["scenario", "het verhaal op papier"], ["documentaire", "film over de werkelijkheid"], ["presentator", "leidt een programma"], ["figurant", "speelt op de achtergrond"], ["lens", "glas in de camera"], ["kanaal", "frequentie voor uitzending"], ["opname", "het vastleggen van beeld"], ["kijker", "iemand die naar de tv kijkt"], ["monteur", "zet het beeld aan elkaar"], ["premiere", "de eerste vertoning"], ["affiche", "reclameposter van een film"]], "vijf": ["serie", "decor", "scene", "kabel", "beeld", "licht", "regie", "klank", "draai", "kleed"], "lettergrepen": ["ca-me-ra", "ac-teur", "re-gis-seur", "bio-scoop", "se-rie", "mon-ta-ge", "pop-corn", "zen-der", "pu-bliek", "trai-ler", "on-der-ti-te-ling", "pre-sen-ta-tor", "do-cu-men-tai-re", "op-na-me"], "rijm": [["acteur", "regisseur"], ["kanaal", "verhaal"], ["serie", "theorie"], ["decor", "motor"], ["kabel", "tafel"], ["lens", "grens"]], "spelling": [["camera", "kamera"], ["bioscoop", "biosscoop"], ["regisseur", "rezjisseur"], ["scenario", "senerio"], ["documentaire", "dokumentaire"], ["presentator", "presentater"], ["popcorn", "popkorn"], ["figurant", "figuurant"], ["trailer", "treiler"], ["afstandsbediening", "afstandbediening"]], "sorteren": {"categorieen": ["bioscoop", "televisie", "opname"], "indeling": {"bioscoop": ["popcorn", "scherm", "film", "publiek"], "televisie": ["zender", "serie", "kanaal", "ondertiteling"], "opname": ["camera", "decor", "regisseur", "script"]}}, "zinnen": [["De", "regisseur", "roept", "actie", "op", "de", "set"], ["Wij", "kijken", "samen", "een", "film", "in", "de", "bioscoop"], ["De", "presentator", "leest", "de", "tekst", "van", "het", "scherm"], ["Met", "de", "afstandsbediening", "kiest", "oma", "een", "andere", "zender"]], "quiz": [["Wat doet een camera?", ["beelden opnemen", "geluid maken", "tekst schrijven"], 0], ["Wie leidt de opnames?", ["de regisseur", "de popcorn", "de kijker"], 0], ["Waar kijk je een film op een groot doek?", ["in de bioscoop", "in de keuken", "op de markt"], 0], ["Wat is een serie?", ["een reeks afleveringen", "een losse film", "een boek"], 0], ["Wat is ondertiteling?", ["tekst onder in het beeld", "muziek", "reclame"], 0], ["Wat is een figurant?", ["iemand op de achtergrond", "de hoofdrolspeler", "de regisseur"], 0], ["Waar zit de lens in?", ["in de camera", "in de zender", "in de popcorn"], 0], ["Wat is een trailer?", ["een kort voorfilmpje", "een liedje", "een boek"], 0], ["Wie presenteert een programma?", ["de presentator", "de acteur", "de monteur"], 0], ["Wat is montage?", ["beeld aan elkaar zetten", "een decor bouwen", "een rol kiezen"], 0]], "onnodig": [["camera", "lens", "scherm", "wortel"], ["tractor", "acteur", "regisseur", "presentator"], ["appel", "serie", "film", "documentaire"], ["popcorn", "scherm", "script", "melk"]], "trappen": [["rol", "film", "decor", "camera", "regisseur"]], "raad": [["camera", "Toestel dat beelden opneemt."], ["scherm", "Plat vlak waarop je kijkt."], ["popcorn", "Lekkernij in de bioscoop."], ["bioscoop", "Zaal met een groot doek."], ["klapper", "Klep je dicht bij het begin van een opname."], ["film", "Reeks bewegende beelden."]], "ladder": {"start": "kijker", "doel": "kijken", "dict": ["kijker", "kijken", "kijven", "kiezen", "rijken", "rijker", "rijden", "rijder"]}};var rest,gekozen,beginTijd,totaal,goedgeplaatst;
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
