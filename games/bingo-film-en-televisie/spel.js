(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["film", "reeks bewegende beelden"], ["camera", "toestel dat beelden opneemt"], ["acteur", "iemand die een rol speelt"], ["regisseur", "leidt de opnames"], ["bioscoop", "zaal met een groot doek"], ["scherm", "waarop je het beeld ziet"], ["serie", "reeks afleveringen"], ["script", "tekst met de rollen"], ["decor", "nagebouwde omgeving"], ["montage", "beeld aan elkaar zetten"], ["popcorn", "lekkernij bij de film"], ["zender", "kanaal op de televisie"], ["studio", "ruimte voor opnames"], ["publiek", "mensen die kijken"], ["trailer", "kort voorfilmpje"], ["ondertiteling", "tekst onder in het beeld"], ["dialoog", "gesprek tussen spelers"], ["scenario", "het verhaal op papier"], ["documentaire", "film over de werkelijkheid"], ["presentator", "leidt een programma"], ["figurant", "speelt op de achtergrond"], ["lens", "glas in de camera"], ["kanaal", "frequentie voor uitzending"], ["opname", "het vastleggen van beeld"], ["kijker", "iemand die naar de tv kijkt"], ["monteur", "zet het beeld aan elkaar"], ["premiere", "de eerste vertoning"], ["affiche", "reclameposter van een film"]], "vijf": ["serie", "decor", "scene", "kabel", "beeld", "licht", "regie", "klank", "draai", "kleed"], "lettergrepen": ["ca-me-ra", "ac-teur", "re-gis-seur", "bio-scoop", "se-rie", "mon-ta-ge", "pop-corn", "zen-der", "pu-bliek", "trai-ler", "on-der-ti-te-ling", "pre-sen-ta-tor", "do-cu-men-tai-re", "op-na-me"], "rijm": [["acteur", "regisseur"], ["kanaal", "verhaal"], ["serie", "theorie"], ["decor", "motor"], ["kabel", "tafel"], ["lens", "grens"]], "spelling": [["camera", "kamera"], ["bioscoop", "biosscoop"], ["regisseur", "rezjisseur"], ["scenario", "senerio"], ["documentaire", "dokumentaire"], ["presentator", "presentater"], ["popcorn", "popkorn"], ["figurant", "figuurant"], ["trailer", "treiler"], ["afstandsbediening", "afstandbediening"]], "sorteren": {"categorieen": ["bioscoop", "televisie", "opname"], "indeling": {"bioscoop": ["popcorn", "scherm", "film", "publiek"], "televisie": ["zender", "serie", "kanaal", "ondertiteling"], "opname": ["camera", "decor", "regisseur", "script"]}}, "zinnen": [["De", "regisseur", "roept", "actie", "op", "de", "set"], ["Wij", "kijken", "samen", "een", "film", "in", "de", "bioscoop"], ["De", "presentator", "leest", "de", "tekst", "van", "het", "scherm"], ["Met", "de", "afstandsbediening", "kiest", "oma", "een", "andere", "zender"]], "quiz": [["Wat doet een camera?", ["beelden opnemen", "geluid maken", "tekst schrijven"], 0], ["Wie leidt de opnames?", ["de regisseur", "de popcorn", "de kijker"], 0], ["Waar kijk je een film op een groot doek?", ["in de bioscoop", "in de keuken", "op de markt"], 0], ["Wat is een serie?", ["een reeks afleveringen", "een losse film", "een boek"], 0], ["Wat is ondertiteling?", ["tekst onder in het beeld", "muziek", "reclame"], 0], ["Wat is een figurant?", ["iemand op de achtergrond", "de hoofdrolspeler", "de regisseur"], 0], ["Waar zit de lens in?", ["in de camera", "in de zender", "in de popcorn"], 0], ["Wat is een trailer?", ["een kort voorfilmpje", "een liedje", "een boek"], 0], ["Wie presenteert een programma?", ["de presentator", "de acteur", "de monteur"], 0], ["Wat is montage?", ["beeld aan elkaar zetten", "een decor bouwen", "een rol kiezen"], 0]], "onnodig": [["camera", "lens", "scherm", "wortel"], ["tractor", "acteur", "regisseur", "presentator"], ["appel", "serie", "film", "documentaire"], ["popcorn", "scherm", "script", "melk"]], "trappen": [["rol", "film", "decor", "camera", "regisseur"]], "raad": [["camera", "Toestel dat beelden opneemt."], ["scherm", "Plat vlak waarop je kijkt."], ["popcorn", "Lekkernij in de bioscoop."], ["bioscoop", "Zaal met een groot doek."], ["klapper", "Klep je dicht bij het begin van een opname."], ["film", "Reeks bewegende beelden."]], "ladder": {"start": "kijker", "doel": "kijken", "dict": ["kijker", "kijken", "kijven", "kiezen", "rijken", "rijker", "rijden", "rijder"]}};var kaart,gemarkeerd,reeks,bel,gewonnen,belTimer,beginTijd;
function nieuw(){
  var pool=schud(D.woorden.slice());
  kaart=[];for(var i=0;i<25;i++)kaart.push(pool[i%pool.length][0]);
  gemarkeerd=[];for(var j=0;j<25;j++)gemarkeerd.push(false);
  reeks=schud(D.woorden.map(function(p){return p[0];}).slice());
  bel=[];gewonnen=false;beginTijd=Date.now();Speelhal.bezig(0);teken();
  if(belTimer)clearInterval(belTimer);
  belTimer=setInterval(function(){
    if(gewonnen){clearInterval(belTimer);return;}
    if(bel.length<reeks.length){bel.push(reeks[bel.length]);teken();}
  },1400);
}
function teken(){
  vlak.innerHTML="";
  var laatste=bel.length?bel[bel.length-1]:"...";
  vlak.appendChild(maak("p","font-weight:600;margin:.4rem 0;","Er wordt geroepen: "+laatste.toUpperCase()));
  var g=maak("div","display:grid;grid-template-columns:repeat(5,1fr);gap:.3rem;max-width:24rem;");
  for(var i=0;i<25;i++){
    var b=maak("button","padding:.4rem;font-size:.78rem;min-height:2.6rem;");
    b.className="knopje klein";b.textContent=kaart[i];
    if(gemarkeerd[i])b.style.background="#bbf7d0";
    (function(index){b.addEventListener("click",function(){tik(index);});})(i);
    g.appendChild(b);
  }
  vlak.appendChild(g);
  vlak.appendChild(maak("p","font-size:.85rem;color:#64748b;","Tik de woorden die geroepen worden aan op je kaart."));
}
function tik(i){
  if(gewonnen)return;
  if(bel.indexOf(kaart[i])>=0){gemarkeerd[i]=true;telt();teken();}
}
function telt(){
  var lijnen=[[0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],[15,16,17,18,19],[20,21,22,23,24],
    [0,5,10,15,20],[1,6,11,16,21],[2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
    [0,6,12,18,24],[4,8,12,16,20]];
  if(lijnen.some(function(l){return l.every(function(k){return gemarkeerd[k];});}))bingo();
}
function bingo(){
  gewonnen=true;if(belTimer)clearInterval(belTimer);
  Speelhal.klaar({score:100,tijdMs:Date.now()-beginTijd,zetten:bel.length,gewonnen:true,detail:"bingo na "+bel.length+" Woorden"});
}
window.spelOpnieuw=nieuw;nieuw();
})();
