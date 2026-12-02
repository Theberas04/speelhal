(function () {
  "use strict";
  var vlak = document.getElementById("vlak");
  var B = 640, H = 440;
  var c = document.createElement("canvas");
  c.width = B; c.height = H;
  vlak.appendChild(c);
  var ctx = c.getContext("2d");
  var klad = document.createElement("p");
  klad.className = "klad";
  klad.textContent = "Pijltje omhoog springt, omlaag schuift onder hoge hindernissen door.";
  vlak.appendChild(klad);
  var toetsen = {};
  document.addEventListener("keydown", function (e) { toetsen[e.key.toLowerCase()] = true; });
  document.addEventListener("keyup", function (e) { toetsen[e.key.toLowerCase()] = false; });
  var GROND = H - 56;
  var py, vy, opGrond, schuif, obstakels, afstand, spawn, klaar, raf, tik;
  function nieuw() {
    py = GROND - 38; vy = 0; opGrond = true; schuif = 0; obstakels = [];
    afstand = 0; spawn = 40; klaar = false; tik = 0;
    Speelhal.bezig(0);
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(lus);
  }
  function spring() { if (opGrond) { vy = -10; opGrond = false; } }
  function tekenLoper(x, y, h, slide) {
    ctx.fillStyle = "#2563eb";
    if (slide) ctx.fillRect(x, y, 30, 16);
    else ctx.fillRect(x, y, 22, h);
    ctx.fillStyle = "#0f9d58";
    ctx.fillRect(x, y, 22, 8);
  }
  function lus() {
    if (klaar) return;
    tik++;
    if (toetsen["arrowup"] || toetsen["w"] || toetsen[" "]) spring();
    if (toetsen["arrowdown"] || toetsen["s"]) schuif = 12; else if (schuif > 0) schuif--;
    vy += 0.62; py += vy;
    if (py >= GROND - 38) { py = GROND - 38; vy = 0; opGrond = true; }
    var snel = 5 + afstand / 2200;
    afstand += snel * 0.12;
    spawn--;
    if (spawn <= 0) {
      spawn = 60 + Math.floor(Math.random() * 55);
      var soort = Math.random() < 0.55 ? "laag" : "hoog";
      obstakels.push({ x: B + 10, laag: soort === "laag" });
    }
    var ph = schuif > 0 ? 16 : 38, ptop = GROND - ph;
    for (var i = obstakels.length - 1; i >= 0; i--) {
      var o = obstakels[i];
      o.x -= snel;
      if (o.x < -40) { obstakels.splice(i, 1); continue; }
      var rx = 46, rw = 22, ry, rh;
      if (o.laag) { ry = GROND - 30; rh = 30; }
      else { ry = GROND - 82; rh = 54; }
      if (rx < o.x + 20 && rx + rw > o.x && ptop < ry + rh && GROND > ry) {
        klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: false, detail: "je liep tegen een hindernis" }); return;
      }
    }
    ctx.fillStyle = "#eaf4ff"; ctx.fillRect(0, 0, B, H);
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(0, GROND, B, H - GROND);
    for (var j = 0; j < obstakels.length; j++) {
      var o2 = obstakels[j];
      ctx.fillStyle = "#c0272d";
      if (o2.laag) ctx.fillRect(o2.x, GROND - 30, 20, 30);
      else ctx.fillRect(o2.x, GROND - 82, 20, 54);
    }
    tekenLoper(46, py, 38, schuif > 0);
    ctx.fillStyle = "#1b1f2a"; ctx.font = "bold 18px system-ui, sans-serif";
    ctx.fillText(Math.round(afstand) + " m", 16, 28);
    Speelhal.bezig(Math.round(afstand));
    if (afstand >= 1200) { klaar = true; Speelhal.klaar({ score: Math.round(afstand), zetten: tik, gewonnen: true, detail: "1200 meter gehaald" }); return; }
    raf = requestAnimationFrame(lus);
  }
  window.spelOpnieuw = nieuw;
  nieuw();
})();