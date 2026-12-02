(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 3;
  var bord, leeg, zetten, klaar, begintijd, run = 0;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(3, 92px)";
  rooster.style.gap = "10px";
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik een vakje naast het lege vak om te schuiven.";
  vlak.appendChild(rooster);
  vlak.appendChild(klad);

  function nieuw() {
    run++;
    zetten = 0; klaar = false; begintijd = Date.now();
    var poging = 0;
    do {
      bord = [1, 2, 3, 4, 5, 6, 7, 8, 0];
      leeg = 8;
      // schud met geldige zetten zodat het altijd oplosbaar blijft
      for (var s = 0; s < 60; s++) {
        var opties = buren(leeg);
        var k = opties[Math.floor(Math.random() * opties.length)];
        bord[leeg] = bord[k]; bord[k] = 0; leeg = k;
      }
      poging++;
    } while (opgelost() && poging < 10);
    Speelhal.bezig(0);
    teken();
  }

  function buren(i) {
    var x = i % N, y = Math.floor(i / N), uit = [];
    if (x > 0) uit.push(i - 1);
    if (x < N - 1) uit.push(i + 1);
    if (y > 0) uit.push(i - N);
    if (y < N - 1) uit.push(i + N);
    return uit;
  }

  function opgelost() {
    for (var i = 0; i < N * N - 1; i++) if (bord[i] !== i + 1) return false;
    return bord[N * N - 1] === 0;
  }

  function schuif(i) {
    if (klaar) return;
    if (buren(leeg).indexOf(i) < 0) return;
    bord[leeg] = bord[i]; bord[i] = 0; leeg = i;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    if (opgelost()) einde();
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({
      score: 0, tijdMs: Date.now() - begintijd, zetten: zetten, gewonnen: true,
      detail: "opgelost in " + zetten + " zetten"
    });
  }

  function teken() {
    rooster.innerHTML = "";
    bord.forEach(function (w, i) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      knop.style.cssText = "min-height:88px;aspect-ratio:1;font-size:1.8rem;font-weight:700;padding:0;";
      if (w === 0) {
        knop.style.visibility = "hidden";
      } else {
        knop.textContent = w;
        if (w === i + 1) knop.style.background = "#d7f5e3";
      }
      knop.addEventListener("click", function () { schuif(i); });
      rooster.appendChild(knop);
    });
    klad.textContent = "Zetten: " + zetten;
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
