// Mollen met een hamer: mep de mollen zo snel mogelijk voordat ze wegduiken.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 90px)";
  rooster.style.gap = "10px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);
  var gaten, score, klaar, beginTijd, doel = 20, tikker, molTimer, actief;

  function nieuw() {
    if (tikker) clearInterval(tikker);
    if (molTimer) clearTimeout(molTimer);
    score = 0; klaar = false; beginTijd = 0; actief = -1;
    gaten = [];
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:90px;height:90px;border-radius:50%;background:#6b4a2a;border:4px solid #4d3520;";
      (function (index) {
        vak.addEventListener("click", function () { mep(index); });
      })(i);
      rooster.appendChild(vak);
      gaten.push(vak);
    }
    klad.textContent = "Klaar? De klok start bij het eerste optreden.";
    Speelhal.bezig(0);
  }

  function gestart() {
    var rest = 30;
    if (!beginTijd) beginTijd = Date.now();
    tikker = setInterval(function () {
      if (klaar) return;
      rest = 30 - (Date.now() - beginTijd) / 1000;
      klad.textContent = "mollen " + score + "/" + doel + "  -  tijd " + Math.max(0, rest).toFixed(0) + "s";
      if (rest <= 0) stop(false);
    }, 100);
    volgendeMol();
  }

  function volgendeMol() {
    if (klaar) return;
    if (actief >= 0) gaten[actief].style.background = "#6b4a2a";
    actief = Math.floor(Math.random() * gaten.length);
    gaten[actief].style.background = "#c98b3f";
    var levensduur = Math.max(500, 1100 - score * 25);
    molTimer = setTimeout(function () {
      if (klaar) return;
      if (actief >= 0) gaten[actief].style.background = "#6b4a2a";
      actief = -1;
      molTimer = setTimeout(volgendeMol, 260);
    }, levensduur);
  }

  function mep(index) {
    if (klaar) return;
    if (!beginTijd) gestart();
    if (index === actief) {
      score++; Speelhal.bezig(score);
      clearTimeout(molTimer);
      gaten[index].style.background = "#6b4a2a";
      actief = -1;
      if (score >= doel) return stop(true);
      molTimer = setTimeout(volgendeMol, 200);
    }
  }

  function stop(gewonnen) {
    klaar = true;
    if (tikker) clearInterval(tikker);
    if (molTimer) clearTimeout(molTimer);
    Speelhal.klaar({ score: score, tijdMs: Date.now() - beginTijd, gewonnen: gewonnen,
      detail: score + " mollen gemept" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
