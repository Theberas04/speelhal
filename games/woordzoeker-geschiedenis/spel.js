(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koning", "heerser over een land"], ["ridder", "strijder in een harnas"], ["kasteel", "versterkte woning"], ["oorlog", "strijd tussen landen"], ["verdrag", "afspraak tussen landen"], ["keizer", "heerser over een rijk"], ["revolutie", "omverwerping van het bestuur"], ["piramide", "grafmonument in Egypte"], ["viking", "zeeman uit het noorden"], ["museum", "bewaart het verleden"], ["romein", "inwoner van het oude Rome"], ["hunebed", "graf van grote stenen"], ["kompas", "wijst het noorden"], ["kruistocht", "tocht van ridders"], ["dynastie", "heersers uit een familie"], ["slavernij", "mensen als eigendom"], ["volk", "groep mensen"], ["troon", "zetel van een vorst"], ["munt", "oud geldstuk"], ["opgraving", "sporen uit de grond halen"], ["geschrift", "oud beschreven papier"], ["vorst", "heerser"], ["leger", "groep soldaten"], ["macht", "invloed van een heerser"], ["vlag", "doek als symbool"], ["zwaard", "wapen met een lemmet"], ["kroon", "sieraad van een koning"], ["vazal", "dient een leenheer"]], "vijf": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "vrede", "slaaf", "muren", "graaf", "kaart"], "lettergrepen": ["ko-ning", "rid-der", "kas-teel", "oor-log", "ver-drag", "re-vo-lu-tie", "pi-ra-mi-de", "vi-king", "mu-se-um", "kom-pas", "kruis-tocht", "dy-nas-tie", "sla-ver-nij", "ge-schrift"], "rijm": [["koning", "woning"], ["kasteel", "deel"], ["ridder", "ladder"], ["verdrag", "vlag"], ["revolutie", "politie"], ["troon", "kroon"]], "spelling": [["geschiedenis", "geschedenis"], ["revolutie", "revolusie"], ["koning", "konnin"], ["museum", "museaum"], ["dynastie", "dinastie"], ["kruistocht", "kruistogt"], ["hunebed", "hunnebed"], ["piramide", "pyramide"], ["slavernij", "slavernei"], ["kompas", "kompás"]], "sorteren": {"categorieen": ["bestuur", "oorlog", "vondst"], "indeling": {"bestuur": ["koning", "keizer", "troon", "macht"], "oorlog": ["ridder", "zwaard", "leger", "kruistocht"], "vondst": ["museum", "opgraving", "hunebed", "geschrift"]}}, "zinnen": [["De", "ridder", "verdedigt", "het", "kasteel", "tegen", "de", "vijand"], ["Lang", "geleden", "leefde", "een", "koning", "in", "een", "groot", "kasteel"], ["De", "viking", "vaart", "over", "de", "woeste", "zee"], ["In", "het", "museum", "zien", "we", "een", "oud", "geschrift"]], "quiz": [["Wie woonde in een kasteel?", ["een ridder", "een piloot", "een leraar"], 0], ["Wat is een verdrag?", ["een afspraak tussen landen", "een wapen", "een munt"], 0], ["Wat is een piramide?", ["een grafmonument", "een kerk", "een schip"], 0], ["Wie was een viking?", ["een zeeman uit het noorden", "een ridder uit Spanje", "een boer uit Italië"], 0], ["Wat bewaart het verleden?", ["een museum", "een school", "een winkel"], 0], ["Wat wijst het noorden?", ["een kompas", "een kroon", "een munt"], 0], ["Wat is een dynastie?", ["heersers uit één familie", "een lange oorlog", "een oud gebouw"], 0], ["Wat is slavernij?", ["mensen als eigendom", "vrij werk", "een feest"], 0], ["Wat is een opgraving?", ["sporen uit de grond halen", "een huis bouwen", "een boek lezen"], 0], ["Wat was een troon?", ["de zetel van een vorst", "een wapen", "een schip"], 0]], "onnodig": [["wortel", "koning", "ridder", "keizer"], ["appel", "piramide", "kasteel", "museum"], ["koe", "viking", "romein", "hunebed"], ["melk", "verdrag", "oorlog", "troon"]], "trappen": [["munt", "oorlog", "kasteel", "revolutie"]], "raad": [["kasteel", "Versterkte woning met torens."], ["piramide", "Grafmonument in Egypte."], ["kroon", "Sieraad van een koning."], ["kompas", "Wijst altijd het noorden."], ["zwaard", "Wapen met een lang lemmet."], ["troon", "Zetel van een vorst."]], "ladder": {"start": "troon", "doel": "kroon", "dict": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "appel", "aapje", "baard", "bakje", "balen", "bedel", "beker", "beurt", "blauw", "bloed", "bloem", "boord", "brand", "brood", "bruin", "daken", "dalen", "drink", "droom", "druif", "fiets", "fluit", "graan", "groen", "groot", "grond", "hemel", "hoofd", "hoorn", "kaart", "kamer", "klein", "koken", "koren", "kraan", "kring", "kruid", "laken", "leven", "lucht", "molen", "nacht", "paard", "plant", "pluim", "poort", "regen", "schip", "slaap", "sloot", "smaak", "staal", "steen", "stoel", "storm", "tafel", "toren", "vlees", "vogel", "water", "weide", "zomer", "beeld"]}};var GROOT=false,GEHEIM=false;
var N=GROOT?14:12,rooster,plaatsen,gevondenCellen,beginTijd,geheim,letters,eerste;
function nieuw(){
  bouw();gevondenCellen={};eerste=null;letters=[];beginTijd=Date.now();
  if(GEHEIM)geheim=schud(D.woorden.slice())[0][0];
  Speelhal.bezig(0);teken();
}
function bouw(){
  rooster=[];for(var i=0;i<N*N;i++)rooster.push("");
  var kandidaten=D.woorden.map(function(p){return p[0];}).filter(function(w){return w.length<=N;});
  schud(kandidaten);
  plaatsen=[];
  var dirs=[[1,0],[0,1],[1,1],[1,-1]];
  kandidaten.forEach(function(w){
    for(var poging=0;poging<80;poging++){
      var d=dirs[Math.floor(Math.random()*4)];
      var x=Math.floor(Math.random()*N),y=Math.floor(Math.random()*N);
      var ex=x+d[0]*(w.length-1),ey=y+d[1]*(w.length-1);
      if(ex<0||ey<0||ex>=N||ey>=N)continue;
      var ok=true;
      for(var k=0;k<w.length;k++){
        var c=rooster[(y+d[1]*k)*N+(x+d[0]*k)];
        if(c&&c!==w[k]){ok=false;break;}
      }
      if(!ok)continue;
      for(var k2=0;k2<w.length;k2++)rooster[(y+d[1]*k2)*N+(x+d[0]*k2)]=w[k2];
      plaatsen.push({w:w,x:x,y:y,dx:d[0],dy:d[1]});
      break;
    }
  });
  for(var i=0;i<N*N;i++)if(!rooster[i])rooster[i]="abcdefghijklmnopqrstuvwxyz"[Math.floor(Math.random()*26)];
}
function teken(){
  vlak.innerHTML="";
  var g=maak("div","display:grid;grid-template-columns:repeat("+N+",1fr);gap:2px;max-width:"+(N*28)+"px;");
  for(var i=0;i<N*N;i++){
    var b=maak("button","padding:0;height:28px;font-size:.78rem;font-weight:600;border-radius:4px;");
    b.className="knopje klein";b.textContent=rooster[i];
    if(gevondenCellen[i])b.style.background="#bbf7d0";
    if(eerste===i)b.style.background="#93c5fd";
    (function(index){b.addEventListener("click",function(){tik(index);});})(i);
    g.appendChild(b);
  }
  vlak.appendChild(g);
  var over=plaatsen.filter(function(p){return !p.klaar;}).map(function(p){return p.w;});
  vlak.appendChild(maak("p","font-size:.85rem;color:#334155;margin:.5rem 0;max-width:26rem;",
    "Nog te vinden: "+(over.join(", ")||"niets meer")));
  if(GEHEIM)vlak.appendChild(maak("p","font-weight:600;margin:.3rem 0;","Geheim: "+(letters.join("").toUpperCase()||"...")));
  vlak.appendChild(maak("p","color:#64748b;font-size:.8rem;","Tik het eerste en het laatste vakje van een woord aan."));
}
function tik(i){
  if(eerste===null){eerste=i;teken();return;}
  var lijn=maaklijn(eerste,i);eerste=null;
  if(!lijn){teken();return;}
  var woord=lijn.map(function(c){return rooster[c];}).join("");
  var om=lijn.map(function(c){return rooster[c];}).reverse().join("");
  var doel=plaatsen.filter(function(p){return !p.klaar&&(p.w===woord||p.w===om);})[0];
  if(doel){
    doel.klaar=true;
    lijn.forEach(function(c){gevondenCellen[c]=true;});
    if(GEHEIM&&letters.length<geheim.length)letters.push(geheim[letters.length]);
    Speelhal.bezig(plaatsen.filter(function(p){return p.klaar;}).length*10);
  }
  teken();
  if(plaatsen.length&&plaatsen.every(function(p){return p.klaar;}))einde();
}
function maaklijn(a,b){
  var ax=a%N,ay=Math.floor(a/N),bx=b%N,by=Math.floor(b/N);
  var dx=bx-ax,dy=by-ay;
  if(dx===0&&dy===0)return [a];
  if(!(dx===0||dy===0||Math.abs(dx)===Math.abs(dy)))return null;
  var stx=dx===0?0:dx/Math.abs(dx),sty=dy===0?0:dy/Math.abs(dy);
  var len=Math.max(Math.abs(dx),Math.abs(dy)),uit=[];
  for(var k=0;k<=len;k++)uit.push((ay+sty*k)*N+(ax+stx*k));
  return uit;
}
function einde(){var n=plaatsen.filter(function(p){return p.klaar;}).length;
  Speelhal.klaar({score:n*10,tijdMs:Date.now()-beginTijd,zetten:n,gewonnen:true,
    detail:n+" woorden gevonden"+(GEHEIM?"; geheim woord "+geheim:"")});}
window.spelOpnieuw=nieuw;nieuw();
})();
