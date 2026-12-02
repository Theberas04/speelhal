// Woordentrap: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["harp", "piano", "gitaar", "trompet", "accordeon"], "rungs": [4, 5, 6, 7, 9]};

  var geplaatst, actief, klaar;
  var kop = maak("p", "klein", "");
  var traps = maak("div", "", "");
  var hand = maak("div", "grid", "");
  hand.style.gridTemplateColumns = "repeat(3, 1fr)";
  hand.style.gap = "8px";
  vlak.appendChild(kop); vlak.appendChild(traps); vlak.appendChild(hand);
  function nieuw() { geplaatst = {}; actief = null; klaar = false; Speelhal.bezig(0); teken(); }
  function teken() {
    kop.textContent = "Tik een woord en dan de trede waar het qua lengte past.";
    traps.innerHTML = "";
    D.rungs.forEach(function (n, idx) {
      var rij = maak("div", "", "");
      rij.style.display = "flex"; rij.style.alignItems = "center"; rij.style.gap = "8px";
      rij.style.margin = "4px 0"; rij.style.paddingLeft = (idx * 18) + "px";
      var lbl = maak("span", "klein", n + " letters"); lbl.style.minWidth = "78px";
      var slot = maak("button", "knopje", geplaatst[n] ? geplaatst[n] : "\u2014");
      slot.type = "button";
      if (geplaatst[n]) slot.disabled = true;
      slot.addEventListener("click", function () { leg(n); });
      rij.appendChild(lbl); rij.appendChild(slot); traps.appendChild(rij);
    });
    hand.innerHTML = "";
    schud(D.woorden).forEach(function (w) {
      var gebruikt = Object.keys(geplaatst).some(function (n) { return geplaatst[n] === w; });
      var b = maak("button", "knopje", w); b.type = "button";
      if (gebruikt) b.disabled = true;
      else if (actief === w) b.style.background = "#c7d2fe";
      b.addEventListener("click", function () { actief = w; teken(); });
      hand.appendChild(b);
    });
  }
  function leg(n) {
    if (klaar || !actief || geplaatst[n]) return;
    if (actief.length === n) {
      geplaatst[n] = actief; actief = null; teken();
      if (Object.keys(geplaatst).length === D.rungs.length) einde();
    } else { actief = null; teken(); }
  }
  function einde() { klaar = true; Speelhal.klaar({ score: D.woorden.length * 10, zetten: D.woorden.length, gewonnen: true, detail: "alle treden gevuld" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
