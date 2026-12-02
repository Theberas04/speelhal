(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koning", "heerser over een land"], ["ridder", "strijder in een harnas"], ["kasteel", "versterkte woning"], ["oorlog", "strijd tussen landen"], ["verdrag", "afspraak tussen landen"], ["keizer", "heerser over een rijk"], ["revolutie", "omverwerping van het bestuur"], ["piramide", "grafmonument in Egypte"], ["viking", "zeeman uit het noorden"], ["museum", "bewaart het verleden"], ["romein", "inwoner van het oude Rome"], ["hunebed", "graf van grote stenen"], ["kompas", "wijst het noorden"], ["kruistocht", "tocht van ridders"], ["dynastie", "heersers uit een familie"], ["slavernij", "mensen als eigendom"], ["volk", "groep mensen"], ["troon", "zetel van een vorst"], ["munt", "oud geldstuk"], ["opgraving", "sporen uit de grond halen"], ["geschrift", "oud beschreven papier"], ["vorst", "heerser"], ["leger", "groep soldaten"], ["macht", "invloed van een heerser"], ["vlag", "doek als symbool"], ["zwaard", "wapen met een lemmet"], ["kroon", "sieraad van een koning"], ["vazal", "dient een leenheer"]], "vijf": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "vrede", "slaaf", "muren", "graaf", "kaart"], "lettergrepen": ["ko-ning", "rid-der", "kas-teel", "oor-log", "ver-drag", "re-vo-lu-tie", "pi-ra-mi-de", "vi-king", "mu-se-um", "kom-pas", "kruis-tocht", "dy-nas-tie", "sla-ver-nij", "ge-schrift"], "rijm": [["koning", "woning"], ["kasteel", "deel"], ["ridder", "ladder"], ["verdrag", "vlag"], ["revolutie", "politie"], ["troon", "kroon"]], "spelling": [["geschiedenis", "geschedenis"], ["revolutie", "revolusie"], ["koning", "konnin"], ["museum", "museaum"], ["dynastie", "dinastie"], ["kruistocht", "kruistogt"], ["hunebed", "hunnebed"], ["piramide", "pyramide"], ["slavernij", "slavernei"], ["kompas", "kompás"]], "sorteren": {"categorieen": ["bestuur", "oorlog", "vondst"], "indeling": {"bestuur": ["koning", "keizer", "troon", "macht"], "oorlog": ["ridder", "zwaard", "leger", "kruistocht"], "vondst": ["museum", "opgraving", "hunebed", "geschrift"]}}, "zinnen": [["De", "ridder", "verdedigt", "het", "kasteel", "tegen", "de", "vijand"], ["Lang", "geleden", "leefde", "een", "koning", "in", "een", "groot", "kasteel"], ["De", "viking", "vaart", "over", "de", "woeste", "zee"], ["In", "het", "museum", "zien", "we", "een", "oud", "geschrift"]], "quiz": [["Wie woonde in een kasteel?", ["een ridder", "een piloot", "een leraar"], 0], ["Wat is een verdrag?", ["een afspraak tussen landen", "een wapen", "een munt"], 0], ["Wat is een piramide?", ["een grafmonument", "een kerk", "een schip"], 0], ["Wie was een viking?", ["een zeeman uit het noorden", "een ridder uit Spanje", "een boer uit Italië"], 0], ["Wat bewaart het verleden?", ["een museum", "een school", "een winkel"], 0], ["Wat wijst het noorden?", ["een kompas", "een kroon", "een munt"], 0], ["Wat is een dynastie?", ["heersers uit één familie", "een lange oorlog", "een oud gebouw"], 0], ["Wat is slavernij?", ["mensen als eigendom", "vrij werk", "een feest"], 0], ["Wat is een opgraving?", ["sporen uit de grond halen", "een huis bouwen", "een boek lezen"], 0], ["Wat was een troon?", ["de zetel van een vorst", "een wapen", "een schip"], 0]], "onnodig": [["wortel", "koning", "ridder", "keizer"], ["appel", "piramide", "kasteel", "museum"], ["koe", "viking", "romein", "hunebed"], ["melk", "verdrag", "oorlog", "troon"]], "trappen": [["munt", "oorlog", "kasteel", "revolutie"]], "raad": [["kasteel", "Versterkte woning met torens."], ["piramide", "Grafmonument in Egypte."], ["kroon", "Sieraad van een koning."], ["kompas", "Wijst altijd het noorden."], ["zwaard", "Wapen met een lang lemmet."], ["troon", "Zetel van een vorst."]], "ladder": {"start": "troon", "doel": "kroon", "dict": ["troon", "vorst", "leger", "macht", "kroon", "vazal", "appel", "aapje", "baard", "bakje", "balen", "bedel", "beker", "beurt", "blauw", "bloed", "bloem", "boord", "brand", "brood", "bruin", "daken", "dalen", "drink", "droom", "druif", "fiets", "fluit", "graan", "groen", "groot", "grond", "hemel", "hoofd", "hoorn", "kaart", "kamer", "klein", "koken", "koren", "kraan", "kring", "kruid", "laken", "leven", "lucht", "molen", "nacht", "paard", "plant", "pluim", "poort", "regen", "schip", "slaap", "sloot", "smaak", "staal", "steen", "stoel", "storm", "tafel", "toren", "vlees", "vogel", "water", "weide", "zomer", "beeld"]}};var N=13,rooster,woorden,geplaatst,beginTijd;
function nieuw(){
  bouw();beginTijd=Date.now();Speelhal.bezig(0);teken();
}
function bouw(){
  rooster=[];for(var i=0;i<N*N;i++)rooster.push("");
  woorden=D.woorden.map(function(p){return p[0];}).filter(function(w){return w.length>=3&&w.length<=N;});
  woorden.sort(function(a,b){return b.length-a.length;});
  woorden=woorden.slice(0,8);
  geplaatst=[];
  plaats(woorden[0],Math.floor(N/2),Math.floor((N-woorden[0].length)/2),1,0);
  for(var k=1;k<woorden.length;k++)probeer(woorden[k]);
}
function kan(w,x,y,dx,dy){
  var ex=x+dx*(w.length-1),ey=y+dy*(w.length-1);
  if(ex<0||ey<0||ex>=N||ey>=N)return false;
  var bx=x-dx,by=y-dy,ax=x+dx*w.length,ay=y+dy*w.length;
  if(bx>=0&&by>=0&&bx<N&&by<N&&rooster[by*N+bx])return false;
  if(ax>=0&&ay>=0&&ax<N&&ay<N&&rooster[ay*N+ax])return false;
  return true;
}
function raakt(w,x,y,dx,dy){
  var n=0;
  for(var k=0;k<w.length;k++){var c=rooster[(y+dy*k)*N+(x+dx*k)];if(c){if(c!==w[k])return -1;n++;}}
  return n;
}
function plaats(w,x,y,dx,dy){for(var k=0;k<w.length;k++)rooster[(y+dy*k)*N+(x+dx*k)]=w[k];geplaatst.push(w);}
function probeer(w){
  for(var poging=0;poging<400;poging++){
    var bestaand=geplaatst[Math.floor(Math.random()*geplaatst.length)];
    if(!bestaand)return;
    var idx=Math.floor(Math.random()*w.length);
    var c=w[idx];
    // vind een cel met c in een geplaatst woord
    var cellen=[];
    for(var i=0;i<N*N;i++)if(rooster[i]===c)cellen.push(i);
    if(!cellen.length)return;
    var cel=cellen[Math.floor(Math.random()*cellen.length)];
    var cx=cel%N,cy=Math.floor(cel/N);
    var dx=poging%2?1:0, dy=dx?0:1;
    var sx=cx-dx*idx, sy=cy-dy*idx;
    if(kan(w,sx,sy,dx,dy)&&raakt(w,sx,sy,dx,dy)>0){plaats(w,sx,sy,dx,dy);return;}
  }
}
function teken(){
  vlak.innerHTML="";
  vlak.appendChild(maak("p","font-weight:600;margin:.4rem 0;","Vul de woorden in het rooster."));
  var g=maak("div","display:grid;grid-template-columns:repeat("+N+",1fr);gap:1px;max-width:"+(N*26)+"px;");
  for(var i=0;i<N*N;i++){
    if(!rooster[i]){
      g.appendChild(maak("div","width:100%;aspect-ratio:1;background:#e2e8f0;border-radius:3px;"));
    }else{
      var inp=document.createElement("input");inp.type="text";inp.maxLength=1;inp.id="c"+i;
      inp.style.cssText="width:100%;aspect-ratio:1;text-align:center;font-size:.8rem;text-transform:uppercase;border:1px solid #cbd5e1;border-radius:3px;";
      inp.dataset.juist=rooster[i];
      (function(el,nxt){
        el.addEventListener("input",function(){if(el.value){var n=document.getElementById("c"+next(nxt));if(n)n.focus();}});
      })(inp,i);
      g.appendChild(inp);
    }
  }
  vlak.appendChild(g);
  var ok=maak("button","");ok.className="knopje klein";ok.textContent="Controleer";
  ok.addEventListener("click",function(){controleer();});
  vlak.appendChild(ok);
  vlak.appendChild(maak("p","color:#64748b;font-size:.8rem;","Woorden: "+geplaatst.join(", ")));
}
function next(i){for(var j=i+1;j<N*N;j++)if(rooster[j])return j;return i;}
function controleer(){
  var goed=0,tot=0;
  for(var i=0;i<N*N;i++)if(rooster[i]){tot++;var el=document.getElementById("c"+i);
    if((el.value||"").toLowerCase()===rooster[i].toLowerCase()){el.style.background="#bbf7d0";goed++;}
    else el.style.background="#fecaca";}
  Speelhal.bezig(goed*10);
  if(goed===tot)Speelhal.klaar({score:tot*10,tijdMs:Date.now()-beginTijd,zetten:tot,gewonnen:true,detail:"puzzel opgelost"});
}
window.spelOpnieuw=nieuw;nieuw();
})();
