// Lettergrepen: het lichaam
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = [["LI", "CHAAM"], ["SCHOU", "DER"], ["VIN", "GER"], ["EN", "KEL"], ["OOR", "LEL"], ["WENK", "BRAUW"]];
  var idx, gekozen, klaar, begonnen, startTijd;
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.3rem;letter-spacing:4px;font-weight:700;margin:6px 0;";
  var tegels = document.createElement("div");
  tegels.className = "grid";
  tegels.style.gridTemplateColumns = "repeat(4, minmax(80px, 1fr))";
  tegels.style.gap = "8px";
  var klad = document.createElement("p");
  klad.className = "klad";
  var wisknop = document.createElement("button");
  wisknop.type = "button";
  wisknop.className = "knopje";
  wisknop.textContent = "Wis";
  wisknop.addEventListener("click", function () { gekozen = []; gebruikt = {}; toon(); });
  vlak.appendChild(woordvak);
  vlak.appendChild(tegels);
  vlak.appendChild(klad);
  vlak.appendChild(wisknop);

  function schud(arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }
  var gebruikt = {};
  function nieuw() {
    idx = 0; gekozen = []; gebruikt = {}; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik de lettergrepen in de juiste volgorde.";
    toon();
  }
  function toon() {
    if (idx >= WOORDEN.length) { einde(); return; }
    var vol = WOORDEN[idx].join("");
    woordvak.textContent = gekozen.join("-");
    tegels.innerHTML = "";
    schud(WOORDEN[idx].slice()).forEach(function (g, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.padding = "14px 6px";
      b.textContent = g;
      b.addEventListener("click", function () { kiesGreep(g, i, b); });
      tegels.appendChild(b);
    });
  }
  function kiesGreep(g, i, b) {
    if (klaar || gebruikt[i]) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    gebruikt[i] = true;
    b.disabled = true;
    gekozen.push(g);
    woordvak.textContent = gekozen.join("-");
    var doel = WOORDEN[idx];
    var goedZover = gekozen.every(function (x, k) { return x === doel[k]; });
    if (gekozen.length === doel.length && goedZover) {
      Speelhal.bezig(idx + 1);
      idx++; gekozen = []; gebruikt = {};
      setTimeout(function () { if (!klaar) toon(); }, 400);
    } else if (!goedZover) {
      gekozen = []; gebruikt = {};
      setTimeout(function () { if (!klaar) toon(); }, 350);
    }
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true,
      detail: "alle " + WOORDEN.length + " woorden in lettergrepen" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
