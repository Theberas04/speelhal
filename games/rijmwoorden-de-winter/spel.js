// Rijmwoorden: koppel elk woord aan een woord dat erop rijmt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var PAREN = [["sneeuw", "meeuw"], ["koud", "hout"], ["ijs", "prijs"], ["wind", "kind"], ["vorst", "borst"], ["jas", "glas"], ["sjaal", "chaal"], ["fris", "vis"]];
  var kader = document.createElement("div");
  kader.style.cssText = "display:flex;flex-direction:column;gap:12px;align-items:center;max-width:520px;width:100%";
  vlak.appendChild(kader);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);
  var linksEl, rechtsEl, gekozen, gevonden, zetten_, score, klaar, start;
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tm = a[i]; a[i] = a[j]; a[j] = tm; } return a; }
  function nieuw() {
    gekozen = null; gevonden = 0; zetten_ = 0; score = 0; klaar = false; start = Date.now();
    kader.innerHTML = ""; klad.textContent = ""; Speelhal.bezig(0);
    var rij = document.createElement("div"); rij.style.cssText = "display:flex;gap:14px;justify-content:center;flex-wrap:wrap";
    linksEl = document.createElement("div"); linksEl.style.cssText = "display:grid;gap:8px";
    rechtsEl = document.createElement("div"); rechtsEl.style.cssText = "display:grid;gap:8px";
    rij.appendChild(linksEl); rij.appendChild(rechtsEl); kader.appendChild(rij);
    schud(PAREN.map(function (p) { return p[0]; })).forEach(function (w) { linksEl.appendChild(maak(w, "links")); });
    schud(PAREN.map(function (p) { return p[1]; })).forEach(function (w) { rechtsEl.appendChild(maak(w, "rechts")); });
    klad.textContent = "Kies links een woord en rechts het woord dat erop rijmt.";
  }
  function maak(w, kant) {
    var b = document.createElement("button"); b.className = "knopje klein"; b.textContent = w;
    b.style.cssText += ";min-width:6.5rem;min-height:2.7rem;font-size:1.05rem";
    b.addEventListener("click", function () { klik(b, w, kant); });
    return b;
  }
  function klik(b, w, kant) {
    if (klaar || b.disabled) return;
    if (kant === "links") { if (gekozen) gekozen.el.style.outline = ""; gekozen = { el: b, w: w }; b.style.outline = "3px solid #2563eb"; return; }
    if (!gekozen) { klad.textContent = "Kies eerst links een woord."; return; }
    zetten_++;
    var partner = null;
    for (var i = 0; i < PAREN.length; i++) if (PAREN[i][0] === gekozen.w) partner = PAREN[i][1];
    if (w === partner) {
      gekozen.el.disabled = true; b.disabled = true;
      gekozen.el.style.opacity = ".5"; b.style.opacity = ".5"; gekozen.el.style.outline = "";
      gekozen = null; gevonden++; score += 10; Speelhal.bezig(score); klad.textContent = "Goed!";
      if (gevonden === PAREN.length) einde();
    } else { klad.textContent = "Dat rijmt niet. Probeer opnieuw."; }
  }
  function einde() {
    klaar = true;
    Speelhal.klaar({ score: score, tijdMs: Date.now() - start, zetten: zetten_, gewonnen: true,
      detail: "alle rijmwoorden in " + zetten_ + " pogingen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();