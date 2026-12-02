// Woorden van vijf letters: zet de letters van een woord uit balsporten in de goede volgorde.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [{"w": "sport", "h": "Lichamelijke beweging als spel of wedstrijd."}, {"w": "arena", "h": "Grote hal of stadion voor wedstrijden."}, {"w": "coach", "h": "De persoon die de ploeg leidt."}, {"w": "titel", "h": "De prijs voor de winnaar."}, {"w": "ronde", "h": "Een stuk van een wedstrijd."}, {"w": "ploeg", "h": "Een groep spelers die samen speelt."}, {"w": "schot", "h": "Je trapt de bal hard richting het doel."}, {"w": "shirt", "h": "Kledingstuk dat een sporter draagt."}];
  var n = 0, goed = 0, gekozen = [], tegels = [];
  var kop = document.createElement("p");
  kop.className = "klad";
  vlak.appendChild(kop);
  var hint = document.createElement("p");
  hint.className = "klein";
  vlak.appendChild(hint);
  var slots = document.createElement("p");
  slots.style.cssText = "font-size:1.8rem;font-weight:700;letter-spacing:8px;min-height:2.2rem;";
  vlak.appendChild(slots);
  var grid = document.createElement("div");
  grid.className = "grid";
  grid.style.gridTemplateColumns = "repeat(5, 54px)";
  grid.style.gap = "8px";
  vlak.appendChild(grid);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function nieuw() { n = 0; goed = 0; Speelhal.bezig(0); laad(); }

  function laad() {
    if (n >= WOORDEN.length) { eindig(); return; }
    var w = WOORDEN[n].w;
    kop.textContent = "Woord " + (n + 1) + " van " + WOORDEN.length;
    hint.textContent = "Tip: " + WOORDEN[n].h;
    gekozen = [];
    tegels = schud(w.split(""));
    teken();
  }

  function teken() {
    slots.textContent = "";
    for (var i = 0; i < WOORDEN[n].w.length; i++) slots.textContent += gekozen[i] ? gekozen[i] : "_";
    grid.innerHTML = "";
    tegels.forEach(function (l, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:54px;height:54px;font-size:1.3rem;font-weight:700;" +
        (i < gekozen.length ? "opacity:0.4;" : "");
      b.textContent = l;
      b.addEventListener("click", function () { kies(l, i); });
      grid.appendChild(b);
    });
  }

  function kies(l, i) {
    if (i < gekozen.length) return;
    gekozen.push(l);
    teken();
    if (gekozen.length === WOORDEN[n].w.length) {
      if (gekozen.join("") === WOORDEN[n].w) { goed++; n++; Speelhal.bezig(goed * 100); setTimeout(laad, 350); }
      else setTimeout(function () { gekozen = []; if (n < WOORDEN.length) teken(); }, 500);
    }
  }

  function eindig() {
    Speelhal.klaar({ score: goed * 100, gewonnen: goed === WOORDEN.length,
      detail: goed + " van " + WOORDEN.length + " woorden goed" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
