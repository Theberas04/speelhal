// Puntentikkertje: tik de vakjes aan in de juiste volgorde, zo snel als je kunt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 16, KOLOMMEN = 4;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + KOLOMMEN + ", 74px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Tik de vakjes op de juiste volgorde.";
  vlak.appendChild(klad);
  var volg, volgende, klaar, beginTijd, knoppen, fouten;

  function nieuw() {
    volgende = 1; klaar = false; beginTijd = 0; fouten = 0;
    volg = [];
    for (var i = 1; i <= N; i++) volg.push(i);
    for (var j = volg.length - 1; j > 0; j--) {
      var k = Math.floor(Math.random() * (j + 1)), t = volg[j]; volg[j] = volg[k]; volg[k] = t;
    }
    knoppen = [];
    rooster.innerHTML = "";
    volg.forEach(function (getal, index) {
      var vak = document.createElement("button");
      vak.type = "button";
      vak.className = "knopje";
      vak.style.cssText = "width:74px;height:74px;font-weight:700;font-size:1.2rem;background:#fff;";
      vak.textContent = getal;
      vak.addEventListener("click", function () { tik(index); });
      rooster.appendChild(vak);
      knoppen.push(vak);
    });
    teken();
  }

  function tik(index) {
    if (klaar) return;
    if (knoppen[index].style.visibility === "hidden") return;
    if (!beginTijd) beginTijd = Date.now();
    var waarde = volg[index];
    if (waarde === volgende) {
      knoppen[index].style.visibility = "hidden";
      volgende++;
      Speelhal.bezig(volgende);
      if (volgende > N) return stop();
    } else {
      fouten++;
    }
  }

  function teken() {
    klad.textContent = "Volgende: " + volgende;
  }

  function stop() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 4000 - (Date.now() - beginTijd)) / 1000,
      tijdMs: Date.now() - beginTijd, zetten: N + fouten, gewonnen: true,
      detail: "alle " + N + " vakjes, " + fouten + " fout" });
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
