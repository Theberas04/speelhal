// Puzzel met spiegels: plaats spiegels zodat de lichtstraal alle doelen raakt.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var N = 6, CEL = 62;
  var doek = document.createElement("canvas");
  doek.width = doek.height = N * CEL;
  vlak.appendChild(doek);
  var stift = doek.getContext("2d");
  var meld = document.createElement("p"); meld.className = "klad";
  vlak.appendChild(meld);
  var spiegel, doelen, zetten, klaar, bezocht, beginRij;

  var DIRS = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };

  function spiegelGevolg(soort, dir) {
    if (soort === "/") return { R: "U", U: "R", L: "D", D: "L" }[dir];
    return { R: "D", D: "R", L: "U", U: "L" }[dir];
  }

  function schijn() {
    bezocht = {};
    var x = -1, y = beginRij, dir = "R", stappen = 0;
    while (stappen++ < 400) {
      var d = DIRS[dir];
      x += d[0]; y += d[1];
      if (x < 0 || y < 0 || x >= N || y >= N) break;
      bezocht[y * N + x] = true;
      if (spiegel[y * N + x]) dir = spiegelGevolg(spiegel[y * N + x], dir);
    }
  }

  function nieuw() {
    // doelen bepalen met een geheime spiegelopstelling
    var geheim = new Array(N * N).fill(null), aantal = 0, veilig = 0;
    while (aantal < 8 && veilig++ < 200) {
      var i = Math.floor(Math.random() * N * N);
      if (!geheim[i]) { geheim[i] = Math.random() < 0.5 ? "/" : "\\"; aantal++; }
    }
    beginRij = 1 + Math.floor(Math.random() * (N - 2));
    var bewaard = spiegel;
    spiegel = geheim;
    schijn();
    var kandidaten = [];
    for (var k in bezocht) if (+k % N === 2 || +k % N === 4 || true) kandidaten.push(+k);
    kandidaten = kandidaten.filter(function (p) { return Math.floor(p / N) !== beginRij; });
    kandidaten.sort(function () { return Math.random() - 0.5; });
    doelen = {};
    for (var t = 0; t < 3 && t < kandidaten.length; t++) doelen[kandidaten[t]] = true;
    spiegel = new Array(N * N).fill(null);
    zetten = 0; klaar = false;
    meld.textContent = "Klik een vakje om een spiegel te plaatsen. De straal komt van links.";
    Speelhal.bezig(0);
    teken();
  }

  function klik(i) {
    if (klaar || i < 0 || i >= N * N) return;
    var v = spiegel[i];
    spiegel[i] = v === null ? "/" : v === "/" ? "\\" : null;
    zetten++;
    Speelhal.bezig(zetten);
    teken();
    schijn();
    var alle = true;
    for (var d in doelen) if (!bezocht[d]) { alle = false; break; }
    if (alle) {
      klaar = true;
      meld.textContent = "Alle doelen zijn geraakt! (" + zetten + " spiegels gezet)";
      Speelhal.klaar({ score: Math.max(1, 200 - zetten), zetten: zetten, gewonnen: true, detail: zetten + " spiegels" });
    }
  }

  function teken() {
    schijn();
    for (var i = 0; i < N * N; i++) {
      var x = (i % N) * CEL, y = Math.floor(i / N) * CEL;
      stift.fillStyle = bezocht && bezocht[i] ? "#fff3d6" : "#ffffff";
      stift.fillRect(x + 1, y + 1, CEL - 2, CEL - 2);
      stift.strokeStyle = "#e6e8f0"; stift.lineWidth = 1;
      stift.strokeRect(x + 1, y + 1, CEL - 2, CEL - 2);
      if (doelen[i]) {
        stift.strokeStyle = "#0f9d58"; stift.lineWidth = 4;
        stift.beginPath(); stift.arc(x + CEL / 2, y + CEL / 2, CEL * 0.2, 0, Math.PI * 2); stift.stroke();
      }
      if (spiegel[i]) {
        stift.strokeStyle = "#2563eb"; stift.lineWidth = 6; stift.lineCap = "round";
        stift.beginPath();
        if (spiegel[i] === "/") { stift.moveTo(x + 12, y + CEL - 12); stift.lineTo(x + CEL - 12, y + 12); }
        else { stift.moveTo(x + 12, y + 12); stift.lineTo(x + CEL - 12, y + CEL - 12); }
        stift.stroke();
      }
    }
    stift.fillStyle = "#e08b3b";
    stift.beginPath(); stift.arc(6, beginRij * CEL + CEL / 2, 7, 0, Math.PI * 2); stift.fill();
  }

  doek.addEventListener("click", function (e) {
    var r = doek.getBoundingClientRect();
    var x = Math.floor((e.clientX - r.left) * (doek.width / r.width) / CEL);
    var y = Math.floor((e.clientY - r.top) * (doek.height / r.height) / CEL);
    if (x >= 0 && y >= 0 && x < N && y < N) klik(y * N + x);
  });
  window.spelOpnieuw = nieuw;
  nieuw();
})();