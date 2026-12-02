// Woorden van vijf letters: wintersport — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"letters": ["a", "r", "k", "l", "n", "e", "d"], "antwoorden": ["arend", "daken", "dalen", "drank", "kalen", "laden", "laken", "nader", "raden"]};

  var gevonden, buffer, klaar, seconden, timer, score;
  var kop = maak("p", "klein", "");
  var buf = maak("p", "", "");
  buf.style.fontSize = "1.6rem"; buf.style.letterSpacing = "6px";
  var rooster = maak("div", "grid", "");
  rooster.style.gridTemplateColumns = "repeat(4, 54px)";
  rooster.style.gap = "8px";
  var lijst = maak("p", "klein", "");
  vlak.appendChild(kop); vlak.appendChild(buf); vlak.appendChild(rooster); vlak.appendChild(lijst);
  function nieuw() {
    if (timer) clearInterval(timer);
    gevonden = []; buffer = ""; klaar = false; seconden = 60; score = 0;
    teken(); toon();
    timer = setInterval(function () { if (klaar) return; seconden--; if (seconden <= 0) { seconden = 0; einde(); } else toon(); }, 1000);
    Speelhal.bezig(0);
  }
  function toon() { kop.textContent = "Maak woorden van vijf letters  \u00b7  tijd: " + seconden + " s  \u00b7  score " + score; buf.textContent = buffer.toUpperCase() || "\u2014"; lijst.textContent = gevonden.join("  "); }
  function teken() {
    rooster.innerHTML = "";
    D.letters.forEach(function (l) {
      var b = maak("button", "knopje", l); b.type = "button";
      b.addEventListener("click", function () { tik(l); });
      rooster.appendChild(b);
    });
    var w = maak("button", "knopje", "wissen"); w.type = "button";
    w.addEventListener("click", function () { buffer = ""; toon(); });
    rooster.appendChild(w);
  }
  function tik(l) { if (klaar || buffer.length >= 5) return; buffer += l; toon(); if (buffer.length === 5) setTimeout(nakijk, 200); }
  function nakijk() {
    if (D.antwoorden.indexOf(buffer) >= 0 && gevonden.indexOf(buffer) < 0) { gevonden.push(buffer); score += 10; Speelhal.bezig(score); }
    buffer = ""; toon();
  }
  function einde() { klaar = true; clearInterval(timer); Speelhal.klaar({ score: score, tijdMs: 60000, gewonnen: gevonden.length > 0, detail: gevonden.length + " woorden van vijf letters" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
