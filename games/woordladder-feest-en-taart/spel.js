// Woordladder: verander steeds een letter tot je bij het doelwoord bent (thema feest en taart).
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["baan", "baas", "band", "bank", "bede", "been", "beet", "berg", "beuk", "bied", "bier", "bijt", "bind", "blad", "blij", "blik", "blok", "boei", "boer", "boog", "boon", "boot", "bord", "borg", "bron", "brug", "buil", "buit", "buur", "daal", "dame", "damp", "dans", "darm", "deel", "deun", "dier", "dijk", "ding", "doek", "doel", "doos", "dorp", "drie", "drum", "duin", "duur", "gaas", "gang", "geld", "geur", "gids", "giet", "glas", "goed", "goud", "grot", "haal", "haan", "haar", "half", "hals", "hand", "hang", "hart", "heen", "hees", "heft", "held", "helm", "help", "heup", "hoed", "hoek", "hond", "hoop", "hout", "huid", "huis", "kaal", "kaap", "kaas", "kant", "kast", "keer", "kerk", "kiel", "kier", "kist", "klas", "klok", "knie", "kool", "koop", "koor", "kous", "kust", "laan", "land", "lang", "last", "leed", "leeg", "lees", "lens", "leuk", "lied", "lift", "lijm", "lijn", "link", "list", "loon", "loop", "maan", "maat", "mals", "mand", "munt", "muur", "naam", "naar", "neef", "neus", "noot", "nood", "ooit", "oost", "open", "oren", "oven", "paal", "paar", "pand", "paus", "peel", "peer", "pest", "pink", "plan", "plat", "plek", "poel", "poes", "pool", "poot", "post", "prik", "puin", "punt", "raad", "raam", "rand", "rang", "reis", "rest", "riem", "riet", "rijk", "ring", "roem", "roer", "rood", "room", "roos", "ruil", "ruim", "slag", "slee", "slot", "snee", "snel", "snor", "soep", "span", "spel", "stad", "stal", "stam", "stap", "ster", "stip", "stok", "stop", "stug", "taak", "taal", "tand", "tang", "team", "tent", "test", "tien", "tijd", "toer", "toon", "trap", "tree", "tuin", "turn", "vaag", "vaak", "vals", "vast", "veer", "veld", "verf", "vier", "vlag", "vlek", "voer", "voet", "volk", "voor", "vorm", "vuur", "waar", "wang", "warm", "week", "weer", "werk", "west", "wiel", "wier", "wijk", "wijn", "wind", "wint", "zaak", "zaal", "zand", "zeep", "zeer", "zeil", "zerk", "ziel", "ziet", "zijn", "zoen", "zoet", "zoon", "zuid", "zuur"];
  var START = "baan", DOEL = "vaag";
  var huidig, zetten, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:560px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.style.cssText = "font:700 1.4rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center;text-transform:lowercase;width:200px";

  function nieuw() {
    huidig = START; zetten = 0; klaar = false;
    invoer.value = "";
    Speelhal.bezig(0);
    teken();
  }
  function stap() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    if (w.length !== huidig.length) { klad.textContent = "Dat woord heeft niet " + huidig.length + " letters."; return; }
    if (WOORDEN.indexOf(w) < 0) { klad.textContent = "Dat woord staat niet in de lijst."; return; }
    var verschil = 0;
    for (var i = 0; i < w.length; i++) if (w.charAt(i) !== huidig.charAt(i)) verschil++;
    if (verschil !== 1) { klad.textContent = "Verander precies één letter."; return; }
    huidig = w; zetten++;
    Speelhal.bezig(zetten);
    invoer.value = "";
    if (huidig === DOEL) {
      klaar = true;
      teken();
      Speelhal.klaar({ score: Math.max(1, 100 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " stappen" });
    } else {
      klad.textContent = "Goed bezig! Nog naar " + DOEL + ".";
      teken();
    }
  }
  function teken() {
    scherm.innerHTML = "";
    var tot = document.createElement("div");
    tot.style.cssText = "font:800 2.2rem system-ui;letter-spacing:.2rem;text-transform:lowercase";
    tot.textContent = huidig;
    scherm.appendChild(tot);
    var doel = document.createElement("div");
    doel.style.cssText = "color:#6b7280;font-size:.95rem";
    doel.textContent = "Van " + START + " naar " + DOEL + " -- " + zetten + " stappen";
    scherm.appendChild(doel);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje klein";
    knop.textContent = "Stap";
    knop.addEventListener("click", stap);
    scherm.appendChild(knop);
    invoer.focus();
  }
  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") stap(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();