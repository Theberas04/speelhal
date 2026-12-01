// Letterdobbelsteen -- maak woorden met de letters die je gooit.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["aap", "arm", "arts", "baas", "bal", "band", "bank", "been", "beer", "berg", "bijl", "bier", "boek", "boer", "boom", "boot", "bord", "bril", "brood", "brug", "dag", "dak", "dam", "deur", "doos", "duif", "eend", "egel", "eik", "fiets", "fles", "gras", "hand", "hart", "hond", "hout", "huis", "kaas", "kast", "kat", "kerk", "kind", "koek", "kool", "kraan", "lamp", "land", "lepel", "lijn", "maan", "maat", "mand", "markt", "melk", "mes", "molen", "mond", "muis", "muur", "naam", "nest", "neus", "oog", "paard", "pad", "park", "peer", "pijl", "plant", "poes", "post", "raam", "rat", "regen", "ring", "roos", "steen", "stoel", "stoep", "tafel", "tent", "toren", "trui", "tuin", "varken", "veer", "veld", "verf", "vlag", "vogel", "water", "wagen", "wind", "wolk", "woord", "zand", "zeep", "zon"];
  var LETTERS = "aaaiiiioooouuueeeennnrrrtttsssddddlllgggkkmmppbbvvffwwjjzzhh";
  var TIJD = 60;
  var hand, gebruikt, klaar, tijd, klokLoop;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center;max-width:520px";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var invoer = document.createElement("input");
  invoer.type = "text";
  invoer.autocapitalize = "off";
  invoer.style.cssText = "font:600 1.2rem system-ui;padding:.5rem .8rem;border:1px solid #e6e8f0;border-radius:10px;text-align:center";
  invoer.placeholder = "typ een woord";

  function rol() {
    hand = [];
    for (var i = 0; i < 7; i++) hand.push(LETTERS[Math.floor(Math.random() * LETTERS.length)]);
  }

  function nieuw() {
    rol();
    gebruikt = []; klaar = false; tijd = TIJD;
    invoer.value = ""; invoer.disabled = false;
    klad.textContent = "Maak woorden van minstens drie letters met je hand letters.";
    teken();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () {
      tijd--;
      if (tijd <= 0) return einde();
    }, 1000);
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function kan(w) {
    var over = hand.slice();
    for (var i = 0; i < w.length; i++) {
      var p = over.indexOf(w[i]);
      if (p < 0) return false;
      over.splice(p, 1);
    }
    return true;
  }

  function raad() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    invoer.value = "";
    if (w.length < 3) { klad.textContent = "Minstens drie letters."; return; }
    if (!kan(w)) { klad.textContent = "Die letters heb je niet (meer)."; return; }
    if (WOORDEN.indexOf(w) < 0) { klad.textContent = "\"" + w + "\" ken ik niet."; return; }
    if (gebruikt.indexOf(w) >= 0) { klad.textContent = "\"" + w + "\" had je al."; return; }
    gebruikt.push(w);
    Speelhal.bezig(score());
    klad.textContent = "Goed: " + w + "! Score " + score();
  }

  function score() { return gebruikt.reduce(function (s, w) { return s + w.length; }, 0); }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    invoer.disabled = true;
    klad.textContent = "Tijd! " + gebruikt.length + " woorden, score " + score() + ".";
    Speelhal.klaar({ score: score(), tijdMs: TIJD * 1000, zetten: gebruikt.length, gewonnen: score() > 0, detail: gebruikt.length + " woorden" });
  }

  function teken() {
    scherm.innerHTML = "";
    var dobbel = document.createElement("div");
    dobbel.style.cssText = "display:flex;gap:8px";
    hand.forEach(function (letter) {
      var vak = document.createElement("div");
      vak.style.cssText = "width:44px;height:44px;display:flex;align-items:center;justify-content:center;" +
        "border-radius:8px;background:#eef1f8;font:700 1.3rem system-ui;text-transform:uppercase";
      vak.textContent = letter;
      dobbel.appendChild(vak);
    });
    scherm.appendChild(dobbel);
    scherm.appendChild(invoer);
    var knoppen = document.createElement("div");
    knoppen.style.cssText = "display:flex;gap:8px";
    [["Toevoegen", raad], ["Opnieuw rollen", function () { rol(); teken(); }]].forEach(function (paar) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje klein";
      knop.textContent = paar[0];
      knop.disabled = klaar;
      knop.addEventListener("click", paar[1]);
      knoppen.appendChild(knop);
    });
    scherm.appendChild(knoppen);
    if (gebruikt.length) {
      var lijst = document.createElement("div");
      lijst.style.cssText = "font:600 .9rem system-ui;color:#0f9d58;text-align:center";
      lijst.textContent = gebruikt.join(", ");
      scherm.appendChild(lijst);
    }
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
