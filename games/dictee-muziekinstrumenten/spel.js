// Dictee: muziekinstrumenten — een spel in de Speelhal.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  function maak(tag, klas, tekst) { var e = document.createElement(tag); if (klas) e.className = klas; if (tekst != null) e.textContent = tekst; return e; }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function kies(a) { return a[Math.floor(Math.random() * a.length)]; }
  var D = {"woorden": ["piano", "gitaar", "viool", "trompet", "dwarsfluit", "drumstel", "harp", "cello", "saxofoon", "klarinet", "accordeon", "banjo", "orgel", "xylofoon", "triangel", "tuba"]};

  var idx, score, klaar, woorden;
  var kop = maak("p", "klein", "");
  var toonEl = maak("p", "", "");
  toonEl.style.fontSize = "1.8rem"; toonEl.style.fontWeight = "700"; toonEl.style.letterSpacing = "2px";
  var rij = document.createElement("div");
  var inp = document.createElement("input");
  inp.type = "text"; inp.style.cssText = "font-size:1.1rem;padding:6px 10px;border:1px solid #cbd5e1;border-radius:8px";
  var knop = maak("button", "knopje klein", "Klaar"); knop.type = "button";
  var fb = maak("p", "klein", "");
  rij.appendChild(inp); rij.appendChild(knop);
  vlak.appendChild(kop); vlak.appendChild(toonEl); vlak.appendChild(rij); vlak.appendChild(fb);
  knop.addEventListener("click", check);
  inp.addEventListener("keydown", function (e) { if (e.key === "Enter") check(); });
  function nieuw() { idx = 0; score = 0; klaar = false; woorden = schud(D.woorden).slice(0, 8); Speelhal.bezig(0); toon(); }
  function toon() {
    if (idx >= woorden.length) return einde();
    kop.textContent = "Dictee " + (idx + 1) + " van " + woorden.length;
    fb.textContent = "Kijk goed naar het woord...";
    toonEl.textContent = woorden[idx];
    inp.value = ""; inp.disabled = true; knop.disabled = true;
    setTimeout(function () {
      if (klaar) return;
      toonEl.textContent = "\u2014 \u2014 \u2014";
      fb.textContent = "Schrijf het woord nu op.";
      inp.disabled = false; knop.disabled = false; inp.focus();
    }, 2500);
  }
  function check() {
    if (klaar || inp.disabled) return;
    var g = (inp.value || "").trim().toLowerCase();
    if (g === woorden[idx]) { score += 10; Speelhal.bezig(score); fb.textContent = "Goed!"; }
    else fb.textContent = "Helaas, het was: " + woorden[idx];
    idx++;
    setTimeout(toon, 600);
  }
  function einde() { klaar = true; Speelhal.klaar({ score: score, zetten: woorden.length, gewonnen: score >= 50, detail: score + " van " + woorden.length * 10 + " punten" }); }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
