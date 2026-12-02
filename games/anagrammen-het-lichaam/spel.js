// Anagrammen: het lichaam
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var WOORDEN = ["HOOFD", "HART", "HAND", "VOET", "NEUS", "MOND", "TAND", "HAAR"];
  var idx, gekozen, klaar, begonnen, startTijd;
  var woordvak = document.createElement("p");
  woordvak.style.cssText = "font-size:1.3rem;letter-spacing:8px;font-weight:700;margin:6px 0;";
  var tegels = document.createElement("div");
  tegels.className = "grid";
  tegels.style.gridTemplateColumns = "repeat(6, 48px)";
  tegels.style.gap = "6px";
  var klad = document.createElement("p");
  klad.className = "klad";
  var wisknop = document.createElement("button");
  wisknop.type = "button";
  wisknop.className = "knopje";
  wisknop.textContent = "Wis";
  wisknop.addEventListener("click", function () { gekozen = []; toon(); });
  vlak.appendChild(woordvak);
  vlak.appendChild(tegels);
  vlak.appendChild(klad);
  vlak.appendChild(wisknop);

  function schud(arr) {
    for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    return arr;
  }
  function nieuw() {
    idx = 0; gekozen = []; klaar = false; begonnen = false; startTijd = 0;
    Speelhal.bezig(0);
    klad.textContent = "Tik de letters in de juiste volgorde. Zoek het lichaamswoord.";
    toon();
  }
  function toon() {
    if (idx >= WOORDEN.length) { einde(); return; }
    woordvak.textContent = gekozen.length ? gekozen.join(" ") : "Kies letters";
    tegels.innerHTML = "";
    var w = WOORDEN[idx];
    schud(w.split("")).forEach(function (ch, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "knopje";
      b.style.cssText = "width:48px;height:48px;padding:0;font-weight:700;font-size:1.1rem;";
      b.textContent = ch;
      b.addEventListener("click", function () { kiesLetter(ch, i, b); });
      tegels.appendChild(b);
    });
  }
  var gebruikt = {};
  function kiesLetter(ch, i, b) {
    if (klaar || gebruikt[i]) return;
    if (!begonnen) { begonnen = true; startTijd = Date.now(); }
    gebruikt[i] = true;
    b.disabled = true;
    gekozen.push(ch);
    woordvak.textContent = gekozen.join(" ");
    if (gekozen.join("") === WOORDEN[idx]) {
      Speelhal.bezig(idx + 1);
      gebruikt = {};
      idx++;
      gekozen = [];
      setTimeout(function () { if (!klaar) toon(); }, 400);
    } else if (gekozen.length >= WOORDEN[idx].length) {
      gebruikt = {}; gekozen = [];
      setTimeout(function () { if (!klaar) toon(); }, 350);
    }
  }
  function einde() {
    if (klaar) return;
    klaar = true;
    Speelhal.klaar({ score: 0, tijdMs: begonnen ? Date.now() - startTijd : 0, gewonnen: true,
      detail: "alle " + WOORDEN.length + " woorden ontrafeld" });
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
