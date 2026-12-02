(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koning", "heerser over een land"], ["ridder", "strijder in een harnas"], ["kasteel", "versterkte woning"], ["oorlog", "strijd tussen landen"], ["verdrag", "afspraak tussen landen"], ["keizer", "heerser over een rijk"], ["revolutie", "omverwerping van het bestuur"], ["piramide", "grafmonument in Egypte"], ["viking", "zeeman uit het noorden"], ["museum", "bewaart het verleden"], ["romein", "inwoner van het oude Rome"], ["hunebed", "graf van grote stenen"], ["kompas", "wijst het noorden"], ["kruistocht", "tocht van ridders"], ["dynastie", "heersers uit een familie"], ["slavernij", "mensen als eigendom"], ["volk", "groep mensen"], ["troon", "zetel van een vorst"], ["munt", "oud geldstuk"], ["opgraving", "sporen uit de grond halen"], ["geschrift", "oud beschreven papier"], ["vorst", "heerser"], ["leger", "groep soldaten"], ["macht", "invloed van een heerser"], ["vlag", "doek als symbool"], ["zwaard", "wapen met een lemmet"], ["kroon", "sieraad van een koning"], ["vazal", "dient een leenheer"]], "vijf": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "vrede", "slaaf", "muren", "graaf", "kaart"], "lettergrepen": ["ko-ning", "rid-der", "kas-teel", "oor-log", "ver-drag", "re-vo-lu-tie", "pi-ra-mi-de", "vi-king", "mu-se-um", "kom-pas", "kruis-tocht", "dy-nas-tie", "sla-ver-nij", "ge-schrift"], "rijm": [["koning", "woning"], ["kasteel", "deel"], ["ridder", "ladder"], ["verdrag", "vlag"], ["revolutie", "politie"], ["troon", "kroon"]], "spelling": [["geschiedenis", "geschedenis"], ["revolutie", "revolusie"], ["koning", "konnin"], ["museum", "museaum"], ["dynastie", "dinastie"], ["kruistocht", "kruistogt"], ["hunebed", "hunnebed"], ["piramide", "pyramide"], ["slavernij", "slavernei"], ["kompas", "kompás"]], "sorteren": {"categorieen": ["bestuur", "oorlog", "vondst"], "indeling": {"bestuur": ["koning", "keizer", "troon", "macht"], "oorlog": ["ridder", "zwaard", "leger", "kruistocht"], "vondst": ["museum", "opgraving", "hunebed", "geschrift"]}}, "zinnen": [["De", "ridder", "verdedigt", "het", "kasteel", "tegen", "de", "vijand"], ["Lang", "geleden", "leefde", "een", "koning", "in", "een", "groot", "kasteel"], ["De", "viking", "vaart", "over", "de", "woeste", "zee"], ["In", "het", "museum", "zien", "we", "een", "oud", "geschrift"]], "quiz": [["Wie woonde in een kasteel?", ["een ridder", "een piloot", "een leraar"], 0], ["Wat is een verdrag?", ["een afspraak tussen landen", "een wapen", "een munt"], 0], ["Wat is een piramide?", ["een grafmonument", "een kerk", "een schip"], 0], ["Wie was een viking?", ["een zeeman uit het noorden", "een ridder uit Spanje", "een boer uit Italië"], 0], ["Wat bewaart het verleden?", ["een museum", "een school", "een winkel"], 0], ["Wat wijst het noorden?", ["een kompas", "een kroon", "een munt"], 0], ["Wat is een dynastie?", ["heersers uit één familie", "een lange oorlog", "een oud gebouw"], 0], ["Wat is slavernij?", ["mensen als eigendom", "vrij werk", "een feest"], 0], ["Wat is een opgraving?", ["sporen uit de grond halen", "een huis bouwen", "een boek lezen"], 0], ["Wat was een troon?", ["de zetel van een vorst", "een wapen", "een schip"], 0]], "onnodig": [["wortel", "koning", "ridder", "keizer"], ["appel", "piramide", "kasteel", "museum"], ["koe", "viking", "romein", "hunebed"], ["melk", "verdrag", "oorlog", "troon"]], "trappen": [["munt", "oorlog", "kasteel", "revolutie"]], "raad": [["kasteel", "Versterkte woning met torens."], ["piramide", "Grafmonument in Egypte."], ["kroon", "Sieraad van een koning."], ["kompas", "Wijst altijd het noorden."], ["zwaard", "Wapen met een lang lemmet."], ["troon", "Zetel van een vorst."]], "ladder": {"start": "troon", "doel": "kroon", "dict": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "appel", "aapje", "baard", "bakje", "balen", "bedel", "beker", "beurt", "blauw", "bloed", "bloem", "boord", "brand", "brood", "bruin", "daken", "dalen", "drink", "droom", "druif", "fiets", "fluit", "graan", "groen", "groot", "grond", "hemel", "hoofd", "hoorn", "kaart", "kamer", "klein", "koken", "koren", "kraan", "kring", "kruid", "laken", "leven", "lucht", "molen", "nacht", "paard", "plant", "pluim", "poort", "regen", "schip", "slaap", "sloot", "smaak", "staal", "steen", "stoel", "storm", "tafel", "toren", "vlees", "vogel", "water", "weide", "zomer", "beeld"]}};var idx,geraden,beginTijd,doel,ctx;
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
