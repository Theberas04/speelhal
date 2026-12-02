// Woordladder: weer en seizoenen: Verander steeds een letter en kom van het ene woord uit weer en seizoenen bij het andere.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["baan", "baar", "baas", "been", "beer", "beet", "beit", "bier", "bijl", "boei", "boek", "boer", "boet", "bond", "bont", "boom", "boon", "boor", "boot", "bord", "brug", "buik", "buil", "buis", "buit", "damp", "dans", "dauw", "deed", "deeg", "deel", "deuk", "deur", "dief", "dier", "dijk", "ding", "doek", "doel", "doem", "dong", "dons", "dood", "doof", "dooi", "dook", "doop", "door", "draf", "drop", "drug", "drum", "duif", "duik", "duin", "duit", "duur", "gaar", "gaat", "gave", "geel", "geit", "gids", "gist", "goud", "grap", "gras", "grof", "haar", "haas", "haat", "hark", "hars", "heil", "hiel", "hier", "hond", "hoon", "hoop", "hoor", "hout", "huid", "huis", "hulp", "kant", "kast", "keel", "keer", "kiel", "kier", "kies", "kist", "koud", "kous", "kuil", "kuis", "kuit", "kuur", "laag", "laat", "lade", "land", "lans", "last", "leer", "lees", "leid", "lens", "leuk", "lied", "lief", "lier", "lies", "loon", "loop", "loos", "loot", "luik", "luis", "maan", "maar", "maat", "meel", "meer", "mest", "mier", "mist", "muis", "munt", "muur", "naam", "naar", "nier", "nood", "noot", "raam", "raar", "rand", "rang", "rede", "reep", "reis", "reus", "riem", "rood", "rook", "room", "roos", "rots", "rund", "tuig", "tuil", "tuin", "tuur", "vaan", "vaas", "vals", "vang", "vast", "veen", "veer", "veld", "verf", "vers", "viel", "vier", "vies", "vijl", "vilt", "vind", "vlag", "voet", "volg", "volk", "wang", "want", "warm", "week", "weel", "weer", "wees", "weet", "wiel", "wijk", "wijn", "wild", "wint", "wolf", "wolk", "word", "zaag", "zaak", "zaal", "zand", "zang", "zeep", "zeer", "zeil", "ziek", "ziel", "zijn", "zout"];
  var START = "mist", EIND = "dooi";
  var huidig = START, stappen = 0, klaar = false, start = Date.now(), ladder = [START];
  var kop = document.createElement("p"); kop.className = "vraag";
  var spoor = document.createElement("p"); spoor.className = "klad";
  var rij = document.createElement("div");
  rij.style.cssText = "display:flex;gap:10px;justify-content:center;flex-wrap:wrap;align-items:center;";
  var invoer = document.createElement("input");
  invoer.type = "text"; invoer.maxLength = 4; invoer.autocomplete = "off";
  invoer.style.cssText = "font-size:1.3rem;padding:12px 14px;width:150px;letter-spacing:4px;text-transform:lowercase;border:1px solid #cbd2e0;border-radius:10px;text-align:center;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje"; knop.textContent = "Stap";
  rij.appendChild(invoer); rij.appendChild(knop);
  vlak.appendChild(kop); vlak.appendChild(spoor); vlak.appendChild(rij);

  function nieuw() { huidig = START; stappen = 0; klaar = false; start = Date.now(); ladder = [START]; invoer.value = ""; Speelhal.bezig(0); toon(); }
  function toon() {
    kop.textContent = "Nu: " + huidig.toUpperCase() + "  \u2192  doel: " + EIND.toUpperCase();
    spoor.textContent = "Je ladder: " + ladder.join(" \u2192 ");
  }
  function verschilEen(a, b) {
    if (a.length !== 4 || b.length !== 4) return false;
    var d = 0; for (var i = 0; i < 4; i++) if (a[i] !== b[i]) d++;
    return d === 1;
  }
  function stap() {
    if (klaar) return;
    var w = String(invoer.value).toLowerCase().replace(/[^a-z]/g, "");
    if (WOORDEN.indexOf(w) < 0) { kop.textContent = "Dat is geen woord uit de lijst. Probeer een ander woord van 4 letters."; return; }
    if (!verschilEen(huidig, w)) { kop.textContent = "Dat verschilt niet precies \u00e9\u00e9n letter van " + huidig.toUpperCase() + "."; return; }
    huidig = w; stappen++; ladder.push(w); invoer.value = ""; Speelhal.bezig(stappen); toon();
    if (huidig === EIND) { klaar = true; Speelhal.klaar({ tijdMs: Date.now() - start, zetten: stappen, gewonnen: true, detail: "in " + stappen + " stappen bij " + EIND }); }
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") stap(); });
  knop.addEventListener("click", stap);
  window.spelOpnieuw = nieuw; nieuw();
})();
