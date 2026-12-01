// letterwoord-zoeken: zoek het langste woord in het rooster.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 12;
  var WOORDEN = ["KAT", "HUIS", "MOLEN", "FIETS", "BLOEM", "STOEP", "REGENBOOG", "TUIN"];
  var rooster, gevonden, langste, beginTijd, klaar;
  var scherm = document.createElement("div");
  scherm.style.cssText = "display:flex;flex-direction:column;gap:10px;align-items:center";
  vlak.appendChild(scherm);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    rooster = new Array(N * N).fill("");
    WOORDEN.forEach(function (woord) {
      var poging = 0, gelegd = false;
      while (!gelegd && poging++ < 200) {
        var dx = [1, 0, 1, 1][Math.floor(Math.random() * 4)];
        var dy = [0, 1, 1, -1][Math.floor(Math.random() * 4)];
        var x = Math.floor(Math.random() * N), y = Math.floor(Math.random() * N);
        var ex = x + dx * (woord.length - 1), ey = y + dy * (woord.length - 1);
        if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
        var kan = true;
        for (var s = 0; s < woord.length; s++) {
          var vak = rooster[(y + dy * s) * N + (x + dx * s)];
          if (vak && vak !== woord.charAt(s)) { kan = false; break; }
        }
        if (!kan) continue;
        for (var t = 0; t < woord.length; t++) rooster[(y + dy * t) * N + (x + dx * t)] = woord.charAt(t);
        gelegd = true;
      }
    });
    for (var i = 0; i < N * N; i++) if (!rooster[i]) rooster[i] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".charAt(Math.floor(Math.random() * 26));
    gevonden = []; klaar = false; langste = WOORDEN.slice().sort(function (a, b) { return b.length - a.length; })[0];
    beginTijd = Date.now();
    klad.textContent = "Typ een woord dat je vindt. Het langste woord wint.";
    Speelhal.bezig(0);
    teken();
  }

  function probeer(tekst) {
    if (klaar) return;
    var woord = (tekst || "").toUpperCase().replace(/[^A-Z]/g, "");
    if (woord.length < 3) return;
    if (WOORDEN.indexOf(woord) >= 0 && gevonden.indexOf(woord) < 0) {
      gevonden.push(woord);
      Speelhal.bezig(gevonden.length * 20);
      if (woord === langste) {
        klaar = true;
        var ms = Date.now() - beginTijd;
        klad.textContent = "Gevonden! Het langste woord is " + langste + ".";
        Speelhal.klaar({ score: Math.max(10, 600 - Math.round(ms / 1000)), tijdMs: ms, gewonnen: true, detail: gevonden.length + " woorden gevonden" });
      } else {
        klad.textContent = woord + " gevonden! Zoek het langste woord (" + langste.length + " letters).";
      }
    } else {
      klad.textContent = "\"" + woord + "\" staat niet in het rooster.";
    }
    teken();
  }

  function teken() {
    scherm.innerHTML = "";
    var bord = document.createElement("div");
    bord.className = "grid";
    bord.style.gridTemplateColumns = "repeat(" + N + ", 26px)";
    bord.style.gap = "3px";
    rooster.forEach(function (letter) {
      var vak = document.createElement("div");
      vak.className = "knopje";
      vak.style.cssText = "width:26px;height:26px;display:grid;place-items:center;font-weight:600;font-size:.85rem;cursor:default";
      vak.textContent = letter;
      bord.appendChild(vak);
    });
    scherm.appendChild(bord);
    var rij = document.createElement("div");
    rij.style.cssText = "display:flex;gap:6px";
    var invoer = document.createElement("input");
    invoer.type = "text";
    invoer.placeholder = "typ een woord";
    invoer.style.cssText = "font:inherit;padding:.4rem .6rem;border:1px solid #d5d9e4;border-radius:8px";
    invoer.addEventListener("keydown", function (e) {
      if (e.key === "Enter") { probeer(invoer.value); invoer.value = ""; invoer.focus(); }
    });
    var knop = document.createElement("button");
    knop.type = "button"; knop.className = "knopje klein";
    knop.textContent = "Zoek";
    knop.addEventListener("click", function () { probeer(invoer.value); invoer.value = ""; invoer.focus(); });
    rij.appendChild(invoer); rij.appendChild(knop);
    scherm.appendChild(rij);
    var lijst = document.createElement("p");
    lijst.className = "klad";
    lijst.textContent = "Gevonden (" + gevonden.length + "): " + (gevonden.join(", ") || "nog niets");
    scherm.appendChild(lijst);
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
