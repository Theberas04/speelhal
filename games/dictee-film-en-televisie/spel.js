(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["film", "reeks bewegende beelden"], ["camera", "toestel dat beelden opneemt"], ["acteur", "iemand die een rol speelt"], ["regisseur", "leidt de opnames"], ["bioscoop", "zaal met een groot doek"], ["scherm", "waarop je het beeld ziet"], ["serie", "reeks afleveringen"], ["script", "tekst met de rollen"], ["decor", "nagebouwde omgeving"], ["montage", "beeld aan elkaar zetten"], ["popcorn", "lekkernij bij de film"], ["zender", "kanaal op de televisie"], ["studio", "ruimte voor opnames"], ["publiek", "mensen die kijken"], ["trailer", "kort voorfilmpje"], ["ondertiteling", "tekst onder in het beeld"], ["dialoog", "gesprek tussen spelers"], ["scenario", "het verhaal op papier"], ["documentaire", "film over de werkelijkheid"], ["presentator", "leidt een programma"], ["figurant", "speelt op de achtergrond"], ["lens", "glas in de camera"], ["kanaal", "frequentie voor uitzending"], ["opname", "het vastleggen van beeld"], ["kijker", "iemand die naar de tv kijkt"], ["monteur", "zet het beeld aan elkaar"], ["premiere", "de eerste vertoning"], ["affiche", "reclameposter van een film"]], "vijf": ["serie", "decor", "scene", "kabel", "beeld", "licht", "regie", "klank", "draai", "kleed"], "lettergrepen": ["ca-me-ra", "ac-teur", "re-gis-seur", "bio-scoop", "se-rie", "mon-ta-ge", "pop-corn", "zen-der", "pu-bliek", "trai-ler", "on-der-ti-te-ling", "pre-sen-ta-tor", "do-cu-men-tai-re", "op-na-me"], "rijm": [["acteur", "regisseur"], ["kanaal", "verhaal"], ["serie", "theorie"], ["decor", "motor"], ["kabel", "tafel"], ["lens", "grens"]], "spelling": [["camera", "kamera"], ["bioscoop", "biosscoop"], ["regisseur", "rezjisseur"], ["scenario", "senerio"], ["documentaire", "dokumentaire"], ["presentator", "presentater"], ["popcorn", "popkorn"], ["figurant", "figuurant"], ["trailer", "treiler"], ["afstandsbediening", "afstandbediening"]], "sorteren": {"categorieen": ["bioscoop", "televisie", "opname"], "indeling": {"bioscoop": ["popcorn", "scherm", "film", "publiek"], "televisie": ["zender", "serie", "kanaal", "ondertiteling"], "opname": ["camera", "decor", "regisseur", "script"]}}, "zinnen": [["De", "regisseur", "roept", "actie", "op", "de", "set"], ["Wij", "kijken", "samen", "een", "film", "in", "de", "bioscoop"], ["De", "presentator", "leest", "de", "tekst", "van", "het", "scherm"], ["Met", "de", "afstandsbediening", "kiest", "oma", "een", "andere", "zender"]], "quiz": [["Wat doet een camera?", ["beelden opnemen", "geluid maken", "tekst schrijven"], 0], ["Wie leidt de opnames?", ["de regisseur", "de popcorn", "de kijker"], 0], ["Waar kijk je een film op een groot doek?", ["in de bioscoop", "in de keuken", "op de markt"], 0], ["Wat is een serie?", ["een reeks afleveringen", "een losse film", "een boek"], 0], ["Wat is ondertiteling?", ["tekst onder in het beeld", "muziek", "reclame"], 0], ["Wat is een figurant?", ["iemand op de achtergrond", "de hoofdrolspeler", "de regisseur"], 0], ["Waar zit de lens in?", ["in de camera", "in de zender", "in de popcorn"], 0], ["Wat is een trailer?", ["een kort voorfilmpje", "een liedje", "een boek"], 0], ["Wie presenteert een programma?", ["de presentator", "de acteur", "de monteur"], 0], ["Wat is montage?", ["beeld aan elkaar zetten", "een decor bouwen", "een rol kiezen"], 0]], "onnodig": [["camera", "lens", "scherm", "wortel"], ["tractor", "acteur", "regisseur", "presentator"], ["appel", "serie", "film", "documentaire"], ["popcorn", "scherm", "script", "melk"]], "trappen": [["rol", "film", "decor", "camera", "regisseur"]], "raad": [["camera", "Toestel dat beelden opneemt."], ["scherm", "Plat vlak waarop je kijkt."], ["popcorn", "Lekkernij in de bioscoop."], ["bioscoop", "Zaal met een groot doek."], ["klapper", "Klep je dicht bij het begin van een opname."], ["film", "Reeks bewegende beelden."]], "ladder": {"start": "kijker", "doel": "kijken", "dict": ["kijker", "kijken", "kijven", "kiezen", "rijken", "rijker", "rijden", "rijder"]}};var idx,goed,beginTijd;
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
