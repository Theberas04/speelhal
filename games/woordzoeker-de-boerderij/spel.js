(function () {
"use strict";
var vlak=document.getElementById("vlak");
function maak(tag,css,tekst){var e=document.createElement(tag);if(css)e.style.cssText=css;if(tekst!=null)e.textContent=tekst;return e;}
function schud(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
var D={"woorden": [["koe", "geeft melk"], ["schaap", "geeft wol"], ["varken", "dier in de modder"], ["kip", "legt eieren"], ["paard", "dier om op te rijden"], ["tractor", "machine op het land"], ["stal", "schuilplaats voor dieren"], ["hooi", "gedroogd gras"], ["melk", "drank van de koe"], ["akker", "stuk grond met gewas"], ["weiland", "grasveld voor het vee"], ["boer", "werkt op het land"], ["schuur", "bergplaats op de boerderij"], ["geit", "dier met horens"], ["eend", "zwemt in de sloot"], ["graan", "zaad van de akker"], ["wortel", "oranje groente"], ["appel", "vrucht van de boom"], ["kalf", "jong van de koe"], ["konijn", "dier met lange oren"], ["vacht", "haren van een dier"], ["bonen", "groente in een peul"], ["ploeg", "keert de grond om"], ["hond", "waakhond op de boerderij"], ["eieren", "legt de kip"], ["hark", "gereedschap om te harken"], ["eg", "maakt de grond fijn"], ["wei", "grasland bij de boerderij"]], "vijf": ["paard", "akker", "graan", "appel", "vacht", "bonen", "ploeg", "weide", "plant", "koren", "bijen", "bomen"], "lettergrepen": ["koe", "schaap", "var-ken", "kip", "paard", "trac-tor", "stal", "hooi", "melk", "ak-ker", "wei-land", "boer", "schuur", "geit", "eend", "graan", "wor-tel", "ap-pel", "ko-nijn", "vacht"], "rijm": [["schuur", "muur"], ["kalf", "half"], ["geit", "bijt"], ["stal", "wal"], ["hooi", "fooi"], ["konijn", "wijn"], ["akker", "bakker"]], "spelling": [["tractor", "traktor"], ["akker", "aker"], ["geit", "geid"], ["eend", "eent"], ["wortel", "wordel"], ["konijn", "konnein"], ["weiland", "weijland"], ["varken", "varreken"], ["appel", "apel"], ["schuur", "schuhr"]], "sorteren": {"categorieen": ["dieren", "gewassen", "machines"], "indeling": {"dieren": ["koe", "schaap", "varken", "kip"], "gewassen": ["graan", "wortel", "appel", "hooi"], "machines": ["tractor", "ploeg", "hark", "eg"]}}, "zinnen": [["De", "boer", "rijdt", "met", "de", "tractor", "over", "de", "akker"], ["Elke", "ochtend", "meldt", "de", "boer", "zijn", "koeien"], ["Het", "schaap", "graast", "rustig", "in", "het", "weiland"], ["De", "kip", "legt", "een", "ei", "in", "het", "hok"]], "quiz": [["Welk dier geeft melk?", ["de koe", "de kip", "het schaap"], 0], ["Welk dier legt eieren?", ["de kip", "de koe", "het paard"], 0], ["Wat is hooi?", ["gedroogd gras", "vloeibaar voer", "een dier"], 0], ["Waar wonen de dieren op de boerderij?", ["in de stal", "in de bioscoop", "op school"], 0], ["Wat groeit op een akker?", ["graan", "een koe", "een tractor"], 0], ["Wat doe je met een tractor?", ["werken op het land", "melken", "eieren rapen"], 0], ["Wat is een kalf?", ["het jong van de koe", "een groente", "een machine"], 0], ["Wat geeft een schaap?", ["wol", "melk", "eieren"], 0], ["Wat is een weiland?", ["een grasveld voor het vee", "een schuur", "een sloot"], 0], ["Welk dier zwemt in de sloot?", ["de eend", "de kip", "het konijn"], 0]], "onnodig": [["camera", "koe", "schaap", "kip"], ["acteur", "tractor", "ploeg", "akker"], ["film", "graan", "wortel", "appel"], ["zender", "stal", "schuur", "weiland"]], "trappen": [["ei", "koe", "hooi", "akker", "konijn"]], "raad": [["koe", "Dier dat melk geeft."], ["schaap", "Dier met een dikke vacht."], ["tractor", "Machine op het land."], ["stal", "Schuilplaats voor de dieren."], ["kip", "Dier dat eieren legt."], ["schuur", "Bergplaats op de boerderij."]], "ladder": {"start": "eend", "doel": "hond", "dict": ["stal", "hooi", "melk", "boer", "geit", "eend", "kalf", "hond", "hark", "eind", "wind", "wond", "bond", "pond", "bont", "half", "halm", "kalk", "talk", "welk", "wolk", "doel", "deel", "boei", "boel", "gein", "wens", "mens", "been", "boon", "boot", "boom", "rood", "koei", "stil", "stap", "stak", "dier"]}};var GROOT=false,GEHEIM=false;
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
