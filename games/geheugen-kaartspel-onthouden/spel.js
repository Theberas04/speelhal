// Geheugen: kaartspel onthouden: onthoud waar de kaarten liggen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 4, H = 4, K = 6, RONDEN = 3;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.cssText = "display:grid;grid-template-columns:repeat(" + B + ",64px);gap:8px;justify-content:center;";
  vlak.appendChild(rooster);
  var regel = document.createElement("p"); regel.className = "klad"; vlak.appendChild(regel);
  var special, geraden, ronde, score, klaarV, fase;
  function schud(l) { for (var i = l.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = l[i]; l[i] = l[j]; l[j] = t; } return l; }
  function nieuw() { ronde = 0; score = 0; klaarV = false; fase = ""; Speelhal.bezig(0); volgendeRonde(); }
  function volgendeRonde() {
    ronde++;
    if (ronde > RONDEN) { klaarV = true; return einde(); }
    var cellen = []; for (var i = 0; i < B * H; i++) cellen.push(i);
    special = schud(cellen).slice(0, K);
    geraden = []; fase = "kijk";
    regel.textContent = "Ronde " + ronde + " van " + RONDEN + ": onthoud de " + K + " kaarten.";
    teken();
    setTimeout(function () {
      if (klaarV) return;
      fase = "doe"; geraden = []; teken();
      regel.textContent = "Klik de " + K + " plekken van de kaarten.";
    }, 1800);
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < B * H; i++) {
      var b = document.createElement("button"); b.type = "button"; b.className = "knopje";
      b.style.cssText = "width:64px;height:64px;border-radius:12px;font-size:1.5rem;";
      var isSpec = special.indexOf(i) >= 0, isGer = geraden.indexOf(i) >= 0;
      if (fase === "kijk") { b.style.background = isSpec ? "#fde68a" : "#eef1f9"; b.textContent = isSpec ? "\u2605" : ""; }
      else { b.style.background = isGer ? "#cdebd6" : "#eef1f9"; b.textContent = isGer ? "\u2713" : ""; }
      (function (idx) { b.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(b);
    }
  }
  function klik(i) {
    if (klaarV || fase !== "doe" || geraden.indexOf(i) >= 0) return;
    geraden.push(i);
    if (special.indexOf(i) >= 0) { score += 1; Speelhal.bezig(score); }
    teken();
    if (geraden.length >= K) { fase = ""; regel.textContent = "Ronde " + ronde + " voorbij."; setTimeout(volgendeRonde, 900); }
  }
  function einde() {
    regel.textContent = "Klaar: " + score + " van " + (K * RONDEN) + " goed.";
    Speelhal.klaar({ score: score, gewonnen: score >= K * RONDEN / 2, detail: score + " van " + (K * RONDEN) + " goed" });
  }
  window.spelOpnieuw = nieuw; nieuw();
})();
