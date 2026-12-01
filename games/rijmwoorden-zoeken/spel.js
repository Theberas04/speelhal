// Rijmwoorden zoeken -- hoeveel rijmwoorden vind je bij het doelwoord?
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var GROEPEN = [
    { doel: "kat", antwoorden: ["mat", "rat", "lat", "vat", "wat", "gat"] },
    { doel: "maan", antwoorden: ["baan", "laan", "haan", "gaan", "staan", "kraan"] },
    { doel: "huis", antwoorden: ["muis", "kluis", "thuis", "buis", "sluis", "pluis"] },
    { doel: "muur", antwoorden: ["duur", "vuur", "buur", "stuur", "zuur", "puur"] },
    { doel: "roos", antwoorden: ["doos", "boos", "klos", "broos", "kroos"] },
    { doel: "beer", antwoorden: ["meer", "weer", "keer", "zeer", "peer", "veer", "teer", "leer"] },
    { doel: "zon", antwoorden: ["bon", "ton", "non", "kon", "gazon"] },
    { doel: "wijn", antwoorden: ["fijn", "pijn", "schijn", "lijn", "mijn", "zijn"] }
  ];
  var TIJD = 60;
  var groep, gevonden, score, klaar, tijd, klokLoop;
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
  invoer.placeholder = "typ een rijmwoord";

  function nieuw() {
    score = 0; klaar = false; tijd = TIJD;
    gevonden = [];
    kiesGroep();
    clearInterval(klokLoop);
    klokLoop = setInterval(function () { tijd--; if (tijd <= 0) einde(); teken(); }, 1000);
    setTimeout(function () { invoer.focus(); }, 50);
  }

  function kiesGroep() {
    groep = GROEPEN[Math.floor(Math.random() * GROEPEN.length)];
    gevonden = [];
    invoer.value = "";
    klad.textContent = "Rijm op \"" + groep.doel + "\" -- " + groep.antwoorden.length + " te vinden.";
    teken();
  }

  function raad() {
    if (klaar) return;
    var w = invoer.value.trim().toLowerCase();
    invoer.value = "";
    if (groep.antwoorden.indexOf(w) < 0) { klad.textContent = "\"" + w + "\" rijmt niet (of ken ik niet)."; return; }
    if (gevonden.indexOf(w) >= 0) { klad.textContent = "Die had je al."; return; }
    gevonden.push(w);
    score += 10;
    Speelhal.bezig(score);
    klad.textContent = gevonden.length + " van " + groep.antwoorden.length + " gevonden.";
    if (gevonden.length === groep.antwoorden.length) kiesGroep();
    else teken();
  }

  function einde() {
    klaar = true;
    clearInterval(klokLoop);
    invoer.disabled = true;
    klad.textContent = "Tijd! Score " + score + ".";
    Speelhal.klaar({ score: score, tijdMs: TIJD * 1000, gewonnen: score > 0, detail: score + " punten" });
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var doel = document.createElement("div");
    doel.style.cssText = "font:700 1.7rem system-ui;text-transform:uppercase";
    doel.textContent = groep.doel;
    scherm.appendChild(doel);
    scherm.appendChild(invoer);
    var knop = document.createElement("button");
    knop.type = "button";
    knop.className = "knopje";
    knop.textContent = "Toevoegen";
    knop.disabled = klaar;
    knop.addEventListener("click", raad);
    scherm.appendChild(knop);
    if (gevonden.length) {
      var lijst = document.createElement("div");
      lijst.style.cssText = "font:600 .95rem system-ui;color:#0f9d58;text-align:center";
      lijst.textContent = gevonden.join(", ");
      scherm.appendChild(lijst);
    }
  }

  invoer.addEventListener("keydown", function (e) { if (e.key === "Enter") raad(); });
  window.spelOpnieuw = nieuw;
  nieuw();
})();
