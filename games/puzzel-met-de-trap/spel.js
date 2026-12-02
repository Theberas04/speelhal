// Puzzel met de trap: zet het rijtje op de treden voort.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var AANTAL = 4, ronde = 0, zetten = 0, goed = 0, klaarVlag = false;
  var vraag = document.createElement("p"); vraag.className = "klad";
  var trap = document.createElement("div");
  trap.style.cssText = "display:flex;flex-direction:column-reverse;align-items:flex-start;gap:4px;margin:10px auto;width:max-content;";
  var keuzes = document.createElement("div");
  keuzes.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;justify-content:center;";
  var telling = document.createElement("p"); telling.className = "klad";
  vlak.appendChild(vraag); vlak.appendChild(trap); vlak.appendChild(keuzes); vlak.appendChild(telling);

  function schud(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  function reeks() {
    var soort = Math.floor(Math.random() * 4);
    var start = 1 + Math.floor(Math.random() * 3), stap = 1 + Math.floor(Math.random() * 4);
    var rij = [];
    for (var i = 0; i < 5; i++) rij.push(soort === 1 ? start * Math.pow(2, i) : (soort === 2 ? start + (i * (i + 1)) / 2 : start + i * stap));
    if (soort === 3) { rij = [start, start + 1]; while (rij.length < 5) rij.push(rij[rij.length - 1] + rij[rij.length - 2]); }
    return rij;
  }

  function nieuweVraag() {
    if (ronde >= AANTAL) { einde(); return; }
    var rij = reeks();
    var juist = rij[4];
    var opties = [juist];
    var veilig = 0;
    while (opties.length < 4 && veilig < 200) {
      veilig++;
      var k = juist + (Math.floor(Math.random() * 9) - 4);
      if (k > 0 && opties.indexOf(k) < 0) opties.push(k);
    }
    schud(opties);
    trap.innerHTML = "";
    for (var i = 0; i < 5; i++) {
      var tree = document.createElement("div");
      var breed = 90 + i * 34;
      tree.style.cssText = "width:" + breed + "px;height:34px;border:1px solid #e6e8f0;border-radius:6px;" +
        "background:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;";
      tree.textContent = i === 4 ? "?" : rij[i];
      trap.appendChild(tree);
    }
    vraag.textContent = "De trap gaat met vaste stappen omhoog. Welk getal staat bovenaan?";
    keuzes.innerHTML = "";
    opties.forEach(function (o) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "knopje klein"; b.textContent = o;
      b.addEventListener("click", function () { kies(o === juist, b); });
      keuzes.appendChild(b);
    });
    telling.textContent = "Trap " + (ronde + 1) + " van " + AANTAL + " - goed: " + goed + " - missers: " + zetten;
  }

  function kies(isGoed, knop) {
    if (klaarVlag || knop.disabled) return;
    knop.disabled = true;
    if (isGoed) goed++; else { zetten++; knop.style.opacity = "0.5"; }
    Speelhal.bezig(goed);
    setTimeout(function () { if (!klaarVlag) { ronde++; if (ronde >= AANTAL) einde(); else nieuweVraag(); } }, 650);
  }

  function einde() {
    klaarVlag = true; keuzes.innerHTML = "";
    telling.textContent = "Klaar. Goed: " + goed + " van " + AANTAL + " - missers: " + zetten;
    Speelhal.klaar({ score: goed, zetten: zetten, gewonnen: goed >= 2, detail: goed + " van " + AANTAL + " trappen goed" });
  }

  function nieuw() { ronde = 0; zetten = 0; goed = 0; klaarVlag = false; Speelhal.bezig(0); nieuweVraag(); }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
