(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["film", "reeks bewegende beelden"], ["camera", "toestel dat beelden opneemt"], ["acteur", "iemand die een rol speelt"], ["regisseur", "leidt de opnames"], ["bioscoop", "zaal met een groot doek"], ["scherm", "waarop je het beeld ziet"], ["serie", "reeks afleveringen"], ["script", "tekst met de rollen"], ["decor", "nagebouwde omgeving"], ["montage", "beeld aan elkaar zetten"], ["popcorn", "lekkernij bij de film"], ["zender", "kanaal op de televisie"], ["studio", "ruimte voor opnames"], ["publiek", "mensen die kijken"], ["trailer", "kort voorfilmpje"], ["ondertiteling", "tekst onder in het beeld"], ["dialoog", "gesprek tussen spelers"], ["scenario", "het verhaal op papier"], ["documentaire", "film over de werkelijkheid"], ["presentator", "leidt een programma"], ["figurant", "speelt op de achtergrond"], ["lens", "glas in de camera"], ["kanaal", "frequentie voor uitzending"], ["opname", "het vastleggen van beeld"], ["kijker", "iemand die naar de tv kijkt"], ["monteur", "zet het beeld aan elkaar"], ["premiere", "de eerste vertoning"], ["affiche", "reclameposter van een film"]], "vijf": ["serie", "decor", "scene", "kabel", "beeld", "licht", "regie", "klank", "draai", "kleed"], "lettergrepen": ["ca-me-ra", "ac-teur", "re-gis-seur", "bio-scoop", "se-rie", "mon-ta-ge", "pop-corn", "zen-der", "pu-bliek", "trai-ler", "on-der-ti-te-ling", "pre-sen-ta-tor", "do-cu-men-tai-re", "op-na-me"], "rijm": [["acteur", "regisseur"], ["kanaal", "verhaal"], ["serie", "theorie"], ["decor", "motor"], ["kabel", "tafel"], ["lens", "grens"]], "spelling": [["camera", "kamera"], ["bioscoop", "biosscoop"], ["regisseur", "rezjisseur"], ["scenario", "senerio"], ["documentaire", "dokumentaire"], ["presentator", "presentater"], ["popcorn", "popkorn"], ["figurant", "figuurant"], ["trailer", "treiler"], ["afstandsbediening", "afstandbediening"]], "sorteren": {"categorieen": ["bioscoop", "televisie", "opname"], "indeling": {"bioscoop": ["popcorn", "scherm", "film", "publiek"], "televisie": ["zender", "serie", "kanaal", "ondertiteling"], "opname": ["camera", "decor", "regisseur", "script"]}}, "zinnen": [["De", "regisseur", "roept", "actie", "op", "de", "set"], ["Wij", "kijken", "samen", "een", "film", "in", "de", "bioscoop"], ["De", "presentator", "leest", "de", "tekst", "van", "het", "scherm"], ["Met", "de", "afstandsbediening", "kiest", "oma", "een", "andere", "zender"]], "quiz": [["Wat doet een camera?", ["beelden opnemen", "geluid maken", "tekst schrijven"], 0], ["Wie leidt de opnames?", ["de regisseur", "de popcorn", "de kijker"], 0], ["Waar kijk je een film op een groot doek?", ["in de bioscoop", "in de keuken", "op de markt"], 0], ["Wat is een serie?", ["een reeks afleveringen", "een losse film", "een boek"], 0], ["Wat is ondertiteling?", ["tekst onder in het beeld", "muziek", "reclame"], 0], ["Wat is een figurant?", ["iemand op de achtergrond", "de hoofdrolspeler", "de regisseur"], 0], ["Waar zit de lens in?", ["in de camera", "in de zender", "in de popcorn"], 0], ["Wat is een trailer?", ["een kort voorfilmpje", "een liedje", "een boek"], 0], ["Wie presenteert een programma?", ["de presentator", "de acteur", "de monteur"], 0], ["Wat is montage?", ["beeld aan elkaar zetten", "een decor bouwen", "een rol kiezen"], 0]], "onnodig": [["camera", "lens", "scherm", "wortel"], ["tractor", "acteur", "regisseur", "presentator"], ["appel", "serie", "film", "documentaire"], ["popcorn", "scherm", "script", "melk"]], "trappen": [["rol", "film", "decor", "camera", "regisseur"]], "raad": [["camera", "Toestel dat beelden opneemt."], ["scherm", "Plat vlak waarop je kijkt."], ["popcorn", "Lekkernij in de bioscoop."], ["bioscoop", "Zaal met een groot doek."], ["klapper", "Klep je dicht bij het begin van een opname."], ["film", "Reeks bewegende beelden."]], "ladder": {"start": "kijker", "doel": "kijken", "dict": ["kijker", "kijken", "kijven", "kiezen", "rijken", "rijker", "rijden", "rijder"]}};var idx,geraden,beginTijd,doel,ctx;
function nieuw(){
  vlak.innerHTML="";
  var canvas=document.createElement("canvas");canvas.width=240;canvas.height=180;
  canvas.style.cssText="border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;";
  vlak.appendChild(canvas);ctx=canvas.getContext("2d");
  var kop=maak("p","font-weight:600;margin:.4rem 0;","");kop.id="raadkop";vlak.appendChild(kop);
  var hint=maak("p","color:#334155;margin:.2rem 0;","");hint.id="raadhint";vlak.appendChild(hint);
  var inp=document.createElement("input");inp.type="text";inp.id="invoer";inp.className="knopje klein";inp.style.maxWidth="14rem";
  vlak.appendChild(inp);
  var ok=maak("button","");ok.className="knopje klein";ok.textContent="Klaar";
  ok.addEventListener("click",raad);vlak.appendChild(ok);
  inp.addEventListener("keydown",function(e){if(e.key==="Enter")raad();});
  idx=0;geraden=0;beginTijd=Date.now();Speelhal.bezig(0);toon();
}
function schoon(){ctx.fillStyle="#f8fafc";ctx.fillRect(0,0,240,180);ctx.strokeStyle="#334155";ctx.lineWidth=3;ctx.fillStyle="#334155";}
function lijn(a,b,c,d){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.stroke();}
function dier(){ctx.beginPath();ctx.ellipse(120,100,55,35,0,0,7);ctx.stroke();
  ctx.beginPath();ctx.ellipse(58,95,20,18,0,0,7);ctx.stroke();
  for(var i=0;i<4;i++){ctx.beginPath();ctx.arc(100+i*15,95+(i%2)*14,7,0,7);ctx.fill();}}
