(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koe", "geeft melk"], ["schaap", "geeft wol"], ["varken", "dier in de modder"], ["kip", "legt eieren"], ["paard", "dier om op te rijden"], ["tractor", "machine op het land"], ["stal", "schuilplaats voor dieren"], ["hooi", "gedroogd gras"], ["melk", "drank van de koe"], ["akker", "stuk grond met gewas"], ["weiland", "grasveld voor het vee"], ["boer", "werkt op het land"], ["schuur", "bergplaats op de boerderij"], ["geit", "dier met horens"], ["eend", "zwemt in de sloot"], ["graan", "zaad van de akker"], ["wortel", "oranje groente"], ["appel", "vrucht van de boom"], ["kalf", "jong van de koe"], ["konijn", "dier met lange oren"], ["vacht", "haren van een dier"], ["bonen", "groente in een peul"], ["ploeg", "keert de grond om"], ["hond", "waakhond op de boerderij"], ["eieren", "legt de kip"], ["hark", "gereedschap om te harken"], ["eg", "maakt de grond fijn"], ["wei", "grasland bij de boerderij"]], "vijf": ["paard", "akker", "graan", "appel", "vacht", "bonen", "ploeg", "weide", "plant", "koren", "bijen", "bomen"], "lettergrepen": ["koe", "schaap", "var-ken", "kip", "paard", "trac-tor", "stal", "hooi", "melk", "ak-ker", "wei-land", "boer", "schuur", "geit", "eend", "graan", "wor-tel", "ap-pel", "ko-nijn", "vacht"], "rijm": [["schuur", "muur"], ["kalf", "half"], ["geit", "bijt"], ["stal", "wal"], ["hooi", "fooi"], ["konijn", "wijn"], ["akker", "bakker"]], "spelling": [["tractor", "traktor"], ["akker", "aker"], ["geit", "geid"], ["eend", "eent"], ["wortel", "wordel"], ["konijn", "konnein"], ["weiland", "weijland"], ["varken", "varreken"], ["appel", "apel"], ["schuur", "schuhr"]], "sorteren": {"categorieen": ["dieren", "gewassen", "machines"], "indeling": {"dieren": ["koe", "schaap", "varken", "kip"], "gewassen": ["graan", "wortel", "appel", "hooi"], "machines": ["tractor", "ploeg", "hark", "eg"]}}, "zinnen": [["De", "boer", "rijdt", "met", "de", "tractor", "over", "de", "akker"], ["Elke", "ochtend", "meldt", "de", "boer", "zijn", "koeien"], ["Het", "schaap", "graast", "rustig", "in", "het", "weiland"], ["De", "kip", "legt", "een", "ei", "in", "het", "hok"]], "quiz": [["Welk dier geeft melk?", ["de koe", "de kip", "het schaap"], 0], ["Welk dier legt eieren?", ["de kip", "de koe", "het paard"], 0], ["Wat is hooi?", ["gedroogd gras", "vloeibaar voer", "een dier"], 0], ["Waar wonen de dieren op de boerderij?", ["in de stal", "in de bioscoop", "op school"], 0], ["Wat groeit op een akker?", ["graan", "een koe", "een tractor"], 0], ["Wat doe je met een tractor?", ["werken op het land", "melken", "eieren rapen"], 0], ["Wat is een kalf?", ["het jong van de koe", "een groente", "een machine"], 0], ["Wat geeft een schaap?", ["wol", "melk", "eieren"], 0], ["Wat is een weiland?", ["een grasveld voor het vee", "een schuur", "een sloot"], 0], ["Welk dier zwemt in de sloot?", ["de eend", "de kip", "het konijn"], 0]], "onnodig": [["camera", "koe", "schaap", "kip"], ["acteur", "tractor", "ploeg", "akker"], ["film", "graan", "wortel", "appel"], ["zender", "stal", "schuur", "weiland"]], "trappen": [["ei", "koe", "hooi", "akker", "konijn"]], "raad": [["koe", "Dier dat melk geeft."], ["schaap", "Dier met een dikke vacht."], ["tractor", "Machine op het land."], ["stal", "Schuilplaats voor de dieren."], ["kip", "Dier dat eieren legt."], ["schuur", "Bergplaats op de boerderij."]], "ladder": {"start": "eend", "doel": "hond", "dict": ["stal", "hooi", "melk", "boer", "geit", "eend", "kalf", "hond", "hark", "eind", "wind", "wond", "bond", "pond", "bont", "half", "halm", "kalk", "talk", "welk", "wolk", "doel", "deel", "boei", "boel", "gein", "wens", "mens", "been", "boon", "boot", "boom", "rood", "koei", "stil", "stap", "stak", "dier"]}};var N=13,rooster,woorden,geplaatst,beginTijd;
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
