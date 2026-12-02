// Woordladder: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"start": "hoed", "doel": "land", "woordenboek": ["hoed", "hond", "hand", "band", "land", "maan", "maar", "muur", "boer", "boon", "been", "beer", "baar", "boor", "doos", "roos", "hout"]};

  var huidig, zetten, klaar, begin;
  var kop = maak("p", "klein", "");
  var info = maak("p", "", "");
  info.style.fontSize = "1.5rem"; info.style.fontWeight = "700"; info.style.letterSpacing = "3px";
  var vorm = document.createElement("div");
  var inp = document.createElement("input");
  inp.type = "text"; inp.maxLength = 12; inp.placeholder = "typ een woord";
  inp.style.cssText = "font-size:1.1rem;padding:6px 10px;border:1px solid #cbd5e1;border-radius:8px";
  var knop = maak("button", "knopje klein", "Probeer"); knop.type = "button";
  var fb = maak("p", "klein", "");
  vorm.appendChild(inp); vorm.appendChild(knop);
  vlak.appendChild(kop); vlak.appendChild(info); vlak.appendChild(vorm); vlak.appendChild(fb);
  function nieuw() { huidig = D.start; zetten = 0; klaar = false; begin = Date.now(); inp.value = ""; fb.textContent = ""; teken(); Speelhal.bezig(0); }
  function teken() { kop.textContent = "Woordladder \u2014 van " + D.start + " naar " + D.doel + " (zetten: " + zetten + ")"; info.textContent = huidig.toUpperCase(); }
  function probeer() {
    if (klaar) return;
    var w = (inp.value || "").trim().toLowerCase();
    inp.value = "";
    if (w.length !== huidig.length) return zet("Dat woord heeft niet dezelfde lengte.");
    var verschil = 0;
    for (var i = 0; i < w.length; i++) if (w[i] !== huidig[i]) verschil++;
    if (verschil !== 1) return zet("Verander precies \u00e9\u00e9n letter.");
    if (D.woordenboek.indexOf(w) < 0) return zet("Dat is geen geldig woord.");
    huidig = w; zetten++; Speelhal.bezig(zetten);
    if (huidig === D.doel) { teken(); return einde(); }
    fb.textContent = "";
    teken();
  }
  function zet(s) { fb.textContent = s; }
  knop.addEventListener("click", probeer);
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") probeer(); });
  function einde() { klaar = true; Speelhal.klaar({ score: 0, zetten: zetten, tijdMs: Date.now() - begin, gewonnen: true, detail: "in " + zetten + " zetten bij " + D.doel }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
