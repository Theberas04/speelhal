// Pionnenrace op het schaakbord: wie het eerste de overkant haalt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 8, kol = 3;
  var rij, comp, klaar, begin, loop;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 52px)";
  rooster.style.gap = "2px";
  vlak.appendChild(rooster);
  var bediening = document.createElement("p"); bediening.className = "klad"; vlak.appendChild(bediening);
  var klad = document.createElement("p"); klad.className = "klad"; vlak.appendChild(klad);

  function nieuw() {
    rij = N - 1; comp = 0; klaar = false; begin = Date.now();
    clearInterval(loop);
    loop = setInterval(function () { if (klaar) return; comp++; if (comp >= N - 1) { comp = N - 1; einde(false); return; } teken(); }, 950);
    Speelhal.bezig(0);
    teken();
  }
  function stap() {
    if (klaar) return;
    rij--; Speelhal.bezig((N - 1) - rij);
    if (rij <= 0) { rij = 0; einde(true); return; }
    teken();
  }
  function einde(gewonnen) {
    klaar = true; clearInterval(loop);
    var sec = Math.round((Date.now() - begin) / 1000);
    teken();
    klad.textContent = gewonnen ? ("Jij haalde de overkant in " + sec + " seconden!") : "De computer was eerder.";
    Speelhal.klaar({ score: gewonnen ? Math.max(0, 600 - sec * 2) : 0, tijdMs: Date.now() - begin,
      zetten: (N - 1) - rij, gewonnen: gewonnen, detail: gewonnen ? ("overkant in " + sec + " s") : "computer won" });
  }
  function teken() {
    rooster.innerHTML = "";
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var vak = document.createElement("div");
      vak.className = "knopje";
      vak.style.cssText = "width:52px;height:52px;border-radius:6px;background:" + ((x + y) % 2 ? "#e8dfc8" : "#f6f0e0") +
        ";font:700 1.3rem system-ui;display:flex;align-items:center;justify-content:center;";
      if (rij === y && kol === x) vak.textContent = "\u2659";
      if (comp === y && kol === x) vak.textContent = "\u265F";
      rooster.appendChild(vak);
    }
    bediening.innerHTML = "";
    var b = document.createElement("button");
    b.type = "button"; b.className = "knopje klein"; b.textContent = "Stap";
    b.disabled = klaar; b.addEventListener("click", stap);
    bediening.appendChild(b);
    klad.textContent = "Jij op rij " + (N - rij) + ", computer op rij " + (comp + 1) + " van " + N + ". ";
  }
  document.addEventListener("keydown", function (e) { if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") stap(); });
  window.spelOpnieuw = nieuw; nieuw();
})();