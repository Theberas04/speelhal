// Volgorde raden: zet de rij in de juiste volgorde met zo weinig mogelijk wissels.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 6;
  var rij, gekozen, zetten, afgelopen;

  var rooster = document.createElement("div");
  rooster.style.cssText = "display:flex;gap:8px;justify-content:center;";
  vlak.appendChild(rooster);

  var regel = document.createElement("p");
  regel.className = "klad";
  vlak.appendChild(regel);

  function schud(l) {
    for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; }
    return l;
  }
  function gesorteerd(r) {
    for (var i = 1; i < r.length; i++) if (r[i - 1] > r[i]) return false;
    return true;
  }

  function nieuw() {
    rij = [];
    for (var i = 1; i <= AANTAL; i++) rij.push(i);
    do { schud(rij); } while (gesorteerd(rij));
    gekozen = -1; zetten = 0; afgelopen = false;
    Speelhal.bezig(0);
    teken();
  }

  function teken() {
    rooster.innerHTML = "";
    rij.forEach(function (n, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.textContent = String(n);
      b.style.cssText = "width:64px;height:64px;font-size:1.6rem;border-radius:12px;" +
        (i === gekozen ? "outline:3px solid #1b1b1b;" : "");
      b.addEventListener("click", function () { klik(i); });
      rooster.appendChild(b);
    });
    regel.textContent = "Wissels: " + zetten + " -- klik twee getallen om ze te wisselen tot de rij oploopt.";
  }

  function klik(i) {
    if (afgelopen) return;
    if (gekozen === -1) { gekozen = i; teken(); return; }
    if (gekozen === i) { gekozen = -1; teken(); return; }
    var t = rij[gekozen]; rij[gekozen] = rij[i]; rij[i] = t;
    gekozen = -1;
    zetten += 1;
    Speelhal.bezig(zetten);
    teken();
    if (gesorteerd(rij)) {
      afgelopen = true;
      Speelhal.klaar({ score: Math.max(0, 40 - zetten * 5), tijdMs: null, zetten: zetten, gewonnen: true,
        detail: "op volgorde in " + zetten + " wissels" });
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
