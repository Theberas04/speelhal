// Bordspel: spoorwegen bouwen -- leg rails van het beginstation naar het eindstation.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, MAXRAILS = 26;
  var spoor, berg, klaar, zetten, begin;
  var START = 3 * 7, DOEL = N * 3 + 6;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", 46px)";
  rooster.style.gap = "3px";
  rooster.style.justifyContent = "center";
  vlak.appendChild(rooster);
  var klad = document.createElement("p"); klad.className = "klad";
  vlak.appendChild(klad);
  function buur(i, r) { return i + r; }
  function verbonden() {
    var gezien = {}, rij = [START];
    gezien[START] = true;
    while (rij.length) {
      var i = rij.shift();
      if (i === DOEL) return true;
      var x = i % N, y = Math.floor(i / N);
      var buren = [];
      if (x > 0) buren.push(i - 1);
      if (x < N - 1) buren.push(i + 1);
      if (y > 0) buren.push(i - N);
      if (y < N - 1) buren.push(i + N);
      for (var k = 0; k < buren.length; k++) {
        var j = buren[k];
        if (gezien[j] || berg[j]) continue;
        if (j === DOEL || spoor[j]) { gezien[j] = true; rij.push(j); }
      }
    }
    return false;
  }
  function nieuw() {
    spoor = new Array(N * N).fill(false);
    berg = new Array(N * N).fill(false);
    [9, 13, 17, 18, 23, 31, 33, 37].forEach(function (i) { berg[i] = true; });
    klaar = false; zetten = 0; begin = Date.now();
    klad.textContent = "Tik vakjes om rails te leggen. Verbind het beginstation links met het eindstation rechts.";
    Speelhal.bezig(0);
    teken();
  }
  function klik(i) {
    if (klaar || berg[i] || i === START || i === DOEL) return;
    if (spoor[i]) { spoor[i] = false; }
    else {
      if (zetten >= MAXRAILS) return;
      spoor[i] = true; zetten++;
      Speelhal.bezig(zetten);
    }
    teken();
    if (verbonden()) {
      klaar = true;
      klad.textContent = "De spoorlijn is klaar! Je gebruikte " + zetten + " rails.";
      Speelhal.klaar({ score: Math.max(10, 300 - zetten * 5), tijdMs: Date.now() - begin, zetten: zetten, gewonnen: true, detail: zetten + " rails gelegd" });
    } else if (zetten >= MAXRAILS) {
      klaar = true;
      klad.textContent = "Je rails zijn op en de lijn is nog niet klaar.";
      Speelhal.klaar({ score: 0, tijdMs: Date.now() - begin, zetten: zetten, gewonnen: false, detail: "geen rails meer" });
    }
  }
  function teken() {
    rooster.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var vak = document.createElement("button");
      vak.type = "button"; vak.className = "knopje";
      var bg = "#eef1f8";
      if (berg[i]) bg = "#cbd5e1";
      else if (i === START) bg = "#bbf7d0";
      else if (i === DOEL) bg = "#fecaca";
      else if (spoor[i]) bg = "#fde68a";
      vak.style.cssText = "width:46px;height:46px;border-radius:8px;font-weight:700;font-size:.7rem;background:" + bg + ";";
      vak.textContent = i === START ? "A" : i === DOEL ? "B" : berg[i] ? "\u25b2" : spoor[i] ? "\u2550" : "";
      (function (idx) { vak.addEventListener("click", function () { klik(idx); }); })(i);
      rooster.appendChild(vak);
    }
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();
