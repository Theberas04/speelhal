// Letters rapen: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["piano", "gitaar", "viool", "trompet", "dwarsfluit", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"]};

  var score, buffer, klaar, seconden, timer, pool, gevonden;
  var kop = maak("p", "klein", "");
  var buf = maak("p", "", "");
  buf.style.fontSize = "1.6rem"; buf.style.letterSpacing = "4px";
  var rooster = maak("div", "grid", "");
  rooster.style.gridTemplateColumns = "repeat(4, 54px)";
  rooster.style.gap = "8px";
  var lijst = maak("p", "klein", "");
  vlak.appendChild(kop); vlak.appendChild(buf); vlak.appendChild(rooster); vlak.appendChild(lijst);
  function voorvoegsel(s) { return D.woorden.some(function (w) { return w.indexOf(s) === 0; }); }
  function nieuw() {
    if (timer) clearInterval(timer);
    score = 0; buffer = ""; klaar = false; seconden = 60; gevonden = [];
    var letters = [];
    D.woorden.forEach(function (w) { for (var i = 0; i < w.length; i++) letters.push(w[i]); });
    letters = schud(letters).slice(0, 16);
    while (letters.length < 16) letters.push(String.fromCharCode(97 + Math.floor(Math.random() * 26)));
    pool = letters; teken(); toon();
    timer = setInterval(tik, 1000);
    Speelhal.bezig(0);
  }
  function tik() { if (klaar) return; seconden--; if (seconden <= 0) { seconden = 0; return einde(); } toon(); }
  function toon() { kop.textContent = "Tijd: " + seconden + " s  \u00b7  score " + score; buf.textContent = buffer.toUpperCase() || "\u2014"; lijst.textContent = gevonden.join("  "); }
  function teken() {
    rooster.innerHTML = "";
    pool.forEach(function (l) {
      var b = maak("button", "knopje", l); b.type = "button";
      b.addEventListener("click", function () { raap(l); });
      rooster.appendChild(b);
    });
    var w = maak("button", "knopje", "wissen"); w.type = "button";
    w.addEventListener("click", function () { buffer = ""; toon(); });
    rooster.appendChild(w);
  }
  function raap(l) {
    if (klaar) return;
    buffer += l; toon();
    if (D.woorden.indexOf(buffer) >= 0 && gevonden.indexOf(buffer) < 0) {
      gevonden.push(buffer); score += buffer.length * 5; Speelhal.bezig(score); buffer = ""; toon(); return;
    }
    if (!voorvoegsel(buffer)) { buffer = ""; toon(); }
  }
  function einde() { klaar = true; clearInterval(timer); Speelhal.klaar({ score: score, tijdMs: 60000, gewonnen: gevonden.length > 0, detail: gevonden.length + " woorden geraapt" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
