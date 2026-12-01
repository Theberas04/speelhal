// snake-met-twee-spelers: twee slangen op een toetsenbord.
(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var MAAT = 17, tegel, doek = document.createElement("canvas"), stift;
  var p1, p2, r1, r2, v1, v2, appel, loop, snelheid, gedaan;
  doek.width = doek.height = 493;
  vlak.appendChild(doek);
  stift = doek.getContext("2d");
  tegel = doek.width / MAAT;

  function nieuweSlang(x, y, dx) {
    return [{ x: x, y: y }, { x: x - dx, y: y }, { x: x - 2 * dx, y: y }];
  }

  function vrijVak() {
    var vrij = [];
    for (var y = 0; y < MAAT; y++) for (var x = 0; x < MAAT; x++) {
      var bezet = p1.concat(p2).some(function (d) { return d.x === x && d.y === y; });
      if (!bezet) vrij.push({ x: x, y: y });
    }
    return vrij[Math.floor(Math.random() * vrij.length)] || { x: 8, y: 8 };
  }

  function nieuw() {
    p1 = nieuweSlang(4, 8, 1); p2 = nieuweSlang(12, 8, -1);
    r1 = { x: 1, y: 0 }; v1 = r1;
    r2 = { x: -1, y: 0 }; v2 = r2;
    appel = vrijVak();
    gedaan = false; snelheid = 160;
    Speelhal.bezig(0);
    teken();
    clearInterval(loop);
    loop = setInterval(stap, snelheid);
  }

  function stap() {
    if (gedaan) return;
    r1 = v1; r2 = v2;
    var k1 = { x: p1[0].x + r1.x, y: p1[0].y + r1.y };
    var k2 = { x: p2[0].x + r2.x, y: p2[0].y + r2.y };
    var dood1 = k1.x < 0 || k1.y < 0 || k1.x >= MAAT || k1.y >= MAAT ||
      p1.concat(p2).some(function (d) { return d.x === k1.x && d.y === k1.y; });
    var dood2 = k2.x < 0 || k2.y < 0 || k2.x >= MAAT || k2.y >= MAAT ||
      p1.concat(p2).some(function (d) { return d.x === k2.x && d.y === k2.y; });
    if (dood1 || dood2) return einde(dood1, dood2);
    p1.unshift(k1); p2.unshift(k2);
    if (k1.x === appel.x && k1.y === appel.y) { appel = vrijVak(); } else { p1.pop(); }
    if (k2.x === appel.x && k2.y === appel.y) { appel = vrijVak(); } else { p2.pop(); }
    teken();
  }

  function einde(d1, d2) {
    gedaan = true;
    clearInterval(loop);
    var uitslag = d1 && d2 ? "gelijkspel" : (d1 ? "blauw wint" : "groen wint");
    teken();
    Speelhal.klaar({ score: 1, gewonnen: !(d1 && d2), detail: uitslag + " (" + p1.length + " tegen " + p2.length + ")" });
  }

  function teken() {
    stift.fillStyle = "#f7f8fc";
    stift.fillRect(0, 0, doek.width, doek.height);
    stift.fillStyle = "#e8efff";
    for (var y = 0; y < MAAT; y++) for (var x = 0; x < MAAT; x++) if ((x + y) % 2 === 0) stift.fillRect(x * tegel, y * tegel, tegel, tegel);
    stift.fillStyle = "#e03b3b";
    stift.beginPath();
    stift.arc(appel.x * tegel + tegel / 2, appel.y * tegel + tegel / 2, tegel * 0.3, 0, Math.PI * 2);
    stift.fill();
    p1.forEach(function (d, i) { stift.fillStyle = i === 0 ? "#0f9d58" : "#34c37a"; stift.fillRect(d.x * tegel + 1, d.y * tegel + 1, tegel - 2, tegel - 2); });
    p2.forEach(function (d, i) { stift.fillStyle = i === 0 ? "#2563eb" : "#6f9bff"; stift.fillRect(d.x * tegel + 1, d.y * tegel + 1, tegel - 2, tegel - 2); });
  }

  function zet(v, dx, dy, spelersRichting) {
    if (dx === -spelersRichting.x && dy === -spelersRichting.y) return;
    v.x = dx; v.y = dy;
  }

  document.addEventListener("keydown", function (e) {
    var k = e.key.toLowerCase();
    if (k === "w") zet(v1, 0, -1, r1);
    else if (k === "s") zet(v1, 0, 1, r1);
    else if (k === "a") zet(v1, -1, 0, r1);
    else if (k === "d") zet(v1, 1, 0, r1);
    else if (k === "arrowup") zet(v2, 0, -1, r2);
    else if (k === "arrowdown") zet(v2, 0, 1, r2);
    else if (k === "arrowleft") zet(v2, -1, 0, r2);
    else if (k === "arrowright") zet(v2, 1, 0, r2);
  });

  window.spelOpnieuw = nieuw;
  nieuw();
})();
