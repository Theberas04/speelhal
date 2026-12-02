// Aces Up: ruim de kaarten op met de azen.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var KLEUR = ["harten", "ruiten", "klaveren", "schoppen"];
  var WAARDE = ["", "aas", "2", "3", "4", "5", "6", "7", "8", "9", "10", "boer", "vrouw", "heer"];
  var kolommen, azen, weg, klaarVlag, begin;
  var klad = document.createElement("p"); klad.className = "klad";
  var rijen = document.createElement("div");
  rijen.style.cssText = "display:flex;gap:8px;justify-content:center;align-items:flex-start;";
  var melding = document.createElement("p"); melding.className = "klad";
  vlak.appendChild(klad); vlak.appendChild(rijen); vlak.appendChild(melding);

  function rood(c) { return c.k === 0 || c.k === 1; }
  function naam(c) { return WAARDE[c.w] + " " + KLEUR[c.k].slice(0, 3); }
  function top(i) { return kolommen[i].length ? kolommen[i][kolommen[i].length - 1] : null; }

  function nieuw() {
    var dek = [];
    for (var k = 0; k < 4; k++) for (var w = 1; w <= 13; w++) dek.push({ k: k, w: w });
    for (var i = dek.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = dek[i]; dek[i] = dek[j]; dek[j] = t; }
    kolommen = [[], [], [], []];
    for (var n = 0; n < 52; n++) kolommen[n % 4].push(dek[n]);
    azen = 0; weg = 0; klaarVlag = false; begin = Date.now();
    haalAzen();
    Speelhal.bezig(0);
    teken();
  }

  function haalAzen() {
    var veranderd = true, veilig = 0;
    while (veranderd && veilig < 200) {
      veilig++; veranderd = false;
      for (var i = 0; i < 4; i++) { var t = top(i); if (t && t.w === 1) { kolommen[i].pop(); azen++; veranderd = true; } }
    }
  }

  function rest() { return kolommen[0].length + kolommen[1].length + kolommen[2].length + kolommen[3].length; }

  function klik(i) {
    if (klaarVlag) return;
    var t = top(i);
    if (!t) return;
    for (var j = 0; j < 4; j++) {
      if (j === i) continue;
      var u = top(j);
      if (u && u.k === t.k && u.w > t.w) {
        kolommen[i].pop(); weg++;
        Speelhal.bezig(weg);
        haalAzen(); teken();
        if (rest() === 0) { klaarVlag = true; Speelhal.klaar({ score: weg, tijdMs: Date.now() - begin, zetten: weg, gewonnen: true, detail: "opgeruimd" }); }
        return;
      }
    }
  }

  function teken() {
    rijen.innerHTML = "";
    for (var i = 0; i < 4; i++) {
      var kol = document.createElement("div");
      kol.style.cssText = "display:flex;flex-direction:column;gap:4px;min-width:80px;min-height:60px;";
      if (!kolommen[i].length) {
        var leegVak = document.createElement("div");
        leegVak.style.cssText = "width:80px;height:42px;border:2px dashed #c4cde0;border-radius:8px;";
        kol.appendChild(leegVak);
      } else {
        var t = top(i);
        var b = document.createElement("button");
        b.type = "button"; b.className = "knopje klein";
        b.style.cssText = "min-width:80px;background:#fff;color:" + (rood(t) ? "#c0272d" : "#1b1f2a") + ";";
        b.textContent = naam(t);
        (function (ii) { b.addEventListener("click", function () { klik(ii); }); })(i);
        kol.appendChild(b);
      }
      rijen.appendChild(kol);
    }
    klad.textContent = "Klik een kaart die je weg wilt gooien: hij moet dezelfde kleur hebben als een hogere kaart op een andere stapel.";
    melding.textContent = "Azen binnen: " + azen + " van 4 - weggegooid: " + weg + " - kaarten over: " + rest();
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
