// Blokjespad leggen: leg een aaneengesloten pad van blokjes van start naar eindstreep.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 7, CEL = 44;
  var pad, muren, klaar, begin;
  var rooster = document.createElement("div");
  rooster.className = "grid";
  rooster.style.gridTemplateColumns = "repeat(" + N + ", " + CEL + "px)";
  rooster.style.gap = "3px";
  var uitleg = document.createElement("p");
  uitleg.className = "klad";
  vlak.appendChild(rooster); vlak.appendChild(uitleg);

  function nieuw() {
    klaar = false; begin = Date.now(); pad = {}; muren = {};
    var aantal = 8 + Math.floor(Math.random() * 4);
    var budget = 200;
    while (Object.keys(muren).length < aantal && budget-- > 0) {
      var r = Math.floor(Math.random() * N), c = Math.floor(Math.random() * N);
      var k = r + "," + c;
      if ((r === 0 && c === 0) || (r === N - 1 && c === N - 1) || k === "0,1" || k === "1,0") continue;
      muren[k] = true;
    }
    uitleg.textContent = "Tik op vakjes om het pad te leggen. Er moet een aaneengesloten weg van start naar doel zijn.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(r, c) {
    if (klaar || muren[r + "," + c]) return;
    var k = r + "," + c;
    if (pad[k]) delete pad[k]; else pad[k] = true;
    Speelhal.bezig(Object.keys(pad).length * 5);
    teken();
    if (pad["0,0"] && verbonden()) einde();
  }

  function verbonden() {
    if (!pad["0,0"] || !pad[(N - 1) + "," + (N - 1)]) return false;
    var gezien = {}, stapel = ["0,0"];
    while (stapel.length) {
      var k = stapel.pop();
      if (gezien[k]) continue;
      gezien[k] = true;
      var rc = k.split(",").map(Number);
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(function (d) {
        var nk = (rc[0] + d[0]) + "," + (rc[1] + d[1]);
        if (pad[nk] && !gezien[nk]) stapel.push(nk);
      });
    }
    return !!gezien[(N - 1) + "," + (N - 1)];
  }

  function einde() {
    klaar = true;
    Speelhal.klaar({ score: Math.max(0, 300 - Object.keys(pad).length * 5), tijdMs: Date.now() - begin, gewonnen: true, detail: "pad gelegd met " + Object.keys(pad).length + " blokjes" });
    uitleg.textContent = "Het pad is klaar!";
  }

  function teken() {
    rooster.innerHTML = "";
    for (var r = 0; r < N; r++) for (var c = 0; c < N; c++) {
      var k = r + "," + c;
      var v = document.createElement("button");
      v.type = "button";
      var startpunt = r === 0 && c === 0, eindpunt = r === N - 1 && c === N - 1;
      var bg = muren[k] ? "#4b5563" : (pad[k] ? "#c9a06a" : (startpunt ? "#bbf7d0" : (eindpunt ? "#bfdbfe" : "#eef1f9")));
      v.style.cssText = "width:" + CEL + "px;height:" + CEL + "px;border-radius:7px;cursor:pointer;border:2px solid " +
        (pad[k] ? "#8a6636" : "transparent") + ";background:" + bg + ";";
      if (startpunt) v.textContent = "start";
      if (eindpunt) v.textContent = "doel";
      v.style.fontSize = ".6rem"; v.style.color = "#334155";
      (function (rr, cc) { v.addEventListener("click", function () { klik(rr, cc); }); })(r, c);
      rooster.appendChild(v);
    }
  }

  window.spelOpnieuw = nieuw;
  nieuw();
})();