function tekenWoord(w){
  schoon();
  if(w==="camera"||w==="klapper"){ctx.strokeRect(60,60,120,70);ctx.beginPath();ctx.arc(120,95,22,0,7);ctx.stroke();
    if(w==="klapper")lijn(60,60,180,42);}
  else if(w==="scherm"){ctx.strokeRect(50,40,140,90);lijn(120,130,120,150);lijn(95,150,145,150);}
  else if(w==="popcorn"){ctx.beginPath();ctx.moveTo(85,70);ctx.lineTo(155,70);ctx.lineTo(145,150);ctx.lineTo(95,150);ctx.closePath();ctx.stroke();
    for(var i=0;i<6;i++){ctx.beginPath();ctx.arc(95+i*12,64-(i%2)*8,9,0,7);ctx.stroke();}}
  else if(w==="bioscoop"||w==="film"){ctx.fillStyle="#334155";ctx.fillRect(40,40,160,85);
    ctx.fillStyle="#f8fafc";ctx.fillRect(52,52,136,61);ctx.fillStyle="#334155";
    for(var k=0;k<8;k++)ctx.fillRect(40+k*20,125,12,25);}
  else if(w==="kasteel"){ctx.strokeRect(60,80,120,80);ctx.strokeRect(60,50,30,30);ctx.strokeRect(150,50,30,30);
    for(var t=0;t<3;t++)ctx.strokeRect(90+t*30,45,18,15);ctx.strokeRect(108,120,24,40);}
  else if(w==="piramide"){ctx.beginPath();ctx.moveTo(120,30);ctx.lineTo(200,150);ctx.lineTo(40,150);ctx.closePath();ctx.stroke();}
  else if(w==="kroon"){ctx.beginPath();ctx.moveTo(70,130);ctx.lineTo(70,70);ctx.lineTo(95,100);ctx.lineTo(120,60);
    ctx.lineTo(145,100);ctx.lineTo(170,70);ctx.lineTo(170,130);ctx.closePath();ctx.stroke();}
  else if(w==="kompas"){ctx.beginPath();ctx.arc(120,90,55,0,7);ctx.stroke();
    ctx.beginPath();ctx.moveTo(120,90);ctx.lineTo(120,45);ctx.stroke();
    ctx.beginPath();ctx.moveTo(110,55);ctx.lineTo(120,40);ctx.lineTo(130,55);ctx.closePath();ctx.stroke();}
  else if(w==="zwaard"){lijn(70,140,160,40);lijn(80,120,60,150);lijn(120,80,100,60);}
  else if(w==="troon"){ctx.strokeRect(85,60,70,80);lijn(85,60,85,30);lijn(155,60,155,30);lijn(85,30,155,30);}
  else if(w==="koe"){dier();}
  else if(w==="schaap"){ctx.beginPath();ctx.arc(120,95,45,0,7);ctx.stroke();
    ctx.beginPath();ctx.arc(120,95,32,0,7);ctx.stroke();lijn(150,60,175,45);}
  else if(w==="tractor"){ctx.strokeRect(60,80,90,45);
    ctx.beginPath();ctx.arc(75,130,20,0,7);ctx.stroke();
    ctx.beginPath();ctx.arc(140,128,26,0,7);ctx.stroke();lijn(150,80,180,45);}
  else if(w==="stal"||w==="schuur"){ctx.beginPath();ctx.moveTo(50,90);ctx.lineTo(120,40);ctx.lineTo(190,90);ctx.closePath();ctx.stroke();
    ctx.strokeRect(65,90,110,60);ctx.beginPath();ctx.arc(120,120,14,0,7);ctx.stroke();}
  else if(w==="kip"){ctx.beginPath();ctx.arc(120,95,35,0,7);ctx.stroke();
    ctx.beginPath();ctx.arc(155,75,15,0,7);ctx.stroke();
    ctx.beginPath();ctx.moveTo(168,72);ctx.lineTo(184,77);ctx.lineTo(168,82);ctx.closePath();ctx.stroke();}
  else {ctx.beginPath();ctx.arc(120,90,50,0,7);ctx.stroke();lijn(120,60,120,110);ctx.beginPath();ctx.arc(120,130,6,0,7);ctx.fill();}
}
function toon(){
  if(idx>=D.raad.length)return einde();
  doel=D.raad[idx];
  tekenWoord(doel[0]);
  document.getElementById("raadkop").textContent="Raad het woord ("+(idx+1)+"/"+D.raad.length+") - "+doel[0].length+" letters";
  document.getElementById("raadhint").textContent=doel[1];
  document.getElementById("invoer").value="";
}
function raad(){
  var inp=document.getElementById("invoer");if(!inp)return;
  if((inp.value||"").trim().toLowerCase()===doel[0].toLowerCase()){geraden++;Speelhal.bezig(geraden*10);}
  idx++;setTimeout(toon,250);
}
function einde(){Speelhal.klaar({score:geraden*10,tijdMs:Date.now()-beginTijd,zetten:D.raad.length,gewonnen:geraden>=D.raad.length-1,detail:geraden+" van "+D.raad.length+" geraden"});}
window.spelOpnieuw=nieuw;nieuw();
})();
