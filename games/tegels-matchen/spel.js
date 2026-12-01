// Tegels matchen: klik twee gelijke tegels weg en scoor punten op een rij.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 6, H = 4;
  var TEKENS = ["\u4E00", "\u4E8C", "\u4E09", "\u56DB", "\u4E94", "\u516D", "\u4E03", "\u516B", "\u4E5D", "\u4E2D", "\u767C", "\u767D"];
  var bord, gekozen, klaar, score, zetten, reeks, begin, resterend;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + B + ", 66px)";
  rooster.style.gap = "8px";
  vlak.appendChild(rooster);
  var klad = document.createElement("p");
  klad.className = "klad";
  vlak.appendChild(klad);

  function nieuw() {
    var stenen = [], n = B * H;
    for (var p = 0; p < n / 2; p++) { stenen.push(TEKENS[p % TEKENS.length], TEKENS[p % TEKENS.length]); }
    for (var i = stenen.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = stenen[i]; stenen[i] = stenen[j]; stenen[j] = t; }
    bord = stenen;
    gekozen = []; klaar = false; score = 0; zetten = 0; reeks = 0; begin = Date.now(); resterend = n;
    klad.textContent = "Klik twee gelijke tegels. Elke keer op rij geeft meer punten.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || !bord[i]) return;
    var p = gekozen.indexOf(i);
    if (p >= 0) { gekozen.splice(p, 1); teken(); return; }
    gekozen.push(i);
    if (gekozen.length === 2) {
      var a = gekozen[0], b = gekozen[1];
      zetten++;
      if (bord[a] === bord[b]) {
        score += 10 + reeks * 5;
        reeks++;
        bord[a] = ""; bord[b] = ""; resterend -= 2;
      } else {
        reeks = 0;
      }
      gekozen = [];
      Speelhal.bezig(score);
    }
    teken();
    if (resterend <= 0) {
      klaar = true;
      Speelhal.klaar({ score: score, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true,
        detail: score + " punten in " + zetten + " zetten." });
    }
  }

  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < bord.length; i++) {
      var knop = document.createElement("button");
      knop.type = "button";
      knop.className = "knopje";
      var gekozenNu = gekozen.indexOf(i) >= 0;
      knop.style.cssText = "width:66px;height:66px;font-size:1.7rem;border-radius:10px;" +
        "background:" + (!bord[i] ? "#f3f4f9" : gekozenNu ? "#dbe6ff" : "#fff") + ";" +
        "opacity:" + (bord[i] ? "1" : "0.25") + ";";
      knop.textContent = bord[i];
      (function (index) { knop.addEventListener("click", function () { klik(index); }); })(i);
      rooster.appendChild(knop);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
