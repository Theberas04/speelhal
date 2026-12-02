// Vlotten bouwen: leg planken over de drijfhout-plekken. Het vlot moet aan elkaar hangen en in balans zijn.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 5, CEL = 56;
  var plank, steunen, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)";
  rooster.style.gap = "4px";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  var knop = document.createElement("button");
  knop.type = "button"; knop.className = "knopje klein"; knop.textContent = "Laat drijven";
  knop.style.marginTop = "10px";
  var meld = document.createElement("p");
  meld.className = "klaar-melding";
  vlak.appendChild(rooster); vlak.appendChild(knop); vlak.appendChild(meld); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; begin = Date.now();
    plank = {}; steunen = {};
    var budget = 60;
    while (Object.keys(steunen).length < 3 && budget-- > 0) {
      steunen[Math.floor(Math.random() * N) + "," + Math.floor(Math.random() * N)] = true;
    }
    meld.textContent = "";
    uitleg.textContent = "Tik op vakjes om planken te leggen over de gemarkeerde drijfplekken. Laat het vlot daarna drijven.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(r, c) {
    if (klaar) return;
    var k = r + "," + c;
    if (plank[k]) delete plank[k]; else plank[k] = true;
    Speelhal.bezig(Object.keys(plank).length * 5);
    teken();
  }

  function verbonden() {
    var cellen = Object.keys(plank);
    if (!cellen.length) return false;
    var gezien = {}, stapel = [cellen[0]];
    while (stapel.length) {
      var k = stapel.pop();
      if (gezien[k]) continue;
      gezien[k] = true;
      var rc = k.split(",").map(Number);
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
        var nk = (rc[0] + d[0]) + "," + (rc[1] + d[1]);
        if (plank[nk] && !gezien[nk]) stapel.push(nk);
      });
    }
    return Object.keys(gezien).length === cellen.length;
  }

  function balans() {
    var sr = 0, sc = 0, n = 0;
    Object.keys(plank).forEach(function (k) { var rc = k.split(",").map(Number); sr += rc[0]; sc += rc[1]; n++; });
    return n ? { r: sr / n, c: sc / n } : { r: 2, c: 2 };
  }

  function drijf() {
    if (klaar) return;
    var alleSteunen = Object.keys(steunen).every(function (k) { return plank[k]; });
    var b = balans();
    var inMidden = Math.abs(b.r - 2) <= 1 && Math.abs(b.c - 2) <= 1;
    if (alleSteunen && verbonden() && inMidden) {
      klaar = true;
      Speelhal.klaar({ score: Math.max(0, 400 - Object.keys(plank).length * 10), tijdMs: Date.now() - begin, gewonnen: true, detail: "vlot blijft drijven" });
      meld.textContent = "Het vlot blijft drijven!";
    } else if (!alleSteunen) meld.textContent = "Nog niet elke drijfplek heeft een plank.";
    else if (!verbonden()) meld.textContent = "De planken hangen nog niet aan elkaar.";
    else meld.textContent = "Het vlot is uit balans; leg het meer naar het midden.";
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var k = r + "," + c;
      var v = document.createElement("button");
      v.type = "button";
      var st = steunen[k];
      v.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:8px;cursor:pointer;border:2px solid " +
        (plank[k] ? "#8a6636" : (st ? "#2563eb" : "#e6e8f0")) + ";position:relative;" +
        "background:" + (plank[k] ? "linear-gradient(180deg,#c9a06a,#a97c45)" : "#dbeafe") + ";";
      if (st && !plank[k]) v.textContent = "drijf";
      v.style.fontSize = ".7rem";
      v.style.color = st && !plank[k] ? "#1e40af" : "#4b3a22";
      (function (rr, cc) { v.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(v);
    }
  }

  knop.addEventListener("click", drijf);

  window.spelOpnieuw = nieuw;
  nieuw();
})();
