// Lettergrepen: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"rondes": [{"woord": "piano", "delen": ["pi", "a", "no"]}, {"woord": "gitaar", "delen": ["gi", "taar"]}, {"woord": "viool", "delen": ["vi", "ool"]}, {"woord": "trompet", "delen": ["trom", "pet"]}, {"woord": "klarinet", "delen": ["kla", "ri", "net"]}, {"woord": "accordeon", "delen": ["ac", "cor", "de", "on"]}]};

  var i, buffer, klaar, begin;
  var kop = maak("p", "klein", "");
  var buf = maak("p", "", "");
  buf.style.fontSize = "1.5rem";
  var bord = maak("div", "grid", "");
  bord.style.gridTemplateColumns = "repeat(3, 1fr)"; bord.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(buf); vlak.appendChild(bord);
  function nieuw() { i = 0; buffer = []; klaar = false; begin = Date.now(); Speelhal.bezig(0); toon(); }
  function toon() { if (i >= D.rondes.length) return einde(); buffer = []; kop.textContent = "Woord " + (i + 1) + " van " + D.rondes.length + " \u2014 tik de lettergrepen in de goede volgorde"; teken(); }
  function teken() {
    buf.textContent = buffer.join(" \u00b7 ") || "\u2014";
    bord.innerHTML = "";
    schud(D.rondes[i].delen).forEach(function (d) {
      var b = maak("button", "knopje klein", d); b.type = "button";
      b.addEventListener("click", function () {
        if (klaar) return;
        buffer.push(d); teken();
        if (buffer.length === D.rondes[i].delen.length) nakijk();
      });
      bord.appendChild(b);
    });
  }
  function nakijk() { if (buffer.join("") === D.rondes[i].delen.join("")) { i++; setTimeout(toon, 250); } else { buffer = []; teken(); } }
  function einde() { klaar = true; Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, gewonnen: true, detail: "alle woorden in lettergrepen" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
