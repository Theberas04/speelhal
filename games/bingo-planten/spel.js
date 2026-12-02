// Bingo: planten. Trek een woord en streep het op je kaart weg. Volle rij is bingo.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["tulp", "roos", "iris", "anjer", "lelie", "narcis", "distel", "klaver", "lavendel", "eik", "beuk", "wilg", "blad", "wortel", "steel", "zaad"];
  var kaart = [], gestempeld = [], geroepen = [], oproepen = [], beurt = 0, klaar = false, begin = Date.now();
  var zicht = document.createElement("p"); zicht.style.cssText = "font-size:1.3rem;font-weight:700;text-align:center;min-height:2rem;color:#2563eb;";
  var rooster = document.createElement("div"); rooster.className = "grid"; rooster.style.cssText = "grid-template-columns:repeat(4,1fr);gap:6px;max-width:440px;width:100%;margin:0 auto;";
  var knop = document.createElement("button"); knop.type = "button"; knop.className = "knopje";
  knop.textContent = "Trek een woord"; knop.style.cssText = "aspect-ratio:auto;padding:14px 24px;font-size:1.05rem;margin:6px auto;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(zicht); vlak.appendChild(rooster); vlak.appendChild(knop); vlak.appendChild(melding);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function teken() {
    rooster.innerHTML = "";
    kaart.forEach(function (w, i) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.textContent = w;
      b.style.cssText = "aspect-ratio:auto;font-size:0.85rem;font-weight:700;padding:8px;min-height:52px;" +
        "background:" + (gestempeld[i] ? "#d7f5e2" : "#fff") + ";";
      b.addEventListener("click", function () { stempel(i); });
      rooster.appendChild(b);
    });
  }
  function stempel(i) {
    if (klaar || gestempeld[i]) return;
    var woord = kaart[i];
    if (geroepen.indexOf(woord) < 0) { melding.textContent = "\u201c" + woord + "\u201d is nog niet geroepen."; return; }
    gestempeld[i] = true;
    teken();
    if (rijVol()) { klaar = true; melding.textContent = "Bingo!"; Speelhal.klaar({ score: 1, tijdMs: Date.now() - begin, zetten: beurt, gewonnen: true, detail: "volle rij in " + beurt + " woorden" }); }
  }
  function rijVol() {
    var N = 4, x, y, k;
    for (y = 0; y < N; y++) { var ok = true; for (x = 0; x < N; x++) if (!gestempeld[y * N + x]) ok = false; if (ok) return true; }
    for (x = 0; x < N; x++) { var ok2 = true; for (y = 0; y < N; y++) if (!gestempeld[y * N + x]) ok2 = false; if (ok2) return true; }
    var d1 = true, d2 = true;
    for (k = 0; k < N; k++) { if (!gestempeld[k * N + k]) d1 = false; if (!gestempeld[k * N + (N - 1 - k)]) d2 = false; }
    return d1 || d2;
  }
  knop.addEventListener("click", function () {
    if (klaar) return;
    if (geroepen.length >= oproepen.length) { melding.textContent = "Alle woorden zijn geweest."; return; }
    var w = oproepen[geroepen.length];
    geroepen.push(w); beurt++;
    zicht.textContent = "Woord: " + w;
    Speelhal.bezig(beurt);
    melding.textContent = "";
  });
  function nieuw() {
    kaart = schud(WOORDEN.slice()).slice(0, 16);
    gestempeld = kaart.map(function () { return false; });
    oproepen = schud(kaart.slice()); geroepen = []; beurt = 0; klaar = false; begin = Date.now();
    zicht.textContent = "";
    Speelhal.bezig(0);
    melding.textContent = "";
    teken();
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
